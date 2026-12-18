# BilimIzde-ні Қазақстандағы VPS-ке көшіру (bilimizde.kz)

Нәтижесінде сайт `https://bilimizde.kz` мекенжайында, Қазақстандағы серверде жұмыс істейді. Деректер қоры (PostgreSQL) да сол серверде болады, сондықтан Neon керек емес. Дербес деректер Қазақстанда сақталады, бұл «Дербес деректер және оларды қорғау туралы» Заңының 12-бабына сай.

Render-дегідей, GitHub-қа жіберілген өзгеріс серверге **өзі түседі** (5 минут ішінде).

---

## 0. Не керек
- **Домен:** `bilimizde.kz` (hoster.kz).
- **VPS:** hoster.kz → «Облако» немесе «Серверы». «Хостинг» бөлімі емес, ол PHP сайттарға арналған.
  - 1–2 vCPU, **2 ГБ RAM**, 20–40 ГБ SSD
  - Жүйе: **Ubuntu 24.04**
  - Сатып алған соң провайдер **IP мекенжай** мен **root құпиясөзін** береді. Құпиясөзді ешкімге жіберме.

## 1. Доменді серверге бағыттау (DNS)
hoster.kz → Домендер → `bilimizde.kz` → DNS жазбалары. Мына екі жазбаны қос:

| Түрі | Аты (Host) | Мәні |
|---|---|---|
| A | `@` | VPS-тің IP мекенжайы |
| A | `www` | VPS-тің IP мекенжайы |

Жаңа жазба 10 минуттан бірнеше сағатқа дейін тарайды. Тексеру үшін Windows PowerShell-де:

```powershell
nslookup bilimizde.kz
```

## 2. Серверге кіру
Windows PowerShell-ді аш (бағдарлама орнатудың қажеті жоқ):

```powershell
ssh root@IP_МЕКЕНЖАЙ
```

Алғаш кіргенде `yes` деп жаз, сосын провайдер берген құпиясөзді енгіз. Құпиясөз терілгенде экранда көрінбейді, бұл қалыпты жағдай.

## 3. Бір командамен баптау
Серверде мына екі жолды іске қос:

```bash
curl -fsSL https://raw.githubusercontent.com/Sultanbek707/BilimIzde/main/deploy/setup.sh -o setup.sh
sudo bash setup.sh bilimizde.kz
```

5–10 минут жұмыс істейді. Скрипт мыналарды жасайды:
- жүйені жаңартады, файрвол мен шабуылдан қорғауды қосады;
- PostgreSQL орнатып, кездейсоқ құпиясөз жасайды;
- сайтты іске қосады;
- 1-қадамдағы DNS тараған болса, тегін HTTPS сертификатын алады (Let's Encrypt).

Скриптті іске қосу арқылы Let's Encrypt шарттарын қабылдайсың: https://letsencrypt.org/repository/

DNS әлі таралмаған болса, скрипт соны айтады. 10–30 минут күтіп, `sudo bash setup.sh bilimizde.kz` командасын **қайта** іске қос. Скрипт бұрын жасалғанды бұзбайды.

## 4. Құпия баптауларды қою
Render-дегі құпия мәндерді (админ логині, Firebase, Telegram, AI кілті) серверге көшіру керек:

1. Render → **bilimizde** → **Environment** бетін аш.
2. Серверде баптаулар файлын аш:
   ```bash
   sudo nano /etc/bilimizde/env
   ```
3. Бос тұрған жолдарға Render-дегі мәндерді қой. Бұл жолдар: `BZ_ADMIN_USER`, `BZ_ADMIN_PASSWORD_HASH`, `BZ_ADMIN_DEVICES`, `FIREBASE_PROJECT_ID`, `FIREBASE_WEB_CONFIG`, `TELEGRAM_BOT_TOKEN`, `TELEGRAM_WEBHOOK_SECRET`, `ANTHROPIC_API_KEY`.
   - `FIREBASE_WEB_CONFIG` ішінде тырнақша бар, сондықтан оны жалқы тырнақшаға ал: `FIREBASE_WEB_CONFIG='{"apiKey":"...",...}'`
   - `DATABASE_URL` пен `BZ_SITE_URL` жолдарына **тиіспе**, оларды скрипт өзі толтырды.
4. Сақтау: `Ctrl+O`, `Enter`, `Ctrl+X`. Сосын сайтты қайта қос:
   ```bash
   sudo systemctl restart bilimizde
   ```

Бұл мәндерді ешкімге жіберме, чатқа да жазба.

## 5. Сыртқы қызметтерді жаңа доменге ауыстыру
- **Firebase** (Google арқылы кіру): Firebase Console → Authentication → Settings → **Authorized domains** → `bilimizde.kz` қос. Мұны жасамасаң, жаңа доменде кіру жұмыс істемейді.
- **Telegram-бот:** webhook-ты жаңа мекенжайға ауыстыр. Браузерде мына сілтемені бір рет аш (TOKEN мен SECRET — өз мәндерің):
  `https://api.telegram.org/botTOKEN/setWebhook?url=https://bilimizde.kz/api/telegram/SECRET`

## 6. Тексеру
- https://bilimizde.kz сайты ашылуы керек.
- https://bilimizde.kz/api/health бетінде `"db":"postgres"` шығуы керек.
- Google арқылы кіріп көр, жоспарға мамандық сақта, сосын басқа құрылғыдан кіріп тексер.

## 7. Render-ді жаңа сайтқа бағыттау
Ескі сілтемелер (`bilimizde.onrender.com`) жаңа доменге өтуі үшін: Render → **bilimizde** → **Environment** → **Add Environment Variable**:
- Key: `BZ_REDIRECT_TO`
- Value: `https://bilimizde.kz`

**Save, rebuild, and deploy** бас. Осыдан кейін Render-ге кірген әр адам `bilimizde.kz`-ке бағытталады. Render-дегі сайтты өшірмей қалдыр: ол тек бағыттағыш болып тұрады.

## 8. Қауіпсіздікті күшейту (ұсынылады)
Құпиясөзбен кіру орнына SSH кілтін қолдан.

1. Өз компьютеріңде, Windows PowerShell-де, кілт жаса. Сұрақтарға `Enter` басып өте бер:
   ```powershell
   ssh-keygen -t ed25519
   ```
2. Ашық кілтті серверге көшір:
   ```powershell
   type $env:USERPROFILE\.ssh\id_ed25519.pub | ssh root@IP_МЕКЕНЖАЙ "mkdir -p ~/.ssh && cat >> ~/.ssh/authorized_keys"
   ```
3. Жаңа терезеде `ssh root@IP_МЕКЕНЖАЙ` командасын теріп көр. Құпиясөз сұрамай кірсе, кілт жұмыс істеп тұр.
4. **Тек кілтпен кіру жұмыс істейтініне көз жеткізген соң** құпиясөзбен кіруді өшір:
   ```bash
   echo "PasswordAuthentication no" | sudo tee /etc/ssh/sshd_config.d/90-bilimizde.conf
   sudo systemctl reload ssh
   ```
   ⚠️ Кілтті жоғалтсаң, серверге тек провайдердің панеліндегі консоль арқылы кіре аласың.

## Пайдалы командалар (серверде)

| Не істейді | Команда |
|---|---|
| Сайт күйі | `systemctl status bilimizde` |
| Журнал (қателер) | `journalctl -u bilimizde -n 100 --no-pager` |
| Қолмен жаңарту | `sudo bash /opt/bilimizde/deploy/update.sh` |
| Соңғы жаңартулар | `journalctl -u bilimizde-update -n 30 --no-pager` |
| Сайтты қайта қосу | `sudo systemctl restart bilimizde` |
| Резервтік көшірмелер | `sudo ls -lh /var/backups/bilimizde` |
| Көшірмені қалпына келтіру | `sudo -u postgres pg_restore --clean --if-exists -d bilimizde /var/backups/bilimizde/db-КҮН.dump` |

## Автоматты түрде не болады
- **Жаңарту:** таймер әр 5 минут сайын GitHub-тағы `main` тармағын тексереді. Жаңа коммит болса, оны орнатып, сайтты қайта қосады. Жаңа нұсқа іске қосылмаса, алдыңғы нұсқаға өзі қайтады және сол коммитті қайта сынамайды.
- **Резервтік көшірме:** деректер қоры күн сайын 03:30-да `/var/backups/bilimizde` бумасына сақталады, 14 күн тұрады. Көшірмелер сол серверде тұрғандықтан, ай сайын біреуін өз компьютеріңе көшіріп алған дұрыс:
  ```powershell
  scp root@IP_МЕКЕНЖАЙ:/var/backups/bilimizde/db-КҮН.dump .
  ```
- **Қауіпсіздік жаңартулары** Ubuntu-да өзі орнатылады.
- **HTTPS сертификаты** әр 90 күн сайын өзі жаңарады (certbot таймері).
