#!/usr/bin/env bash
# Деректер қорының күнделікті көшірмесі: /var/backups/bilimizde/db-КҮН.dump, 14 күн сақталады.
# Қалпына келтіру: sudo -u postgres pg_restore --clean --if-exists -d bilimizde /var/backups/bilimizde/db-КҮН.dump
set -euo pipefail
DIR=/var/backups/bilimizde
install -d -m 700 -o postgres -g postgres "$DIR"
F="$DIR/db-$(date +%F).dump"
cd /tmp
sudo -u postgres pg_dump -Fc bilimizde > "$F.tmp"
mv "$F.tmp" "$F"
chown postgres:postgres "$F"; chmod 600 "$F"
find "$DIR" -name 'db-*.dump' -mtime +14 -delete
echo "Көшірме: $F ($(du -h "$F" | cut -f1))"
