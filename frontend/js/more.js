/* BilimIzde — қосымша бет: ҰБТ (ресми ақпарат).
   Мәтіндер үш тілде осы файлда (kk / ru / en).  */
(() => {
const L = () => window.BZ_LANG || 'kk';
const t3 = (kk, ru, en) => ({ kk, ru, en }[L()] || kk);
const e3 = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const nm = o => o[L()] || o.kk;
const fmt = n => Number(n).toLocaleString('ru-RU').replace(/,/g, ' ');
const src = (u, l) => `<a class="src" href="${u}" target="_blank" rel="noopener noreferrer">${l || t3('дереккөз', 'источник', 'source')} ↗</a>`;

/* ===== ҰБТ (Ұлттық бірыңғай тестілеу) — тек ресми ақпарат және ресми сайттағы сынақ ===== */
const SUBJ = { m: ['Математикалық сауаттылық', 'Математическая грамотность', 'Mathematical literacy'], r: ['Оқу сауаттылығы', 'Грамотность чтения', 'Reading literacy'], h: ['Қазақстан тарихы', 'История Казахстана', 'History of Kazakhstan'] };
const li = () => ({ kk: 0, ru: 1, en: 2 }[L()] || 0);
const pick = x => Array.isArray(x) ? x[li()] : x;

window.BZ_UNT = el => {
  el.innerHTML = `
  <h4 class="dsec">${t3('ҰБТ құрылымы (2026)', 'Структура ЕНТ (2026)', 'UNT structure (2026)')}</h4>
  <table class="xt">
   <tr><th>${t3('Пән', 'Предмет', 'Subject')}</th><th>${t3('Тапсырма', 'Заданий', 'Tasks')}</th><th>${t3('Шекті балл', 'Порог', 'Minimum')}</th></tr>
   <tr><td>${pick(SUBJ.h)}</td><td>20</td><td>5</td></tr>
   <tr><td>${pick(SUBJ.r)}</td><td>10</td><td>3</td></tr>
   <tr><td>${pick(SUBJ.m)}</td><td>10</td><td>3</td></tr>
   <tr><td>${t3('Бейіндік пән 1', 'Профильный предмет 1', 'Profile subject 1')}</td><td>40 (50 ${t3('балл', 'баллов', 'points')})</td><td>5</td></tr>
   <tr><td>${t3('Бейіндік пән 2', 'Профильный предмет 2', 'Profile subject 2')}</td><td>40 (50 ${t3('балл', 'баллов', 'points')})</td><td>5</td></tr>
  </table>
  <p class="note">${t3('Барлығы 120 тапсырма, ең жоғары балл — 140, уақыты — 240 минут. 2026 жылы негізгі ҰБТ 10 мамыр – 10 шілде аралығында өтті, оны екі рет тапсыруға болады.', 'Всего 120 заданий, максимум — 140 баллов, время — 240 минут. В 2026 году основное ЕНТ прошло с 10 мая по 10 июля, его можно сдавать дважды.', '120 tasks in total, maximum 140 points, 240 minutes. In 2026 the main UNT ran from May 10 to July 10 and could be taken twice.')} ${src('https://www.gov.kz/memleket/entities/sci/press/news/details/1259037?lang=kk')} ${src('https://informburo.kz/kaz/newskaz/ulttyq-testileu-ortalygy-ubt-ga-daiyndaluga-arnalgan-test-mazmunyn-zanartty')}</p>
  <p class="note">${t3('Бейіндік пәндер жұбы мамандық тобына байланысты. Ресми тізім — ҰБТ өткізу қағидаларының 1-қосымшасы.', 'Пара профильных предметов зависит от группы образовательных программ. Официальный перечень — приложение 1 к Правилам проведения ЕНТ.', 'The pair of profile subjects depends on the programme group. The official list is annex 1 to the UNT rules.')} ${src('https://adilet.zan.kz/rus/docs/V1700015173', 'adilet.zan.kz')} · <a href="#/majors">${t3('Мамандықтар мен пәндер →', 'Специальности и предметы →', 'Majors and subjects →')}</a></p>
  <h4 class="dsec">${t3('Сынақ тестін тек ресми сайттан тапсырыңыз', 'Пробный тест — только на официальном сайте', 'Take practice tests only on the official site')}</h4>
  <p class="note">${t3('BilimIzde өз сұрақтарын бермейді: сынақ тестін Ұлттық тестілеу орталығының (ҰТО) ресми сайтында тапсырыңыз — сұрақтар нағыз ҰБТ форматында.', 'BilimIzde не даёт собственных вопросов: пробный тест сдавайте на официальном сайте Национального центра тестирования (НЦТ) — задания в настоящем формате ЕНТ.', 'BilimIzde does not offer its own questions: take the practice test on the official National Testing Center (NTC) site — tasks follow the real UNT format.')}</p>
  <div class="dgrid"><a class="dbox" href="https://prob-ent.testcenter.kz" target="_blank" rel="noopener noreferrer"><span>prob-ent.testcenter.kz · ${t3('ҰТО', 'НЦТ', 'NTC')}</span><b>${t3('Тегін ресми сынақ ↗', 'Бесплатный официальный пробный тест ↗', 'Free official practice test ↗')}</b></a>
  <a class="dbox" href="https://app.testcenter.kz" target="_blank" rel="noopener noreferrer"><span>app.testcenter.kz · ${t3('ҰТО', 'НЦТ', 'NTC')}</span><b>${t3('Ресми платформа (ақылы сынақ) ↗', 'Официальная платформа (платный пробный) ↗', 'Official platform (paid practice) ↗')}</b></a>
  <a class="dbox" href="https://testcenter.kz" target="_blank" rel="noopener noreferrer"><span>testcenter.kz</span><b>${t3('ҰТО ресми сайты: тіркелу, мерзімдер, нәтижелер ↗', 'Официальный сайт НЦТ: регистрация, сроки, результаты ↗', 'Official NTC site: registration, dates, results ↗')}</b></a></div>`;
};
})();
