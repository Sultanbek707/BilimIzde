/* BilimIzde — «Сайт туралы» және «Өткен жылдардың грант нәтижелері» беттері.
   Деректер тек сайттың өз базасынан: majors, universities, GC (2025), G26 (2026), GY, PS, MU. */
(function () {
  const L = () => ({ kk: 0, ru: 1, en: 2 }[window.BZ_LANG || 'kk'] || 0);
  const t3 = (kk, ru, en) => [kk, ru, en][L()];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmt = n => (n == null || n === '' ? '—' : Number(n).toLocaleString('ru-RU'));
  const nm = m => esc(m.name);
  const uniName = c => { const u = (window.universities || []).find(x => x.code === c); return u ? u.name : t3('ЖОО коды ', 'Вуз, код ', 'University code ') + c; };
  const uniCity = c => { const u = (window.universities || []).find(x => x.code === c); return u ? u.city : ''; };

  /* ===== Сайт туралы ===== */
  window.BZ_ABOUT = e => {
    const U = window.universities || [], M = window.majors || [], F = window.FOREIGN || [];
    const feat = [
      ['#/calc', t3('Грант есептегіш', 'Расчёт гранта', 'Grant calculator'), t3('Балың бойынша қай мамандыққа мүмкіндігің бар екенін көрсетеді.', 'Показывает, на какие специальности хватает баллов.', 'Shows which majors your score can reach.')],
      ['#/majors', t3('Мамандықтар', 'Специальности', 'Majors'), t3(`${M.length} мамандық тобы: пәндер, шектік балл, грант саны.`, `${M.length} групп программ: предметы, пороговый балл, гранты.`, `${M.length} program groups: subjects, thresholds, grants.`)],
      ['#/universities', t3('Университеттер', 'Университеты', 'Universities'), t3(`${U.length} ЖОО: мамандықтары, жатақхана, рейтинг, пікірлер.`, `${U.length} вузов: программы, общежитие, рейтинг, отзывы.`, `${U.length} universities: programs, dorms, rankings, reviews.`)],
      ['#/results', t3('Өткен жылдар', 'Прошлые годы', 'Past years'), t3('Грант саны мен өту балдарын өзің талдайтын кесте.', 'Таблица для самостоятельного анализа грантов и баллов.', 'A table to analyse past grants and scores yourself.')],
      ['#/abroad', t3('Шетелдік ЖОО', 'Зарубежные вузы', 'Study abroad'), t3(`${F.length} университет: оқу ақысы, талаптар, мерзімдер.`, `${F.length} вузов: стоимость, требования, сроки.`, `${F.length} universities: fees, requirements, deadlines.`)],
      ['#/ai', t3('AI кеңесші', 'AI-советник', 'AI advisor'), t3('Сайттағы деректер бойынша сұрағыңа жауап береді.', 'Отвечает на вопросы по данным сайта.', 'Answers questions using the site’s data.')],
    ];
    const src = [
      [t3('Мамандықтар, пәндер, шектік балл', 'Специальности, предметы, пороговый балл', 'Majors, subjects, thresholds'), 'testcenter.kz, gov.kz', 'https://www.testcenter.kz'],
      [t3('2023–2026 жылғы грант саны', 'Число грантов 2023–2026', '2023–2026 grant counts'), t3('ҒЖБМ бұйрықтары: №303 (2023), №589 (2024, 2025), №340 (2026)', 'Приказы МНВО: №303 (2023), №589 (2024, 2025), №340 (2026)', 'Ministry orders: No. 303 (2023), No. 589 (2024, 2025), No. 340 (2026)'), 'https://adilet.zan.kz/rus/docs/G26HN000340'],
      [t3('Университеттер және мамандықтары', 'Вузы и их программы', 'Universities and programs'), t3('ЕПВО тізілімі, ЖОО ресми сайттары', 'Реестр ЕПВО, сайты вузов', 'EPVO registry, university websites'), 'https://epvo.kz'],
      [t3('Оқу ақысы', 'Стоимость обучения', 'Tuition fees'), t3('ЖОО-ның өз ресми сайтындағы прейскурант (әр бетте сілтеме мен оқу жылы); табылмаса — «Расталмады»', 'Прейскурант на официальном сайте вуза (ссылка и учебный год на каждой странице); если не найден — «Не подтверждено»', 'Price list on the university’s own website (link and academic year on each page); if not found, “Not confirmed”'), ''],
      [t3('Жатақхана және әскери кафедра', 'Общежитие и военная кафедра', 'Dorms and military department'), t3('ЖОО ресми сайттары (әр бетте сілтеме)', 'Сайты вузов (ссылка на каждой странице)', 'University websites (link on each page)'), ''],
      [t3('QS рейтингі', 'Рейтинг QS', 'QS rankings'), 'topuniversities.com', 'https://www.topuniversities.com'],
      [t3('Салалар бойынша жалақы', 'Зарплаты по отраслям', 'Salaries by sector'), 'stat.gov.kz', 'https://stat.gov.kz'],
      [t3('2026 жылғы өту балдары (Max/Min, ЖОО бойынша)', 'Проходные баллы 2026 (Max/Min, по вузам)', '2026 passing scores (max/min, by university)'), t3('ҒЖБМ: 2026-2027 оқу жылына арналған грант иегерлерінің тізімі', 'МНВО: список обладателей грантов на 2026-2027 уч. год', 'Ministry list of 2026-2027 grant holders'), 'https://www.gov.kz/memleket/entities/sci/press/news/details/1268738'],
      [t3('Шетелдік университеттер', 'Зарубежные вузы', 'Foreign universities'), t3('Университеттердің ресми сайттары', 'Официальные сайты вузов', 'Official university websites'), ''],
    ];
    const ico = { '#/calc': '<rect x="5" y="3" width="14" height="18" rx="2.5"/><path d="M8.5 7h7M8.5 11h.01M12 11h.01M15.5 11h.01M8.5 14.5h.01M12 14.5h.01M15.5 14.5v3"/>', '#/majors': '<rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/>', '#/universities': '<path d="M3 9.5 12 4l9 5.5"/><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20.5h18"/>', '#/results': '<path d="M4 20h16"/><path d="M7 16v-5M12 16V6M17 16v-8"/>', '#/abroad': '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.6 2.4 3.8 5.2 3.8 8.5s-1.2 6.1-3.8 8.5c-2.6-2.4-3.8-5.2-3.8-8.5S9.4 5.9 12 3.5z"/>', '#/ai': '<path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"/>' };
    e.innerHTML = `<div class="ab2">
      <div class="ab-lead"><p>${t3('БілімІзде (BilimIzde) — Қазақстандағы ЖОО, мамандықтар және ҰБТ гранттары туралы ақпаратты бір жерге жинайтын тәуелсіз ақпараттық портал. Мақсаты — талапкер мен ата-ана мамандықты, университетті және грант мүмкіндігін бір сайттан, түсінікті түрде көре алуы.', 'BilimIzde (БілімІзде) собирает в одном месте информацию о вузах Казахстана, специальностях и грантах ЕНТ, чтобы абитуриент и родители могли понятно сравнить специальности, вузы и шансы на грант.', 'BilimIzde (БілімІзде) brings together information on Kazakhstan’s universities, majors and UNT grants, so applicants and parents can compare majors, universities and grant chances in one clear place.')}</p>
        <div class="ab-st"><div><b>${U.length}</b><span>${t3('Қазақстан ЖОО-сы', 'вузов Казахстана', 'KZ universities')}</span></div><div><b>${M.length}</b><span>${t3('мамандық тобы', 'групп программ', 'program groups')}</span></div><div><b>${F.length}</b><span>${t3('шетелдік ЖОО', 'зарубежных вузов', 'foreign universities')}</span></div><div><b>3</b><span>${t3('тіл: қаз, орыс, ағыл', 'языка: каз, рус, англ', 'languages')}</span></div></div></div>
      <h3 class="ab-h">${t3('Сайтта не бар', 'Что есть на сайте', 'What’s inside')}</h3>
      <div class="ab-f">${feat.map(([h, t, d]) => `<a class="ab-c" href="${h}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ico[h]}</svg><b>${t}</b><span>${d}</span></a>`).join('')}</div>
      <h3 class="ab-h">${t3('Деректер қайдан алынады', 'Откуда данные', 'Where the data comes from')}</h3>
      <div class="ab-tw"><table class="ab-t"><thead><tr><th>${t3('Дерек', 'Данные', 'Data')}</th><th>${t3('Дереккөз', 'Источник', 'Source')}</th></tr></thead><tbody>${src.map(([a, b, u]) => `<tr><td>${a}</td><td>${u ? `<a href="${u}" target="_blank" rel="noopener">${b}</a>` : b}</td></tr>`).join('')}</tbody></table></div>
      <div class="ab-n"><b>${t3('Маңызды', 'Важно', 'Important')}</b><p>${t3('Сайттағы мәліметтер анықтамалық сипатта. Құжат тапсырар алдында шарттарды, мерзімдерді және балдарды testcenter.kz, egov.kz және университеттің ресми сайтынан тексеріңіз. Нақты дерек табылмаған жерде «Белгісіз» немесе «—» деп жазылады.', 'Данные носят справочный характер. Перед подачей документов проверьте условия, сроки и баллы на testcenter.kz, egov.kz и сайте вуза. Где данных нет, стоит «Неизвестно» или «—».', 'Information is for reference. Before applying, check conditions, deadlines and scores on testcenter.kz, egov.kz and the university’s website. Missing data is marked “Unknown” or “—”.')}</p></div>
      <div class="ab-fb"><div><b>${t3('Қате таптыңыз ба?', 'Нашли ошибку?', 'Found a mistake?')}</b><span>${t3('Университет бетінде пікір қалдырыңыз немесе жиі қойылатын сұрақтарды қараңыз.', 'Оставьте отзыв на странице вуза или загляните в вопросы и ответы.', 'Leave a comment on a university page or check the FAQ.')}</span></div><a class="btn" href="#/faq">${t3('Сұрақ-жауап', 'Вопросы и ответы', 'FAQ')}</a></div>
      <p class="ab-cp">© 2026 BilimIzde</p></div>`;
  };

  /* ===== Өткен жылдардың грант нәтижелері ===== */
  const ST = { q: '', field: '', sort: 'g26', dir: -1, score: '', sel: '' };
  try { Object.assign(ST, JSON.parse(localStorage.getItem('bz-res') || '{}')); } catch (e) {}
  const save = () => { try { localStorage.setItem('bz-res', JSON.stringify({ field: ST.field, score: ST.score, sort: ST.sort, dir: ST.dir })); } catch (e) {} };
  const g25 = c => ((window.GC || {})[c] || [])[0];
  const g26 = c => ((window.G26 || {})[c] || [])[1];
  const g24 = c => (((window.GY || {})[c] || {})[2024] || [])[0];
  const pmin = c => { const g = ((window.PS || {})[c] || {}).gen || {}; const y = Object.keys(g).map(Number).sort((a, b) => b - a)[0]; return y ? { y, max: g[y][0], min: g[y][1] } : null; };
  const rows = () => (window.majors || []).map(m => {
    const a = g25(m.code), b = g26(m.code), p = pmin(m.code);
    return { m, c: m.code, thr: parseInt(m.grantScore) || null, g24: g24(m.code), g25: a, g26: b, d: a && b ? Math.round((b - a) / a * 100) : null, min: p ? p.min : null, max: p ? p.max : null, py: p ? p.y : null, mu: !!((window.MU || {})[m.code]) };
  });

  window.BZ_RESULTS = e => {
    const R = rows(), fields = [...new Set((window.majors || []).map(m => m.field).filter(Boolean))];
    const FN = window.FIELDS || {};
    const sum = (k) => R.reduce((s, r) => s + (r[k] || 0), 0), s25 = sum('g25'), s26 = sum('g26');
    e.innerHTML = `<div class="rs">
      <p class="rs-lead">${t3('Грант саны мен өту балдары. Сұрыптау үшін баған атын бас.', 'Число грантов и проходные баллы. Нажми на столбец для сортировки.', 'Grant counts and passing scores. Tap a column to sort.')}</p>
      <div class="rs-k">
        <div><span>${t3('2025 жылы гранттар', 'Грантов в 2025', 'Grants in 2025')}</span><b>${fmt(s25)}</b></div>
        <div><span>${t3('2026 жылы гранттар', 'Грантов в 2026', 'Grants in 2026')}</span><b>${fmt(s26)}</b><i class="${s26 >= s25 ? 'up' : 'dn'}">${s25 ? (s26 >= s25 ? '+' : '') + Math.round((s26 - s25) / s25 * 100) + '%' : ''}</i></div>
        <div><span>${t3('Мамандық тобы', 'Групп программ', 'Program groups')}</span><b>${R.length}</b></div>
        <div><span>${t3('Өту балы белгілі', 'Известен проходной', 'Passing score known')}</span><b>${R.filter(r => r.min != null).length}</b></div>
      </div>
      <div class="rs-docs">
        <h4>${t3('Грант конкурсының ресми нәтижелері (PDF)', 'Официальные итоги конкурса грантов (PDF)', 'Official grant competition results (PDF)')}</h4>
        <p>${t3('ҒЖБМ жариялаған бакалавриат грант иегерлерінің толық тізімі. Файл үлкен, ашылуы біраз уақыт алады.', 'Полный список обладателей грантов бакалавриата, опубликованный МНВО. Файл большой, открывается не сразу.', 'Full list of bachelor grant holders published by the Ministry. Large file, may take a while to open.')}</p>
        ${[['2026–2027', '07.08.2026', 50.8, 'grant-2026-2027.pdf', 'https://www.gov.kz/memleket/entities/sci/press/news/details/1270585?lang=kk'],
           ['2025–2026', '07.08.2025', 34.2, 'grant-2025-2026.pdf', 'https://www.gov.kz/memleket/entities/sci/press/news/details/1047249?lang=kk'],
           ['2024–2025', '03.08.2024', 25.5, 'grant-2024-2025.pdf', 'https://www.gov.kz/memleket/entities/sci/documents/details/701261?lang=kk']]
          .map(([y, d, mb, f, src]) => `<div class="rs-doc">
            <span class="rs-doc-i" aria-hidden="true">PDF</span>
            <div class="rs-doc-m"><b>${y} ${t3('оқу жылы', 'учебный год', 'academic year')}</b><small>${t3('Жарияланды', 'Опубликовано', 'Published')} ${d} · ${String(mb).replace('.', L() === 2 ? '.' : ',')} ${t3('МБ', 'МБ', 'MB')} · <a href="${src}" target="_blank" rel="noopener">gov.kz ↗</a></small></div>
            <a class="rs-doc-b" href="/docs/grants/${f}" target="_blank" rel="noopener">${t3('Ашу', 'Открыть', 'Open')}</a>
          </div>`).join('')}
      </div>
      <div class="rs-f">
        <input id="rsQ" type="search" placeholder="${t3('Мамандық: B057 немесе атауы', 'Специальность: B057 или название', 'Major: B057 or name')}" value="${esc(ST.q)}" aria-label="${t3('Мамандық іздеу', 'Поиск', 'Search')}">
        <select id="rsF" aria-label="${t3('Сала', 'Область', 'Field')}"><option value="">${t3('Барлық сала', 'Все области', 'All fields')}</option>${fields.map(f => `<option value="${esc(f)}"${f === ST.field ? ' selected' : ''}>${esc((FN[f] && FN[f][0]) || f)}</option>`).join('')}</select>
        <label class="rs-sc">${t3('Менің балым', 'Мой балл', 'My score')}<input id="rsS" type="number" min="0" max="140" inputmode="numeric" value="${esc(ST.score)}" placeholder="—"></label>
      </div>
      <div class="rs-tw"><table class="rs-t"><thead><tr>
        <th data-k="c">${t3('Мамандық', 'Специальность', 'Major')}</th>
        <th data-k="thr" class="n">${t3('Шектік', 'Порог', 'Min.')}</th>
        <th data-k="g25" class="n">2025</th>
        <th data-k="g26" class="n">2026</th>
        <th data-k="d" class="n">${t3('Өзгеріс', 'Изм.', 'Change')}</th>
        <th data-k="min" class="n">${t3('Өту балы', 'Проходной', 'Passing')}</th>
      </tr></thead><tbody id="rsB"></tbody></table></div>
      <p class="rs-note">${t3('2025, 2026 — күндізгі толық оқуға бөлінген гранттар. «Өту балы» — грантқа түскендердің ең төменгі және ең жоғары балы (жалпы конкурс); 2026 жылғы өту балдары ҒЖБМ-нің грант иегерлері тізімінен есептелді; «—» деректің әлі жоқ екенін білдіреді.', '2025, 2026 — гранты на очное полное обучение. «Проходной» — минимальный и максимальный балл обладателей грантов (общий конкурс); проходные 2026 рассчитаны по списку обладателей грантов МНВО; «—» — данных пока нет.', '2025, 2026 are full-time grants. “Passing” is the lowest and highest score of grant winners (general competition); 2026 scores are computed from the Ministry’s list of grant holders; “—” means no data yet.')}</p>
      <div id="rsD"></div></div>`;
    const B = e.querySelector('#rsB'), D = e.querySelector('#rsD');
    const draw = () => {
      const q = ST.q.trim().toLowerCase(), sc = +ST.score || 0;
      let L = R.filter(r => (!ST.field || fo(r.c) === ST.field) && (!q || (r.c + ' ' + r.m.name).toLowerCase().includes(q)));
      L.sort((a, b) => { const k = ST.sort; if (k === 'c') return a.c.localeCompare(b.c) * ST.dir; const x = a[k], y = b[k]; if (x == null && y == null) return 0; if (x == null) return 1; if (y == null) return -1; return (x - y) * ST.dir; });
      e.querySelectorAll('.rs-t th').forEach(th => th.className = (th.dataset.k === 'c' ? '' : 'n') + (th.dataset.k === ST.sort ? (ST.dir > 0 ? ' asc' : ' desc') : ''));
      B.innerHTML = L.length ? L.map(r => {
        const ok = sc && r.thr ? (sc < r.thr ? 'lo' : r.min != null ? (sc >= r.min ? 'hi' : 'mid') : 'ok') : '';
        return `<tr data-c="${r.c}" class="${r.c === ST.sel ? 'on ' : ''}${ok ? 'sc-' + ok : ''}"><td><b>${r.c}</b> ${nm(r.m)}${r.mu ? ` <em class="rs-tag">${t3('ЖОО бойынша', 'по вузам', 'by university')}</em>` : ''}</td><td class="n">${r.thr || '—'}</td><td class="n">${fmt(r.g25)}</td><td class="n"><b>${fmt(r.g26)}</b></td><td class="n ${r.d == null ? '' : r.d >= 0 ? 'up' : 'dn'}">${r.d == null ? '—' : (r.d > 0 ? '+' : '') + r.d + '%'}</td><td class="n">${r.min != null ? `${r.min}–${r.max}` : '—'}</td></tr>`;
      }).join('') : `<tr><td colspan="6" class="rs-e">${t3('Бұл сүзгі бойынша мамандық табылмады.', 'По этому фильтру ничего не найдено.', 'No majors match this filter.')}</td></tr>`;
    };
    const detail = c => {
      const r = R.find(x => x.c === c); if (!r) { D.innerHTML = ''; return; }
      const mu = ((window.MU || {})[c] || {}), y = Object.keys(mu).sort().pop(), sc = +ST.score || 0;
      const list = y ? mu[y].slice().sort((a, b) => a[1] - b[1]) : [];
      const top = Math.max(1, ...[r.g24, r.g25, r.g26].filter(Boolean));
      D.innerHTML = `<div class="rs-d"><div class="rs-dh"><div><small>${r.c}</small><h3>${nm(r.m)}</h3><p>${esc(r.m.combo || '')} · ${t3('шектік балл', 'пороговый балл', 'threshold')} ${r.thr || '—'}</p></div><a class="btn" href="#/major/${r.c}">${t3('Мамандық беті', 'Страница специальности', 'Major page')}</a></div>
        <div class="rs-bars">${[[2024, r.g24], [2025, r.g25], [2026, r.g26]].map(([yy, v]) => `<div class="rs-bar"><span>${yy}</span><i style="--w:${v ? Math.round(v / top * 100) : 0}%"></i><b>${fmt(v)}</b></div>`).join('')}</div>
        ${list.length ? `<h4>${t3(`${y} жылы университеттер бойынша ең төменгі өту балы`, `Минимальный проходной балл по вузам, ${y}`, `Lowest passing score by university, ${y}`)}</h4><div class="rs-tw"><table class="rs-t rs-u"><thead><tr><th>${t3('Университет', 'Вуз', 'University')}</th><th class="n">${t3('Ең төменгі балл', 'Мин. балл', 'Min score')}</th><th class="n">${t3('Грант', 'Гранты', 'Grants')}</th></tr></thead><tbody>${list.map(([u, s, g]) => `<tr class="${sc ? (sc >= s ? 'sc-hi' : 'sc-lo') : ''}"><td>${/^\d{3}$/.test(u) ? `<a href="#/uni/${u}">${esc(uniName(u))}</a> <small>${esc(uniCity(u))}</small>` : esc(u)}</td><td class="n">${s}</td><td class="n">${fmt(g)}</td></tr>`).join('')}</tbody></table></div>` : `<p class="rs-note">${t3('Бұл мамандық бойынша университеттер кесіндісіндегі өту балдары әзірге енгізілмеген.', 'Проходные баллы по вузам для этой специальности пока не внесены.', 'University-level passing scores for this major are not added yet.')}</p>`}</div>`;
      D.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    };
    e.querySelector('#rsQ').oninput = ev => { ST.q = ev.target.value; draw(); };
    e.querySelector('#rsF').onchange = ev => { ST.field = ev.target.value; save(); draw(); };
    e.querySelector('#rsS').oninput = ev => { const v = ev.target.value; ST.score = v && (v < 0 || v > 140) ? '' : v; save(); draw(); if (ST.sel) detail(ST.sel); };
    e.querySelector('.rs-t thead').onclick = ev => { const th = ev.target.closest('th'); if (!th) return; const k = th.dataset.k; ST.dir = ST.sort === k ? -ST.dir : (k === 'c' ? 1 : -1); ST.sort = k; save(); draw(); };
    B.onclick = ev => { const tr = ev.target.closest('tr[data-c]'); if (!tr) return; ST.sel = tr.dataset.c; draw(); detail(ST.sel); };
    draw(); if (ST.sel) detail(ST.sel);
  };


  /* ===== ЖОО жаңалықтары ===== */
  const NEWS = { data: null, at: 0, tag: 'all', q: '', per: 'all' };
  /* Уақыт бойынша топтар: Бүгін, Кеше, Осы апта (7 күн), Осы ай (30 күн), Ертеректе */
  const PER = [['all', ['Барлығы', 'Все', 'All']], ['today', ['Бүгін', 'Сегодня', 'Today']], ['yday', ['Кеше', 'Вчера', 'Yesterday']], ['week', ['Осы апта', 'Неделя', 'This week']], ['month', ['Осы ай', 'Месяц', 'This month']], ['older', ['Ертеректе', 'Ранее', 'Earlier']]];
  const GRP = { today: ['Бүгін', 'Сегодня', 'Today'], yday: ['Кеше', 'Вчера', 'Yesterday'], week: ['Осы аптада', 'На этой неделе', 'This week'], month: ['Осы айда', 'В этом месяце', 'This month'], older: ['Ертеректе', 'Ранее', 'Earlier'] };
  const day0 = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d.getTime() / 1000; };
  /* Әр жаңалықтың бір ғана тобы (тізімде тақырыппен бөлу үшін) */
  const grpOf = ts => { const t0 = day0(); if (!ts) return 'older'; if (ts >= t0) return 'today'; if (ts >= t0 - 86400) return 'yday'; if (ts >= t0 - 6 * 86400) return 'week'; if (ts >= t0 - 29 * 86400) return 'month'; return 'older'; };
  /* Сүзгі: апта мен ай бүгін мен кешені де қамтиды */
  const inPer = (ts, p) => { if (p === 'all') return true; const g = grpOf(ts), o = ['today', 'yday', 'week', 'month', 'older']; if (p === 'week') return o.indexOf(g) <= 2; if (p === 'month') return o.indexOf(g) <= 3; return g === p; };
  const ago = ts => {
    if (!ts) return '';
    const m = Math.max(1, Math.round((Date.now() / 1000 - ts) / 60));
    if (m < 60) return t3(`${m} мин бұрын`, `${m} мин назад`, `${m} min ago`);
    const h = Math.round(m / 60);
    if (h < 24) return t3(`${h} сағ бұрын`, `${h} ч назад`, `${h} h ago`);
    const d = Math.round(h / 24);
    if (d < 7) return t3(`${d} күн бұрын`, `${d} дн. назад`, `${d} d ago`);
    return new Date(ts * 1000).toLocaleDateString(['kk-KZ', 'ru-RU', 'en-GB'][L()], { day: 'numeric', month: 'long' });
  };
  const TAGN = { grant: ['Грант', 'Гранты', 'Grants'], ent: ['ҰБТ', 'ЕНТ', 'UNT'], uni: ['Университеттер', 'Вузы', 'Universities'] };
  window.BZ_NEWS = e => {
    e.innerHTML = `<div class="nw">
      <p class="nw-lead">${t3('Қазақстандағы ЖОО, ҰБТ және гранттар туралы соңғы жаңалықтар. Тақырыпты бассаң, мақала түпнұсқа сайтта ашылады.', 'Свежие новости о вузах, ЕНТ и грантах Казахстана. Нажмите на заголовок — статья откроется на сайте источника. Заголовки показаны на языке источника.', 'Latest news on Kazakhstan’s universities, UNT and grants. Click a headline to read it on the source site. Headlines are shown in the source’s original language (mostly Russian or Kazakh).')}</p>
      <div class="nw-bar"><div class="nw-ch">${['all', 'grant', 'ent', 'uni'].map(k => `<button type="button" data-t="${k}"${NEWS.tag === k ? ' class="on"' : ''}>${k === 'all' ? t3('Барлығы', 'Все', 'All') : TAGN[k][L()]}</button>`).join('')}</div>
      <input id="nwQ" type="search" placeholder="${t3('Жаңалықтардан іздеу…', 'Поиск по новостям…', 'Search news…')}" value="${esc(NEWS.q)}"></div>
      <div class="nw-per" role="tablist" aria-label="${t3('Уақыт бойынша', 'По времени', 'By time')}">${PER.map(([k, n]) => `<button type="button" role="tab" data-p="${k}"${NEWS.per === k ? ' class="on" aria-selected="true"' : ' aria-selected="false"'}>${n[L()]}<small></small></button>`).join('')}</div>
      <div id="nwL" class="nw-l"><div class="nw-sk"></div><div class="nw-sk"></div><div class="nw-sk"></div></div>
      <p class="note" id="nwN"></p></div>`;
    const Lst = e.querySelector('#nwL'), N = e.querySelector('#nwN');
    const draw = () => {
      const d = NEWS.data;
      if (!d) return;
      const q = NEWS.q.trim().toLowerCase();
      const base = (d.items || []).filter(x => (window.BZ_LANG || 'kk') === 'kk' || x.lang !== 'kk').filter(x => (NEWS.tag === 'all' || (x.tags || []).includes(NEWS.tag)) && (!q || x.title.toLowerCase().includes(q) || (x.source || '').toLowerCase().includes(q)));
      const it0 = base;
      /* Әр кезеңдегі жаңалық саны (тақырып пен іздеу сүзгісінен кейін) */
      e.querySelectorAll('.nw-per button').forEach(b => { const c = it0.filter(x => inPer(x.ts, b.dataset.p)).length; b.querySelector('small').textContent = c; b.disabled = !c && b.dataset.p !== 'all'; });
      const it = it0.filter(x => inPer(x.ts, NEWS.per)).sort((a, b) => (b.ts || 0) - (a.ts || 0));
      const now = Date.now() / 1000; let lastG = '';
      const hdr = x => { if (NEWS.per !== 'all' && NEWS.per !== 'week' && NEWS.per !== 'month') return ''; const g = grpOf(x.ts); if (g === lastG) return ''; lastG = g; return `<h4 class="nw-g">${GRP[g][L()]}</h4>`; };
      Lst.innerHTML = it.length ? it.map(x => hdr(x) + `<a class="nw-i" href="${esc(x.link)}" target="_blank" rel="noopener noreferrer nofollow">
        <div class="nw-m">${(x.tags || []).filter(t => TAGN[t]).map(t => `<span class="nw-t ${t}">${TAGN[t] ? TAGN[t][L()] : t}</span>`).join('')}${x.ts && now - x.ts < 86400 ? `<span class="nw-new">${t3('ЖАҢА', 'НОВОЕ', 'NEW')}</span>` : ''}</div>
        <h3>${esc(x.title)}</h3>
        <div class="nw-s"><b>${esc(x.source || '')}</b>${x.ts ? `<span>·</span><time>${ago(x.ts)}</time>` : ''}<i>↗</i></div></a>`).join('')
        : `<div class="nw-empty">${(d.items || []).length ? t3('Бұл сүзгі бойынша жаңалық табылмады.', 'По этому фильтру новостей нет.', 'No news for this filter.') : t3('Жаңалықтар әзірге жүктелмеді. Бірнеше минуттан соң қайта кіріп көр.', 'Новости пока не загрузились. Загляните через несколько минут.', 'News has not loaded yet. Try again in a few minutes.')}</div>`;
      N.textContent = t3('Әр жаңалық осы бетте 1 ай тұрады. ', 'Каждая новость остаётся на странице 1 месяц. ', 'Each story stays on this page for 1 month. ') + t3('Жаңалықтар ақпарат агенттіктері мен БАҚ-тан автоматты түрде сағатына бір рет жиналады. BilimIzde тек тақырып пен сілтемені көрсетеді; мазмұнға дереккөз жауап береді.', 'Новости собираются автоматически из СМИ раз в час. BilimIzde показывает только заголовок и ссылку; за содержание отвечает источник.', 'Headlines are collected automatically from news media once an hour. BilimIzde shows only the headline and link; the source is responsible for the content.') + (d.updated ? ' ' + t3('Соңғы жаңарту: ', 'Обновлено: ', 'Updated: ') + ago(d.updated) + '.' : '');
    };
    e.querySelector('.nw-ch').onclick = ev => { const b = ev.target.closest('button'); if (!b) return; NEWS.tag = b.dataset.t; e.querySelectorAll('.nw-ch button').forEach(x => x.classList.toggle('on', x === b)); draw(); };
    e.querySelector('#nwQ').oninput = ev => { NEWS.q = ev.target.value; draw(); };
    e.querySelector('.nw-per').onclick = ev => { const b = ev.target.closest('button'); if (!b || b.disabled) return; NEWS.per = b.dataset.p; e.querySelectorAll('.nw-per button').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-selected', x === b); }); draw(); };
    if (NEWS.data && Date.now() - NEWS.at < 10 * 60e3) return draw();
    fetch((window.BZ_API || '').replace(/\/$/, '') + '/api/news').then(r => r.ok ? r.json() : Promise.reject(r.status))
      .then(d => { NEWS.data = d; NEWS.at = Date.now(); draw(); })
      .catch(() => { NEWS.data = NEWS.data || { items: [] }; draw(); });
  };
  /* Скрипт кешірек жүктелсе, ашық тұрған бетті қайта салу */
  if (/^(about|results|news)$/.test(document.body.dataset.page || '') && typeof route === 'function') route();
})();
