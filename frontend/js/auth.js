/* BilimIzde — тіркелу (Google немесе телефон нөмірі) Firebase арқылы.
   Сервердегі FIREBASE_PROJECT_ID және FIREBASE_WEB_CONFIG орнатылмаса, бұл модуль ештеңе көрсетпейді. */
(async function () {
  let cfg;
  try { cfg = await api('/api/config'); } catch (e) { return; }
  if (!cfg.auth_enabled || !cfg.firebase) return;

  const T = s => (window.BZ_T ? BZ_T(s) : s);
  const esc = s => String(s || '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const load = src => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.head.appendChild(s); });
  const V = '10.12.2';
  try {
    await load(`https://www.gstatic.com/firebasejs/${V}/firebase-app-compat.js`);
    await load(`https://www.gstatic.com/firebasejs/${V}/firebase-auth-compat.js`);
  } catch (e) { console.warn('Firebase жүктелмеді', e); return; }
  firebase.initializeApp(cfg.firebase);
  const fa = firebase.auth();
  fa.languageCode = ({ ru: 'ru', en: 'en' })[window.BZ_LANG] || 'kk';

  /* --- Шапкадағы батырма --- */
  const tools = document.getElementById('theme').parentElement;
  const btn = document.createElement('button');
  btn.className = 'btn authb'; btn.type = 'button';
  tools.insertBefore(btn, document.getElementById('theme'));

  /* --- Кіру терезесі --- */
  const dlg = document.createElement('dialog'); dlg.className = 'authdlg';
  dlg.innerHTML = `<form method="dialog" class="authbox">
    <button class="x" value="close" aria-label="${T('Жабу')}">✕</button>
    <h3>${T('BilimIzde-ге кіру')}</h3>
    <p class="note">${T('Кірсең, жоспарың мен таңдаулыларың кез келген құрылғыда сақталады, ал пікірлерің атыңмен шығады.')}</p>
    <button type="button" class="btn gbtn" id="aGoogle">G&nbsp; ${T('Google арқылы кіру')}</button>
    ${cfg.auth_phone ? `<div class="or">${T('немесе')}</div>
    <label>${T('Телефон нөмірі')}<input id="aPhone" type="tel" placeholder="+7 7__ ___ __ __" autocomplete="tel"></label>
    <button type="button" class="btn" id="aSend">${T('SMS-код жіберу')}</button>
    <div id="aCodeBox" hidden><label>${T('SMS-код')}<input id="aCode" inputmode="numeric" maxlength="6" autocomplete="one-time-code"></label>
      <button type="button" class="btn" id="aVerify">${T('Растау')}</button></div>` : ''}
    <div class="or">${T('немесе')}</div>
    <button type="button" class="btn guestb" id="aGuest">👤&nbsp; ${T('Қонақ ретінде кіру')}</button>
    <p class="note gnote">${T('Қонақ ретінде сайтты толық қарай аласың. Пікір жазу және жоспарды басқа құрылғыда сақтау үшін кейін тіркелуге болады.')}</p>
    <p class="note" id="aMsg" role="status"></p><div id="aRecaptcha"></div></form>`;
  document.body.appendChild(dlg);
  window.BZ_LOGIN = () => { if (!dlg.open) dlg.showModal(); };
  const MUST = !!cfg.auth_required;
  if (MUST) {
    dlg.classList.add('must');
    dlg.querySelector('.x').remove();
    dlg.addEventListener('cancel', e => { if (!isGuest()) e.preventDefault(); });  // Esc жаппайды
    dlg.querySelector('h3').insertAdjacentHTML('afterend', `<p class="note">${T('Сайтты қолдану үшін тіркел: бұл бір рет қана, 10 секунд.')}</p>`);
    // Бұрын кірген не қонақ болса, Firebase сессияны қалпына келтіргенше бетті жаппаймыз (тіл ауысқанда «қуып шығу» болмасын)
    let wasIn = false; try { wasIn = localStorage.getItem('bz-authed') === '1' || localStorage.getItem('bz-guest') === '1'; } catch (e) {}
    if (!wasIn) document.body.classList.add('bz-lock');
  }
  const $ = id => document.getElementById(id);
  const msg = t => { $('aMsg').textContent = T(t); };
  const isGuest = () => { try { return localStorage.getItem('bz-guest') === '1'; } catch (e) { return false; } };
  const guestUI = () => { btn.innerHTML = `👤 ${T('Қонақ')}`; btn.title = T('Тіркелу'); btn.onclick = () => dlg.showModal(); };
  $('aGuest').onclick = () => {
    try { localStorage.setItem('bz-guest', '1'); } catch (e) {}
    document.body.classList.remove('bz-lock'); dlg.close(); if (!fa.currentUser) guestUI();
  };

  $('aGoogle').onclick = async () => {
    const gp = new firebase.auth.GoogleAuthProvider();
    try { await fa.signInWithPopup(gp); dlg.close(); }
    catch (e) {
      if (e.code === 'auth/popup-blocked' || e.code === 'auth/operation-not-supported-in-this-environment') { try { await fa.signInWithRedirect(gp); return; } catch (e2) {} }
      msg(e.code === 'auth/popup-closed-by-user' ? 'Терезе жабылды' : 'Кіру мүмкін болмады. Қайталап көріңіз');
    }
  };
  let verifier, confirmation;
  if ($('aSend')) $('aSend').onclick = async () => {
    const ph = $('aPhone').value.replace(/[\s()-]/g, '');
    if (!/^\+\d{10,14}$/.test(ph)) { msg('Нөмірді +7 7XX XXX XX XX түрінде жаз'); return; }
    try {
      verifier = verifier || new firebase.auth.RecaptchaVerifier('aRecaptcha', { size: 'invisible' });
      confirmation = await fa.signInWithPhoneNumber(ph, verifier);
      $('aCodeBox').hidden = false; msg('Код жіберілді');
    } catch (e) { msg(e && e.code === 'auth/operation-not-allowed' ? 'Телефон арқылы кіру әзірге қосылмаған. Google арқылы немесе қонақ ретінде кір' : 'SMS жіберу мүмкін болмады. Нөмірді тексер немесе Google арқылы кір'); }
  };
  if ($('aVerify')) $('aVerify').onclick = async () => {
    try { await confirmation.confirm($('aCode').value.trim()); dlg.close(); }
    catch (e) { msg('Код қате'); }
  };

  /* --- Жоспарды серверге синхрондау --- */
  const authHeaders = async () => ({ Authorization: 'Bearer ' + (await fa.currentUser.getIdToken()) });
  /* base — осы құрылғы серверге соңғы рет сақтаған жоспар. Соның арқасында «мұнда қосылды» мен
     «басқа құрылғыда өшірілді» ажыратылады: өшірілген жазба қайта шықпайды. */
  const BASE = 'bz-plan-base';
  const getBase = () => { try { return JSON.parse(localStorage.getItem(BASE)) || {}; } catch (e) { return {}; } };
  const merge3 = (base, local, server, sameUser) => [...new Set([
    ...server.filter(c => !(sameUser && base.includes(c) && !local.includes(c))),
    ...local.filter(c => !base.includes(c))])];
  let applying = false, queue = Promise.resolve();
  async function syncOnce() {
    const user = fa.currentUser;
    if (!user || !window.BZ_PLAN_GET) return;
    const server = await api('/api/plan', { headers: await authHeaders() });
    if (fa.currentUser !== user) return;
    const base = getBase(), local = BZ_PLAN_GET(), same = base.uid === user.uid, merged = {};
    for (const k of ['majors', 'unis']) merged[k] = merge3(base[k] || [], local[k], server[k], same);
    if (JSON.stringify(merged) !== JSON.stringify({ majors: local.majors, unis: local.unis })) {
      applying = true;
      try { BZ_PLAN_SET(merged); } finally { applying = false; }
      if (document.body.dataset.page === 'plan' && window.BZ_PLAN) BZ_PLAN(document.getElementById('xB'));
    }
    await api('/api/plan', { method: 'PUT', headers: { 'Content-Type': 'application/json', ...(await authHeaders()) }, body: JSON.stringify(merged) });
    try { localStorage.setItem(BASE, JSON.stringify({ uid: user.uid, ...merged })); } catch (e) {}
  }
  const syncPlan = () => (queue = queue.then(syncOnce).catch(e => console.warn('Синхрондау қатесі', e)));
  addEventListener('bz-plan-change', () => { if (!applying) syncPlan(); });

  fa.onAuthStateChanged(async user => {
    window.BZ_USER = user || null;
    window.BZ_AUTH_HEADERS = user ? authHeaders : null;
    dispatchEvent(new Event('bz-auth'));
    document.body.classList.toggle('bz-lock', MUST && !user && !isGuest());
    try { if (user) localStorage.setItem('bz-authed', '1'); else localStorage.removeItem('bz-authed'); } catch (e) {}
    if (!user) {
      if (isGuest()) { guestUI(); return; }
      btn.textContent = T('Кіру'); btn.onclick = () => dlg.showModal();
      if (MUST && !dlg.open) dlg.showModal();
      return;
    }
    try { localStorage.removeItem('bz-guest'); } catch (e) {}
    if (dlg.open) dlg.close();
    const name = user.displayName || user.phoneNumber || user.email || T('Профиль');
    btn.innerHTML = `👤 ${esc(name.split(' ')[0])}`; btn.title = name;
    btn.title = T('Шығу');
    btn.onclick = () => { if (confirm(T('Аккаунттан шығасың ба?'))) fa.signOut(); };
    try {
      const h = await authHeaders();
      await api('/api/auth/me', { method: 'POST', headers: h });
      await syncPlan();  // сервердегі және осы құрылғыдағы жоспар біріктіріледі
    } catch (e) { console.warn('Синхрондау қатесі', e); }
  });
})();
