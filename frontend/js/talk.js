/* BilimIzde — әр университет пен мамандықтың астындағы пікірлер.
   <section class="talk" data-room="029|B057"> ішіне салынады (app.js, detExtra).
   Оқу — бәріне ашық, жазу — тек тіркелген қолданушыға (сервер тексереді).
   Пікір мәтіні .upost ішінде: сайт аудармашысы қолданушы жазғанын өзгертпейді. */
(function () {
  const LI = { ru: 1, en: 2 }[window.BZ_LANG] || 0;
  const t = (...a) => a[LI];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const isUni = room => /^\d/.test(room);
  const PAGE = 20;
  const TITLE = t('Пікірлер', 'Комментарии', 'Comments');
  const when = iso => {
    // Сервер уақытты UTC бойынша белдеусіз береді: «2026-12-19 09:07:24»
    const d = new Date(/^\d{4}-\d\d-\d\d \d\d:\d\d:\d\d$/.test(iso) ? iso.replace(' ', 'T') + 'Z' : iso), m = Math.floor((Date.now() - d) / 6e4);
    if (isNaN(d)) return '';
    if (m < 1) return t('қазір', 'только что', 'just now');
    if (m < 60) return t(`${m} минут бұрын`, `${m} мин. назад`, `${m} min ago`);
    if (m < 1440) { const h = Math.floor(m / 60); return t(`${h} сағат бұрын`, `${h} ч. назад`, `${h} h ago`); }
    return d.toLocaleDateString(t('kk-KZ', 'ru-RU', 'en-GB'), { day: 'numeric', month: 'short', year: 'numeric' });
  };

  async function call(room, opt = {}) {
    const h = { ...(window.BZ_AUTH_HEADERS ? await window.BZ_AUTH_HEADERS() : {}), ...(opt.body ? { 'Content-Type': 'application/json' } : {}) };
    const r = await fetch(`${API_BASE}/api/${isUni(room) ? 'uni' : 'major'}/${encodeURIComponent(room)}/posts${opt.id ? '/' + opt.id : ''}`,
      { method: opt.method || 'GET', headers: h, body: opt.body ? JSON.stringify(opt.body) : undefined });
    if (!r.ok) { const e = new Error('API ' + r.status); e.status = r.status; throw e; }
    return r.json();
  }
  const why = e => e.status === 429 ? t('Тым жиі жазып жатырсың, сәл күте тұр.', 'Слишком часто, подожди немного.', 'Too many comments, please wait a little.')
    : e.status === 401 ? t('Жазу үшін алдымен кір.', 'Чтобы писать, сначала войди.', 'Sign in to write.')
      : t('Жіберілмеді. Интернетті тексеріп, қайта көр.', 'Не отправлено. Проверь интернет и попробуй ещё раз.', 'Not sent. Check your connection and try again.');

  function post(p, reply) {
    const name = p.author || t('Қолданушы', 'Пользователь', 'User'), R = p.replies || [];
    return `<article class="tk${reply ? ' tk-r' : ''}" data-id="${p.id}" data-n="${R.length}"><span class="tk-av" aria-hidden="true">${esc([...name][0].toUpperCase())}</span>
      <div class="tk-b"><div class="tk-h"><b>${esc(name)}</b><time datetime="${esc(p.created_at)}">${when(p.created_at)}</time></div>
      <p>${esc(p.text).replace(/\n/g, '<br>')}</p>
      <div class="tk-f">${reply ? '' : `<button type="button" data-a="reply">${t('Жауап беру', 'Ответить', 'Reply')}</button>`}${p.mine ? `<button type="button" data-a="del">${t('Өшіру', 'Удалить', 'Delete')}</button>` : ''}</div>
      ${reply ? '' : `<form class="tk-rf" hidden><textarea maxlength="1500" rows="2" required aria-label="${t('Жауабың', 'Твой ответ', 'Your reply')}" placeholder="${t('Жауабыңды жаз', 'Напиши ответ', 'Write a reply')}"></textarea><button class="btn" type="submit">${t('Жіберу', 'Отправить', 'Send')}</button></form>${R.map(x => post(x, true)).join('')}`}</div></article>`;
  }

  async function render(el) {
    const room = el.dataset.room;
    const ph = isUni(room) ? t('Осы университет туралы пікіріңді жаз', 'Напиши комментарий об этом вузе', 'Write a comment about this university')
      : t('Осы мамандық туралы пікіріңді жаз', 'Напиши комментарий об этой специальности', 'Write a comment about this major');
    el.dataset.done = '1'; el.id = 'talk'; el.classList.add('upost');
    el.innerHTML = `<div class="tk-top"><h4>${TITLE}</h4><span class="tk-c"></span></div>
      <form class="tk-new"><textarea name="text" maxlength="1500" rows="2" required aria-label="${ph}" placeholder="${ph}"></textarea>
        <div class="tk-s"><small>${t('Атың бәріне көрінеді. Телефон нөмірің мен мекенжайыңды жазба.', 'Твоё имя видно всем. Не пиши номер телефона и адрес.', 'Your name is visible to everyone. Do not share your phone number or address.')}</small><button class="btn" type="submit">${t('Жіберу', 'Отправить', 'Send')}</button></div>
        <p class="tk-m" role="status"></p></form>
      <div class="tk-l"><p class="tk-e">${t('Жүктелуде…', 'Загрузка…', 'Loading…')}</p></div>`;
    let data = null, shown = PAGE;
    const list = el.querySelector('.tk-l'), msg = el.querySelector('.tk-m'), F = el.querySelector('.tk-new');
    const draw = () => {
      const P = data.posts, all = P.reduce((a, p) => a + 1 + p.replies.length, 0);
      el.querySelector('.tk-c').textContent = all || '';
      const j = document.querySelector('.tk-jump i'); if (j) j.textContent = all || '';
      list.innerHTML = P.slice(0, shown).map(p => post(p)).join('') || `<p class="tk-e">${t('Әзірге пікір жоқ. Бірінші болып жаз.', 'Комментариев пока нет. Напиши первым.', 'No comments yet. Be the first.')}</p>`;
      if (P.length > shown) list.insertAdjacentHTML('beforeend', `<button type="button" class="tk-more" data-a="more">${t('Тағы көрсету', 'Показать ещё', 'Show more')} (${P.length - shown})</button>`);
    };
    const load = async () => {
      try { data = await call(room); draw(); } catch (e) { if (!data) list.innerHTML = `<p class="tk-e">${t('Пікірлер жүктелмеді. Бетті жаңартып көр.', 'Комментарии не загрузились. Обнови страницу.', 'The comments did not load. Refresh the page.')}</p>`; }
    };
    const guest = () => { if (window.BZ_USER) return false; msg.textContent = t('Жазу үшін алдымен кір. Жазғаның өшпейді.', 'Чтобы писать, сначала войди. Текст сохранится.', 'Sign in to write. Your text will stay here.'); if (window.BZ_LOGIN) window.BZ_LOGIN(); return true; };
    const send = async (form, body, box) => {
      const b = form.querySelector('button[type=submit]'); b.disabled = true;
      try { data = await call(room, { method: 'POST', body }); box.value = ''; msg.textContent = ''; draw(); }
      catch (e) { msg.textContent = ''; alert(why(e)); if (e.status === 401 && window.BZ_LOGIN) window.BZ_LOGIN(); }
      b.disabled = false;
    };
    F.addEventListener('focusin', () => F.classList.add('open')); // ескерту тек жаза бастағанда шығады
    F.onsubmit = e => { e.preventDefault(); const box = F.elements.text, text = box.value.trim(); if (text && !guest()) send(F, { text }, box); };
    list.onclick = async e => {
      const b = e.target.closest('button[data-a]'); if (!b) return;
      if (b.dataset.a === 'more') { shown += PAGE; draw(); return; }
      const a = b.closest('article');
      if (b.dataset.a === 'reply') { const f = a.querySelector('.tk-rf'); f.hidden = !f.hidden; if (!f.hidden) f.querySelector('textarea').focus(); return; }
      if (!confirm(+a.dataset.n ? t('Пікірің оған берілген жауаптармен бірге өшеді. Өшіресің бе?', 'Комментарий удалится вместе с ответами. Удалить?', 'Your comment and its replies will be deleted. Delete?') : t('Пікіріңді өшіресің бе?', 'Удалить комментарий?', 'Delete your comment?'))) return;
      try { data = await call(room, { method: 'DELETE', id: +a.dataset.id }); draw(); } catch (err) { alert(t('Өшірілмеді. Қайта көр.', 'Не удалено. Попробуй ещё раз.', 'Not deleted. Try again.')); }
    };
    list.onsubmit = e => {
      e.preventDefault(); const f = e.target, box = f.querySelector('textarea'), text = box.value.trim();
      if (text && !guest()) send(f, { text, parent_id: +f.closest('article').dataset.id }, box);
    };
    // Бет басындағы «Пікірлер» батырмасы
    const acts = el.parentNode.querySelector('.det-acts, p.meta');
    if (acts) { const j = document.createElement('button'); j.type = 'button'; j.className = 'tk-jump upost'; j.innerHTML = `${TITLE} <i></i>`; j.onclick = () => el.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); acts.after(j); }
    el._load = load;
    await load();
    // Бет ашық тұрғанда 30 секунд сайын жаңарады; жауап жазып жатқан адамға кедергі жасамайды
    const timer = setInterval(() => {
      if (!document.body.contains(el)) { clearInterval(timer); return; }
      if (document.hidden || !el.offsetParent || list.querySelector('.tk-rf:not([hidden])')) return;
      load();
    }, 30000);
  }

  addEventListener('bz-auth', () => document.querySelectorAll('.talk[data-done]').forEach(e => e._load && e._load()));
  const scan = () => document.querySelectorAll('#detBody .talk:not([data-done])').forEach(render);
  new MutationObserver(scan).observe(document.getElementById('detBody'), { childList: true });
  scan();
})();
