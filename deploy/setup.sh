#!/usr/bin/env bash
# BilimIzde: таза Ubuntu 24.04 VPS-ті бір командамен баптау.
#
#   sudo bash setup.sh bilimizde.kz
#
# Не жасайды: жүйені жаңартады; Python, PostgreSQL, nginx, certbot, файрвол (ufw), fail2ban орнатады;
# сайт кодын GitHub-тан /opt/bilimizde-ге алады; деректер қорын кездейсоқ құпиясөзбен жасайды;
# сайтты systemd қызметі ретінде іске қосады; күнделікті резервтік көшірме мен GitHub-тан
# автоматты жаңартуды (Render сияқты) қосады; домен серверге бағытталған болса, тегін HTTPS алады.
# Қайта іске қосуға болады: бар нәрсені бұзбайды (құпиясөздер мен /etc/bilimizde/env сақталады).
set -euo pipefail

DOMAIN="${1:-}"
REPO="${BZ_REPO:-https://github.com/Sultanbek707/BilimIzde.git}"
APP=/opt/bilimizde
ENV_DIR=/etc/bilimizde
ENV_FILE=$ENV_DIR/env
SVC_USER=bilimizde
DB_NAME=bilimizde
PORT=8000

say() { printf '\n\033[1;32m==> %s\033[0m\n' "$*"; }
warn() { printf '\n\033[1;33m!!  %s\033[0m\n' "$*"; }

[ "$(id -u)" = 0 ] || { echo "Түбір құқығымен іске қос: sudo bash setup.sh <домен>"; exit 1; }
if [ -z "$DOMAIN" ] || ! [[ "$DOMAIN" =~ ^[a-z0-9.-]+\.[a-z]{2,}$ ]]; then
  echo "Домен керек, мысалы: sudo bash setup.sh bilimizde.kz"; exit 1
fi
. /etc/os-release
[ "${ID:-}" = ubuntu ] || warn "Бұл скрипт Ubuntu 24.04 үшін жазылған (табылғаны: ${PRETTY_NAME:-?})"

say "1/9 Жүйені жаңарту және қажетті бағдарламаларды орнату"
export DEBIAN_FRONTEND=noninteractive
apt-get update -q
apt-get -y -q -o Dpkg::Options::=--force-confold upgrade
apt-get -y -q install git curl openssl python3-venv nginx postgresql \
  certbot python3-certbot-nginx ufw fail2ban unattended-upgrades
timedatectl set-timezone Asia/Almaty || true

say "2/9 Қауіпсіздік жаңартуларын автоматты орнату"
cat > /etc/apt/apt.conf.d/20auto-upgrades <<'EOF'
APT::Periodic::Update-Package-Lists "1";
APT::Periodic::Unattended-Upgrade "1";
EOF
systemctl enable --now fail2ban >/dev/null

say "3/9 Файрвол: тек SSH, HTTP және HTTPS ашық"
SSH_PORT=$(sshd -T 2>/dev/null | awk '/^port /{print $2; exit}')
SSH_PORT=${SSH_PORT:-22}
ufw allow "$SSH_PORT/tcp" >/dev/null
ufw allow 'Nginx Full' >/dev/null
ufw --force enable >/dev/null
ufw status | sed 's/^/    /'

say "4/9 Сайт кодын GitHub-тан алу ($APP)"
id -u "$SVC_USER" >/dev/null 2>&1 || useradd --system --home-dir /nonexistent --no-create-home --shell /usr/sbin/nologin "$SVC_USER"
if [ -d "$APP/.git" ]; then
  git -C "$APP" fetch -q --depth 1 origin main
  git -C "$APP" reset -q --hard origin/main
else
  git clone -q --depth 1 --branch main "$REPO" "$APP"
fi
# Код түбір пайдаланушыға тиесілі: сайт бағдарламасы өз кодын өзгерте алмайды
chown -R root:root "$APP"

say "5/9 Python ортасы"
[ -x "$APP/.venv/bin/python" ] || python3 -m venv "$APP/.venv"
"$APP/.venv/bin/pip" install -q --upgrade pip
"$APP/.venv/bin/pip" install -q -r "$APP/backend/requirements.txt"

say "6/9 PostgreSQL деректер қоры"
cd /tmp  # postgres пайдаланушысы /root-қа кіре алмайды
install -d -m 750 -o root -g "$SVC_USER" "$ENV_DIR"
if [ ! -f "$ENV_FILE" ]; then
  DB_PW=$(openssl rand -hex 24)
  if sudo -u postgres psql -tAc "SELECT 1 FROM pg_roles WHERE rolname='$SVC_USER'" | grep -q 1; then
    sudo -u postgres psql -q -v ON_ERROR_STOP=1 -c "ALTER ROLE $SVC_USER WITH LOGIN PASSWORD '$DB_PW'"
  else
    sudo -u postgres psql -q -v ON_ERROR_STOP=1 -c "CREATE ROLE $SVC_USER WITH LOGIN PASSWORD '$DB_PW'"
  fi
  sudo -u postgres psql -tAc "SELECT 1 FROM pg_database WHERE datname='$DB_NAME'" | grep -q 1 \
    || sudo -u postgres createdb -O "$SVC_USER" "$DB_NAME"
  umask 027
  sed -e "s|@DATABASE_URL@|postgresql://$SVC_USER:$DB_PW@127.0.0.1:5432/$DB_NAME|" \
      -e "s|@SITE_URL@|https://$DOMAIN|" "$APP/deploy/env.example" > "$ENV_FILE"
  umask 022
  unset DB_PW
  echo "    Құпиясөз жасалып, $ENV_FILE файлына жазылды (оны ешкімге көрсетпе)."
else
  echo "    $ENV_FILE бар, өзгертілмеді."
fi
chown root:"$SVC_USER" "$ENV_FILE"
chmod 640 "$ENV_FILE"

say "7/9 Сайт қызметі (systemd)"
install -m 644 "$APP/deploy/bilimizde.service" /etc/systemd/system/bilimizde.service
install -m 644 "$APP/deploy/bilimizde-update.service" /etc/systemd/system/bilimizde-update.service
install -m 644 "$APP/deploy/bilimizde-update.timer" /etc/systemd/system/bilimizde-update.timer
install -m 644 "$APP/deploy/bilimizde-backup.service" /etc/systemd/system/bilimizde-backup.service
install -m 644 "$APP/deploy/bilimizde-backup.timer" /etc/systemd/system/bilimizde-backup.timer
install -d -m 700 -o postgres -g postgres /var/backups/bilimizde
systemctl daemon-reload
systemctl enable -q bilimizde bilimizde-update.timer bilimizde-backup.timer
systemctl restart bilimizde
systemctl start bilimizde-update.timer bilimizde-backup.timer
ok=""
for _ in $(seq 1 30); do
  if curl -fsS "http://127.0.0.1:$PORT/api/health" >/dev/null 2>&1; then ok=1; break; fi
  sleep 1
done
if [ -n "$ok" ]; then
  echo "    Сайт жұмыс істеп тұр: $(curl -fsS "http://127.0.0.1:$PORT/api/health")"
else
  warn "Сайт іске қосылмады. Себебін көру: journalctl -u bilimizde -n 50 --no-pager"
  exit 1
fi

say "8/9 nginx (веб-сервер)"
sed "s|@DOMAIN@|$DOMAIN|g; s|@PORT@|$PORT|g" "$APP/deploy/nginx.conf" > /etc/nginx/sites-available/bilimizde
ln -sf /etc/nginx/sites-available/bilimizde /etc/nginx/sites-enabled/bilimizde
rm -f /etc/nginx/sites-enabled/default
nginx -t -q
systemctl reload nginx

say "9/9 HTTPS сертификаты (Let's Encrypt, тегін)"
DNS_IP=$(getent ahostsv4 "$DOMAIN" | awk 'NR==1{print $1}' || true)
WWW_IP=$(getent ahostsv4 "www.$DOMAIN" | awk 'NR==1{print $1}' || true)
# Сервердің сыртқы IP-і: алдымен өз желі карталарынан, табылмаса сыртқы сервистен
MY_IP=""
for ip in $(hostname -I 2>/dev/null); do [ "$ip" = "$DNS_IP" ] && MY_IP=$ip; done
[ -n "$MY_IP" ] || MY_IP=$(curl -4 -fsS --max-time 10 https://api.ipify.org || true)
if [ -d "/etc/letsencrypt/live/$DOMAIN" ]; then
  certbot --nginx -n --reinstall --redirect -d "$DOMAIN" $( [ "$WWW_IP" = "$MY_IP" ] && echo "-d www.$DOMAIN" ) >/dev/null
  echo "    Сертификат бар, nginx-ке қайта орнатылды."
elif [ -n "$MY_IP" ] && [ "$DNS_IP" = "$MY_IP" ]; then
  CERT_ARGS=(-d "$DOMAIN")
  [ "$WWW_IP" = "$MY_IP" ] && CERT_ARGS+=(-d "www.$DOMAIN")
  if [ -n "${BZ_CERT_EMAIL:-}" ]; then MAIL=(-m "$BZ_CERT_EMAIL"); else MAIL=(--register-unsafely-without-email); fi
  certbot --nginx -n --agree-tos --redirect "${MAIL[@]}" "${CERT_ARGS[@]}"
else
  warn "$DOMAIN әлі бұл серверге бағытталмаған (DNS: ${DNS_IP:-жоқ}, сервер: ${MY_IP:-?})."
  echo "    Домен баптауында A жазбасын $MY_IP етіп қойып, 10–30 минуттан кейін скриптті қайта іске қос:"
  echo "    sudo bash $APP/deploy/setup.sh $DOMAIN"
fi

say "Дайын"
cat <<EOF
    Сайт:            https://$DOMAIN  (HTTPS алынғанша: http://$MY_IP)
    Баптаулар файлы: $ENV_FILE  (өзгерткен соң: sudo systemctl restart bilimizde)
    Журнал:          journalctl -u bilimizde -f
    Жаңарту:         GitHub-қа жіберілген өзгеріс 5 минут ішінде өзі түседі
                     (қолмен: sudo bash $APP/deploy/update.sh)
    Резерв көшірме:  күн сайын 03:30, /var/backups/bilimizde (14 күн сақталады)
EOF
