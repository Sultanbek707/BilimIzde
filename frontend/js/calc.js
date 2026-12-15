/* BilimIzde — грант есептегіш (2-нұсқа).
   Жалпы балл немесе пәндер бойынша балл, әр пәннің шекті балын тексеру, пәндер жұбы бойынша сүзгі,
   2026 жылғы грант саны, өткен жылғы өту балы бойынша мүмкіндік, салаға ортақ квота.
   extras.js-тегі window.calc функциясын ауыстырады. */
(() => {
const $ = id => document.getElementById(id);
const li = () => ({ kk: 0, ru: 1, en: 2 }[window.BZ_LANG || 'kk'] || 0);
const t3 = (kk, ru, en) => [kk, ru, en][li()];
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = n => Number(n).toLocaleString('ru-RU').replace(/,/g, ' ');
const LS = { g(k, d) { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }, s(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };

/* ҰБТ 2026: пән, ең жоғары балл, шекті балл (gov.kz, testcenter.kz) */
const SUB = [
  ['hist', ['Қазақстан тарихы', 'История Казахстана', 'History of Kazakhstan'], 20, 5],
  ['read', ['Оқу сауаттылығы', 'Грамотность чтения', 'Reading literacy'], 10, 3],
  ['math', ['Математикалық сауаттылық', 'Математическая грамотность', 'Mathematical literacy'], 10, 3],
  ['p1', ['Бейіндік пән 1', 'Профильный предмет 1', 'Profile subject 1'], 50, 5],
  ['p2', ['Бейіндік пән 2', 'Профильный предмет 2', 'Profile subject 2'], 50, 5],
];
const thr = m => parseInt(m.grantScore);
const cre = m => (m.combo_kk || m.combo || '').startsWith('Шығарма');
const grants = c => { const b = (window.G26 || {})[c]; if (b) return { n: b[1], red: b[2], y: 2026 }; const a = (window.GC || {})[c]; return a ? { n: a[0], y: 2025 } : null; };
const passing = c => { const g = ((window.PS || {})[c] || {}).gen; if (!g) return null; const y = Math.max(...Object.keys(g).map(Number)); return { y, max: g[y][0], min: g[y][1] }; };
const chance = (m, s) => {
  const p = passing(m.code);
  if (!p) return { k: 'na', r: 2, t: t3('өту балы белгісіз', 'проходной неизвестен', 'passing score unknown') };
  if (s >= p.max) return { k: 'hi', r: 0, t: t3(`${p.y}: ең жоғары өту балынан жоғары`, `${p.y}: выше максимального проходного`, `${p.y}: above the top passing score`) };
  if (s >= p.min) return { k: 'mid', r: 1, t: t3(`${p.y}: ${p.min}–${p.max} аралығында`, `${p.y}: в диапазоне ${p.min}–${p.max}`, `${p.y}: within ${p.min}–${p.max}`) };
  return { k: 'lo', r: 3, t: t3(`${p.y}: ең төменгі өту балы ${p.min}`, `${p.y}: минимальный проходной ${p.min}`, `${p.y}: lowest passing score ${p.min}`) };
};
let LIM = 15;
const CT = { tab: 'uni', sort: 'gap' };

function ui() {
  const box = $('calcOut'); if (!box || $('cxBox')) return;
  const st = LS.g('bz-calc', {});
  const pairs = [...new Map((window.majors || []).filter(m => m.combo_kk).map(m => [m.combo_kk, m.combo])).entries()].sort((a, b) => cre({ combo_kk: a[0] }) - cre({ combo_kk: b[0] }) || a[1].localeCompare(b[1]));
  $('score').closest('.row').insertAdjacentHTML('afterend', `<div id="cxBox" class="cx">
   <div class="cxt" role="tablist"><button type="button" data-m="sum" class="${st.mode !== 'sub' ? 'on' : ''}">${t3('Жалпы балл', 'Общий балл', 'Total score')}</button><button type="button" data-m="sub" class="${st.mode === 'sub' ? 'on' : ''}">${t3('Пәндер бойынша', 'По предметам', 'By subject')}</button></div>
   <div class="cxr"><input type="range" id="cxR" min="0" max="140" step="1" value="${LS.g('bz-score', 100)}" aria-label="${t3('ҰБТ балы', 'Балл ЕНТ', 'UNT score')}"></div>
   <div class="cxs" ${st.mode === 'sub' ? '' : 'hidden'}>${SUB.map(([k, n, mx, mn]) => `<label>${n[li()]} <small>(0–${mx}, ${t3('шегі', 'порог', 'min')} ${mn})</small><input type="number" class="cxi" data-k="${k}" min="0" max="${mx}" value="${st.s && st.s[k] != null ? st.s[k] : ''}" placeholder="0–${mx}"></label>`).join('')}<div class="cxsum"></div></div>
   <div class="cxf"><label>${t3('Бейіндік пәндер жұбы', 'Пара профильных предметов', 'Profile subject pair')}<select id="cxPair"><option value="">${t3('Барлық жұп', 'Все пары', 'All pairs')}</option>${pairs.map(([k, v]) => `<option value="${esc(k)}" ${st.pair === k ? 'selected' : ''}>${esc(v)}</option>`).join('')}</select></label></div>
  </div>`);
  const S = $('cxBox');
  const save = () => { const s = {}; S.querySelectorAll('.cxi').forEach(i => { if (i.value !== '') s[i.dataset.k] = +i.value; }); LS.s('bz-calc', { mode: S.querySelector('.cxt .on').dataset.m, s, pair: $('cxPair').value}); };
  S.querySelector('.cxt').onclick = e => { const b = e.target.closest('button'); if (!b) return; S.querySelectorAll('.cxt button').forEach(x => x.classList.toggle('on', x === b)); S.querySelector('.cxs').hidden = b.dataset.m !== 'sub'; $('score').readOnly = b.dataset.m === 'sub'; save(); if (b.dataset.m === 'sub') subSum(); };
  S.querySelectorAll('.cxi').forEach(i => i.oninput = () => { subSum(); save(); });
  [$('cxPair')].forEach(x => x.onchange = () => { save(); if ($('score').value !== '') window.calc(); });
  if (st.mode === 'sub') { $('score').readOnly = true; subSum(true); }
  /* Тірі есептеу: балды жазғанда не жүгірткіні жылжытқанда нәтиже бірден жаңарады */
  const sc = $('score'), R = $('cxR'); let tm = 0;
  const live = () => { clearTimeout(tm); tm = setTimeout(() => { const v = parseInt(sc.value); if (!isNaN(v) && v >= 0 && v <= 140) window.calc(); }, 180); };
  sc.addEventListener('input', () => { const v = parseInt(sc.value); if (!isNaN(v) && v >= 0 && v <= 140) R.value = v; live(); });
  R.addEventListener('input', () => { if (sc.readOnly) return; sc.value = R.value; live(); });
  if (sc.value === '' && st.mode !== 'sub') { const v = LS.g('bz-score', null); if (v != null) { sc.value = R.value = v; setTimeout(window.calc, 0); } }
}

/* Пәндер бойынша қосынды және шекті балл тексеру */
function subSum(silent) {
  const S = $('cxBox'); if (!S) return { ok: true, fails: [] };
  let tot = 0, filled = 0; const fails = [];
  SUB.forEach(([k, n, mx, mn]) => { const i = S.querySelector(`.cxi[data-k="${k}"]`); if (i.value === '') return; filled++; const v = Math.min(mx, Math.max(0, +i.value || 0)); tot += v; if (v < mn) fails.push(`${n[li()]}: ${v} < ${mn}`); });
  S.querySelector('.cxsum').innerHTML = filled ? `${t3('Жалпы', 'Итого', 'Total')}: <b>${tot}</b> / 140${fails.length ? ` · <span class="warn">${t3('Шекті балл жетпейді', 'Не набран порог', 'Below minimum')}: ${esc(fails.join(', '))}</span>` : ''}` : '';
  if (filled) $('score').value = tot;
  if (filled && !silent) window.calc();
  return { ok: !fails.length, fails, filled };
}

window.calc = function () {
  ui();
  const o = $('calcOut'), S = $('cxBox');
  const subMode = S && S.querySelector('.cxt .on').dataset.m === 'sub';
  const chk = subMode ? subSum(true) : { ok: true, fails: [] };
  const s = parseInt($('score').value);
  if (isNaN(s) || s < 0 || s > 140) { o.innerHTML = `<div class="cres"><p class="warn">${t3('0 мен 140 аралығындағы балды енгізіңіз.', 'Введите балл от 0 до 140.', 'Enter a score from 0 to 140.')}</p></div>`; return; }
  LS.s('bz-score', s);
  const pair = $('cxPair') ? $('cxPair').value : '';
  const PSx = window.PS || {}, MUx = window.MU || {}, U = window.universities || [];
  const uName = c => { const u = U.find(x => x.code === c); return u ? u.name : t3('ЖОО коды ', 'Вуз, код ', 'University code ') + c; };
  const pm = (c, k) => { const g = ((PSx[c] || {})[k] || {})['2026']; return g ? { max: g[0], min: g[1] } : null; };
  /* Таңдалған пәндер жұбындағы мамандықтар: шектік балдан өтуі және 2026 жылғы өту балы */
  const pool = (window.majors || []).filter(m => !pair || m.combo_kk === pair).filter(m => s >= thr(m));
  const rows = pool.map(m => ({ m, g: pm(m.code, 'gen'), r: pm(m.code, 'rural'), n: grants(m.code) })).filter(x => x.g);
  const pass = rows.filter(x => s >= x.g.min).sort((a, b) => (s - b.g.min) - (s - a.g.min) || ((b.n || {}).n || 0) - ((a.n || {}).n || 0));
  const near = rows.filter(x => s < x.g.min && x.g.min - s <= 10).sort((a, b) => a.g.min - b.g.min);
  const rural = rows.filter(x => s < x.g.min && x.r && s >= x.r.min).sort((a, b) => a.r.min - b.r.min);
  const unis = c => ((MUx[c] || {})['2026'] || []).filter(u => s >= u[1]).sort((a, b) => b[1] - a[1]);
  const row = (x, mode) => {
    const { m, g, r, n } = x, U2 = mode === 'pass' ? unis(m.code) : [];
    const tag = mode === 'pass' ? `<span class="tag hi" title="${t3('2026 жылғы ең төменгі өту балынан артық', 'Выше минимального проходного 2026', 'Above the 2026 lowest passing score')}">${s === g.min ? '=' : '+' + (s - g.min)}</span>` : mode === 'near' ? `<span class="tag mid" title="${t3('Жетпейтін балл', 'Не хватает баллов', 'Points short')}">−${g.min - s}</span>` : `<span class="tag ru" title="${t3('Ауылдық квота өту балы', 'Проходной по сельской квоте', 'Rural quota passing score')}">${r.min}</span>`;
    const meta = [`${t3('Өту балы', 'Проходной', 'Passing')} ${g.min}–${g.max}`, r ? `${t3('ауыл', 'село', 'rural')} ${r.min}` : '', n ? t3(`${fmt(n.n)} грант`, `${fmt(n.n)} грантов`, `${fmt(n.n)} grants`) : ''].filter(Boolean).join(' · ');
    /* Шкала: 50–140 аралығында өту балдарының ауқымы және сенің балың */
    const P = v => Math.max(0, Math.min(100, (v - 50) / 90 * 100)).toFixed(1);
    const bar = `<i class="cbar" aria-hidden="true" style="--a:${P(g.min)}%;--b:${P(g.max)}%;--s:${P(s)}%"></i>`;
    return `<div class="cpick"><a class="crow" href="#/major/${m.code}"><code>${m.code}</code><span class="cn"><b>${esc(m.name)}</b><small>${meta}</small>${bar}</span>${tag}</a>${U2.length ? `<details class="cun"><summary>${t3(`Балың жететін ЖОО: ${U2.length}`, `Вузов, куда хватает балла: ${U2.length}`, `Universities within reach: ${U2.length}`)}</summary><div class="cuni">${U2.map(u => `<a href="#/uni/${u[0]}" title="${esc(uName(u[0]))}">${esc(uName(u[0]).length > 40 ? uName(u[0]).slice(0, 38) + '…' : uName(u[0]))} <b>${u[1]}</b></a>`).join('')}</div></details>` : ''}</div>`;
  };
  /* ЖОО бойынша: балың осы ЖОО-ның 2026 жылғы өту балынан жоғары болған мамандықтар (сенің пәндер жұбың, шекті балдан өткен) */
  const UM = new Map();
  pool.forEach(m => ((MUx[m.code] || {})['2026'] || []).forEach(([uc, ps, gn]) => { if (s < ps) return; if (!UM.has(uc)) UM.set(uc, []); UM.get(uc).push({ m, ps, gn }); }));
  const uniRows = [...UM.entries()].map(([uc, L]) => ({ uc, u: U.find(x => x.code === uc), L: L.sort((a, b) => (s - b.ps) - (s - a.ps)) })).filter(x => x.u)
    .sort((a, b) => b.L.length - a.L.length || a.u.name.localeCompare(b.u.name));
  const LISTS = { uni: uniRows, pass, rural, near };
  if (!LISTS[CT.tab].length) CT.tab = ['uni', 'pass', 'rural', 'near'].find(k => LISTS[k].length) || 'uni';
  const where = u => { try { return typeof regOf === 'function' ? (regOf(u).indexOf(u.city) === 0 ? regOf(u) : u.city + ' · ' + regOf(u)) : u.city; } catch (e) { return u.city; } };
  const urow = x => `<details class="cpick cu2"><summary class="crow"><span class="cu-lg">${typeof lg === 'function' ? lg(x.u) : ''}</span><span class="cn"><b>${esc(x.u.name)}</b><small>${esc(where(x.u))} · ${esc(x.u.type || '')}</small></span><span class="cu-n"><b>${x.L.length}</b><small>${t3('мамандық', 'спец.', x.L.length === 1 ? 'major' : 'majors')}</small></span></summary>
    <div class="cu-l">${x.L.map(r => `<a href="#/major/${r.m.code}"><code>${r.m.code}</code><span>${esc(r.m.name)}</span><em>${t3('өту балы', 'проходной', 'passing')} <b>${r.ps}</b> · ${t3(`${r.gn} грант`, `${r.gn} гр.`, `${r.gn} grants`)}</em></a>`).join('')}<a class="cu-go" href="#/uni/${x.uc}">${t3('Университет туралы толық →', 'Подробнее о вузе →', 'About the university →')}</a></div></details>`;
  const srt = { gap: (a, b) => (s - b.g.min) - (s - a.g.min), grants: (a, b) => ((b.n || {}).n || 0) - ((a.n || {}).n || 0), low: (a, b) => a.g.min - b.g.min };
  const cur = CT.tab === 'uni' ? uniRows : CT.tab === 'pass' && CT.sort !== 'gap' ? [...pass].sort(srt[CT.sort]) : LISTS[CT.tab];
  const TAB = [['uni', t3('Университеттер', 'Вузы', 'Universities'), t3('балың жететін', 'куда хватает балла', 'within reach'), 'hi'], ['pass', t3('Өтесің', 'Проходишь', 'You pass'), t3('жалпы конкурс', 'общий конкурс', 'general competition'), 'hi'], ['rural', t3('Ауыл квотасы', 'Сельская квота', 'Rural quota'), t3('тек ауыл жастарына', 'только для сельской молодёжи', 'rural applicants only'), 'ru'], ['near', t3('Аз жетпейді', 'Чуть не хватает', 'Just short'), t3('10 балға дейін', 'до 10 баллов', 'up to 10 points'), 'mid']];
  const desc = { uni: t3('Балың осы университеттердің 2026 жылғы өту балынан жоғары — бұл ЖОО-ларға грантқа түсу мүмкіндігің бар. Санды бас — сол ЖОО-дағы қай мамандықтарға жететінін көресің.', 'Твой балл выше проходного 2026 года в этих вузах — у тебя есть шанс поступить сюда на грант. Нажми, чтобы увидеть специальности.', 'Your score beats the 2026 passing score at these universities — you have a grant chance here. Tap to see the majors.'), pass: t3('Балың 2026 жылғы ең төменгі өту балынан асатын мамандықтар. Жолақ: өту балдарының ауқымы, нүкте — сенің балың.', 'Специальности, где твой балл выше минимального проходного 2026. Полоса — диапазон проходных, точка — твой балл.', 'Majors where your score beats the 2026 lowest passing score. Bar: passing range, dot: your score.'), rural: t3('Жалпы конкурстан өтпейсің, бірақ ауылдық квотаның 2026 жылғы өту балынан асасың (сан — ауыл квотасының өту балы).', 'По общему конкурсу не проходишь, но выше проходного по сельской квоте 2026 (число — проходной по квоте).', 'Not enough for the general competition, but above the 2026 rural-quota passing score (number = quota passing score).'), near: t3('2026 жылғы өту балына 10 балдан аз жетпейді (сан — жетпейтін балл).', 'До проходного 2026 не хватает меньше 10 баллов (число — сколько не хватает).', 'Less than 10 points below the 2026 passing score (number = points short).') };
  const R = 52, C = 2 * Math.PI * R, pct = Math.min(1, s / 140);
  o.innerHTML = `<div class="cres v2">
   ${chk.ok ? '' : `<p class="warn"><b>${t3('Назар аудар:', 'Внимание:', 'Note:')}</b> ${t3('бір пәннен шекті балл жиналмаса, грант конкурсына қатыса алмайсың', 'если по одному предмету не набран порог, участвовать в конкурсе нельзя', 'if you miss the minimum in any subject, you cannot enter the grant competition')} (${esc(chk.fails.join(', '))}).</p>`}
   <div class="csum">
    <div class="cring" role="img" aria-label="${s} / 140"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="${R}" class="bg"/><circle cx="60" cy="60" r="${R}" class="fg" style="stroke-dasharray:${(C * pct).toFixed(1)} ${C.toFixed(1)}"/></svg><span><b>${s}</b><small>/ 140</small></span></div>
    <div class="csum-t"><h4>${uniRows.length ? t3(`${uniRows.length} университетке грантқа түсу мүмкіндігің бар`, `Есть шанс на грант в ${uniRows.length} вузах`, `Grant chance at ${uniRows.length} universities`) : pass.length ? t3(`${pass.length} мамандыққа грантқа түсу мүмкіндігі бар`, `Есть шанс на грант по ${pass.length} специальностям`, `A grant is within reach for ${pass.length} majors`) : t3('Жалпы конкурс бойынша әзірге жетпейді', 'По общему конкурсу пока не хватает', 'Not enough for the general competition yet')}</h4><p>${uniRows.length ? t3(`${pass.length} мамандық бойынша · `, `${pass.length} специальностей · `, `${pass.length} majors · `) : ''}${t3('2026 жылғы нақты өту балдарымен салыстырдық', 'Сравнили с реальными проходными баллами 2026', 'Compared with real 2026 passing scores')}${pair ? ' · ' + esc(($('cxPair').selectedOptions[0] || {}).textContent || '') : ''}</p></div>
   </div>
   <div class="ctabs" role="tablist">${TAB.map(([k, t, d, c]) => `<button type="button" role="tab" data-k="${k}" class="${c}${CT.tab === k ? ' on' : ''}" aria-selected="${CT.tab === k}"${LISTS[k].length ? '' : ' disabled'}><b>${LISTS[k].length}</b><span>${t}</span><small>${d}</small></button>`).join('')}</div>
   ${cur.length ? `<div class="ctool"><p>${desc[CT.tab]}</p>${CT.tab === 'pass' ? `<label class="csort">${t3('Реті', 'Порядок', 'Sort')}<select id="cxSort"><option value="gap"${CT.sort === 'gap' ? ' selected' : ''}>${t3('Артық балл бойынша', 'По запасу баллов', 'By margin')}</option><option value="grants"${CT.sort === 'grants' ? ' selected' : ''}>${t3('Грант саны бойынша', 'По числу грантов', 'By number of grants')}</option><option value="low"${CT.sort === 'low' ? ' selected' : ''}>${t3('Өту балы бойынша', 'По проходному баллу', 'By passing score')}</option></select></label>` : ''}</div>
   <div class="clist">${cur.slice(0, LIM).map(x => CT.tab === 'uni' ? urow(x) : row(x, CT.tab)).join('')}</div>${cur.length > LIM ? `<button class="cmore" type="button" onclick="window.bzMore()">${t3(`Тағы ${cur.length - LIM} ${CT.tab === 'uni' ? 'ЖОО' : 'мамандық'} көрсету`, `Показать ещё ${cur.length - LIM}`, `Show ${cur.length - LIM} more`)}</button>` : ''}`
   : `<p class="warn">${t3('Бұл пәндер жұбы бойынша балың 2026 жылғы өту балдарына әлі жетпейді. Басқа пәндер жұбын таңдап көр немесе балыңды көтеру жоспарын жаса.', 'По этой паре предметов балл пока не дотягивает до проходных 2026. Попробуй другую пару или составь план подготовки.', 'With this subject pair your score does not yet reach the 2026 passing scores. Try another pair or make a study plan.')} <a href="#/plan">${t3('Жоспарым →', 'Мой план →', 'My plan →')}</a></p>`}
   <p class="note">${t3('Өту балы — 2026 жылы грант алған соңғы талапкердің балы (күндізгі толық оқу). Келесі жылы ол өзгеруі мүмкін. Дереккөз: ҒЖБМ — 2026-2027 оқу жылының грант иегерлерінің тізімі.', 'Проходной балл — балл последнего получившего грант в 2026 году (очное обучение). В следующем году может измениться. Источник: МНВО — список обладателей грантов 2026-2027.', 'Passing score = score of the last 2026 grant winner (full-time). It may change next year. Source: Ministry list of 2026–2027 grant holders.')}</p>
  </div>`;
  o.querySelector('.ctabs').onclick = e => { const b = e.target.closest('button[data-k]'); if (!b || b.disabled) return; CT.tab = b.dataset.k; LIM = 15; window.calc(); };
  const so = o.querySelector('#cxSort'); if (so) so.onchange = () => { CT.sort = so.value; window.calc(); };
};
window.calc.__bz = true;
window.bzMore = () => { const y = scrollY; LIM = 999; window.calc(); LIM = 15; scrollTo(0, y); };
if (document.readyState !== 'loading') setTimeout(ui, 0); else addEventListener('DOMContentLoaded', ui);
})();
