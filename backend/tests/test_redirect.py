"""BZ_REDIRECT_TO: ескі мекенжай (Render) жаңа доменге 301-бен бағыттайды, /api/health бағытталмайды."""
from fastapi.testclient import TestClient

from backend.app import main


def test_redirect_when_moved(monkeypatch):
    monkeypatch.setattr(main, "REDIRECT_TO", "https://bilimizde.kz")
    c = TestClient(main.app)
    r = c.get("/m/B057?x=1", follow_redirects=False)
    assert r.status_code == 301
    assert r.headers["location"] == "https://bilimizde.kz/m/B057?x=1"
    assert c.get("/api/health").status_code == 200


def test_no_redirect_by_default():
    assert main.REDIRECT_TO == ""
    assert TestClient(main.app).get("/api/health", follow_redirects=False).status_code == 200
