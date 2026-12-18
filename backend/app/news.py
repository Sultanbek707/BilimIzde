"""ЖОО-ға қатысты жаңалықтар: бірнеше RSS арнасынан жинап, сүзіп, кэштейді.

Тек тақырып, дереккөз атауы, күн және түпнұсқаға сілтеме сақталады —
мақала мәтіні көшірілмейді.

Әр жаңалық бетте KEEP_DAYS күн тұрады. RSS арналары тек соңғы 1–2 күнді береді, сондықтан жиналған
жаңалықтар сақталады: базада (VPS) және репозиторийдің news-data тармағында (Render дискі әр іске
қосылғанда тазарады; .github/workflows/news.yml). Бұл файл тек стандартты кітапхананы қолданады.
"""
from __future__ import annotations

import datetime as dt
import email.utils
import html
import json
import os
import re
import tempfile
import threading
import time
import urllib.request
import xml.etree.ElementTree as ET
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

TTL = 60 * 60          # 1 сағат
TIMEOUT = 7
KEEP_DAYS = 30         # жаңалық бетте бір ай тұрады
MAX_ITEMS = 600
SEED_FILE = Path(__file__).resolve().parent / "data" / "news_seed.json"
SNAPSHOT_URL = os.environ.get("BZ_NEWS_SNAPSHOT",
                              "https://raw.githubusercontent.com/Sultanbek707/BilimIzde/news-data/news.json")
CACHE_FILE = Path(tempfile.gettempdir()) / "bilimizde_news.json"
UA = f"Mozilla/5.0 (compatible; BilimIzdeNews/1.0; +{os.environ.get('BZ_SITE_URL', '').rstrip('/') or 'https://bilimizde.onrender.com'})"


FEEDS = [  # тексерілген күні: 03.12.2026
    ("inform-ru", "https://www.inform.kz/rss/ru.xml"),
    ("egemen", "https://egemen.kz/rss"),
    ("nur", "https://www.nur.kz/rss/all.rss"),
    ("24kz", "https://24.kz/ru/news?format=feed"),
    ("inbusiness", "https://inbusiness.kz/ru/rss"),
    ("stan", "https://stan.kz/feed/"),
    ("orda", "https://orda.kz/feed/"),
    ("24kz", "https://24.kz/ru/news/social?format=feed"),
    ("tengri", "https://tengrinews.kz/news.rss"),
]
NAMES = {"inform-ru": "Kazinform", "egemen": "Egemen Qazaqstan", "nur": "NUR.KZ", "24kz": "24.kz",
         "inbusiness": "Inbusiness.kz", "stan": "Stan.kz", "orda": "Orda.kz", "tengri": "Tengrinews.kz"}

# Аббревиатуралар — бас әріппен, бөлек сөз ретінде ғана («Президент» ішіндегі «ент» емес)
ABBR = r"\b(?:Болашак\w*|Болашақ\w*|ЕНТ|ҰБТ|ЖОО|ВУЗ\w*|МНВО|ҒЖБМ|НЦТ|ҰТО|КТ)\b"
WORDS = (r"\b(?:грант\w*|вуз\w*|универси\w*|абитуриент\w*|талапкер\w*|студент\w*|магистр(?!ал)\w*|докторант\w*|"
         r"бакалавр\w*|стипенди\w*|шәкіртақы\w*|высше\w* образовани\w*|жоғары білім\w*|Минобрнауки|"
         r"Министерств\w* науки и высшего|Ғылым және жоғары|Наццентр\w*|Национальн\w* центр\w* тестировани\w*|"
         r"Ұлттық тестілеу|поступлени\w*|оқуға түс\w*|ауылдық квот\w*|сельск\w* квот\w*|"
         r"выпускник\w*|түлек\w*)")
_abbr, _words = re.compile(ABBR), re.compile(WORDS, re.I)
DROP = re.compile(r"(футбол|хоккей|UFC|бокс|гороскоп|погод|ауа райы|курс валют|ДТП|убий|өлтір|колледж\w*|зейнетақ\w*|пенсион\w*|задерж\w*|ұсталды)", re.I)


def _keep(t: str) -> bool:
    return bool(_abbr.search(t) or _words.search(t))


TAGS = [
    ("grant", re.compile(r"\b(?:грант\w*|стипенди\w*|шәкіртақы\w*|Болаша\w*|\w* квот\w*)", re.I)),
    ("ent", re.compile(r"\b(?:ЕНТ|ҰБТ|НЦТ|ҰТО)\b|\b(?:Наццентр\w*|тестировани\w*|тестілеу\w*)", 0)),
    ("uni", re.compile(r"\b(?:ВУЗ\w*|ЖОО)\b|\b(?:вуз\w*|универси\w*|институт\w*|академи\w*)", re.I)),
]

_lock = threading.Lock()
_cache: dict = {"t": 0.0, "items": [], "status": {}}


def _fetch(url: str) -> bytes:
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "application/rss+xml, application/xml, text/xml"})
    with urllib.request.urlopen(req, timeout=TIMEOUT) as r:
        return r.read(3_000_000)


def _text(el, tag: str) -> str:
    x = el.find(tag)
    return (x.text or "").strip() if x is not None and x.text else ""


def _ts(s: str) -> int:
    """RSS күні: RFC 822 («Thu, 03 Dec 2026 …») немесе ISO («2026-12-03T13:28:00+05:00»)."""
    for parse in (email.utils.parsedate_to_datetime, dt.datetime.fromisoformat):
        try:
            return int(parse(s.strip()).timestamp())
        except (ValueError, TypeError, IndexError):
            continue
    return 0


def _parse(feed: str, raw: bytes) -> list[dict]:
    root = ET.fromstring(raw)
    out = []
    for it in root.iter("item"):
        title = html.unescape(_text(it, "title"))
        link = _text(it, "link")
        if not title or not link.startswith("http"):
            continue
        src_el = it.find("source")
        source = (src_el.text or "").strip() if src_el is not None and src_el.text else ""
        if source and title.endswith(" - " + source):
            title = title[: -len(source) - 3].strip()
        if not source:
            source = NAMES.get(feed, "")
        ts = _ts(_text(it, "pubDate"))
        out.append({"title": title, "link": link, "source": source, "ts": ts})
    return out


def _norm(t: str) -> str:
    return re.sub(r"[^\w]+", " ", t.lower()).strip()[:90]


def _lang(t: str) -> str:
    return "kk" if re.search(r"[әғқңөұүһі]", t, re.I) else "ru"


def _fresh(x: dict, now: float) -> bool:
    """Тақырыбы сайтқа сай және бір айдан ескі емес."""
    ts = x.get("ts") or 0
    return (str(x.get("link", "")).startswith("http") and bool(x.get("title")) and now - KEEP_DAYS * 86400 < ts < now + 86400
            and _keep(x["title"]) and not DROP.search(x["title"]))


def merge(*lists) -> list[dict]:
    """Тізімдерді қосады: қайталанған, ескірген және сай емес жаңалықтар түсіп қалады; жаңасы жоғарыда."""
    now, seen, out = time.time(), set(), []
    for x in (i for lst in lists for i in lst):
        if not _fresh(x, now):
            continue
        k = _norm(x["title"])
        if k in seen or x["link"] in seen:
            continue
        seen.update((k, x["link"]))
        out.append({"title": x["title"], "link": x["link"], "source": x.get("source", ""), "ts": int(x["ts"]),
                    "tags": [t for t, rx in TAGS if rx.search(x["title"])] or ["uni"], "lang": _lang(x["title"])})
    out.sort(key=lambda x: x["ts"], reverse=True)
    return out[:MAX_ITEMS]


# Базамен байланысты main.py орнатады; GitHub Actions ішінде база жоқ
load_saved = lambda: []          # noqa: E731
save_items = lambda items: None  # noqa: E731
_restored = False


def _json_items(raw) -> list[dict]:
    d = json.loads(raw)
    return [x for x in (d.get("items") if isinstance(d, dict) else d) or [] if isinstance(x, dict)]


def restore() -> list[dict]:
    """Бұрын жиналған жаңалықтар: база, news-data тармағы және бастапқы тізім."""
    out = []
    for get in (load_saved, lambda: _json_items(_fetch(SNAPSHOT_URL)) if SNAPSHOT_URL else [],
                lambda: _json_items(SEED_FILE.read_text(encoding="utf-8"))):
        try:
            out += get()
        except Exception:  # бірі қолжетімсіз болса, қалғаны жеткілікті
            continue
    return out


def _refresh() -> None:
    global _restored
    status = {}

    def one(f):
        name, url = f
        try:
            return name, _parse(name, _fetch(url)), None
        except Exception as e:  # дереккөз істемесе — өткізіп жібереміз
            return name, [], "err: " + type(e).__name__

    with ThreadPoolExecutor(max_workers=len(FEEDS) + 1) as ex:
        old = ex.submit(restore) if not _restored else None
        results = list(ex.map(one, FEEDS))
        saved = old.result() if old else []
    for name, got, err in results:
        status[name + "-2" if name in status else name] = err or len(got)
    now = time.time()
    items = merge(*(got for _, got, _ in results), _cache["items"], saved)
    _restored = True
    if items:
        fed = any(got for _, got, _ in results)
        _cache.update(t=now if fed else now - TTL + 600, items=items, status=status)
        try:
            save_items(items)
        except Exception:
            pass
        try:
            CACHE_FILE.write_text(json.dumps({"t": now, "items": items}, ensure_ascii=False), encoding="utf-8")
        except Exception:
            pass
    else:
        _cache.update(t=now - TTL + 600, status=status)  # 10 минуттан соң қайта көреміз


def get_news() -> dict:
    if not _cache["items"] and CACHE_FILE.exists():
        try:
            d = json.loads(CACHE_FILE.read_text(encoding="utf-8"))
            _cache.update(t=d.get("t", 0), items=d.get("items", []))
        except Exception:
            pass
    if time.time() - _cache["t"] > TTL and _lock.acquire(blocking=False):
        def job():
            try:
                _refresh()
            finally:
                _lock.release()
        if _cache["items"]:
            threading.Thread(target=job, daemon=True).start()  # ескісін бірден береміз
        else:
            job()
    old = time.time() - KEEP_DAYS * 86400
    return {"updated": int(_cache["t"]), "items": [x for x in _cache["items"] if x["ts"] > old], "status": _cache["status"],
            "keep_days": KEEP_DAYS}
