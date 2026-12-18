"""Іздеу жүйелері: сайт атауы екі жазумен, canonical мекенжайлары шынымен ашылады; фон суреттері бар."""
import json
import re
from pathlib import Path

import pytest
from fastapi.testclient import TestClient

from backend.app import main

FRONT = Path(__file__).resolve().parents[2] / "frontend"


@pytest.mark.parametrize("path", ["/", "/index.html", "/u/001", "/m/B057", "/m/b057"])
def test_canonical_opens(monkeypatch, path):
    monkeypatch.setattr(main, "SITE_URL", "https://example.test")
    c = TestClient(main.app)
    html = c.get(path).text
    url = re.search(r'<link rel="canonical" href="https://example\.test([^"]+)"', html).group(1)
    assert c.get(url).status_code == 200


def test_home_has_both_names(monkeypatch):
    monkeypatch.setattr(main, "SITE_URL", "https://example.test")
    html = TestClient(main.app).get("/").text
    ld = json.loads(re.search(r'<script type="application/ld\+json">(.*?)</script>', html).group(1))
    assert "БілімІзде" in html.split("</title>")[0]
    assert ld["url"] == "https://example.test/" and "example.test" in ld["alternateName"] and "БілімІзде" in ld["alternateName"]


def test_no_canonical_without_site_url(monkeypatch):
    monkeypatch.setattr(main, "SITE_URL", "")
    assert 'rel="canonical"' not in TestClient(main.app).get("/").text


def test_background_photos_exist():
    js = (FRONT / "js/app.js").read_text(encoding="utf-8")
    slides = re.findall(r"\['(hs-[a-z]+)'", js)
    pages = re.findall(r":'([a-z-]+)'", re.search(r"const PH=\{majors:.*?\}", js).group(0))
    names = [s + x for s in slides for x in ("", "-m")] + pages
    for f in ("index.html", "css/style.css"):
        names += re.findall(r"img/photos/([a-z0-9-]+)\.webp", (FRONT / f).read_text(encoding="utf-8"))
    assert slides and pages
    assert not [n for n in names if not (FRONT / "img/photos" / f"{n}.webp").exists()]
