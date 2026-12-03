"""Іске қосу: pip install -r backend/requirements-dev.txt, содан кейін: python -m pytest backend/tests"""
import json
import os
import tempfile
from pathlib import Path

os.environ["BZ_DB_PATH"] = str(Path(tempfile.mkdtemp()) / "test.db")
os.environ.pop("DATABASE_URL", None)

import pytest
from fastapi.testclient import TestClient

from backend.app import auth, main, news, telegram_bot

c = TestClient(main.app)
KEY = {"X-Admin-Key": "test-key"}


@pytest.fixture(autouse=True)
def clean(monkeypatch):
    main._RATE.clear()
    monkeypatch.setattr(main, "ADMIN_KEY", "test-key")
    monkeypatch.setattr(auth, "ENABLED", False)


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
    assert c.get("/api/admin/posts").status_code == 403
    assert c.delete(f"/api/admin/posts/uni/{p['id']}", headers={"X-Admin-Key": "wrong"}).status_code == 403
    assert len(c.get("/api/admin/posts", headers=KEY).json()["uni"]) == 2
    assert c.delete(f"/api/admin/posts/uni/{p['id']}", headers=KEY).status_code == 204
    assert c.get("/api/admin/posts", headers=KEY).json()["uni"] == []


def test_admin_key_not_accepted_in_url_and_bruteforce_limited():
    assert c.get("/api/admin/stats?key=test-key").status_code == 403
    assert c.get("/api/admin/stats", headers=KEY).status_code == 200
    assert [c.get("/api/admin/stats").status_code for _ in range(25)][-1] == 429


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
