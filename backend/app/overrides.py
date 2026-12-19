"""Басқару панелінен енгізілген өзгерістер.

Негізгі дерек JSON файлдарда (репозиторийде) тұрады. Панельдегі түзету базада (uni_overrides) бөлек сақталып,
сайт іске қосылғанда және әр сақтаған сайын сол деректің үстіне қойылады. «Бастапқыға қайтару» түзетуді өшіреді.
"""
from __future__ import annotations

import copy
import datetime as dt
import json
import logging

from . import db

log = logging.getLogger("bilimizde")
FIELDS = ("fee", "dorm", "military")
LOG_KEEP = 500
_base: dict[str, dict] = {}


def now() -> str:
    return dt.datetime.now(dt.timezone.utc).isoformat(timespec="seconds")


def saved() -> dict[str, dict]:
    out = {}
    for r in db.query("SELECT code, data, updated_at FROM uni_overrides"):
        try:
            d = json.loads(r["data"])
        except ValueError:
            continue
        if isinstance(d, dict):
            out[r["code"]] = {"data": {k: d[k] for k in FIELDS if k in d}, "updated_at": r["updated_at"]}
    return out


def apply(unis: list[dict], extra: dict, fee_text, only: str | None = None) -> None:
    """Жүктелген деректі бастапқы күйіне келтіріп, үстіне панельдегі түзетулерді қояды."""
    rows = saved()
    for u in unis:
        code = u["code"]
        if only and code != only:
            continue
        ex = extra.setdefault(code, {})
        b = _base.setdefault(code, {"fee": copy.deepcopy(u.get("fee")),
                                    "extra": {k: ex[k] for k in ("dorm", "dorm_src", "military", "military_src") if k in ex}})
        fee = copy.deepcopy(b["fee"])
        for k in ("dorm", "dorm_src", "military", "military_src"):
            ex.pop(k, None)
        ex.update(b["extra"])
        d = rows.get(code, {}).get("data", {})
        if "fee" in d:
            fee = d["fee"]
        for k in ("dorm", "military"):
            if k in d:
                ex.pop(k, None)
                ex.pop(k + "_src", None)
                if d[k]:  # {"src": ...} — бар; None — расталмады
                    ex[k], ex[k + "_src"] = True, d[k]["src"]
        u.pop("fee", None)
        if fee:
            u["fee"] = fee
        u["tuition"] = fee_text(fee)


def save(code: str, changes: dict) -> None:
    d = {**saved().get(code, {}).get("data", {}), **changes}
    db.execute("INSERT INTO uni_overrides (code, data, updated_at) VALUES (?, ?, ?) "
               "ON CONFLICT (code) DO UPDATE SET data = excluded.data, updated_at = excluded.updated_at",
               (code, json.dumps(d, ensure_ascii=False), now()))


def reset(code: str) -> None:
    db.execute("DELETE FROM uni_overrides WHERE code = ?", (code,))


# --- Сайттағы хабарландыру ---

def notice_saved() -> dict | None:
    r = db.one("SELECT data FROM settings WHERE name = 'notice'")
    try:
        return json.loads(r["data"]) if r else None
    except ValueError:
        return None


def notice_save(d: dict | None) -> None:
    if d is None:
        db.execute("DELETE FROM settings WHERE name = 'notice'")
        return
    db.execute("INSERT INTO settings (name, data) VALUES ('notice', ?) ON CONFLICT (name) DO UPDATE SET data = excluded.data",
               (json.dumps(d, ensure_ascii=False),))


def notice_active(today: str) -> dict | None:
    d = notice_saved()
    return d if d and d.get("until", "") >= today else None


# --- Әрекеттер журналы (дербес дерек жазылмайды) ---

def record(action: str, detail: str = "") -> None:
    try:
        new = db.execute("INSERT INTO admin_log (at, action, detail) VALUES (?, ?, ?) RETURNING id", (now(), action, detail[:200]))
        if new:
            db.execute("DELETE FROM admin_log WHERE id <= ?", (new - LOG_KEEP,))
    except Exception:  # журнал жазылмаса да, әрекеттің өзі тоқтамасын
        log.exception("admin_log")
