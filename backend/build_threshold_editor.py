"""Shekti-ball-ozgertu.html ішіндегі ЖОО мен мамандық тізімін сайт деректерінен жаңартады.

Іске қосу: python backend/build_threshold_editor.py
ЖОО қосылса немесе мамандық тізімі өзгерсе, қайта іске қосу керек (тест ескіргенін ескертеді).
"""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PAGE = ROOT / "Shekti-ball-ozgertu.html"
DATA = ROOT / "backend" / "app" / "data"


def load(name):
    return json.loads((DATA / f"{name}.json").read_text(encoding="utf-8"))


def site_data() -> dict:
    ux, sites = load("university_extra")["universities"], load("sites")
    return {
        "unis": [{"c": u["code"], "n": u["name"], "p": ux.get(u["code"], {}).get("programs", []), "s": sites.get(u["code"], "")}
                 for u in load("universities")],
        "maj": {m["code"]: [m["name"], int(m["grantScore"])] for m in load("majors")},
    }


def split(html: str):
    i = html.index("const D=") + len("const D=")
    d, n = json.JSONDecoder().raw_decode(html[i:])
    return html[:i], d, html[i + n:]


if __name__ == "__main__":
    a, _, b = split(PAGE.read_text(encoding="utf-8"))
    PAGE.write_text(a + json.dumps(site_data(), ensure_ascii=False, separators=(",", ":")) + b, encoding="utf-8", newline="\n")
