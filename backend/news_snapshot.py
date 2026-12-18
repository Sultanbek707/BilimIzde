"""Жаңалықтарды жинап, файлға жазады (.github/workflows/news.yml осыны іске қосады).

python backend/news_snapshot.py news.json            — арналар + бұрынғы тізім
python backend/news_snapshot.py backend/app/data/news_seed.json --archive   — 24.kz мұрағатынан соңғы айды да алады
"""
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent / "app"))
import news  # noqa: E402

if __name__ == "__main__":
    out = Path(sys.argv[1])
    if "--archive" in sys.argv:
        news.FEEDS += [("24kz", f"https://24.kz/ru/news/social?format=feed&start={n}") for n in range(100, 1000, 100)]
    news._refresh()
    items = [{k: x[k] for k in ("title", "link", "source", "ts")} for x in news._cache["items"]]
    if not items:
        sys.exit("Жаңалық жиналмады, файл өзгертілмеді")
    out.write_text(json.dumps({"items": items}, ensure_ascii=False, indent=0) + "\n", encoding="utf-8", newline="\n")
    print(len(items), news._cache["status"])
