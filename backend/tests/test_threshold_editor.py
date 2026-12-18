"""Шекті балл құралы: ішіндегі ЖОО/мамандық тізімі сайттағымен бірдей болуы керек."""
from backend import build_threshold_editor as ed


def test_editor_lists_match_site():
    _, d, _ = ed.split(ed.PAGE.read_text(encoding="utf-8"))
    assert d == ed.site_data(), "Жаңарту: python backend/build_threshold_editor.py"
