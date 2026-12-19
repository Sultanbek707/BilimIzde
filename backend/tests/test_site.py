"""Іске қосу: pip install -r backend/requirements-dev.txt, содан кейін: python -m pytest backend/tests"""
import json
import os
import tempfile
import time
from pathlib import Path

os.environ["BZ_DB_PATH"] = str(Path(tempfile.mkdtemp()) / "test.db")
os.environ.pop("DATABASE_URL", None)

import pytest
from fastapi.testclient import TestClient

from backend.app import adminauth, auth, main, news, telegram_bot

c = TestClient(main.app)
H = {"X-BZ-Admin": "1"}


@pytest.fixture(autouse=True)
def clean(monkeypatch):
    main._RATE.clear()
    monkeypatch.setattr(adminauth, "USER", "admin")
    monkeypatch.setattr(adminauth, "PASSWORD_HASH", adminauth.hash_password("дұрыс-құпиясөз-123", iterations=1000))
    monkeypatch.setattr(adminauth, "DEVICES", set())
    monkeypatch.setattr(auth, "ENABLED", False)


def admin_client():
    """Рұқсат етілген құрылғыдан логин+құпиясөзбен кірген браузер."""
    a = TestClient(main.app, headers=H)
    code = a.get("/api/admin/device").json()["code"]
    adminauth.DEVICES.add(code)
    assert a.post("/api/admin/login", json={"username": "admin", "password": "дұрыс-құпиясөз-123"}).status_code == 204
    return a


def login(monkeypatch, name=""):
    monkeypatch.setattr(auth, "verify", lambda t: {"id": "u1", "name": name, "email": "secret@x.kz", "phone": "", "provider": ""})
    return {"Authorization": "Bearer x"}


def test_data_files_are_valid_json():
    for p in main.DATA_DIR.glob("*.json"):
        json.loads(p.read_text(encoding="utf-8"))


def test_codes_unique_and_known():
    for rows, key in ((main.majors(), "code"), (main.universities(), "code"), (main.foreign(), "id")):
        ids = [r[key] for r in rows]
        assert len(ids) == len(set(ids))
    known = {m["code"] for m in main.majors()} | set(main.load("university_extra")["extra_groups"])
    for x in main.load("university_extra")["universities"].values():
        assert set(x.get("programs", [])) <= known


def test_all_pages_open():
    urls = ["/", "/api/health", "/api/bootstrap", "/api/bootstrap?lang=ru", "/sitemap.xml", "/robots.txt"]
    urls += [f"/{p}/{u['code']}" for u in main.universities() for p in ("u", "api/universities")]
    urls += [f"/{p}/{m['code']}" for m in main.majors() for p in ("m", "api/majors")]
    urls += [f"/api/foreign/{f['id']}" for f in main.foreign()]
    assert [u for u in urls if c.get(u).status_code != 200] == []


def test_seo_military_matches_data():
    for u in main.universities():
        m = main.uni_extra(u["code"]).get("military")
        assert f"Әскери кафедра: { {True: 'бар', False: 'жоқ'}.get(m, 'нақтылау керек')}." in c.get("/u/" + u["code"]).text


def test_bootstrap_is_compressed():
    assert c.get("/api/bootstrap", headers={"Accept-Encoding": "gzip"}).headers.get("content-encoding") == "gzip"


def test_rate_limit_ignores_spoofed_ip(monkeypatch):
    post = lambda h: c.post("/api/club", json={"text": "x"}, headers=h).status_code
    assert [post({"X-Forwarded-For": f"2.2.2.{i}"}) for i in range(6)][-1] == 429
    main._RATE.clear()
    monkeypatch.setattr(main, "ON_RENDER", True)
    assert [post({"X-Forwarded-For": f"2.2.2.{i}", "CF-Connecting-IP": "9.9.9.9"}) for i in range(6)][-1] == 429
    assert post({"CF-Connecting-IP": "9.9.9.8"}) == 201


def test_club_needs_login_when_auth_enabled(monkeypatch):
    monkeypatch.setattr(auth, "ENABLED", True)
    assert c.post("/api/club", json={"text": "x"}).status_code == 401
    assert c.post("/api/club", json={"text": "x"}, headers=login(monkeypatch)).status_code == 201


def test_moderation(monkeypatch):
    h = login(monkeypatch)
    p = c.post("/api/uni/001/posts", json={"text": "спам"}, headers=h).json()["posts"][0]
    assert p["author"] is None
    c.post("/api/uni/001/posts", json={"text": "жауап", "parent_id": p["id"]}, headers=h)
    assert c.get("/api/admin/posts").status_code == 401
    assert c.delete(f"/api/admin/posts/uni/{p['id']}", headers={"X-Admin-Key": "wrong"}).status_code == 401
    a = admin_client()
    assert len(a.get("/api/admin/posts").json()["uni"]) == 2
    assert a.delete(f"/api/admin/posts/uni/{p['id']}").status_code == 204
    assert a.get("/api/admin/posts").json()["uni"] == []


def test_admin_login_device_and_password():
    a = TestClient(main.app, headers=H)
    d = a.get("/api/admin/device").json()
    assert d["configured"] and not d["allowed"] and len(d["code"]) == 19
    good = {"username": "admin", "password": "дұрыс-құпиясөз-123"}
    assert a.post("/api/admin/login", json=good).status_code == 403          # құрылғы тіркелмеген
    adminauth.DEVICES.add(d["code"])
    assert a.post("/api/admin/login", json={**good, "password": "қате"}).status_code == 401
    assert a.post("/api/admin/login", json={**good, "username": "x"}).status_code == 401
    assert a.post("/api/admin/login", json=good, headers={"X-BZ-Admin": ""}).status_code == 400
    assert a.get("/api/admin/stats").status_code == 401
    assert a.post("/api/admin/login", json=good).status_code == 204
    assert a.get("/api/admin/stats").status_code == 200
    assert a.get("/api/admin/stats", headers={"X-BZ-Admin": ""}).status_code == 401   # тақырыпсыз (CSRF)
    # Сессияны басқа құрылғыға көшірсе де ашылмайды
    b = TestClient(main.app, headers=H)
    b.get("/api/admin/device")
    b.cookies.set(adminauth.SESSION_COOKIE, a.cookies.get(adminauth.SESSION_COOKIE), path=adminauth.COOKIE_PATH)
    assert b.get("/api/admin/stats").status_code == 401
    # Құпиясөз ауысса, ескі сессия жарамсыз
    adminauth.PASSWORD_HASH = adminauth.hash_password("жаңа-құпиясөз-456", iterations=1000)
    assert a.get("/api/admin/stats").status_code == 401
    assert a.post("/api/admin/logout").status_code == 204


def test_admin_login_bruteforce_limited():
    a = TestClient(main.app, headers=H)
    adminauth.DEVICES.add(a.get("/api/admin/device").json()["code"])
    codes = [a.post("/api/admin/login", json={"username": "admin", "password": f"p{i}"}).status_code for i in range(7)]
    assert codes[:5] == [401] * 5 and codes[-1] == 429
    assert [c.get("/api/admin/stats", headers=H).status_code for _ in range(35)][-1] == 429


def test_admin_password_hash():
    h = adminauth.hash_password("abc", iterations=1000)
    assert h.startswith("pbkdf2_sha256$1000$") and "abc" not in h
    assert adminauth.verify_password("abc", h) and not adminauth.verify_password("abd", h)
    assert not adminauth.verify_password("abc", "қоқыс")


def test_track_masks_personal_data():
    c.post("/api/track", json={"kind": "ai", "value": "менің нөмірім +7 701 123 45 67, a.b@mail.kz, B057, 110 балл"})
    v = main.db.query("SELECT value FROM events ORDER BY id DESC LIMIT 1")[0]["value"]
    assert "701" not in v and "mail.kz" not in v and "b057" in v and "110 балл" in v


def test_news_dates():
    assert news._ts("2026-12-03T13:28:00+05:00") == news._ts("Thu, 03 Dec 2026 08:28:00 GMT") > 0
    assert news._ts("") == news._ts("қате") == 0


def test_telegram_answers_in_background(monkeypatch):
    sent = []
    monkeypatch.setattr(telegram_bot, "ENABLED", True)
    monkeypatch.setattr(telegram_bot, "SECRET", "s")
    monkeypatch.setattr(telegram_bot, "send", lambda chat, text: sent.append(text))
    body = {"message": {"chat": {"id": 1}, "text": "B057"}}
    assert c.post("/api/telegram/wrong", json=body).status_code == 404
    assert c.post("/api/telegram/s", json=body).json() == {"ok": True} and "B057" in sent[0]


def test_admin_panel_users(monkeypatch):
    h = login(monkeypatch, name="Әлия")
    c.post("/api/auth/me", headers=h)
    c.put("/api/plan", json={"majors": ["B057", "XXXX"], "unis": ["027"]}, headers=h)
    c.post("/api/uni/027/posts", json={"text": "сұрақ"}, headers=h)
    assert c.get("/api/admin/users").status_code == 401
    assert c.get("/api/admin/overview").status_code == 401
    a = admin_client()
    ov = a.get("/api/admin/overview").json()
    assert ov["users"]["total"] >= 1 and ov["plans"] >= 1 and ov["data"]["majors"] > 100
    assert any(x["code"] == "B057" for x in ov["top_plan_majors"])
    lst = a.get("/api/admin/users", params={"q": "secret@"}).json()
    u = next(x for x in lst["items"] if x["id"] == "u1")
    assert u["email"] == "secret@x.kz" and u["plan_majors"] == 1 and u["plan_unis"] == 1 and u["posts"] >= 1
    one = a.get("/api/admin/users/u1").json()
    assert one["plan"]["majors"][0]["code"] == "B057" and one["uni_posts"]
    csv = a.get("/api/admin/users.csv")
    assert csv.status_code == 200 and "secret@x.kz" in csv.text and csv.headers["content-type"].startswith("text/csv")
    assert c.get("/api/admin/users.csv").status_code == 401
    assert c.delete("/api/admin/users/u1").status_code == 401
    assert a.delete("/api/admin/users/u1").status_code == 204
    assert a.get("/api/admin/users/u1").status_code == 404
    assert not main.db.query("SELECT id FROM uni_posts WHERE user_id = 'u1'")
    assert not main.db.query("SELECT user_id FROM plans WHERE user_id = 'u1'")


def test_security_headers():
    for path in ("/", "/admin.html", "/api/health"):
        r = c.get(path)
        assert r.headers["x-frame-options"] == "DENY"
        assert r.headers["x-content-type-options"] == "nosniff"
        assert "frame-ancestors 'none'" in r.headers["content-security-policy"]
    assert "strict-transport-security" in c.get("/api/health", headers={"x-forwarded-proto": "https"}).headers


def _n(title, days, link):
    return {"title": title, "link": "https://example.test/" + link, "source": "S", "ts": int(time.time() - days * 86400)}


def test_news_stay_one_month(monkeypatch):
    got = news.merge([_n("Гранты студентам", 29, "a"), _n("Гранты вузам", 31, "b"), _n("Авария на магистралей", 1, "c")],
                     [_n("Гранты студентам", 29, "a"), _n("Новый вуз открыт", 1, "d")])
    assert [x["link"][-1] for x in got] == ["d", "a"]
    # сервер қайта қосылып, арналар бос қайтса да, базадағы жаңалық қалады
    main.db.news_save(got, int(time.time()) - 30 * 86400)
    monkeypatch.setattr(news, "_fetch", lambda url: (_ for _ in ()).throw(OSError()))
    monkeypatch.setattr(news, "_cache", {"t": 0.0, "items": [], "status": {}})
    monkeypatch.setattr(news, "_restored", False)
    news._refresh()
    assert {x["link"] for x in got} <= {x["link"] for x in news.get_news()["items"]}
    main.db.news_save([], int(time.time()) - 10 * 86400)
    left = {x["link"] for x in main.db.news_load()}
    assert got[0]["link"] in left and got[1]["link"] not in left


def test_logos_and_statuses():
    root = Path(main.__file__).resolve().parents[2]
    logos = main.load("logos")
    missing = [v for v in logos.values() if v.startswith("/") and not (root / "frontend" / v.lstrip("/")).exists()]
    assert not missing
    for u in main.universities():
        assert (u["type"] != "Ұлттық ЖОО") or u.get("national"), u["code"]
        for k in ("national", "research"):
            assert k not in u or (u[k][0].startswith("https://") and u[k][1]), u["code"]


def test_fees_are_official_and_sourced():
    """Әр оқу ақысы: ЖОО-ның ресми сайтына (не сол сайт сілтеме берген файлға) апарады, жылы белгілі не «көрсетілмеген»."""
    linked = {"021", "034", "041", "053", "302", "526"}  # сайт өзі сілтеме берген Drive/Calameo файлдары
    # ресми сайттың өзі сілтеме беретін екінші домендері
    own = {"007": "abaiuniversity.edu.kz", "042": "shakarim.university", "043": "dulaty.kz", "122": "keu.kz", "185": "aiu.kz"}
    sites = main.load("sites")
    with_fee = 0
    for u in main.universities():
        f = u.get("fee")
        if not f:
            assert u["tuition"] == "Расталмады"
            continue
        with_fee += 1
        host = f["src"].split("/")[2]
        assert f["src"].startswith("https://") and " " not in f["src"], u["code"]
        assert f["year"] in ("2025-2026", "2026-2027", None), u["code"]
        assert 300_000 <= f["min"] <= (f["max"] or f["min"]) <= 7_000_000, u["code"]
        assert len(f.get("note", [1, 2, 3])) == 3
        if u["code"] in linked:
            assert host in ("drive.google.com", "www.calameo.com"), u["code"]
        else:
            base = lambda h: ".".join(h.removeprefix("www.").split(".")[-3 if h.endswith(".edu.kz") else -2:])
            assert base(host) in (base(sites.get(u["code"], "-")), own.get(u["code"])), (u["code"], host, sites.get(u["code"]))
    assert with_fee >= 70


def test_admin_edits_university_data():
    url = "/api/admin/unis/006"
    good = {"fee": {"year": "2026-2027", "min": 700000, "max": 900000, "src": "https://example.edu.kz/p.pdf", "note": ["", "", ""]},
            "dorm": {"src": "https://example.edu.kz/dorm"}}
    for r in (c.get("/api/admin/unis"), c.put(url, json=good), c.delete(url), c.get("/api/admin/unis/changes.json")):
        assert r.status_code == 401
    before = c.get("/api/universities/006").json()
    a = admin_client()
    assert len(a.get("/api/admin/unis").json()["items"]) == 110
    fee = good["fee"]
    for bad in ({}, {"fee": {**fee, "src": "javascript:alert(1)"}}, {"fee": {**fee, "src": 'https://a.kz/"><img'}},
                {"fee": {**fee, "max": 1000}}, {"fee": {**fee, "max": 600000}}, {"fee": {**fee, "year": "2026-2029"}},
                {"fee": {**fee, "note": ["тек қазақша", "", ""]}}, {"dorm": {"src": "http://a.kz/x"}}):
        assert a.put(url, json=bad).status_code == 422, bad
    assert c.get("/api/universities/006").json() == before
    assert a.put("/api/admin/unis/999999", json=good).status_code == 404
    assert a.put(url, json=good).status_code == 204
    d = c.get("/api/universities/006").json()
    assert d["tuition"] == "700 000 – 900 000 ₸ (2026–2027)" and d["dormitory"] is True and d["dormitory_source"].endswith("/dorm")
    b = c.get("/api/bootstrap").json()
    assert next(u for u in b["universities"] if u["code"] == "006")["fee"]["max"] == 900000
    assert a.put(url, json={"fee": None}).status_code == 204  # жатақхана түзетуі сақталады
    d = c.get("/api/universities/006").json()
    assert d["tuition"] == "Расталмады" and d["dormitory"] is True
    assert "006" in a.get("/api/admin/unis/changes.json").json()
    assert a.delete(url).status_code == 204
    assert c.get("/api/universities/006").json() == before
    assert any("006" in x["detail"] for x in a.get("/api/admin/log").json()["items"])


def test_admin_notice_and_log():
    body = {"text": ["Сынақ <b>хабар</b>", "", ""], "link": "#/unt", "until": "2099-01-01"}
    assert c.put("/api/admin/notice", json=body).status_code == 401
    assert c.get("/api/admin/notice").status_code == 401 and c.delete("/api/admin/notice").status_code == 401
    assert c.get("/api/admin/log").status_code == 401
    a = admin_client()
    for bad in ({**body, "link": "javascript:alert(1)"}, {**body, "text": ["", "a", "b"]}, {**body, "until": "2020-01-01"}, {**body, "text": ["x" * 241, "", ""]}):
        assert a.put("/api/admin/notice", json=bad).status_code == 422
    assert a.put("/api/admin/notice", json=body).status_code == 204
    n = c.get("/api/bootstrap").json()["notice"]
    assert n["text"][0] == body["text"][0] and n["link"] == "#/unt"
    main.overrides.notice_save({**n, "until": "2020-01-01"})  # мерзімі өткені сайтта көрінбейді
    assert c.get("/api/bootstrap").json()["notice"] is None
    assert a.delete("/api/admin/notice").status_code == 204
    log = a.get("/api/admin/log").json()["items"]
    assert any(x["action"] == "Панельге кірді" for x in log) and "secret@x.kz" not in str(log)


def test_major_comments(monkeypatch):
    u = "/api/major/B057/posts"
    assert c.get(u).json()["total"] == 0 and c.get("/api/major/XXXX/posts").status_code == 404
    assert c.post(u, json={"text": "x"}).status_code == 401  # тек кірген қолданушы жазады
    h = login(monkeypatch, name="Әлия")
    r = c.post(u, json={"text": "жалақысы қандай?"}, headers=h).json()
    p = r["posts"][0]
    assert p["mine"] and p["author"] == "Әлия" and "secret@x.kz" not in str(r)
    r = c.post(u, json={"text": "жауап", "parent_id": p["id"]}, headers=h).json()
    assert r["total"] == 1 and r["posts"][0]["replies"][0]["text"] == "жауап"
    assert c.get(u).json()["posts"][0]["mine"] is False
    assert all(x["id"] != p["id"] for x in c.get("/api/uni/001/posts").json()["posts"])
    a = admin_client()
    assert any(x["uni_code"] == "B057" for x in a.get("/api/admin/posts").json()["uni"])
    assert c.delete(f"{u}/{p['id']}").status_code == 401
    assert c.delete(f"{u}/{p['id']}", headers=h).json()["total"] == 0  # жауабымен бірге өшеді
