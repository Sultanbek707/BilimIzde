#!/usr/bin/env bash
# GitHub-тағы main тармағында жаңа коммит болса: кодты алады, тәуелділіктерді орнатады, сайтты қайта қосады.
# Жаңа нұсқа іске қосылмаса, алдыңғы нұсқаға өзі қайтады. Таймер әр 5 минут сайын іске қосады.
# Қолмен: sudo bash /opt/bilimizde/deploy/update.sh   (--force: жаңа коммит болмаса да қайта қосады)
set -euo pipefail

main() {
  local APP=/opt/bilimizde PIP=/opt/bilimizde/.venv/bin/pip FAILED=/var/lib/bilimizde/failed-commit OLD NEW
  cd "$APP"
  git fetch -q --depth 1 origin main
  OLD=$(git rev-parse HEAD); NEW=$(git rev-parse origin/main)
  if [ "${1:-}" != "--force" ]; then
    [ "$OLD" = "$NEW" ] && exit 0
    # Іске қосылмаған коммитті әр 5 минут сайын қайта сынамаймыз (сайт әр жолы үзіліп қалмасын)
    [ -f "$FAILED" ] && [ "$(cat "$FAILED")" = "$NEW" ] && exit 0
  fi
  echo "Жаңарту: ${OLD:0:7} -> ${NEW:0:7}"
  git reset -q --hard "$NEW"
  "$PIP" install -q -r backend/requirements.txt
  systemctl restart bilimizde
  if healthy; then rm -f "$FAILED"; echo "Дайын: $(git log -1 --format='%h %s')"; exit 0; fi
  mkdir -p "$(dirname "$FAILED")"; echo "$NEW" > "$FAILED"

  echo "Жаңа нұсқа іске қосылмады, ${OLD:0:7} нұсқасына қайтамын" >&2
  git fetch -q --depth 1 origin "$OLD" || true
  git reset -q --hard "$OLD"
  "$PIP" install -q -r backend/requirements.txt
  systemctl restart bilimizde
  healthy || echo "Алдыңғы нұсқа да іске қосылмады: journalctl -u bilimizde -n 50" >&2
  exit 1
}

healthy() {
  for _ in $(seq 1 30); do
    curl -fsS http://127.0.0.1:8000/api/health >/dev/null 2>&1 && return 0
    sleep 1
  done
  return 1
}

# Бүкіл скрипт алдымен толық оқылады: git reset осы файлды ауыстырса да, орындалу бұзылмайды.
main "$@"
