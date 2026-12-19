/* Басты беттің толық тақырыбы (index.html-дегі) — Google осыны көреді, сондықтан қысқартылмайды */
const HOME_T='BilimIzde (БілімІзде) — Қазақстанның барлық университеттері мен мамандықтар порталы';
/* BilimIzde — негізгі логика. Мәліметтер серверден js/api.js арқылы жүктеледі. */


const $=id=>document.getElementById(id);
function fieldOf(c){const n=parseInt(c.replace(/\D/g,''));
 if(c.startsWith('BM'))return'health';if([134,135,234].includes(n))return'hum';if([140,142].includes(n))return'soc';if(n===145)return'bus';if(n===158)return'ict';if(n===157)return null;if(n===183)return'agr';if([126,161,162,265,165,166,167,171,172,173,174,175,176,271].includes(n))return'eng';
 return n<=20?'ped':n<=31?'art':n<=37?'hum':n<=43?'soc':n<=49?'bus':n<=56?'nat':n<=59?'ict':n<=76?'eng':n<=82?'agr':n===83?'vet':n<=89?'health':'serv'}
const isCre=m=>(m.combo_kk||m.combo||'').startsWith('Шығарма');
const CRL=()=>({ru:'Творческий экзамен',en:'Creative exam'})[document.documentElement.lang]||'Шығармашылық';
function renderMajors(d){
 $('mCount').textContent=d.length+' бағыт · толық ақпарат үшін басыңыз';
 $('majorsGrid').innerHTML=d.length?d.map((m,i)=>{const n=parseInt(m.grantScore);
  return `<article class="lc" style="--i:${Math.min(i,14)}" role="button" tabindex="0" aria-label="${m.name}: толық ақпарат" onclick="openMajor('${m.code}')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openMajor('${m.code}')}"><span class="lc-b">${m.code}</span><div class="lc-m"><h3>${m.name}</h3><div class="lc-tg">${m.combo?`<span class="${isCre(m)?"cr":"sj"}">${isCre(m)?CRL():m.combo}</span>`:m.comboNote?`<span>${m.comboNote[{ru:1,en:2}[document.documentElement.lang]||0]}</span>`:''}</div></div><div class="lc-s"><span class="lc-st"><small>Шектік балл</small><b>${n}</b></span></div><span class="lc-go" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg></span></article>`}).join(''):'<div class="empty">Ештеңе табылмады. Басқа шифр немесе атау енгізіңіз.</div>';
}
function openMajor(c){
 const m=majors.find(x=>x.code===c);if(!m)return;const n=parseInt(m.grantScore),f=FIELDS[fieldOf(c)],cr=isCre(m),sc=parseInt($('score').value);
 const subj=cr?`<div class="drow"><span>Шығармашылық емтихан (екі бейіндік пәннің орнына)</span><b>кемінде 5 + 5</b></div>`:`<div class="drow"><span>Бейіндік пән 1 және 2</span><b>кемінде 5 + 5</b></div>`;
 const verd=!isNaN(sc)&&sc>=0&&sc<=140?`<div class="verd ${sc>=n?'ok':'no'}">Сіздің балыңыз ${sc}: ${sc>=n?'шектік балға жетеді.':`шектік балдан ${n-sc} балл төмен.`}</div>`:'';
 const nat=n===50&&!['agr','vet'].includes(fieldOf(c))?' Ұлттық ЖОО-ларға түсу үшін шек 65 балл.':'';
 $('mBody').innerHTML=`<span class="code">${m.code}</span><h3 id="mName">${m.name}</h3><p class="meta">${f?f[0]:'Білім беру саласы нақтыланбаған'}</p>
 <div class="dgrid"><div class="dbox"><span>Шектік бал (мемлекеттік шек)</span><b>${n} балл</b><div class="gbar" aria-hidden="true"><i style="left:0;width:${n/140*100}%"></i></div><div class="gsc"><span>0</span><span>140</span></div></div><div class="dbox"><span>ҰБТ бейіндік пәндері</span><b>${m.combo||'Ресми тізімнен тексеріңіз'}</b></div></div>${verd}
  ${muHtml(c)}
  ${offeredHtml(c)}
  ${salHtml(c)}
  <p class="note">Ақылы бөлімге түсу үшін жалпы балл жоғарыдағы шектен кем болмауы керек.${nat} ЖОО әр бағдарлама бойынша өту балын жоғарырақ белгілей алады. Нақты грант саны мен өту балын univision.kz сайтынан тексеріңіз.</p>
 ${f?`<h4 class="dsec">Бағыт туралы</h4><p class="dtxt">${f[1]}</p><h4 class="dsec">Қайда жұмыс істеуге болады</h4><p class="dtxt">${f[2]}</p>`:''}
 <p class="note">Дереккөз: ҚР Ғылым және жоғары білім министрлігі, 2026 жылғы шекті баллдар; пәндер жұбы: univision.kz.</p>`;
 $('majDlg').showModal();
}
const L3=(kk,ru,en)=>{const l=window.BZ_LANG||'kk';return l==='ru'?ru:l==='en'?en:kk};
const lgM=u=>{const w=u.name.replace(/[«»"()]/g,' ').split(/\s+/).filter(x=>/^[A-ZА-ЯӘҒҚҢӨҰҮҺІ]/.test(x)&&!/^(Қазақ|Қазақстан|Қазақстандық|Халықаралық|Ұлттық|Мемлекеттік)$/.test(x));return((w[0]||u.name)[0]+((w[1]||'')[0]||'')).toUpperCase()};
const doms=c=>[...new Set([...(SITES[c]?[SITES[c]]:[]),...(SITE_EXTRA[c]||[])])];
/* Ресми логотип (ЖОО сайтынан, logos.json) бірінші; болмаса сайт белгісі. DuckDuckGo сұр «>» белгісін бермеуі үшін алынды. */
const LGU=d=>/^(https?:|\/)/.test(d)?[d]:[`https://${d}/apple-touch-icon.png`,`https://www.google.com/s2/favicons?domain=${d}&sz=128`,`https://${d}/favicon.ico`];
const LGL=a=>a.flatMap(LGU);
function lgNext(im){const L=LGL(im.dataset.d.split('|')),i=+im.dataset.i+1;if(i>=L.length){im.remove();return}im.dataset.i=i;im.src=L[i]}
function lgOk(im){const L=LGL(im.dataset.d.split('|'));if(im.naturalWidth<32&&+im.dataset.i<L.length-1){lgNext(im);return}if(im.naturalWidth<16)im.remove();else im.classList.add('ok')}
const lgImg=(a,h,t)=>`<span class="lg" style="--h:${h}"><b class="lgm">${t}</b>${a.length?`<img data-d="${a.join('|')}" data-i="0" src="${LGL(a)[0]}" alt="" loading="lazy" referrerpolicy="no-referrer" onload="lgOk(this)" onerror="lgNext(this)">`:''}</span>`;
const lg=u=>lgImg([...((window.LOGO||{})[u.code]?[LOGO[u.code]]:[]),...doms(u.code)],(+u.code*47)%360,lgM(u));
const lgD=(d,t,h)=>lgImg([d],h,t);
const flg=f=>{let d='';try{d=new URL(f.site).hostname.replace(/^www\./,'')}catch(e){}const w=f.name.split(' (')[0].split(/\s+/).filter(x=>/^[A-Z]/.test(x));const lo=(window.LOGO||{})['f:'+f.id];return (d||lo)?lgImg([...(lo?[lo]:[]),...(d?[d]:[])],(f.name.length*37)%360,((w[0]||'U')[0]+((w[1]||'')[0]||'')).toUpperCase()):''};
/* ===== Ресми деректер: грант саны — ҒЖБМ бұйрықтары (adilet.zan.kz); өту балдары — төменде көрсетілген дереккөздер ===== */
const YRS=[2023,2024,2025,2026],vv=x=>x==null?'—':x;
/* Грант саны — бакалавриат, республикалық бюджет, жалпы тізім. Дереккөз: ҒЖБМ бұйрықтарының ресми мәтіні (adilet.zan.kz):
   2023–2024 — 30.06.2023 №303 (№316 бұйрықтың 6-қосымшасы); 2024–2025 және 2025–2026 — 24.12.2025 №589 (соңғы редакция);
   2026–2027 — 17.07.2026 №340. №193 бұйрықтың жинақталған мәтінінде 2024–2025 бөліміне 2026–2027 сандары түсіп кеткен,
   сондықтан сандар өзгеріс енгізген бұйрықтардың өз мәтінінен алынды (тексерілді 18.12.2026).
   GY[шифр][2023|2024]=[толық оқу, қысқартылған, барлығы]; GC[шифр]=[толық оқу, қысқартылған, барлығы] (2025);
   G26[шифр]=[барлығы, толық оқу, қысқартылған] (2026). Толық оқу — тілдік дайындықты күшейтуге бөлінгендерді қоса. */
/* 2026: квоталар топқа емес, білім беру саласына бөлінеді (сол бұйрық) */
const ADL=id=>`https://adilet.zan.kz/${L3('kaz','rus','rus')}/docs/${id}`;
const SRC_GR={y23:'G23HN000303',y24:'G25HN000589',y25:'G25HN000589',y26:'G26HN000340',dec:'G24HN000193'};
const fmt=n=>n==null?'—':String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ');
function grantRows(c){const o=GY[c]||{},a=GC[c],b=G26[c],r=(y,v,id,n)=>({y,full:v?v[0]:null,short:v?v[1]:null,total:v?v[2]:null,id,n});
 return [r('2023–2024',o[2023],SRC_GR.y23,'№303'),r('2024–2025',o[2024],SRC_GR.y24,'№589'),r('2025–2026',a,SRC_GR.y25,'№589'),r('2026–2027',b&&[b[1],b[2],b[0]],SRC_GR.y26,'№340')]}
function grantHtml(c){const a=GC[c],b=G26[c],f=fieldOf(c),R=grantRows(c);
 if(!R.some(x=>x.total!=null))return `<p class="note">${L3('Бұл топқа 2023–2026 жылдары республикалық бюджеттен жалпы конкурсқа грант бөлінбеген немесе ресми тізімде жоқ.','В 2023–2026 годах этой группе не выделялись гранты из республиканского бюджета по общему конкурсу, либо её нет в официальном списке.','In 2023–2026 this group received no national-budget grants in the general competition, or it is not in the official list.')}</p>`;
 const full25=a?a[0]:null,full26=b?b[1]:null,mx=Math.max(full25||0,full26||0,1);
 const card=(y,full,sub,cls)=>`<div class="gyc ${cls}"><span class="gy-y">${y}</span><b>${full==null?'—':fmt(full)}</b><small>толық күндізгі оқу</small><i class="gy-bar"><i style="width:${full?full/mx*100:0}%"></i></i><em>${sub}</em></div>`;
 let delta='';if(full25!=null&&full26!=null&&full25>0){const d=full26-full25,p=Math.round(d/full25*100);delta=`<p class="gy-d ${d>=0?'up':'down'}">${d>=0?'▲':'▼'} 2026 жылы толық оқуға ${d>=0?'+':''}${fmt(d)} грант (${d>=0?'+':''}${p}%)</p>`}
 const s25=a?`қысқартылған ${fmt(a[1])} · барлығы ${fmt(a[2])}`:'бұл жылы бөлінбеген';
 const s26=b?`қысқартылған ${fmt(b[2])} · барлығы ${fmt(b[0])}`:'бұл жылы бөлінбеген';
 return `<div class="gy">${card(2025,full25,s25,'y25')}${card(2026,full26,s26,'y26')}</div>${delta}
 <div class="xs"><table class="xt"><tr><th>Жыл</th><th>Толық оқу</th><th>Қысқартылған</th><th>Барлығы</th><th>${L3('Бұйрық','Приказ','Order')}</th></tr>
 ${R.map(x=>`<tr><td>${x.y}<a class="xt-o" href="${ADL(x.id)}" target="_blank" rel="noopener noreferrer">${x.n}</a></td><td><b>${fmt(x.full)}</b></td><td>${x.total==null?'—':fmt(x.short)}</td><td>${fmt(x.total)}</td><td><a href="${ADL(x.id)}" target="_blank" rel="noopener noreferrer">${x.n}</a></td></tr>`).join('')}</table></div>
 <p class="note">${L3(`Дереккөз: ҚР Ғылым және жоғары білім министрінің мемлекеттік білім беру тапсырысын бөлу туралы бұйрықтары (adilet.zan.kz) — бакалавриат, республикалық бюджет, жалпы тізім. 2023–2024: 30.06.2023 №303; 2024–2025 және 2025–2026: 24.12.2025 №589 (соңғы редакция, конкурстан кейін нақтыланған); 2026–2027: 17.07.2026 №340. «Толық оқу» — мектеп бітірушілер үшін (тілдік дайындықты күшейтуге бөлінгендерін қоса), «қысқартылған» — колледж бітірушілер үшін. Квоталар, «Серпін», батыс өңірлер, екі дипломды бағдарламалар мен жергілікті бюджет гранттары бұл санға кірмейді. 2026 жылы квоталар топқа емес, бүкіл салаға бөлінеді${Q26[f]?` («${Q26N[f]}» саласына барлығы ${fmt(Q26[f])} квоталық грант)`:''}.`,
`Источник: приказы Министра науки и высшего образования РК о распределении государственного образовательного заказа (adilet.zan.kz) — бакалавриат, республиканский бюджет, общий список. 2023–2024: №303 от 30.06.2023; 2024–2025 и 2025–2026: №589 от 24.12.2025 (последняя редакция, уточнена после конкурса); 2026–2027: №340 от 17.07.2026. «Полное обучение» — для выпускников школ (включая гранты на усиление языковой подготовки), «сокращённое» — для выпускников колледжей. Квоты, «Серпін», западные регионы, двудипломные программы и гранты местного бюджета сюда не входят. В 2026 году квоты распределяются не по группам, а на всю область${Q26[f]?` (всего ${fmt(Q26[f])} квотных грантов на область)`:''}.`,
`Source: orders of the Minister of Science and Higher Education on the distribution of the state educational order (adilet.zan.kz) — bachelor's, national budget, general list. 2023–2024: No. 303 of 30.06.2023; 2024–2025 and 2025–2026: No. 589 of 24.12.2025 (latest version, adjusted after the competition); 2026–2027: No. 340 of 17.07.2026. “Full program” is for school graduates (including grants for extra language preparation), “shortened” is for college graduates. Quotas, “Serpin”, western-region, double-degree and local-budget grants are not included. In 2026 quota grants are allocated to the whole field rather than to each group${Q26[f]?` (${fmt(Q26[f])} quota grants for the field in total)`:''}.`)}</p>`}

/* PS[шифр]={gen:{жыл:[max,min]},rural:{жыл:[max,min]}} — грантқа өту балдары (тек тексерілгендері) */
const gcYear=(c,y)=>y===2025?GC[c]:(GY[c]||{})[y];
/* Грант тарихы: әр жыл — жалпы конкурс (грант саны, Max, Min) және ауылдық квота (Max, Min). Белгісіз мән — «—». */
const gcFull=(c,y)=>y===2026?(G26[c]?G26[c][1]:null):y===2025?(GC[c]?GC[c][0]:null):(((GY[c]||{})[y])||[])[0]??null;
const muHtml=c=>{const d=PS[c]||{},g=d.gen||{},r=d.rural||{};
 /* Жыл бойынша жолдар: Min–Max және грант саны (2026-12-17) */
 const bar=(a,k,lb)=>{const mx=(a||[])[0],mn=(a||[])[1],ok=mx!=null||mn!=null;
  return `<div class="gh-c ${k}${ok?'':' na'}"><small class="gh-l">${lb}</small><span class="gh-v">${ok?`<b>${vv(mn)}</b><em>–</em><b>${vv(mx)}</b>`:'—'}</span></div>`};
 const rows=[...YRS].reverse().map(y=>{const n=gcFull(c,y);return `<div class="gh-r"><b class="gh-y">${y}</b>${bar(g[y],'ge','Жалпы конкурс')}${bar(r[y],'ru','Ауылдық квота')}<div class="gh-n${n==null?' na':''}"><small class="gh-l">Грант саны</small><b>${n==null?'—':fmt(n)}</b></div></div>`}).join('');
 const gen=`<div class="gh"><div class="gh-r gh-hd" aria-hidden="true"><span>Жыл</span><span>Жалпы конкурс</span><span>Ауылдық квота</span><span>Грант саны</span></div>${rows}</div>`;
 const any=YRS.some(y=>g[y]||r[y]);
 return `<details class="acc hist" open><summary>Грантқа өту балдары (Min/Max) және грант саны</summary><div class="ab">${gen}
 <p class="note"><span>Max — грантқа түскендердің ең жоғары балы, Min — ең төменгі балы (күндізгі толық оқу, республикалық тапсырыстың жалпы тізімі). 2026 жылғы балдар ҒЖБМ жариялаған «2026-2027 оқу жылына арналған білім беру гранты иегерлерінің тізімінен» есептелді. Грант саны — республикалық бюджеттен күндізгі толық оқуға жалпы конкурсқа бөлінген гранттар.</span> <span>${any?'2023–2025 жылдардың өту балдары әзірге енгізілмеген («—»).':'2026 жылғы жалпы конкурс тізімінде (күндізгі толық оқу) бұл топ кездеспейді: оның гранттары басқа тізімдерде (мысалы, колледж негізіндегі қысқартылған оқу немесе жеке квоталар). Сондықтан Max/Min көрсетілмеген.'}</span></p>
 <details class="acc sub"><summary>${L3('Грант саны толығырақ: 2023–2026, ресми бұйрықтар','Подробнее о числе грантов: 2023–2026, официальные приказы','Grant numbers in detail: 2023–2026, official orders')}</summary><div class="ab">${grantHtml(c)}</div></details></div></details>`};
function renderUnis(d){
 $('uCount').textContent=d.length+' ЖОО · толық ақпарат үшін басыңыз';
 $('uniList').innerHTML=d.length?d.map((u,i)=>`<div class="lc lc-u" style="--i:${Math.min(i,14)}" role="button" tabindex="0" aria-label="${u.name}: толық ақпарат" onclick="openUni('${u.code}')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openUni('${u.code}')}"><span class="lc-b logo">${lg(u)}</span><span class="lc-cd">${u.code}</span><div class="lc-m"><h3>${u.name}</h3><div class="lc-tg"><span class="ct"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0C18.5 15.4 12 21 12 21z"/><circle cx="12" cy="10" r="2.4"/></svg>${u.city}</span><span>${u.type}</span>${u.research?`<span class="res">${RES()}</span>`:''}</div></div><span class="lc-go" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg></span></div>`).join(''):'<div class="empty">Ештеңе табылмады. Басқа код немесе қала атауын енгізіңіз.</div>';
}

/* ===== ЖОО: жатақхана, әскери кафедра, мамандықтар (ЕПВО тізілімі) ===== */
const UXU=c=>((window.UX||{}).universities||{})[c]||{};
const grpName=g=>{const m=majors.find(x=>x.code===g);if(m)return m.name;const e=((window.UX||{}).extra_groups||{})[g];if(!e)return g;const i={ru:1,en:2}[window.BZ_LANG]||0;return e[i]||e[0]};
const srcA=u=>u?` <a class="src" href="${u}" target="_blank" rel="noopener noreferrer">дереккөз ↗</a>`:'';
/* ===== Рейтинг (QS) және жалақы (ҰСБ) ===== */
function uniRank(c){const R=(window.RANK||{}).universities||{},r=R[c];if(!r)return '';
 const it=[['qs_world_2027','QS World 2027'],['qs_world_2026','QS World 2026'],['qs_asia_2027','QS Asia 2027']].filter(([k])=>r[k]);
 return `<h4 class="relh">Халықаралық рейтинг</h4><div class="facts">${it.map(([k,l])=>`<div class="fact"><i aria-hidden="true">🏆</i><span>${l}</span><b class="yes">${r[k]==='—'?'Тізімнен шықты':'№ '+esc(r[k])}</b>${srcA((RANK.sources||{})[k])}</div>`).join('')}</div><p class="note">QS 2027 бойынша тек ашық жарияланған орындар көрсетілді.</p>`}
function salHtml(c){const S=window.SAL;if(!S)return '';const k=(S.major_sector||{})[c];if(!k)return '';const L=window.BZ_LANG||'kk',sec=S.sectors[k],all=S.sectors.all,nm=x=>L==='ru'?x.ru:L==='en'?x.en:x.kk,f=n=>n.toLocaleString('ru-RU').replace(/,/g,' ');
 const pct=Math.round(sec.wage/all.wage*100);
 return `<h4 class="dsec">Жалақы: сала бойынша орташа</h4><div class="dgrid"><div class="dbox"><span>${esc(nm(sec))}</span><b>${f(sec.wage)} ₸ / ай</b><div class="gbar" aria-hidden="true"><i style="left:0;width:${Math.min(100,sec.wage/1200000*100)}%"></i></div></div><div class="dbox"><span>Ел бойынша орташа</span><b>${f(all.wage)} ₸ / ай</b><small class="pct ${pct>=100?'up':'dn'}">Ел орташасымен салыстырғанда: ${pct}%</small></div></div><p class="note">${esc((S.note||{})[L]||S.note.kk)} Кезең: ${esc(L==='ru'?S.period_ru:L==='en'?S.period_en:S.period)}${srcA(S.source)}</p>`}
function uniFacts(c){const x=UXU(c);
 const dorm=x.dorm===true?'<b class="yes">Бар</b>':'<b class="unk">Расталмады</b>';
 const via=x.military_via&&universities.find(u=>u.code===x.military_via);
 const mil=x.military===true?'<b class="yes">Бар</b>':via?`<b class="yes">Басқа ЖОО арқылы</b><a class="fvia" href="#/uni/${via.code}">${esc(via.name)}</a>`:x.military===false?'<b class="no">Жоқ</b>':'<b class="unk">Расталмады</b>';
 return `<div class="facts"><div class="fact"><i aria-hidden="true">🏠</i><span>Жатақхана</span>${dorm}${srcA(x.dorm_src)}</div><div class="fact"><i aria-hidden="true">🎖</i><span>Әскери кафедра</span>${mil}${srcA(x.military_src)}</div></div>`}
/* Грант конкурсына шекті балл: ЖОО-ның өз кестесі (uni_thresholds.json), болмаса министрлік бекіткен ең төменгі шек */
const NATU=c=>{const u=universities.find(x=>x.code===c);return !!u&&/ұлттық/i.test(u.name)};
function thrMin(uc,g){const m=majors.find(x=>x.code===g);const f=fieldOf(g);let b=+(m&&m.grantScore)||(f==='health'?70:f==='ped'?75:50);
 if(b===50&&NATU(uc)&&f!=='agr'&&f!=='vet')b=65;return b}
function thrOf(uc,g){const U=((window.UT||{}).unis||{})[uc];const v=U&&U.t&&U.t[g];
 if(v&&v[0]!=null)return{v:v[0],own:true,src:U.src};return{v:thrMin(uc,g),own:false}}
function uniPrograms(c){const x=UXU(c),U=((window.UT||{}).unis||{})[c],EP=(x.programs||[]).length>0,P=EP?x.programs:Object.keys((U&&U.t)||{});
 const tag=g=>{const m=majors.find(y=>y.code===g);const k=m&&m.combo||'';return k?(isCre(m)?CRL():k):''}
 const rows=P.map(g=>{const t=thrOf(c,g),has=majors.some(m=>m.code===g),T=tag(g);
  const name=`<h3>${esc(grpName(g))}</h3>${T?`<div class="lc-tg"><span class="${T===CRL()?'cr':'sj'}">${esc(T)}</span></div>`:''}`;
  return `<${has?`a href="#/major/${g}"`:'div'} class="lc" style="--i:${Math.min(P.indexOf(g),14)}"><span class="lc-b">${g.replace(/^BM/,'B')}</span><div class="lc-m">${name}</div><div class="lc-s">${t.own?`<span class="lc-st own" title="ЖОО белгілеген шекті балл (грант конкурсы)"><small>Шекті балл</small><b>${t.v}</b><i>ЖОО</i></span>`:'<span class="lc-st na"><small>Шекті балл</small><i>ЖОО белгілемеген</i></span>'}</div>${has?'<span class="lc-go" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg></span>':'<span class="lc-go off" aria-hidden="true"></span>'}</${has?'a':'div'}>`}).join('');
 const MORE=P.length>8?`<button type="button" class="lc-more" onclick="this.previousElementSibling.classList.remove('clip');this.remove()">${({ru:'Показать все',en:'Show all'}[document.documentElement.lang]||'Барлығын көрсету')} (${P.length})</button>`:'';
 const body=P.length?`<div class="lcl tp${MORE?' clip':''}">${rows}</div>${MORE}`:`<p class="note">Тізілімде бакалавриат бағдарламалары табылмады. Нақты тізімді ЖОО-дан сұраңыз.</p>`;
 const note=U?`${U.via==="list2026"?"Шекті балл: 2026 жылғы грант конкурсына ЖОО белгілеген ең төменгі балл (ЖОО-лардың жиынтық кестесі, күндізгі толық оқу)":U.ny?"Шекті балл: ЖОО сайтындағы қазіргі кесте (кестеде жылы көрсетілмеген)":"Шекті балл: ЖОО-ның 2026-2027 оқу жылына бекіткен кестесі"}${srcA(U.src)}. «ЖОО белгілемеген» — бұл топқа ЖОО 2026 жылғы грант конкурсына шекті балл қоймаған.`:`Бұл ЖОО 2026 жылғы грант конкурсына шекті балдар кестесінде жоқ. Шекті балды ЖОО-ның «Талапкерге» бөлімінен тексеріңіз.`;
 return `<h4 class="relh">Осы университеттегі мамандықтар${P.length?` <small>${P.length} мамандық тобы</small>`:''}</h4>${body}<p class="note">${note}</p>${EP?`<p class="note">Мамандықтар тізімі: Білім беру бағдарламаларының тізілімі (ЕПВО)${srcA(x.programs_src)} · тексерілді 16.11.2026</p>`:''}`}
/* ===== Мамандық: оны оқытатын ЖОО-лар (2026-12-15: аймақ/облыс, 2026 өту балы мен грант саны, сүзгі мен реттеу) ===== */
/* Қала → облыс (ҚР әкімшілік-аумақтық бөлінісі, 2022 жылғы өзгерістермен) */
const REG={'Алматы':0,'Екібастұз':['Павлодар облысы','Павлодарская область','Pavlodar Region'],'Байқоңыр':['Қызылорда облысы','Кызылординская область','Kyzylorda Region'],'Астана':0,'Шымкент':0,'Қарағанды':['Қарағанды облысы','Карагандинская область','Karaganda Region'],'Теміртау':['Қарағанды облысы','Карагандинская область','Karaganda Region'],'Ақтөбе':['Ақтөбе облысы','Актюбинская область','Aktobe Region'],'Өскемен':['Шығыс Қазақстан облысы','Восточно-Казахстанская область','East Kazakhstan Region'],'Орал':['Батыс Қазақстан облысы','Западно-Казахстанская область','West Kazakhstan Region'],'Қызылорда':['Қызылорда облысы','Кызылординская область','Kyzylorda Region'],'Қостанай':['Қостанай облысы','Костанайская область','Kostanay Region'],'Рудный':['Қостанай облысы','Костанайская область','Kostanay Region'],'Арқалық':['Қостанай облысы','Костанайская область','Kostanay Region'],'Павлодар':['Павлодар облысы','Павлодарская область','Pavlodar Region'],'Семей':['Абай облысы','Абайская область','Abai Region'],'Атырау':['Атырау облысы','Атырауская область','Atyrau Region'],'Көкшетау':['Ақмола облысы','Акмолинская область','Akmola Region'],'Түркістан':['Түркістан облысы','Туркестанская область','Turkistan Region'],'Тараз':['Жамбыл облысы','Жамбылская область','Zhambyl Region'],'Ақтау':['Маңғыстау облысы','Мангистауская область','Mangystau Region'],'Жезқазған':['Ұлытау облысы','Улытауская область','Ulytau Region'],'Талдықорған':['Жетісу облысы','Жетысуская область','Zhetysu Region'],'Петропавл':['Солтүстік Қазақстан облысы','Северо-Казахстанская область','North Kazakhstan Region'],'Қаскелең':['Алматы облысы','Алматинская область','Almaty Region']};
const regOf=u=>{const k=u.city_kk||u.city,r=REG[k],i={kk:0,ru:1,en:2}[window.BZ_LANG||'kk']||0;return r===0?L3(`${u.city} қаласы`,`г. ${u.city}`,`${u.city} city`):r?r[i]:u.city};
const regKey=regOf;
const OFS={};
function offeredHtml(code){const ux=(window.UX||{}).universities||{};
 const L=universities.filter(u=>(ux[u.code]&&ux[u.code].programs||[]).includes(code));
 if(!L.length)return `<h4 class="dsec">Бұл мамандықты оқытатын университеттер</h4><p class="note">Бұл мамандықты оқытатын ЖОО тізілімде табылмады.</p>`;
 const mu=(window.MU||{})[code]||{},y=Object.keys(mu).sort().pop(),M=new Map((y?mu[y]:[]).map(r=>[r[0],r]));
 const regs=Object.entries(L.reduce((a,u)=>{const k=regKey(u);a[k]=(a[k]||0)+1;return a},{})).sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0]));
 const withG=L.filter(u=>M.has(u.code)),low=withG.slice().sort((a,b)=>M.get(a.code)[1]-M.get(b.code)[1])[0];
 OFS[code]={r:'',s:'pass',g:false,q:'',n:10};
 return `<section class="ofx" data-code="${code}"><h4 class="dsec">Бұл мамандықты оқытатын университеттер <small>${L.length}</small></h4>
 ${y&&withG.length?`<p class="ofx-sum">${L3(`${y} жылы ${withG.length} ЖОО-да грант бөлінді. Ең төменгі өту балы — <b>${M.get(low.code)[1]}</b> (${esc(low.name)}).`,`В ${y} году гранты получили в ${withG.length} вузах. Самый низкий проходной — <b>${M.get(low.code)[1]}</b> (${esc(low.name)}).`,`In ${y}, grants went to ${withG.length} universities. Lowest passing score: <b>${M.get(low.code)[1]}</b> (${esc(low.name)}).`)}</p>`:''}
 <div class="ofx-bar"><label><span>${L3('Аймақ','Регион','Region')}</span><select data-f="r"><option value="">${L3('Барлығы','Все','All')} (${L.length})</option>${regs.map(([k,n])=>`<option value="${esc(k)}">${esc(k)} (${n})</option>`).join('')}</select></label>
 <label><span>${L3('Реті','Порядок','Sort')}</span><select data-f="s"><option value="pass">${L3('Өту балы ↑','Проходной ↑','Passing ↑')}</option><option value="grants">${L3('Грант көп','Больше грантов','Most grants')}</option><option value="name">${L3('Атауы А–Я','Название А–Я','Name A–Z')}</option></select></label>
 <label class="ofx-q"><span>${L3('Іздеу','Поиск','Search')}</span><input type="search" data-f="q" placeholder="${L3('ЖОО атауы немесе қала','Название вуза или город','University or city')}"></label>
 ${withG.length?`<label class="ofx-c"><input type="checkbox" data-f="g"> ${L3(`Тек ${y} жылы грант бөлінгендер`,`Только с грантами ${y}`,`Only with ${y} grants`)} (${withG.length})</label>`:''}</div>
 <div class="ofx-l"></div>
 <p class="note">${L3(`Өту балы мен грант саны — ${y||2026} жылы осы ЖОО-да осы топқа грант алғандардың ең төменгі балы мен саны (ҒЖБМ грант иегерлерінің тізімі, жалпы конкурс). «Грант тізімінде жоқ» — ${y||2026} жылғы жалпы конкурс тізімінде бұл ЖОО-да осы топқа грант кездеспейді; ақылы бөлім немесе басқа квота болуы мүмкін.`,`Проходной балл и число грантов — минимальный балл и количество обладателей грантов ${y||2026} года в этом вузе по этой группе (список МНВО, общий конкурс). «Нет в списке грантов» — в общем конкурсе ${y||2026} года грантов по этой группе в вузе нет; возможно платное обучение или другие квоты.`,`Passing score and grants: lowest score and number of ${y||2026} grant holders at this university for this group (Ministry list, general competition). “Not in grant list”: no general-competition grants for this group here in ${y||2026}; paid places or other quotas may exist.`)} ${L3('Бағдарламалар тізімі: ЕПВО тізілімі · тексерілді 16.11.2026','Список программ: реестр ЕПВО · проверено 16.11.2026','Programmes: EPVO register · checked 16.11.2026')}</p></section>`}
function offDraw(sec){const code=sec.dataset.code,st=OFS[code];if(!st)return;const ux=(window.UX||{}).universities||{};
 const mu=(window.MU||{})[code]||{},y=Object.keys(mu).sort().pop(),M=new Map((y?mu[y]:[]).map(r=>[r[0],r]));
 const sc=parseInt(($('score')||{}).value),hasSc=!isNaN(sc)&&sc>=0&&sc<=140,q=st.q.trim().toLowerCase();
 let L=universities.filter(u=>(ux[u.code]&&ux[u.code].programs||[]).includes(code)).filter(u=>(!st.r||regKey(u)===st.r)&&(!st.g||M.has(u.code))&&(!q||(u.name+' '+u.city+' '+regOf(u)).toLowerCase().includes(q)));
 const pv=u=>M.has(u.code)?M.get(u.code)[1]:999,gv=u=>M.has(u.code)?M.get(u.code)[2]:-1;
 L.sort(st.s==='name'?(a,b)=>a.name.localeCompare(b.name):st.s==='grants'?(a,b)=>gv(b)-gv(a)||pv(a)-pv(b):(a,b)=>pv(a)-pv(b)||a.name.localeCompare(b.name));
 const tot=L.length,shown=L.slice(0,st.n);
 const row=u=>{const m=M.get(u.code),ok=m&&hasSc?sc>=m[1]:null;
  return `<a class="ofu" href="#/uni/${u.code}"><span class="lc-b logo">${lg(u)}</span><span class="ofu-m"><b>${esc(u.name)}</b><small><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0C18.5 15.4 12 21 12 21z"/><circle cx="12" cy="10" r="2.4"/></svg>${REG[u.city_kk||u.city]?(regOf(u).startsWith(u.city.slice(0,5))?esc(regOf(u)):`${esc(u.city)} · ${esc(regOf(u))}`):esc(regOf(u))} · ${esc(u.type||'')}</small></span>
  ${m?`<span class="ofu-s${ok===true?' ok':ok===false?' no':''}"><small>${L3('Өту балы','Проходной','Passing')} ${y}</small><b>${m[1]}</b><i>${L3(`${m[2]} грант`,`${m[2]} гр.`,`${m[2]} grants`)}</i></span>`:`<span class="ofu-s na"><i>${L3('Грант тізімінде жоқ','Нет в списке грантов','Not in grant list')}</i></span>`}</a>`};
 sec.querySelector('.ofx-l').innerHTML=(tot?shown.map(row).join(''):`<p class="note">${L3('Бұл сүзгі бойынша ЖОО табылмады.','По этому фильтру вузов нет.','No universities for this filter.')}</p>`)+(tot>shown.length?`<button type="button" class="ofx-more">${L3(`Тағы ${tot-shown.length} ЖОО көрсету`,`Показать ещё ${tot-shown.length}`,`Show ${tot-shown.length} more`)}</button>`:'');
}
document.addEventListener('input',e=>{const sec=e.target.closest&&e.target.closest('.ofx');if(!sec)return;const f=e.target.dataset.f,st=OFS[sec.dataset.code];if(!f||!st)return;st[f]=f==='g'?e.target.checked:e.target.value;st.n=10;offDraw(sec)});
document.addEventListener('change',e=>{const sec=e.target.closest&&e.target.closest('.ofx');if(!sec||e.target.type==='search')return;const f=e.target.dataset.f,st=OFS[sec.dataset.code];if(!f||!st)return;st[f]=f==='g'?e.target.checked:e.target.value;st.n=10;offDraw(sec)});
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.ofx-more');if(!b)return;const sec=b.closest('.ofx');OFS[sec.dataset.code].n=999;offDraw(sec)});
/* Бет салынған соң тізімді толтыру */
new MutationObserver(()=>document.querySelectorAll('.ofx:not([data-ok])').forEach(s=>{s.dataset.ok=1;offDraw(s)})).observe(document.body,{childList:true,subtree:true});
/* Ресми мәртебе: ұлттық (Президент Жарлығы) және зерттеу университеті (Үкімет қаулысы) */
const RES=()=>L3('Зерттеу университеті','Исследовательский университет','Research university');
const stT=s=>L3(s,s.replace('Президент шешімі, 2026 жылғы маусым','решение Президента, июнь 2026').replace('Президент шешімі','решение Президента').replace('Жарлық','Указ').replace('қаулы','постановление'),s.replace('Президент шешімі, 2026 жылғы маусым','President’s decision, June 2026').replace('Президент шешімі','President’s decision').replace('Жарлық','Decree').replace('қаулы','Resolution'));
function uniStatus(u){const a=([h,t])=>`<a href="${h}" target="_blank" rel="noopener noreferrer">${esc(stT(t))} ↗</a>`,o=[];
 if(u.national)o.push((u.code==='037'?L3('Ерекше мәртебе','Особый статус','Special status'):L3('Ұлттық мәртебе','Национальный статус','National status'))+': '+a(u.national)+(/Жарлық/.test(u.national[1])?'':L3(' (Жарлық мәтіні әлі жарияланбаған)',' (текст Указа ещё не опубликован)',' (decree text not yet published)')));
 if(u.research)o.push(RES()+': '+a(u.research));
 return o.length?`<p class="usrc" translate="no">${o.join(' · ')}</p>`:''}
/* Оқу ақысы: тек ЖОО-ның өз ресми бағасы, жылы мен дереккөзі қоса көрсетіледі */
function uniFee(u){const f=u.fee,k=({ru:1,en:2})[window.BZ_LANG]||0;
 const info=!f?L3('Бағаны ЖОО-ның ресми сайтынан растай алмадық. Қабылдау комиссиясынан нақтылаңыз.','Подтвердить цену по официальному сайту вуза не удалось. Уточните в приёмной комиссии.','We could not confirm the price on the university’s official website. Please ask the admissions office.')
  :L3('1-курс, күндізгі бакалавриат, бір жылға. ','1 курс, очный бакалавриат, за год. ','First year, full-time bachelor’s, per year. ')+(f.year?L3(`${f.year.replace('-','–')} оқу жылы.`,`${f.year.replace('-','–')} учебный год.`,`${f.year.replace('-','–')} academic year.`):L3('Қай оқу жылына екені ЖОО құжатында жазылмаған.','В документе вуза учебный год не указан.','The university’s document does not state the academic year.'))+(f.note?' '+f.note[k]:'');
 return `<div class="dbox full fee" translate="no"><span>${L3('Оқу ақысы','Стоимость обучения','Tuition')}</span><b>${u.tuition.replace(/ \(.*\)$/,'')}</b><small>${esc(info)}${f?` <a href="${esc(f.src)}" target="_blank" rel="noopener noreferrer">${L3('ресми дереккөз','официальный источник','official source')} ↗</a>`:''}</small></div>`}
function openUni(c){
 const u=universities.find(x=>x.code===c);if(!u)return;
 const m=u.grantScore.match(/^(\d+)\s*-\s*(\d+)$/),site=SITES[c];
 const bar=m?`<div class="gbar" aria-hidden="true"><i style="left:${m[1]/140*100}%;width:${(m[2]-m[1])/140*100}%"></i></div><div class="gsc"><span>0</span><span>140</span></div>`:'';
 const link=site?`<a class="btn site" href="https://${site}" target="_blank" rel="noopener noreferrer">Ресми сайтқа өту: ${site} ↗</a>`:`<a class="btn site alt" href="https://www.google.com/search?q=${encodeURIComponent(u.name+' ресми сайт')}" target="_blank" rel="noopener noreferrer">Ресми сайтты іздеу ↗</a>`;
 $('dBody').innerHTML=`${lg(u)}<span class="code" style="margin-left:10px">ЖОО коды ${u.code}</span><h3 id="dName">${u.name}</h3><p class="meta">${u.type}, ${u.city}</p>
 <div class="dgrid ustat"><div class="dbox"><span>Мәртебесі</span><b>${esc(u.type||'—')}${u.research?`<em class="res">${RES()}</em>`:''}</b></div><div class="dbox"><span>Заңды нысаны</span><b>${u.form&&u.form!=='—'?esc(u.form):'Ресми тізімде көрсетілмеген'}</b></div>${uniFee(u)}</div>
 ${uniStatus(u)}<p class="usrc">${u.form&&u.form!=='—'?'Заңды нысаны: ҰТО-ның 2026–2027 мемлекеттік тапсырыс тізімі және ЕПВО ЖОО анықтамалығы':'Бұл ЖОО ҰТО тізімінде де, ЕПВО анықтамалығында да табылмады, сондықтан заңды нысаны тексерілмеді'} · <a href="https://testcenter.kz/?page_id=49662&lang=ru" target="_blank" rel="noopener noreferrer">testcenter.kz ↗</a> · <a href="https://epvo.kz/#/register/education_program" target="_blank" rel="noopener noreferrer">epvo.kz ↗</a></p>
 ${uniFacts(c)}${uniRank(c)}${uniPrograms(c)}
 <p class="note">Көрсетілген мәліметтер анықтамалық. Нақты шарттарды ЖОО-ның ресми сайтынан тексеріңіз.</p>${link}`;
 $('uniDlg').showModal();
}
['uniDlg','majDlg','forDlg'].forEach(i=>$(i).addEventListener('click',e=>{if(e.target===$(i))$(i).close()}));

const VT=['Нақтылау қажет','Мерзім мен талаптар тексерілген','Ресми дерекпен толық тексерілген'];
/* ===== v23: шетелдік ЖОО тізімі кеңейтілді, деректер жаңартылды (2026 ж. қараша) ===== */
VT.splice(0,3,'Нақтылау қажет','Ішінара тексерілген (оқу ақысы немесе мерзім)','Ресми дерекпен толық тексерілген');

function renderForeign(d){setTimeout(loadPhotos,0);
 $('fCount').textContent=d.length+' университет · толық ақпарат үшін басыңыз';
 $('foreignList').innerHTML=d.length?d.map(f=>`<div class="ur fo" data-id="${f.id}" role="button" tabindex="0" aria-label="${f.name}: толық ақпарат" onclick="openForeign('${f.id}')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openForeign('${f.id}')}"><span class="fh"><span class="ctag">${f.country}</span>${typeof f.usd==='number'?`<span class="ctag fee">${f.usd===0?(window.BZ_FEE0||'Оқу ақысы жоқ'):'$'+f.usd.toLocaleString('en-US')+(window.BZ_FEEY||' / жыл')}</span>`:''}${flg(f)}</span><span class="n">${f.name}<i class="vt v${f.ver}" title="${VT[f.ver]}"></i><small>${f.kz}</small></span><span>${f.city}</span><button class="hb" onclick="event.stopPropagation();openForeign('${f.id}',1)">Тарихы →</button></div>`).join(''):'<div class="empty">Ештеңе табылмады.</div>';
}
function openForeign(id,hs){
 const f=FOREIGN.find(x=>x.id===id);if(!f)return;S.lf=f;S.last='f';
 $('fBody').innerHTML=`${flg(f)}<span class="code" style="margin-left:10px">${f.country}</span><h3 id="fName">${f.name}</h3><p class="meta">${f.kz}, ${f.city}</p>
 <div class="dgrid"><div class="dbox"><span>Оқу ақысы</span><b>${f.tuition}</b></div><div class="dbox"><span>Мерзімдер</span><b>${f.deadlines}</b></div></div>
 <p class="note">${f.tuition_note}</p>
 <h4 class="fsec">Мекенжайы</h4><p class="dtxt">${f.address}</p>
 <h4 class="fsec">Түсу талаптары</h4>${f.entry.map(r=>`<div class="drow"><span>${r[0]}</span><b style="white-space:normal;text-align:right;max-width:62%">${r[1]}</b></div>`).join('')}
 <h4 class="fsec">Түсу процесі</h4><ol class="fol">${f.process.map(s=>`<li>${s}</li>`).join('')}</ol>
 <h4 class="fsec">Қаржылық көмек</h4><p class="dtxt">${f.aid}</p>
 <div class="vrf"><b>Деректің тексерілу жағдайы: ${VT[f.ver]}.</b> ${f.status}${f.ver>0?' Тексерілген уақыты: 2026 жылдың қазаны.':''} Бағалар мен мерзімдер өзгереді, өтініш бермес бұрын ресми бетті қараңыз.<br>${f.sources.map(s=>`<a href="${s[1]}" target="_blank" rel="noopener noreferrer">${s[0]}</a>`).join('<br>')}</div>
 <a class="btn site" style="margin-top:16px" href="${f.site}" target="_blank" rel="noopener noreferrer">Ресми сайтқа өту ↗</a>`;
 if(PH[f.id])$('fBody').insertAdjacentHTML('afterbegin',`<img class="fph" src="${PH[f.id]}" alt="${f.name}">`);$('fBody').insertAdjacentHTML('beforeend',histHtml(f.id,hs));$('forDlg').showModal();if(hs)setTimeout(()=>$('hist').scrollIntoView({block:'start'}),80);
}
function filterData(){
 const srch=document.body.dataset.page==='search',g=$('q').value.trim().toLowerCase(),lv=id=>($(id)&&$(id).value||'').trim().toLowerCase();
 const qm=srch?g:lv('mQ'),qu=srch?g:lv('uQ'),qf=srch?g:lv('fQ'),ut=srch?'':($('uT')&&$('uT').value||'');
 renderMajors(majors.filter(m=>(srch||!S.mf||fieldOf(m.code)===S.mf)&&(m.name.toLowerCase().includes(qm)||m.code.toLowerCase().includes(qm)||(m.combo||'').toLowerCase().includes(qm))));
 {let fl=FOREIGN.filter(f=>(srch||!S.fc||f.country===S.fc)&&[f.name,f.kz,f.country,f.city].join(' ').toLowerCase().includes(qf));
 /* Шетел ЖОО сүзгісі: жылдық оқу ақысы (USD), шетелдіктерге need-blind көмек, арзаннан реттеу */
 if(!srch){if(S.fb)fl=fl.filter(f=>typeof f.usd==='number'&&f.usd<=S.fb);if(S.fn)fl=fl.filter(f=>/need-blind/i.test(f.aid||''));if(S.fs==='cheap')fl=[...fl].sort((a,b)=>(typeof a.usd==='number'?a.usd:1e9)-(typeof b.usd==='number'?b.usd:1e9))}
 renderForeign(fl)}
 renderUnis(universities.filter(u=>(srch||!S.uc||u.city===S.uc)&&(!ut||(ut==='research'?!!u.research:u.type===ut))&&(u.name.toLowerCase().includes(qu)||u.code.includes(qu)||u.city.toLowerCase().includes(qu))));
}
function hint(v){$('q').value=v;filterData();go('#/search')}
function calc(){
 const s=parseInt($('score').value),o=$('calcOut');
 if(isNaN(s)||s<0||s>140){o.textContent='Қате: 0 мен 140 аралығындағы балды енгізіңіз.';return}
 const ok=majors.filter(m=>!isCre(m)&&s>=parseInt(m.grantScore)),cr=majors.filter(m=>isCre(m)&&s>=parseInt(m.grantScore));
 o.innerHTML=`Сіздің балыңыз: <b>${s}</b>. Шектік балға жететін мамандықтар: <b>${ok.length}</b>. Шығармашылық емтихан тапсырылатын бағыттар: <b>${cr.length}</b>.<div class="chips">${ok.slice(0,14).map(m=>`<span>${m.code} ${m.name}</span>`).join('')}${ok.length>14?`<span>және тағы ${ok.length-14}</span>`:''}</div>`;
}
/* ===== BilimIzde AI: жергілікті «сарапшы» қозғалтқыш ===== */
const KZM={'ә':'а','ғ':'г','қ':'к','ң':'н','ө':'о','ұ':'у','ү':'у','һ':'х','і':'и','ё':'е'};
const nz=s=>String(s).toLowerCase().replace(/[әғқңөұүһіё]/g,c=>KZM[c]).replace(/[^a-zа-я0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const st=w=>w.slice(0,5), esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const toks=s=>nz(s).split(' ').filter(w=>w.length>2).map(st);
const MN=majors.map(m=>({m,k:[...new Set(toks(m.name+' '+(m.alt||'')))]})), UN=universities.map(u=>({u,k:[...new Set(toks(u.name+' '+u.city+' '+(u.alt||'')))]}));
/* Қысқартылған атаулар (nz() арқылы өткен мәтінде) */
const UALIAS=[['казну|казуу|казгу|kaznu|аль фараби|ал фараби','027'],['ену(?= |$|да|га|ге|ды)|еуу|enu(?= |$)|гумил','013'],['казнту|казутзу|сатпаев|сатбаев|satbayev','029'],['казнпу|казупу','007'],['кбту|kbtu|каз британ','421'],['сду|sdu','302'],['муит|iitu|хату','190'],['аиту|aitu|астана айти|astana it','522'],['нархоз|narxoz','021'],['кимэп|кимеп|kimep','979'],['казгюу|kazguu|казгуу','174'],['алмау|almau','083'],['казнму|казумму|асфендияр','026'],['казнау|казнаиу|казуазу','024'],['казумо|абылай хан|ablai khan','023'],['ауезов|ауэзов','045']].map(([r,c])=>[new RegExp('(?:^| )(?:'+r+')'),c]);
const aliasU=q=>{const a=UALIAS.find(([r])=>r.test(nz(q)));return a&&universities.find(u=>u.code===a[1])};
const idf=(L=>{const d={};L.forEach(e=>e.k.forEach(w=>d[w]=(d[w]||0)+1));return w=>Math.log((L.length+1)/((d[w]||0)+.5))});
const idM=idf(MN),idU=idf(UN);
const SYN=[['программист|кодер|разработ|бағдарламашы|айти|\\bit\\b|компьютер|хакер|интеллект|кибер','ақпараттық технологиялар компьютерлік қауіпсіздік криптология модельдеу'],
['дәрігер|врач|доктор|медицин|хирург|медбике|мейіргер|фармацевт|стоматолог|емші','медицина педиатрия фармация мейіргер медициналық'],
['мұғалім|мугалим|учител|педагог|тәрбиеші|воспитател','мұғалімдерін педагогика даярлау'],
['заңгер|юрист|адвокат|прокурор|судья|құқық|кукык|право','құқық юриспруденция'],
['экономист|банк|финанс|қаржы|бизнес|менеджер|маркетолог|бухгалтер|аудит','экономика қаржы менеджмент маркетинг аудит'],
['инженер|строител|құрылыс|сәулет|архитект|энергет|мұнай|нефть|механик|металл|көлік|транспорт|тау-кен','құрылыс сәулет энергетика мұнай механика металлургия көлік тау-кен'],
['журналист|блогер|тілші|репортер|\\bpr\\b|пиар','журналистика қоғаммен байланыс'],['психолог','психология'],
['аудармашы|переводчик|лингвист|филолог','аударма филология шет тілі'],
['әртіс|актер|артист|музыкант|музыка|өнер|дизайн|хореограф|режиссер|художник|сурет','өнер театр музыка дизайн хореография режиссура бейнелеу'],
['ветеринар|аграр|фермер|агроном|орман|балық','ветеринария өсімдік мал орман балық агроинженерия'],
['турист|мейманхана|отель|ресторан|гид','туризм мейманхана мейрамхана тынығу'],
['тарихшы|археолог|историк','тарих археология этнология'],['дипломат|халықаралық|международн|саясат|политолог','халықаралық саясаттану дипломатия'],
['ұшқыш|пилот|авиация|самолет|ұшақ','әуе ұшатын'],['химик','химия химиялық'],['биолог','биологиялық биология'],['физик','физика'],['математик','математика статистика'],
['экология|қоршаған','қоршаған орта'],['әлеуметтік жұмыс|социальный','әлеуметтік жұмыс']].map(([r,e])=>[new RegExp(nz(r.replace(/\\b/g,'')).replace(/ /g,'|').replace(/\|\|/g,'|')),toks(e)]);
const SUBJ=[['математик','Математика'],['физик','Физика'],['информатик|программир','Информатика'],['биолог','Биология'],['хими','Химия'],['географ','География'],['тарих|истори','Дүниежүзі тарихы'],['шет тил|шетел|агылшын|англий|иностран','Шет тілі'],['казак тил|орыс тил|русск|адебиет|литератур','әдебиеті'],['кукык|право','Құқық'],['шыгармашыл|творч','Шығармашылық']];
const CITYALIAS={ураль:'Орал',семип:'Семей',усть:'Өскемен',алма:'Алматы',нур:'Астана',акмол:'Астана',гурье:'Атырау'};
const CITIES=[...new Set(universities.map(u=>u.city))];
const S={score:null,lm:null,lu:null,flow:null};
const mbox=()=>$('msgs');
const num=s=>parseInt(String(s).replace(/\D/g,''));
const tmin=u=>u.fee.min,tmax=u=>u.fee.max||u.fee.min;
const thr=m=>parseInt(m.grantScore);
const sc=()=>S.score!=null?S.score:(v=>isNaN(v)||v<0||v>140?null:v)(parseInt($('score').value));
const cm=m=>`<button class="ch" onclick="openMajor('${m.code}')">${m.code} ${esc(m.name.length>46?m.name.slice(0,44)+'…':m.name)} <i>${thr(m)}</i></button>`;
const cu=u=>`<button class="ch" onclick="openUni('${u.code}')">${esc(u.name.length>50?u.name.slice(0,48)+'…':u.name)} <i>${u.city}</i></button>`;
const chips=(a,f,n=10)=>`<div class="chs">${a.slice(0,n).map(f).join('')}${a.length>n?`<span class="more">және тағы ${a.length-n}</span>`:''}</div>`;
function bubble(html,me){const d=document.createElement('div');if(me){d.className='me';d.textContent=html}else d.innerHTML=html;mbox().appendChild(d);mbox().scrollTop=mbox().scrollHeight;return d}
function setQR(a){$('sbadge').textContent=S.score!=null?'Балыңыз: '+S.score:'';$('qr').innerHTML=a.map(t=>`<button onclick="say(this.textContent)">${esc(t)}</button>`).join('')}
function say(t){$('aiIn').value=t;askAI()}
function clearChat(){mbox().innerHTML='';S.flow=null;S.lm=S.lu=null;greet(true)}
function greet(first){bubble(`Сәлем! Мен <b>BilimIzde AI</b> көмекшісімін. Мамандық, ЖОО және ҰБТ туралы сұра.`);setQR(['Мамандық таңдау тесті','B057 деген не?','Алматыдағы ЖОО','Ең арзан университеттер','110 балл бар, не істей аламын?','ҰБТ құрылымы'])}
function bestM(q,extra=[]){const t=[...new Set([...toks(q),...extra])];return MN.map(e=>({m:e.m,s:t.reduce((a,w)=>a+(e.k.includes(w)?idM(w):0),0)})).filter(x=>x.s>0).sort((a,b)=>b.s-a.s||thr(a.m)-thr(b.m))}
function bestU(q){const al=aliasU(q);if(al)return[{u:al,s:99}];const t=[...new Set(toks(q))];return UN.map(e=>({u:e.u,s:t.reduce((a,w)=>a+(e.k.includes(w)?idU(w):0),0)})).filter(x=>x.s>0).sort((a,b)=>b.s-a.s)}
function cityOf(q){const t=nz(q).split(' ');for(const w of t){const s=st(w);for(const c of CITIES)if(st(nz(c))===s)return c;for(const k in CITYALIAS)if(w.startsWith(k))return CITYALIAS[k]}return null}
function uniCard(u){S.lu=u;S.last='u';const g=u.grantScore.match(/^(\d+)\s*-\s*(\d+)$/),site=SITES[u.code];
 return `<b>${esc(u.name)}</b><br>Код: <b>${u.code}</b> · ${u.type} · ${u.city}<br>Грант балдары: <b>${u.grantScore}</b><br>Оқу ақысы: <b>${u.tuition}</b>${g&&sc()!=null?`<br>${sc()>=+g[2]?'Балыңыз бұл ЖОО-ның жоғарғы шегіне де жетеді.':sc()>=+g[1]?'Балыңыз ЖОО-ның ауқымында тұр, бірақ нақты өту балы бағдарламаға байланысты.':'Балыңыз бұл ЖОО-ның төменгі шегінен төмен.'}`:''}<div class="chs"><button class="ch" onclick="openUni('${u.code}')">Толық ақпарат</button>${site?`<a class="ch" href="https://${site}" target="_blank" rel="noopener noreferrer">Ресми сайт ↗</a>`:''}</div>`}
function majCard(m){S.lm=m;S.last='m';const f=FIELDS[fieldOf(m.code)],s=sc();
 return `<b>${m.code} ${esc(m.name)}</b><br>Шектік бал: <b>${thr(m)}</b>${m.combo?`<br>Пәндер: <b>${m.combo}</b>`:''}${f?`<br>Сала: ${f[0]}`:''}${s!=null?`<br>${s>=thr(m)?'Балыңыз шектен асады.':`Шекке жету үшін тағы ${thr(m)-s} балл керек.`}`:''}<div class="chs"><button class="ch" onclick="openMajor('${m.code}')">Толық ақпарат</button></div>`}
function startQuiz(){S.flow={step:1,subj:[]};const o=['Математика','Физика','Информатика','Биология','Химия','География','Тарих','Шет тілі','Тіл және әдебиет','Құқық','Өнер'];
 bubble('Тест: бірнеше сұрақпен саған сай мамандықтарды таңдаймын. <b>1/2.</b> Қай пәндер ұнайды? Бірнешеуін басып, «Дайын» деп жаз.');
 $('qr').innerHTML=o.map(t=>`<button class="tg" onclick="this.classList.toggle('on')">${t}</button>`).join('')+`<button class="go" onclick="quizNext()">Дайын</button>`}
function quizNext(){const sel=[...document.querySelectorAll('#qr .tg.on')].map(b=>b.textContent);if(!sel.length){bubble('Кемінде бір пәнді таңда.');return}
 S.flow={step:2,subj:sel};bubble(sel.join(', '),1);
 if(sc()!=null)return quizEnd();
 bubble('<b>2/2.</b> ҰБТ-дағы болжамды балың қанша? Санды жаз немесе ауқымды таңда.');
 $('qr').innerHTML=[['50–69',50],['70–89',70],['90–109',90],['110–124',110],['125+',125]].map(([l,v])=>`<button onclick="S.score=${v};$('score').value=${v};bubble('${l}',1);quizEnd()">${l}</button>`).join('')}
function quizEnd(){const map={'Тарих':'Дүниежүзі тарихы','Тіл және әдебиет':'әдебиеті','Өнер':'Шығармашылық'},sel=S.flow.subj.map(x=>map[x]||x),s=sc();S.flow=null;
 const r=majors.map(m=>({m,n:sel.filter(x=>(m.combo||'').includes(x)).length})).filter(x=>x.n>0).sort((a,b)=>b.n-a.n||thr(a.m)-thr(b.m)),ok=r.filter(x=>thr(x.m)<=s),no=r.length-ok.length;
 const both=ok.filter(x=>x.n>1);
 bubble(ok.length?`Балың <b>${s}</b> болса, таңдаған пәндер бойынша <b>${ok.length}</b> мамандық шектік балға жетеді.${both.length?` Екі пәнің де сәйкес келетіндері: <b>${both.length}</b>.`:''}${chips((both.length?both:ok).map(x=>x.m),cm,10)}${no?`Тағы ${no} мамандыққа балың жетпейді, оларға дайындалсаң болады.`:''}`:`Бұл пәндер бойынша балың (${s}) шектен төмен. Балды көтеру үшін дайындықты күшейтіп көр немесе басқа пәндерді таңда.`);
 setQR(['Мамандық таңдау тесті','Шектік балл туралы','Ең арзан университеттер','Алматыдағы ЖОО'])}
const FACTS={ubt:'ҰБТ-да үш міндетті пән (Қазақстан тарихы, Оқу сауаттылығы, Математикалық сауаттылық) және екі бейіндік пән тапсырылады. Барлығы 120 тапсырма, ең жоғары нәтиже 140 балл. Қазақстан тарихы мен әр бейіндік пәннен (немесе шығармашылық емтиханнан) кемінде 5, ал Оқу және Математикалық сауаттылықтан кемінде 3 балл жинау керек.',
 thr:'Мемлекеттік шектік баллдар: Педагогикалық ғылымдар мен Құқық бағыттары үшін 75 балл, Денсаулық сақтау үшін 70, қалған бағыттар үшін 50. Ұлттық ЖОО-ларға түсу шегі 65 балл. ЖОО әр бағдарлама бойынша өту балын жоғарырақ белгілей алады, ал грантқа нақты өту балы әдетте шектен жоғары болады.',
 grant:'2026–2027 оқу жылына бакалавриатқа 75 371 мемлекеттік грант бөлінген. Грант байқауына қатысу үшін ҰБТ-дан шектік балл жинау керек, ал грантты өтініштерді баллға қарай саралап береді. Нақты өту балдарын сайттағы «Өткен жылдар» бетінен қараңыз.'};
function reply(raw){
 const q=nz(raw),low=raw.toLowerCase();let m;
 const ms=low.match(/(?:^|[^a-zа-я0-9])(?:b|в)(m?)\s?(\d{3})(?!\d)/i),sm=/\b(75|70|50)\b\s*бал[а-я]*\s+(мамандык|шек|порог|багыт)/.test(q)?null:q.match(/(\d{2,3})\s*(?:бал|ұпай|упай)/)||q.match(/(?:бал|убт|ент|набрал|жинад)\D{0,12}(\d{2,3})/);
 let scoreSet=false;if(sm&&+sm[1]>=0&&+sm[1]<=140){S.score=+sm[1];$('score').value=S.score;scoreSet=true}
 {const fx=foreignAI(q,low);if(fx&&!scoreSet)return fx}
 if(/^(салем|привет|здравств|hello|hi$|ассалау|кайырлы)/.test(q))return{h:'Сәлем! Қалай көмектесе аламын? Мамандық, ЖОО немесе ҰБТ балы туралы сұраңыз.',qr:['Мамандық таңдау тесті','Алматыдағы ЖОО','ҰБТ құрылымы']};
 if(/рахмет|спасибо|thank|сагол/.test(q))return{h:'Оқасы жоқ! Басқа сұрақ болса, жаза беріңіз.'};
 if(/^(комек|помощ|help)|что умеешь|сен не истей|мумкиндик/.test(q))return{h:`Мен мыналарды істей аламын: <br>• мамандықты шифр немесе атау бойынша табу (B057, «дәрігер», «IT»)<br>• ЖОО-ны код, атау немесе қала бойынша табу<br>• балға қарай мамандықтарды сүзу («110 балл бар»)<br>• пәндер жұбы бойынша іздеу («Математика + Физика»)<br>• ең арзан/қымбат ЖОО, екі ЖОО-ны немесе мамандықты салыстыру<br>• мамандық таңдау тесті`,qr:['Мамандық таңдау тесті','Математика және физика','Салыстыр B057 және B058']};
 if(/тест|викторин|подбер|нени оку|нени оки|не окыр|кайда тус|тандауга/.test(q))return{fn:startQuiz};
 if(/шектик бал|порог|шек бал|минимал/.test(q)||/^\d{2}\s*бал.*шек/.test(q))return{h:FACTS.thr,qr:['75 балл мамандықтар','70 балл мамандықтар','ҰБТ құрылымы']};
 if(/(75|70|50)\s*(бал|порог)/.test(q)&&/мамандык|специальн|список|ким/.test(q)||/мамандык.*\b(75|70)\b/.test(q)){const v=+(q.match(/\b(75|70|50)\b/)||[])[1],a=majors.filter(x=>thr(x)===v);return{h:`Шектік бал <b>${v}</b> болатын мамандықтар: <b>${a.length}</b>.${chips(a,cm,12)}`}}
 if(/(^| )(убт|ент)( |$)/.test(q)&&/курылым|структур|канша|сколько|максимал|пан|предмет|тапсыр|сдава/.test(q))return{h:FACTS.ubt,qr:['Шектік балл туралы','Грант туралы']};
 if(/грант/.test(q)&&!ms&&!/жоо|унив/.test(q)&&!aliasU(q))return{h:FACTS.grant,qr:['Шектік балл туралы','ҰБТ құрылымы']};
 if(/салыстыр|сравн|\bvs\b|кайсысы/.test(q)){
  const cs=[...low.matchAll(/(?:^|[^a-zа-я0-9])(?:b|в)(m?)\s?(\d{3})(?!\d)/gi)].map(x=>majors.find(a=>a.code===('B'+x[1]+x[2]).toUpperCase()||a.code==='B'+x[2]||a.code==='BM'+x[2])).filter(Boolean);
  if(cs.length>=2){const[a,b]=cs;return{h:`<table class="cmp"><tr><th></th><th>${a.code}</th><th>${b.code}</th></tr><tr><td>Атауы</td><td>${esc(a.name)}</td><td>${esc(b.name)}</td></tr><tr><td>Шектік бал</td><td>${thr(a)}</td><td>${thr(b)}</td></tr><tr><td>Пәндер</td><td>${a.combo||'—'}</td><td>${b.combo||'—'}</td></tr><tr><td>Сала</td><td>${(FIELDS[fieldOf(a.code)]||['—'])[0]}</td><td>${(FIELDS[fieldOf(b.code)]||['—'])[0]}</td></tr></table>`};}
  const us=[],seen=new Set();q.split(/ және | и | мен |,| vs /).forEach(p=>{const r=bestU(p)[0];if(r&&r.s>1.5&&!seen.has(r.u.code)){seen.add(r.u.code);us.push(r.u)}});
  if(us.length>=2){const[a,b]=us;return{h:`<table class="cmp"><tr><th></th><th>${a.code}</th><th>${b.code}</th></tr><tr><td>Атауы</td><td>${esc(a.name)}</td><td>${esc(b.name)}</td></tr><tr><td>Қала</td><td>${a.city}</td><td>${b.city}</td></tr><tr><td>Түрі</td><td>${a.type}</td><td>${b.type}</td></tr><tr><td>Грант балдары</td><td>${a.grantScore}</td><td>${b.grantScore}</td></tr><tr><td>Оқу ақысы</td><td>${a.tuition}</td><td>${b.tuition}</td></tr></table>`};}
  return{h:'Салыстыру үшін екі мамандық шифрын (мысалы, B057 және B058) немесе екі ЖОО атауын жазыңыз.'}}
 if(ms){const m=majors.find(a=>a.code===('B'+ms[1]+ms[2]).toUpperCase())||majors.find(a=>a.code==='B'+ms[2]||a.code==='BM'+ms[2]);if(m)return{h:majCard(m),qr:['Қандай пәндер керек?','Қайда жұмыс істеймін?']};return{h:`«${esc(ms[0].trim().toUpperCase())}» шифрлы мамандық табылмады. Шифрды тексеріп, қайта жазыңыз.`}}
{const bu0=!scoreSet&&!cityOf(q)&&bestU(q)[0],au=!scoreSet&&aliasU(q)||(bu0&&bu0.s>=4&&/оку ак|бага|цена|стоим|стоит|кун/.test(q)&&!/арзан|дешев|кымбат|дорог/.test(q)?bu0.u:null);
 if(au){if(/оку ак|бага|цена|стоим|стоит|кун/.test(q)){S.lu=au;S.last='u';return{h:`<b>${esc(au.name)}</b>: ${L3('оқу ақысы','стоимость обучения','tuition')} <b>${au.tuition}</b>.<div class="chs">${cu(au)}</div>`,qr:['Ресми сайты қандай?','Ең арзан университеттер']}}return{h:uniCard(au),qr:['Оқу ақысы қанша?','Ресми сайты қандай?']}}}
const fo=FOREIGN.find(f=>f.keys.some(k=>(q+' ').includes(k)));
 if(fo){S.lf=fo;S.last='f';return{h:`<b>${fo.name}</b> (${fo.country}, ${fo.city})<br>Оқу ақысы: <b>${fo.tuition}</b><br>Мерзімдер: ${fo.deadlines}<div class="chs"><button class="ch" onclick="openForeign('${fo.id}')">Толық ақпарат</button></div>`,qr:['Шетелдік университеттер']}}
 if(/шетел|зарубеж|abroad|foreign/.test(q))return{h:`Шетелдік топ университеттер бөлімінде ресми деректен тексерілген университеттер бар. Қазір: ${FOREIGN.length}.${chips(FOREIGN,f=>`<button class="ch" onclick="openForeign('${f.id}')">${f.name.split(' (')[0]} <i>${f.country}</i></button>`,6)}`};
 const uc=q.match(/(?:жоо|вуз|унив\w*|код\w*)\D{0,8}\b(\d{3})\b/)||(/^\d{3}$/.test(q)?[0,q]:null);
 if(uc){const u=universities.find(a=>a.code===uc[1]);if(u)return{h:uniCard(u),qr:['Оқу ақысы қанша?','Ресми сайты қандай?']}}
 const sj=SUBJ.filter(([r])=>new RegExp(r).test(q)).map(x=>x[1]);
 if(sj.length&&(sj.length>1||/пан|предмет|комбинац|кажет|керек|тапсыр|сдава|кандай/.test(q))){const a=majors.filter(m=>sj.every(x=>(m.combo||'').includes(x))),s=sc(),ok=s!=null?a.filter(m=>thr(m)<=s):a;
  if(a.length)return{h:`<b>${sj.join(' + ')}</b> пәндері бар мамандықтар: <b>${a.length}</b>.${s!=null?` Балыңызға (${s}) сәйкес келетіні: <b>${ok.length}</b>.`:''}${chips(ok.length?ok:a,cm,12)}`,qr:['Мамандық таңдау тесті','Шектік балл туралы']}}
 if(/арзан|дешев|cheap|кымбат|дорог/.test(q)||(/окы ак|оку ак|бага|цена|стоим|стоит|кун/.test(q)&&!S.lu)){const exp=/кымбат|дорог/.test(q),c=cityOf(q),L=universities.filter(u=>u.fee&&(!c||u.city===c||u.city_kk===c)).sort((a,b)=>exp?tmax(b)-tmax(a):tmin(a)-tmin(b)).slice(0,6);
  if(!L.length)return{h:L3(`${c}: ресми расталған оқу ақысы бар ЖОО жоқ.`,`${c}: нет вузов с подтверждённой стоимостью.`,`${c}: no universities with a confirmed tuition fee.`)};
  return{h:`${c?c+' қаласында ':''}${exp?'ең қымбат':'ең арзан'} ЖОО-лар:<br>${L.map(u=>`• <b>${esc(u.name)}</b>: ${u.tuition}`).join('<br>')}${chips(L,cu,6)}`}}
 const c=cityOf(q);
 if(c&&/жоо|унив|вуз|институт|академ|окуорын|кайда|кандай|список|тізім|бар|институты|в |да |де |та |те /.test(q+' ')&&(bestU(q.split(nz(c)).join(' '))[0]||{s:0}).s<3){const L=universities.filter(u=>u.city===c);
  return{h:`<b>${c}</b> қаласында <b>${L.length}</b> ЖОО бар.${chips(L,cu,12)}`,qr:['Ең арзан университеттер',`${c} ең қымбат ЖОО`]}}
 const ex=SYN.filter(([r])=>r.test(q)).flatMap(x=>x[1]),bm=bestM(q,ex),bu=bestU(q);
 if(bu[0]&&bu[0].s>=3&&(!bm[0]||bu[0].s>=bm[0].s+1))return{h:uniCard(bu[0].u),qr:['Оқу ақысы қанша?','Ресми сайты қандай?']};
 if(bm.length&&(bm[0].s>=2.4||ex.length)){const s=sc(),pool=bm.filter(x=>x.s>=bm[0].s*.5).map(x=>x.m),ok=s!=null?pool.filter(m=>thr(m)<=s):pool,no=pool.length-ok.length;
  if(bm[0].s>=5.5&&!ex.length&&bm[0].s>bm[1]?.s*1.4)return{h:majCard(bm[0].m),qr:['Қандай пәндер керек?','Қайда жұмыс істеймін?']};
  return{h:`Сұрауыңызға сәйкес <b>${pool.length}</b> мамандық таптым.${s!=null?` Балыңызға (${s}) жететіні: <b>${ok.length}</b>${no?`, жетпейтіні: ${no}`:''}.`:' Балыңызды жазсаңыз, шектік баллға қарай сүзіп беремін.'}${chips(ok.length?ok:pool,cm,10)}`,qr:['Мамандық таңдау тесті','Шектік балл туралы']}}
 const fu=()=>{const l=S.lu;if(!l)return;if(/оку ак|бага|цена|стоим|стоит|кун/.test(q))return{h:`<b>${esc(l.name)}</b>: оқу ақысы <b>${l.tuition}</b>.`};if(/грант|бал/.test(q))return{h:`<b>${esc(l.name)}</b>: грант балдары <b>${l.grantScore}</b>.`};if(/сайт|site|силтеме|ссылк/.test(q)){const w=SITES[l.code];return{h:w?`Ресми сайты: <a class="ch" href="https://${w}" target="_blank" rel="noopener noreferrer">${w} ↗</a>`:`Сайт мекенжайы базада жоқ. <a class="ch" target="_blank" rel="noopener noreferrer" href="https://www.google.com/search?q=${encodeURIComponent(l.name+' ресми сайт')}">Іздеу ↗</a>`}}if(/кала|город|кайда/.test(q))return{h:`${esc(l.name)}: <b>${l.city}</b> қаласында орналасқан.`}};
 const fm=()=>{const l=S.lm;if(!l)return;if(/пан|предмет|комбин/.test(q))return{h:`<b>${l.code}</b> үшін ҰБТ пәндері: <b>${l.combo||'ресми тізімнен тексеріңіз'}</b>.`};if(/бал|порог|шек/.test(q))return{h:`<b>${l.code}</b> шектік балы: <b>${thr(l)}</b>.`};if(/жумыс|карьер|ким бол|работ|кайда/.test(q)){const f=FIELDS[fieldOf(l.code)];if(f)return{h:`<b>${esc(l.name)}</b> (${f[0]}): ${f[2]}`}}};
 if(!scoreSet)for(const f of S.last==='m'?[fm,fu]:[fu,fm]){const r=f();if(r)return r}
 if(scoreSet){const s=S.score,ok=majors.filter(x=>thr(x)<=s),c75=ok.filter(x=>thr(x)===75).length,c70=ok.filter(x=>thr(x)===70).length;
  return{h:`Балыңыз: <b>${s}</b>. ${ok.length} мамандықтың шектік балына жетесіз (75 балдық бағыттар: ${c75}, денсаулық сақтау: ${c70}). Қай сала қызықтырады? Мысалы, «IT», «медицина», «құрылыс».${s<50?' 50 баллдан төмен болғандықтан, қазір түсу шарты орындалмайды.':''}`,qr:['IT мамандықтары','Медицина','Құрылыс пен энергетика','Мамандық таңдау тесті']}}
 {const kb=kbAnswer(q);if(kb)return kb}
 return{fb:1,h:`«${esc(raw.slice(0,60))}» бойынша нақты жауап таба алмадым. Мына түрде сұрап көріңіз: мамандық шифры (B057), ЖОО коды (021), қала («Шымкенттегі ЖОО»), сала («дәрігер», «IT») немесе «110 балл бар».`,qr:['Көмек','Мамандық таңдау тесті','Ең арзан университеттер']}}
function askAI(){const i=$('aiIn'),raw=i.value.trim();if(!raw)return;i.value='';bubble(raw,1);$('qr').innerHTML='';
 const t=bubble('<span class="dots"><i></i><i></i><i></i></span>');
 setTimeout(()=>{let r;try{if(S.flow&&S.flow.step===2&&/^\d{2,3}$/.test(raw)&&+raw<=140){S.score=+raw;$('score').value=raw;t.remove();return quizEnd()}r=reply(raw)}catch(e){r={h:'Кешіріңіз, сұрауды өңдеу кезінде қате шықты. Басқаша жазып көріңіз.'}}
  t.remove();if(r.fn)return r.fn();if(r.fb&&AI_ENDPOINT)return llm(raw,r);bubble(r.h);setQR(r.qr||['Көмек','Мамандық таңдау тесті','Ең арзан университеттер']);$('sbadge').textContent=S.score!=null?'Балыңыз: '+S.score:''},350+Math.random()*350)}
(function(){const R=window.SpeechRecognition||window.webkitSpeechRecognition,b=$('mic');if(!R){b.style.display='none';return}b.onclick=()=>{const r=new R();r.lang='kk-KZ';r.onresult=e=>{$('aiIn').value=e.results[0][0].transcript;askAI()};r.start()}})();
greet();

$('count').textContent=`Базада ${majors.length} мамандық шифры және ${universities.length} ЖОО бар.`;
filterData();


/* ===== Шетелдік ЖОО: AI көмекшісі ===== */
const FCA=[[/акш|сша|америк|usa/,'АҚШ'],[/улыбритан|британи|англи/,'Ұлыбритания'],[/герман|немис/,'Германия'],[/швейцар/,'Швейцария'],[/канад/,'Канада'],[/австрал/,'Австралия'],[/сингапур/,'Сингапур'],[/кытай|китай/,'Қытай'],[/жапон|япон/,'Жапония'],[/корея/,'Оңтүстік Корея'],[/нидерланд|голланд/,'Нидерланды'],[/гонконг/,'Гонконг'],[/турци|туркия|туркия|turkey/,'Түркия'],[/итали/,'Италия'],[/чехи|прага/,'Чехия']];
function foreignAI(q,low){
 const fp=FOREIGN.filter(f=>f.keys.some(k=>(q+' ').includes(k))),isF=/шетел|зарубеж|abroad|foreign|топ ?20/.test(q);
 const sn=f=>f.name.split(' (')[0],btn=f=>`<button class="ch" onclick="openForeign('${f.id}')">${sn(f)} <i>${f.country}</i></button>`;
 const ie=f=>f.ielts===0?'тест міндетті емес':f.ielts?'IELTS '+f.ielts+'+':'бағдарламаға байланысты';
 const QR=['Ең арзан шетелдік ЖОО','IELTS 6.5 болса қайда түсем?','Ұлыбритания университеттері'];
 if(fp.length>=2&&/салыстыр|сравн|\bvs\b|кайсысы|айырма|и |мен /.test(q)){const[a,b]=fp;
  return{h:`<table class="cmp"><tr><th></th><th>${sn(a)}</th><th>${sn(b)}</th></tr><tr><td>Ел</td><td>${a.country}</td><td>${b.country}</td></tr><tr><td>Оқу ақысы</td><td>${a.fee}</td><td>${b.fee}</td></tr><tr><td>Ағылшын тілі</td><td>${ie(a)}</td><td>${ie(b)}</td></tr><tr><td>Мерзім</td><td>${a.deadlines}</td><td>${b.deadlines}</td></tr></table><div class="chs">${btn(a)}${btn(b)}</div>`,qr:QR}}
 const f=fp.length===1?fp[0]:(!fp.length&&S.last==='f'&&S.lf&&!isF?S.lf:null);
 if(f){const hit=(r,fn)=>r.test(q)?(S.lf=f,S.last='f',{h:fn(),qr:['Түсу процесі қандай?','Қаржылық көмек бар ма?','Шетелдік университеттер']}):null;
  const r=hit(/оку ак|бага|цена|стоим|стоит|тулем|канша акша/,()=>`<b>${sn(f)}</b>: ${f.tuition}<br>${f.tuition_note}`)
   ||hit(/тарих|истори|курыл|негиздел|founded/,()=>histText(f))||hit(/мерзим|дедлайн|срок|кашан|когда|deadline/,()=>`<b>${sn(f)}</b>: ${f.deadlines}`)
   ||hit(/ielts|toefl|тил|агылшын|английск/,()=>`<b>${sn(f)}</b>:<br>${f.entry.map(e=>`• ${e[0]}: ${e[1]}`).join('<br>')}`)
   ||hit(/грант|стипенд|шакиртак|комек|aid|тегин|бесплат/,()=>`<b>${sn(f)}</b>: ${f.aid}`)
   ||hit(/мекенжай|адрес|где/,()=>`<b>${sn(f)}</b>: ${f.address}`)
   ||hit(/сайт|site|силтеме|ссылк/,()=>`<a class="ch" href="${f.site}" target="_blank" rel="noopener noreferrer">${sn(f)} ресми сайты ↗</a>`)
   ||hit(/кадам|процесс|тусу|поступ|кандай тус/,()=>`<b>${sn(f)}</b> түсу қадамдары:<br>${f.process.map((s,i)=>`${i+1}. ${s}`).join('<br>')}`);
  if(r)return r}
 if(isF&&/арзан|дешев|cheap|кымбат|дорог/.test(q)){const ex=/кымбат|дорог/.test(q),L=FOREIGN.filter(x=>x.usd!=null).sort((a,b)=>ex?b.usd-a.usd:a.usd-b.usd).slice(0,6);
  return{h:`${ex?'Ең қымбат':'Ең арзан'} шетелдік ЖОО-лар (жылына, шамамен):<br>${L.map(x=>`• <b>${sn(x)}</b> (${x.country}): ${x.fee}`).join('<br>')}<div class="chs">${L.map(btn).join('')}</div>`,qr:QR}}
 const im=low.match(/(?:ielts|айелтс|иелтс|аилтс)\D{0,14}(\d(?:[.,]\d)?)|(\d(?:[.,]\d)?)\s*(?:ielts|айелтс|иелтс|аилтс)/);
 if(im){const v=parseFloat((im[1]||im[2]).replace(',','.'));if(v>=0&&v<=9){const ok=FOREIGN.filter(x=>x.ielts!=null&&x.ielts<=v);
  return{h:ok.length?`IELTS <b>${v}</b> болса, ресми ең төменгі талап бойынша <b>${ok.length}</b> университетке жетесіз. Бағдарламаға қарай жоғарырақ бал сұралуы мүмкін:<div class="chs">${ok.map(btn).join('')}</div>`:`IELTS ${v} көптеген топ университетке аздау. 6.5-тен бастау керек.`,qr:QR}}}
 const fc=FCA.find(([r])=>r.test(q));
 if(fc&&!fp.length&&/жоо|унив|вуз|институт|оку|кайда|тизим|список|шетел|бар/.test(q)){const L=FOREIGN.filter(x=>x.country===fc[1]);
  return L.length?{h:`<b>${fc[1]}</b>: базада <b>${L.length}</b> университет бар.<div class="chs">${L.map(btn).join('')}</div>`,qr:QR}:{h:`${fc[1]} бойынша базада әзірге университет жоқ.`}}
 return null}
/* Ел бойынша сүзгі */
S.fc='';
function fchips(){const cs=[...new Set(FOREIGN.map(f=>f.country))];$('fChips').innerHTML=['Барлығы',...cs].map(c=>`<button class="${(c==='Барлығы'&&!S.fc)||c===S.fc?'on':''}" onclick="S.fc='${c==='Барлығы'?'':c}';fchips();filterData()">${c}</button>`).join('')}
fchips();
/* Лупа: өзі ұшып жүріп, белгілерді бір-бірлеп «табады» (басқарылмайды). Белгіні басса — сол бөлімге өтеді. */
(()=>{const el=$('seek');if(!el)return;
const svg=el.querySelector('svg'),base=$('skBase'),litG=$('skLit'),lens=$('lensG'),lc=$('lcc'),cap=$('skCap'),fx=$('skFx'),trail=$('skTrail'),W=480,H=400,K=1.75,reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const CH=[['B057',22,44,'q','B057'],['ҰБТ 140',330,30,'r','#/calc'],['IELTS 6.5',178,26,'r','#/abroad'],['SDU',22,112,'q','SDU'],['MIT',408,92,'r','#/foreign/mit'],['Медицина',20,318,'q','Медицина'],['Алматы',166,350,'q','Алматы'],['Грант',344,322,'r','#/grants']].map(([t,x,y,k,v],i)=>({t,x,y,k,v,i,w:Math.round(t.length*8.6+26),h:26}));
const PT={A:[240,92],B:[404,160],C:[240,228],D:[76,160],E:[158,194],F:[158,252],G:[240,284],H:[322,252],I:[322,194],M:[240,160],T1:[404,214],T2:[404,238]};
const LN=[['A','B'],['B','C'],['C','D'],['D','A'],['A','C'],['D','B'],['E','F'],['F','G'],['G','H'],['H','I'],['B','T1'],['T1','T2']];
const ST=[[40,262],[110,322],[200,384],[292,376],[352,300],[440,282],[452,62],[130,36],[270,14],[68,222],[432,362],[360,64],[14,150],[300,60],[96,92],[452,200]];
const scene=()=>{let s='';
 LN.forEach(([a,b],i)=>{const p=PT[a],q=PT[b];s+=`<path class="ln" pathLength="1" style="animation-delay:${(i*.12).toFixed(2)}s" d="M${p[0]} ${p[1]}L${q[0]} ${q[1]}"/>`});
 s+=`<circle class="ln sh" pathLength="1" cx="240" cy="160" r="15"/>`;
 for(let k=0;k<8;k++){const a=k*Math.PI/4;s+=`<path class="ln sh" pathLength="1" d="M${(240+15*Math.cos(a)).toFixed(1)} ${(160+15*Math.sin(a)).toFixed(1)}L${(240+28*Math.cos(a)).toFixed(1)} ${(160+28*Math.sin(a)).toFixed(1)}"/>`}
 s+=`<path class="ln" pathLength="1" d="M404 214 396 234M404 214 412 234"/>`;
 Object.keys(PT).forEach((k,i)=>{const p=PT[k];s+=`<circle class="nd${k==='T2'?' gold':''}" cx="${p[0]}" cy="${p[1]}" r="${k==='T2'?5.4:3.4}" style="animation-delay:${(i*.37).toFixed(2)}s"/>`});
 ST.forEach((p,i)=>{s+=`<circle class="st" cx="${p[0]}" cy="${p[1]}" r="1.5" style="animation-delay:${(i*.5).toFixed(2)}s"/>`});
 CH.forEach(c=>{s+=`<g class="fl" style="animation-delay:-${(c.i*.9).toFixed(1)}s"><g class="chip" data-i="${c.i}" transform="translate(${c.x} ${c.y})"><rect width="${c.w}" height="${c.h}" rx="13"/><text x="${c.w/2}" y="17.5" text-anchor="middle">${c.t}</text></g></g>`});
 return s};
base.innerHTML=scene();litG.innerHTML=scene();
/* Әр белгіге — сайттың өз деректерінен бір қысқа дерек */
const L=window.BZ_LANG||'kk',tr=(kk,ru,en)=>({ru,en}[L]||kk);
const n=v=>(+v).toLocaleString('ru-RU');
const g57=(window.G26||{}).B057,gSum=Object.values(window.G26||{}).reduce((a,v)=>a+(+v[0]||0),0),alm=(window.universities||[]).filter(u=>/Алматы/.test(u.city||'')).length;
const FACT=[
 g57?tr(`B057 Ақпараттық технологиялар: 2026 жылы ${n(g57[1])} грант`,`B057 Информационные технологии: ${n(g57[1])} грантов в 2026 году`,`B057 Information technology: ${n(g57[1])} grants in 2026`):tr('B057 Ақпараттық технологиялар','B057 Информационные технологии','B057 Information technology'),
 tr('ҰБТ-ның ең жоғары балы — 140. Өз балыңды есептегіште тексер','Максимум ЕНТ — 140 баллов. Проверь свой балл в калькуляторе','The UNT maximum is 140. Check your score in the calculator'),
 tr('Шетелде оқу үшін көбіне IELTS сертификаты керек','Для учёбы за рубежом чаще всего нужен IELTS','Studying abroad usually requires IELTS'),
 tr('SDU және басқа университеттердің толық беті бар','У SDU и других вузов есть подробные страницы','SDU and other universities have full pages'),
 tr('MIT және шетелдік ЖОО — бөлек бөлімде','MIT и зарубежные вузы — в отдельном разделе','MIT and foreign universities have their own section'),
 tr('Медицина мамандықтарына шектік балл — 75','Пороговый балл на медицину — 75','The medicine threshold is 75'),
 alm?tr(`Алматыда ${alm} университет`,`В Алматы ${alm} вузов`,`${alm} universities in Almaty`):tr('Алматы университеттері','Вузы Алматы','Universities in Almaty'),
 gSum?tr(`2026 жылы мамандықтарға ${n(gSum)} грант бөлінді`,`В 2026 году на специальности выделено ${n(gSum)} грантов`,`${n(gSum)} grants for majors in 2026`):tr('Гранттар туралы бәрі','Всё о грантах','All about grants')];
let px=240,py=200,ang=0,typing=0;
const put=()=>{lens.setAttribute('transform',`translate(${px.toFixed(1)} ${py.toFixed(1)}) rotate(${ang.toFixed(1)})`);lc.setAttribute('cx',px.toFixed(1));lc.setAttribute('cy',py.toFixed(1));litG.setAttribute('transform',`translate(${px.toFixed(1)} ${py.toFixed(1)}) scale(${K}) translate(${(-px).toFixed(1)} ${(-py).toFixed(1)})`)};
const say=t=>{clearInterval(typing);let k=0;cap.innerHTML='<span class="sk-t"></span><i class="sk-c"></i>';const sp=cap.firstChild;if(reduce){sp.textContent=t;return}typing=setInterval(()=>{sp.textContent=t.slice(0,++k);if(k>=t.length)clearInterval(typing)},26)};
const ctr=i=>{const c=CH[i];return[c.x+c.w/2,c.y+c.h/2]};
const NS='http://www.w3.org/2000/svg',mk=(t,a)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);return e};
const burst=(x,y)=>{const g=mk('g',{transform:`translate(${x} ${y})`});
 g.appendChild(mk('circle',{class:'bw',r:'10'}));g.appendChild(mk('circle',{class:'bw b2',r:'10'}));
 for(let k=0;k<10;k++){const a=k*Math.PI/5+Math.random()*.4,d=46+Math.random()*30;const s=mk('path',{class:'spk',d:'M0 -4L1.2 -1.2 4 0 1.2 1.2 0 4 -1.2 1.2 -4 0 -1.2 -1.2Z',style:`--dx:${(Math.cos(a)*d).toFixed(1)}px;--dy:${(Math.sin(a)*d).toFixed(1)}px;animation-delay:${(k*.02).toFixed(2)}s`});g.appendChild(s)}
 fx.appendChild(g);setTimeout(()=>g.remove(),1400)};
const mark=(i,on)=>svg.querySelectorAll('.chip[data-i="'+i+'"]').forEach(c=>c.classList.toggle('found',on));
const TR=[];const drawTrail=()=>{trail.innerHTML=TR.map((p,k)=>`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${(1+k*.22).toFixed(2)}" opacity="${(k/TR.length*.55).toFixed(2)}"/>`).join('')};
/* Маршрут: араласқан тәртіп, әр сапар — иілген Безье қисығы */
let order=[],step=-1,ph='hold',t0=0,from=[240,200],to=[240,200],cp1=[0,0],cp2=[0,0],dur=1900;
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const next=now=>{step++;if(step>=order.length){ph='lap';t0=now;say(tr('Барлығы BilimIzde-де. Белгіні басып, бөлімге өт','Всё это есть в BilimIzde. Нажми на метку, чтобы перейти','It is all in BilimIzde. Tap a label to open it'));return}
 const i=order[step];from=[px,py];to=ctr(i);const dx=to[0]-from[0],dy=to[1]-from[1],len=Math.hypot(dx,dy)||1,nx=-dy/len,ny=dx/len,b=(Math.random()<.5?-1:1)*Math.min(110,len*.45);
 cp1=[from[0]+dx*.3+nx*b,from[1]+dy*.3+ny*b];cp2=[from[0]+dx*.7+nx*b*.6,from[1]+dy*.7+ny*b*.6];dur=1500+len*2.2;ph='move';t0=now};
const bz=(a,b,c,d,t)=>{const u=1-t;return u*u*u*a+3*u*u*t*b+3*u*t*t*c+t*t*t*d};
const restart=now=>{CH.forEach(c=>mark(c.i,false));order=shuffle(CH.map(c=>c.i));step=-1;next(now)};
let last=0;
const frame=now=>{const ox=px,oy=py;
 if(ph==='move'){const k=Math.min(1,(now-t0)/dur),e=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;px=bz(from[0],cp1[0],cp2[0],to[0],e);py=bz(from[1],cp1[1],cp2[1],to[1],e);
  if(k>=1){const i=order[step];mark(i,true);burst(px,py);say(FACT[i]);ph='hold';t0=now}}
 else if(ph==='hold'){px=to[0]+Math.sin(now/260)*2.5;py=to[1]+Math.cos(now/310)*2.5;if(now-t0>2300)next(now)}
 else if(ph==='lap'){const k=(now-t0)/1000;px=240+150*Math.sin(k*1.1);py=196+80*Math.sin(k*2.2);if(k>6.5){restart(now)}}
 const vx=px-ox;ang+=((Math.max(-18,Math.min(18,vx*3)))-ang)*.12;
 if(now-last>34){TR.push([px,py]);if(TR.length>22)TR.shift();last=now;drawTrail()}
 put();requestAnimationFrame(frame)};
svg.addEventListener('click',e=>{const r=svg.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*W,y=(e.clientY-r.top)/r.height*H,c=CH.find(c=>x>c.x-8&&x<c.x+c.w+8&&y>c.y-8&&y<c.y+c.h+8);if(!c)return;if(c.k==='q')hint(c.v);else go(c.v)});
if(reduce){const i=0;[px,py]=ctr(i);mark(i,true);put();say(FACT[i]);return}
put();setTimeout(()=>{restart(performance.now());requestAnimationFrame(frame)},900);
})();


/* ===== Шетелдік ЖОО суреттері (Wikipedia / Wikimedia Commons) ===== */
const PH={},PQ={};
function getPhoto(id){if(PQ[id])return PQ[id];return PQ[id]=fetch('https://en.wikipedia.org/api/rest_v1/page/media-list/'+WIKI[id]).then(r=>r.json()).then(j=>{
 const it=(j.items||[]).find(x=>x.type==='image'&&/\.jpe?g$/i.test(x.title)&&!/logo|seal|coat|arms|crest|shield|map|flag|signature|emblem|diagram|portrait/i.test(x.title));if(!it)throw 0;
 const u='https://commons.wikimedia.org/wiki/Special:FilePath/'+encodeURIComponent(it.title.replace(/^File:/,'').replace(/ /g,'_'))+'?width=900';
 return new Promise((ok,no)=>{const im=new Image();im.onload=()=>ok(u);im.onerror=no;im.src=u})}).then(u=>(PH[id]=u)).catch(()=>null)}
function loadPhotos(){document.querySelectorAll('#foreignList .ur.fo').forEach(el=>{const id=el.dataset.id;if(!WIKI[id])return;
 const set=u=>{if(u){el.style.setProperty('--ph',`url("${u}")`);el.classList.add('ph')}};PH[id]?set(PH[id]):getPhoto(id).then(set)})}


/* ===== Шетелдік ЖОО тарихы ===== */

const histHtml=(id,hs)=>{const H=HIST[id];return H?`<details class="hist" id="hist"${hs?' open':''}><summary>Тарихы</summary><p class="dtxt">${H[0]}</p><ol class="tl">${H[1].map(e=>`<li><b>${e[0]}</b><span>${e[1]}</span></li>`).join('')}</ol></details>`:''};
const histText=f=>{const H=HIST[f.id];return H?`<b>${f.name.split(' (')[0]}</b> тарихы:<br>${H[0]}<br>${H[1].map(e=>`• <b>${e[0]}</b>: ${e[1]}`).join('<br>')}<div class="chs"><button class="ch" onclick="openForeign('${f.id}',1)">Толық тарихын ашу</button></div>`:'Бұл университеттің тарихы базада жоқ.'};
/* ===== AI: білім қоры мен іздеу ===== */
const AI_ENDPOINT=window.BZ_AI?API_BASE+'/api/ask':''; /* backend: /api/ask */ /* нақты LLM серверіңіздің мекенжайы, мысалы 'http://localhost:8787/ask' (ai_server.py қараңыз) */
const STOP=new Set(['канда','калай','деген','кашан','болад','бола','керек','туралы','кандa','айтып','айтшы','жазыл','болып','жаса','бер','бары','кім','неге']);
const stm=s=>nz(s).split(/\s+/).filter(w=>w.length>2).map(w=>w.slice(0,5)).filter(w=>!STOP.has(w));
let KB=null;
function kbInit(){const D=[];
 FAQ.forEach(([k,a])=>D.push({k,h:a}));
 Object.values(FIELDS).forEach(f=>D.push({k:f.join(' '),h:`<b>${f[0]}</b><br>${f[1]}<br>Жұмыс орны: ${f[2]}`}));
 FOREIGN.forEach(f=>{const H=HIST[f.id];D.push({k:[f.name,f.kz,f.country,f.city,H?H[0]+' '+H[1].map(e=>e[1]).join(' '):'',f.aid,f.entry.map(e=>e.join(' ')).join(' ')].join(' '),h:`<b>${f.name}</b> (${f.country}): оқу ақысы ${f.fee}.<br>${H?H[0]:''}<div class="chs"><button class="ch" onclick="openForeign('${f.id}')">Толық ақпарат</button><button class="ch" onclick="openForeign('${f.id}',1)">Тарихы</button></div>`})});
 const df={};D.forEach(d=>{d.s=new Set(stm(d.k));d.s.forEach(w=>df[w]=(df[w]||0)+1)});KB={D,df,N:D.length}}
function kbTop(q,n=3){if(!KB)kbInit();const t=[...new Set(stm(q))];return KB.D.map(d=>{let m=0;const s=t.reduce((a,w)=>a+(d.s.has(w)?(m++,Math.log(1+KB.N/KB.df[w])):0),0);return{d,s,m}}).filter(x=>x.s>0).sort((a,b)=>b.s-a.s).slice(0,n)}
function kbAnswer(q){const r=kbTop(q);if(!r.length||r[0].s<3||(r[0].m<2&&r[0].s<4.5))return null;return{h:r[0].d.h,qr:['Шетелдік ЖОО','Мамандық таңдау тесті','Ең арзан шетелдік ЖОО']}}
function llm(raw,r){const w=bubble('<span class="dots"><i></i><i></i><i></i></span>');
 fetch(AI_ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({question:raw,context:kbTop(nz(raw),4).map(x=>x.d.h.replace(/<[^>]+>/g,' '))})}).then(x=>x.json()).then(j=>{w.remove();bubble(esc(j.answer||r.h).replace(/\n/g,'<br>'))}).catch(()=>{w.remove();bubble(r.h)});setQR(r.qr||['Көмек','Шетелдік ЖОО'])}
/* ===== Беттер ===== */
let CUR=location.hash||'#/';
function go(p){CUR=p;try{history.pushState(null,'',p)}catch(_){}route()}
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href^="#/"]');if(!a||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();go(a.getAttribute('href'))});
let DET=null;
const _ou=openUni,_om=openMajor,_of=openForeign;
openUni=c=>{DET={k:'uni',id:c};_ou(c);DET=null};
openMajor=c=>{DET={k:'major',id:c};_om(c);DET=null};
openForeign=(id,hs)=>{DET={k:'foreign',id,hs:hs?1:0};_of(id,hs);DET=null};

/* ЖОО мен мамандық бетінің астындағы пікірлер (talk.js) */
function detExtra(k,id){return k==='foreign'?'':`<section class="talk" data-room="${esc(id)}"></section>`}
const KIND={uniDlg:['dBody','/universities','Университеттер'],majDlg:['mBody','/majors','Мамандықтар'],forDlg:['fBody','/abroad','Шетелдік ЖОО']};
const _sm=HTMLDialogElement.prototype.showModal;
HTMLDialogElement.prototype.showModal=function(){const k=KIND[this.id];if(!k||!DET)return _sm.call(this);
 const b=$(k[0]),key=DET.k+'/'+DET.id+(DET.hs?'/h':'');$('detBody').innerHTML=b.innerHTML+detExtra(DET.k,DET.id);b.innerHTML='';$('detBody').dataset.key=key;$('detBack').href='#'+k[1];$('detBack').textContent=k[2];$('detName').textContent=(($('detBody').querySelector('h3')||{}).textContent||'').split(' (')[0];DET=null;
 if(CUR!=='#/'+key)go('#/'+key);else route()};
const PG={home:'Басты бет',calc:'Грант есептегіш',search:'Іздеу нәтижелері',majors:'Мамандықтар',universities:'Университеттер',abroad:'Шетелдік ЖОО',ai:'AI кеңесші',detail:''};
const ACT={uni:'universities',major:'majors',foreign:'abroad'};
const SEC=[['.hero',['home','search']],['#tiles',['home']],['.pban',['home']],['#analyzer',['calc']],['#majors',['majors','search']],['#universities',['universities','search']],['#abroad',['abroad','search']],['#ai-helper',['ai']],['#detail',['detail']]];
/* Базада жоқ ЖОО, мамандық не шетелдік университет: бос қалмай, хабарлама шығады */
function notFound(k,id,key){const uni=k==='uni'&&/^\d{3}$/.test(id),b=$('detBody'),back={uni:'/universities',major:'/majors',foreign:'/abroad'}[k];
 b.innerHTML=`<div class="nodata nf"><h3>${uni?L3('ЖОО коды ','Вуз, код ','University code ')+esc(id):L3('Бет табылмады','Страница не найдена','Page not found')}</h3><p>${uni?L3('Бұл ЖОО туралы толық мәлімет базада әзірге жоқ. Коды ресми грант нәтижелерінде кездеседі.','Подробных данных об этом вузе в базе пока нет. Такой код встречается в результатах конкурса грантов.','We do not have details for this university yet. The code appears in the grant results.'):L3('Мекенжайды тексер немесе тізімге орал.','Проверьте адрес или вернитесь к списку.','Check the address or go back to the list.')}</p></div>`;
 b.dataset.key=key;$('detBack').href='#'+back;$('detBack').textContent=PG[back.slice(1)];$('detName').textContent=uni?id:''}
function route(){const dm=CUR.match(/^#\/(uni|major|foreign)\/([^/]+)(\/h)?/);let p,act;
 if(dm){p='detail';act=ACT[dm[1]];const key=dm[1]+'/'+dm[2]+(dm[3]?'/h':'');
  if($('detBody').dataset.key!==key){let id=dm[2];try{id=decodeURIComponent(id)}catch(_){}({uni:openUni,major:openMajor,foreign:openForeign})[dm[1]](id,dm[3]?1:0);if($('detBody').dataset.key!==key)notFound(dm[1],id,key)}}
 else{p=(CUR.match(/^#\/(\w*)/)||[,''])[1]||'home';if(!(p in PG)||p==='detail')p='home';act=p}
 const pp=document.body.dataset.page;document.body.dataset.page=p;if(pp!==p&&(p==='search'||pp==='search'))filterData();
 SEC.forEach(([s,a])=>document.querySelector(s).hidden=!a.includes(p));
 document.querySelectorAll('nav a').forEach(a=>{const on=a.getAttribute('href')==='#/'+act;a.classList.toggle('on',on);on?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});
 document.title=(p==='detail'?(($('detBody').querySelector('h3')||{}).textContent||'')+' · ':p==='home'?'':PG[p]+' · ')+(p==='home'?HOME_T:'BilimIzde');
 if(p!=='search'&&!(dm&&dm[3]))scrollTo(0,0)}
function chipRow(id,items,cur,set){$(id).innerHTML=[['','Барлығы'],...items].map(([v,l])=>`<button class="${v===cur?'on':''}" data-v="${v}">${l}</button>`).join('');$(id).onclick=e=>{const b=e.target.closest('button');if(!b)return;set(b.dataset.v);chipRow(id,items,b.dataset.v,set);filterData()}}
S.mf='';S.uc='';
['mQ','uQ','fQ','uT'].forEach(id=>{const e=$(id);if(e)e[id==='uT'?'onchange':'oninput']=filterData});
(()=>{const T=[...new Set(universities.map(u=>u.type).filter(Boolean))].sort();$('uT').insertAdjacentHTML('beforeend',T.map(t=>`<option>${t}</option>`).join('')+`<option value="research">${RES()}</option>`)})();
chipRow('uChips',Object.entries(universities.reduce((a,u)=>(a[u.city]=(a[u.city]||0)+1,a),{})).sort((a,b)=>b[1]-a[1]).slice(0,8).map(x=>[x[0],x[0]]),'',v=>S.uc=v);
$('tM').textContent=majors.length;$('tU').textContent=universities.length;$('tF').textContent=FOREIGN.length;
const _hc=()=>{CUR=location.hash||'#/';route()};addEventListener('hashchange',_hc);addEventListener('popstate',_hc);route();

/* Тақырып (күндізгі / түнгі) */
$('theme').onclick=()=>{const t=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=t;try{localStorage.setItem('bz-theme',t)}catch(e){}};

/* === BilimIzde v16: қосымша модульдер === */
(()=>{
const LS={g(k,d){try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}},s(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const X={test:'Мамандық таңдау тесті',compare:'ЖОО салыстыру',map:'Университеттер картасы',admit:'Құжат чек-парағы және күнтізбе',grants:'Грант және шәкіртақы',faq:'Жиі қойылатын сұрақтар',club:'Пікірлер мен әңгімелер',fav:'Таңдаулылар',plan:'Менің жоспарым',unt:'Ұлттық бірыңғай тестілеу (ҰБТ)',about:'Сайт туралы',results:'Өткен жылдардың грант нәтижелері',news:'ЖОО жаңалықтары'};
const NAV={test:'Мамандық тесті',compare:'Салыстыру',map:'Карта',admit:'Құжаттар',grants:'Гранттар',faq:'Сұрақ-жауап',club:'Пікірлер',fav:'Таңдаулылар',plan:'Жоспарым',unt:'ҰБТ',about:'Сайт туралы',results:'Өткен жылдар',news:'Жаңалықтар'};
const T={ru:{calc:'Расчёт гранта',majors:'Специальности',universities:'Университеты',abroad:'Зарубежные вузы',ai:'AI-советник',test:'Тест профориентации',compare:'Сравнение',map:'Карта',admit:'Документы',grants:'Гранты',faq:'Вопросы и ответы',club:'Отзывы',fav:'Избранное',plan:'Мой план',unt:'ЕНТ',about:'О сайте',results:'Итоги',news:'Новости'},en:{calc:'Grant calculator',majors:'Majors',universities:'Universities',abroad:'Study abroad',ai:'AI advisor',test:'Major quiz',compare:'Compare',map:'Map',admit:'Documents',grants:'Grants',faq:'Questions',club:'Reviews',fav:'Favorites',plan:'My plan',unt:'UNT',about:'About',results:'Results',news:'News'}};
Object.assign(PG,X);SEC.push(['#x',Object.keys(X)]);
const P={},H=t=>t;const TT={ru:{test:'Тест по выбору специальности',compare:'Сравнение',map:'Карта вузов',admit:'Документы и календарь',grants:'Гранты и стипендии',faq:'Частые вопросы',club:'Отзывы и истории',fav:'Избранное',plan:'Мой план поступления',unt:'Единое национальное тестирование (ЕНТ)',about:'О сайте',results:'Итоги грантов прошлых лет',news:'Новости вузов'},en:{test:'Major finder quiz',compare:'Compare',map:'University map',admit:'Documents & calendar',grants:'Grants & scholarships',faq:'FAQ',club:'Reviews & stories',fav:'Favorites',plan:'My admission plan',unt:'Unified National Testing (UNT)',about:'About the site',results:'Past grant results',news:'University news'}};
const XI={"test": "<path d=\"M9 6h11M9 12h11M9 18h11\"/><path d=\"M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2\"/>", "compare": "<rect x=\"3.5\" y=\"4\" width=\"7\" height=\"16\" rx=\"1.5\"/><rect x=\"13.5\" y=\"4\" width=\"7\" height=\"16\" rx=\"1.5\"/>", "map": "<path d=\"M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0C18.5 15.4 12 21 12 21z\"/><circle cx=\"12\" cy=\"10\" r=\"2.4\"/>", "admit": "<path d=\"M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z\"/><path d=\"M14 3v5h5M9 13h6M9 17h4\"/>", "grants": "<circle cx=\"12\" cy=\"9\" r=\"5.5\"/><path d=\"M8.5 13.3 7 21l5-2.6 5 2.6-1.5-7.7\"/>", "faq": "<circle cx=\"12\" cy=\"12\" r=\"8.5\"/><path d=\"M9.6 9.4a2.5 2.5 0 0 1 4.8.9c0 1.7-2.4 2.2-2.4 3.7M12 17h.01\"/>", "club": "<path d=\"M20 15a2 2 0 0 1-2 2H8l-4 3.5V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2z\"/>", "fav": "<path d=\"M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z\"/>", "plan": "<rect x=\"5\" y=\"4.5\" width=\"14\" height=\"16\" rx=\"2\"/><path d=\"M9 3.5h6v3H9zM8.5 11h7M8.5 15h5\"/>", "unt": "<path d=\"M4 20h4L19.5 8.5a2.1 2.1 0 0 0-3-3L5 17v3z\"/><path d=\"M14.5 7.5l2 2\"/>", "about": "<circle cx=\"12\" cy=\"12\" r=\"8.5\"/><path d=\"M12 11v5.5M12 7.8h.01\"/>", "results": "<path d=\"M4 20h16\"/><path d=\"M7 16v-5M12 16V6M17 16v-8\"/>"};
const xi=k=>`<svg class="xi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${XI[k]||''}</svg>`;
/* «Тағы» мәзірі топтарға бөлінген: Таңдаулылар — Жоспарым ішінде, Сайт туралы — футерде */
const GRP=[['choose',['test','map','compare']],['prep',['unt','plan','admit']],['info',['grants','faq','club']]];
const GL={kk:{tools:'Құралдар',choose:'Таңдау',prep:'Дайындық',info:'Ақпарат'},ru:{tools:'Инструменты',choose:'Выбор',prep:'Подготовка',info:'Информация'},en:{tools:'Tools',choose:'Choose',prep:'Prepare',info:'Info'}};
const RAILX=['test','unt','grants','plan'];
const RGRP=[['tools',['compare','map','admit']],['info',['faq','club']]];
const XM=GRP.flatMap(g=>g[1]);
const gMenu=(lnk,l,G=GRP)=>G.map(([g,ks])=>`<div class="mg" role="group" aria-label="${(GL[l]||GL.kk)[g]}"><b class="mg-h" aria-hidden="true">${(GL[l]||GL.kk)[g]}</b>${ks.map(lnk).join('')}</div>`).join('');
const nv=document.querySelector('header nav');nv.insertAdjacentHTML('beforeend',`<details class="more"><summary>Тағы</summary><div>${gMenu(k=>`<a href="#/${k}">${NAV[k]}</a>`,LS.g('bz-lang','kk'))}</div></details>`);
(()=>{const rn=document.querySelector('.rnav');if(!rn)return;const l=LS.g('bz-lang','kk'),lb=k=>(T[l]&&T[l][k])||NAV[k];
rn.insertAdjacentHTML('beforeend',`<a href="#/ai"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"/><path d="M18.5 15.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/></svg><span>${(T[l]||{}).ai||'AI кеңесші'}</span></a><i class="rsep" aria-hidden="true"></i>${RAILX.map(k=>`<a href="#/${k}">${xi(k)}<span>${lb(k)}</span></a>`).join('')}${RGRP.map(g=>'<i class="rsep" aria-hidden="true"></i>'+g[1].map(k=>`<a href="#/${k}">${xi(k)}<span>${lb(k)}</span></a>`).join('')).join('')}`);})();
const kkN={};nv.querySelectorAll('a').forEach(a=>kkN[a.getAttribute('href').slice(2)]=a.textContent);
function setLang(l){LS.s('bz-lang',l);nv.querySelectorAll('a').forEach(a=>{const k=a.getAttribute('href').slice(2);a.textContent=(T[l]&&T[l][k])||kkN[k]});document.documentElement.lang=l==='kk'?'kk':l}
const ls=$('lang');ls.value=LS.g('bz-lang','kk');ls.onchange=()=>{LS.s('bz-lang',ls.value);try{sessionStorage.setItem('bz-scroll',String(scrollY))}catch(e){}location.reload()};(()=>{let y=null;try{y=sessionStorage.getItem('bz-scroll');sessionStorage.removeItem('bz-scroll')}catch(e){}if(y)setTimeout(()=>scrollTo(0,+y),400)})();setLang(ls.value);
const XD={test:[window.BZ_TEST_Q||26,'сұрақ: салаң, ҰБТ пәндерің және нақты мамандықтар'],compare:['3','ЖОО-ны немесе мамандықты қатар салыстыру'],map:[new Set(universities.map(u=>u.city)).size,'қала: қай жерде қанша ЖОО бар'],admit:['7','құжат және 2026 жылғы түсу мерзімдері'],grants:['13','бағдарлама: мемлекеттік грант, «Болашақ», шетел'],faq:['13','сұрақ-жауап: ҰБТ, шекті балл, грант, квота, шетел'],results:[majors.length,'мамандық: гранттар мен өту балдары, 2024–2026'],news:['24/7','ЖОО, ҰБТ және грант жаңалықтары сағат сайын'],club:[window.BZ_CLUB_N||'＋','жазба: түсу тәжірибеңді сақта'],fav:[LS.g('bz-fav',[]).length||'＋','сақталған ЖОО мен мамандық'],plan:[((LS.g('bz-plan',{}).majors||[]).length+(LS.g('bz-plan',{}).unis||[]).length)||'＋','таңдауың: ЖОО, мамандық, мүмкіндік, мерзім'],unt:['ҰБТ','құрылымы, шекті балдар және ресми сынақ (testcenter.kz)']};
$('tiles').querySelector('.tiles').insertAdjacentHTML('beforeend',Object.keys(X).filter(k=>k!=='about'&&k!=='fav').map((k,i)=>`<a class="tile" href="#/${k}"><small>${String(i+6).padStart(2,'0')}</small><h3>${X[k]}</h3><b data-n="${k}">${XD[k][0]}</b><span>${XD[k][1]}</span><i>→</i></a>`).join(''));
const R0=route;route=function(){R0();const p=document.body.dataset.page;if(X[p]){$('xT').textContent=(TT[LS.g('bz-lang','kk')]||{})[p]||X[p];const b=$('xB');b.innerHTML='';P[p](b);document.title=X[p]+' · BilimIzde'}else fav()};
function fav(){if(document.body.dataset.page!=='detail')return;const b=$('detBody'),k=(b.dataset.key||'').replace('/h','');if(!k||b.querySelector('.favb,.nf'))return;const btn=document.createElement('button');btn.className='btn favb';const u=()=>btn.textContent=LS.g('bz-fav',[]).includes(k)?'♥ Таңдаулыдан алу':'♡ Таңдаулыға қосу';btn.onclick=()=>{let a=LS.g('bz-fav',[]);a=a.includes(k)?a.filter(x=>x!==k):[...a,k];LS.s('bz-fav',a);u()};u();const w=document.createElement('div');w.className='det-acts';w.append(btn);const mt=matchMedia('(max-width:760px)').matches&&b.querySelector(':scope>p.meta');mt?mt.after(w):b.prepend(w);window.BZ_PLANBTN&&BZ_PLANBTN(b,k)}
P.plan=e=>{e.innerHTML='<div class="planbox"></div><section class="favsec"><h3 class="relh">'+({ru:'Избранное',en:'Favorites'}[LS.g('bz-lang','kk')]||'Таңдаулылар')+'</h3><div></div></section>';window.BZ_PLAN&&BZ_PLAN(e.firstChild);P.fav(e.lastChild.lastChild)};
P.about=e=>window.BZ_ABOUT?BZ_ABOUT(e):(e.textContent='');
P.unt=e=>window.BZ_UNT?BZ_UNT(e):(e.textContent='');
P.fav=e=>{const a=LS.g('bz-fav',[]);e.innerHTML=a.length?'<div class="chs">'+a.map(k=>{const[t,i]=k.split('/'),o=t==='uni'?universities.find(x=>x.code===i):t==='major'?majors.find(x=>x.code===i):FOREIGN.find(x=>x.id===i);return o?`<a class="ch" href="#/${k}">${esc(o.name)}</a>`:''}).join('')+'</div>':'<p class="xm">Әлі ештеңе жоқ. Университет, мамандық немесе шетелдік ЖОО бетіндегі «Таңдаулыға қосу» батырмасын басыңыз. Тізім осы құрылғыда сақталады.</p>'};
P.compare=e=>{const o='<option value="">—</option>'+universities.map(u=>`<option value="${u.code}">${esc(u.name)}</option>`).join('');e.innerHTML=`<div class="xr">${[0,1,2].map(i=>`<select class="cm" aria-label="ЖОО ${i+1}">${o}</select>`).join('')}</div><div id="cmT" class="xs"></div>`;const Sl=[...e.querySelectorAll('.cm')],sv=LS.g('bz-cmp',[]);Sl.forEach((s,i)=>s.value=sv[i]||'');
const up=()=>{const v=Sl.map(s=>s.value);LS.s('bz-cmp',v);const L=v.filter(Boolean).map(c=>universities.find(u=>u.code===c));$('cmT').innerHTML=L.length<2?'<p class="xm">Кемінде екі ЖОО таңдаңыз.</p>':`<table class="xt"><tr><th></th>${L.map(u=>`<th>${esc(u.name)}</th>`).join('')}</tr>${[['Қала','city'],['Түрі','type'],['Грант балы','grantScore'],['Оқу ақысы','tuition'],['ЖОО коды','code']].map(([l,k])=>`<tr><td>${l}</td>${L.map(u=>`<td>${esc(u[k])}</td>`).join('')}</tr>`).join('')}</table>`};Sl.forEach(s=>s.onchange=up);up()};
const KZB=[[49.2,46.5],[47.5,46.9],[46.8,47.9],[46.5,48.6],[47.1,49.3],[47.9,50.4],[49.0,50.6],[50.8,51.7],[52.4,51.65],[54.1,51.05],[55.7,50.6],[57.0,51.1],[58.8,50.7],[60.5,50.8],[61.0,51.6],[61.6,52.5],[60.9,53.5],[61.2,54.0],[63.0,54.2],[65.0,54.7],[67.5,55.3],[69.0,55.4],[70.8,55.2],[72.5,54.3],[73.4,54.0],[75.0,54.1],[76.8,54.2],[77.8,53.3],[79.5,52.2],[80.6,50.9],[82.5,50.7],[83.3,51.0],[84.9,50.9],[85.5,49.6],[87.3,49.1],[86.6,48.4],[85.7,47.9],[85.5,47.0],[83.9,47.2],[83.0,47.2],[82.3,45.5],[80.9,45.0],[80.3,44.0],[80.2,42.8],[80.2,42.2],[78.4,42.9],[77.0,42.9],[75.2,42.9],[74.2,43.2],[73.5,42.5],[71.8,42.8],[70.9,42.3],[70.5,41.9],[69.4,41.4],[68.4,40.7],[67.0,41.2],[66.2,42.0],[65.5,42.9],[63.5,43.6],[62.0,43.5],[61.0,44.3],[59.0,45.5],[58.3,45.5],[56.0,44.8],[56.0,41.3],[54.7,41.9],[53.0,42.0],[51.4,43.4],[50.4,44.5],[50.8,44.9],[50.1,45.3],[50.3,46.1]];
const CITY={'Алматы':[76.95,43.24],'Екібастұз':[75.32,51.72],'Байқоңыр':[63.31,45.62],'Арқалық':[66.92,50.25],'Астана':[71.43,51.13],'Атырау':[51.92,47.11],'Ақтау':[51.17,43.65],'Ақтөбе':[57.21,50.28],'Жезқазған':[67.71,47.78],'Көкшетау':[69.40,53.28],'Орал':[51.37,51.23],'Павлодар':[76.97,52.29],'Петропавл':[69.14,54.87],'Рудный':[63.12,52.97],'Семей':[80.23,50.42],'Талдықорған':[78.37,45.02],'Тараз':[71.38,42.90],'Теміртау':[72.96,50.06],'Түркістан':[68.25,43.30],'Шымкент':[69.59,42.32],'Қарағанды':[73.10,49.80],'Қаскелең':[76.61,43.20],'Қостанай':[63.63,53.21],'Қызылорда':[65.51,44.85],'Өскемен':[82.61,49.97]};
const SIDE={'Рудный':'l','Қаскелең':'l','Теміртау':'r','Шымкент':'b','Алматы':'r','Түркістан':'l','Тараз':'t','Қарағанды':'l'};
const mx=lo=>(lo-45.5)*17.4+20,my=la=>(55.8-la)*26+20;
/* Университеттер картасы: нақты облыстар (OSM), облыс бойынша бояу, үлкейту/жылжыту, мамандық сүзгісі, іздеу */
const KT=(a,b,c)=>({ru:b,en:c}[document.documentElement.lang]||a);
const ringsOf=d=>d.split('Z').filter(Boolean).map(s=>s.replace(/^M/,'').split('L').map(p=>p.trim().split(' ').map(Number)));
const pip=(x,y,R)=>{let ins=false;for(const r of R)for(let i=0,j=r.length-1;i<r.length;j=i++){const[xi,yi]=r[i],[xj,yj]=r[j];if((yi>y)!==(yj>y)&&x<(xj-xi)*(y-yi)/(yj-yi)+xi)ins=!ins}return ins};
const RGI={};const regOf=c=>{if(c in RGI)return RGI[c];const p=CITY[c];if(!p||!(window.KZR||[]).length)return RGI[c]=null;const x=mx(p[0]),y=my(p[1]);
 const R=KZR.slice().sort((a,b)=>b.city-a.city);for(const r of R){r._r=r._r||ringsOf(r.d);if(pip(x,y,r._r))return RGI[c]=r.k}
 let best=null,bd=1e9;for(const r of R){if(r.city)continue;for(const g of r._r)for(const[q,w]of g){const d=(q-x)**2+(w-y)**2;if(d<bd){bd=d;best=r.k}}}return RGI[c]=best};
const RN=k=>{const r=(window.KZR||[]).find(x=>x.k===k);return r?r.n[{ru:1,en:2}[document.documentElement.lang]||0]:k};
const MUset=c=>{const m=(window.MU||{})[c];if(!m)return null;const y=Object.keys(m).sort().pop();return{y,s:new Set((m[y]||[]).map(r=>r[0]))}};
P.map=e=>{
if(!window.KZR){e.innerHTML=`<p class="km-intro">${KT('Карта жүктеліп жатыр…','Карта загружается…','Loading the map…')}</p>`;if(!P.map._l){P.map._l=1;const s=document.createElement('script');s.src='js/kzmap.js?v=20261210m';s.onload=()=>{if(document.body.dataset.page==='map')P.map(e)};s.onerror=()=>{window.KZR=[];if(document.body.dataset.page==='map')P.map(e)};document.head.append(s)}return}
const CK=u=>u.city_kk||u.city,TY=[...new Set(universities.map(u=>u.type))].filter(Boolean),MS=S.mj?MUset(S.mj):null;
const UL=universities.filter(u=>(!S.mt||u.type===S.mt)&&(!MS||MS.s.has(u.code))),cnt={},by={};UL.forEach(u=>{const c=CK(u);cnt[c]=(cnt[c]||0)+1;(by[c]=by[c]||[]).push(u)});
const CN={};universities.forEach(u=>{CN[CK(u)]=u.city});const cn=c=>CN[c]||c;
const rc={},rcity={};Object.keys(cnt).forEach(c=>{const k=regOf(c);if(!k)return;rc[k]=(rc[k]||0)+cnt[c];(rcity[k]=rcity[k]||[]).push(c)});
const lvl=n=>!n?0:n<=2?1:n<=5?2:n<=12?3:4;
const W=780,H=450,pt=([a,b])=>[mx(a),my(b)],path=(A,close)=>A.map((p,k)=>{const[x,y]=pt(p);return(k?'L':'M')+x.toFixed(1)+' '+y.toFixed(1)}).join('')+(close?'Z':'');
const smooth=A=>{const Q=A.map(pt);let d=`M${Q[0][0].toFixed(1)} ${Q[0][1].toFixed(1)}`;for(let i=1;i<Q.length;i++){const p0=Q[i-1],p1=Q[i],a=(p0[0]+p1[0])/2,b=(p0[1]+p1[1])/2;d+=i===1?` L${a.toFixed(1)} ${b.toFixed(1)}`:` Q${p0[0].toFixed(1)} ${p0[1].toFixed(1)} ${a.toFixed(1)} ${b.toFixed(1)}`}const l=Q[Q.length-1];return d+` L${l[0].toFixed(1)} ${l[1].toFixed(1)}`};
const ell=(lo,la,rlo,rla)=>{const[x,y]=pt([lo,la]);return `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${(rlo*17.4).toFixed(1)}" ry="${(rla*26).toFixed(1)}"/>`};
const REG=KZR.filter(r=>!r.city),RC=KZR.filter(r=>r.city);
const bd=KZR.length?REG.map(r=>r.d).join(''):path(KZB,1);
const caspian=path([[49.2,46.5],[50.3,46.1],[50.1,45.3],[50.8,44.9],[50.4,44.5],[51.4,43.4],[53.0,42.0],[53.4,39.0],[43.5,39.0],[43.5,45.2],[46.6,44.9],[47.4,45.7],[48.2,46.3]],1);
const balkhash=path([[73.4,46.3],[74.3,46.9],[75.5,46.6],[76.5,46.4],[77.8,46.5],[79.2,46.8],[79.0,46.5],[77.5,46.2],[76.3,46.15],[75.2,46.2],[74.3,46.2],[73.6,46.05]],1);
const RIV=[[[85.5,47.6],[84.2,48.0],[82.6,49.97],[80.23,50.42],[78.6,51.5],[76.97,52.29],[75.5,53.4],[74.4,54.2]],[[68.8,40.9],[68.4,42.0],[67.7,43.0],[66.4,44.2],[65.51,44.85],[64.0,45.3],[62.5,45.9],[61.4,46.2]],[[54.6,51.6],[52.6,51.5],[51.37,51.23],[51.6,49.5],[51.9,47.6],[51.9,47.1],[51.8,46.8]],[[80.2,43.9],[78.5,43.9],[77.1,43.9],[76.0,44.6],[74.9,45.6],[74.6,45.95]],[[73.3,50.6],[71.4,51.15],[69.7,51.6],[68.7,52.6],[69.0,53.8],[69.14,54.87],[69.6,55.4]],[[63.4,51.9],[63.63,53.21],[64.4,54.2],[65.0,54.9]]];
const rivers=RIV.map(A=>`<path class="km-riv" d="${smooth(A)}"/>`).join('');
const ks=Object.keys(cnt).filter(c=>CITY[c]),rest=Object.keys(cnt).filter(c=>!CITY[c]),tot=UL.length;
const N=ks.map(c=>{const[ax,ay]=pt(CITY[c]);return{c,n:cnt[c],ax,ay,x:ax,y:ay,r:5+Math.sqrt(cnt[c])*2.6}});
const sep=()=>{for(let i=0;i<N.length;i++)for(let j=i+1;j<N.length;j++){const a=N[i],b=N[j];let dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy);if(d<.01){dx=1;dy=.3;d=1}const m=a.r+b.r+14;if(d<m){const k=(m-d)/2/d;a.x-=dx*k;a.y-=dy*k;b.x+=dx*k;b.y+=dy*k}}};
for(let t=0;t<250;t++){sep();N.forEach(o=>{o.x+=(o.ax-o.x)*.02;o.y+=(o.ay-o.y)*.02})}for(let t=0;t<60;t++)sep();
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const stars=Array.from({length:70},()=>`<circle class="km-st" cx="${(rnd()*W).toFixed(0)}" cy="${(rnd()*H).toFixed(0)}" r="${(rnd()*1.2+.3).toFixed(1)}" style="animation-delay:${(rnd()*4).toFixed(1)}s"/>`).join('');
const big=new Set([...N].sort((a,b)=>b.n-a.n).slice(0,6).map(o=>o.c));
const PL=[];N.forEach(o=>PL.push([o.x-o.r,o.y-o.r,o.x+o.r,o.y+o.r]));const ov=(a,b)=>a[0]<b[2]&&a[2]>b[0]&&a[1]<b[3]&&a[3]>b[1];
const LB={};[...N].sort((a,b)=>b.n-a.n).forEach(o=>{const t=cn(o.c),w=t.length*(big.has(o.c)?7.4:6.4)+6,h=14,g=o.r+5,opts=[[o.x+g,o.y-h/2,'start'],[o.x-g-w,o.y-h/2,'end'],[o.x-w/2,o.y-o.r-4-h,'middle'],[o.x-w/2,o.y+o.r+4,'middle']];
 for(const[x,y,a]of opts){const r=[x,y,x+w,y+h];if(x<4||x+w>W-4||y<4||y+h>H-4)continue;if(PL.some(q=>ov(r,q)))continue;PL.push(r);LB[o.c]={x:a==='start'?x:a==='end'?x+w:x+w/2,y:y+11,a};break}});
const cities=N.map((o,i)=>{const lab=big.has(o.c),P0=LB[o.c];
 return `<g class="km-c${lab?' big':''}" tabindex="0" role="button" data-c="${esc(o.c)}" data-x="${o.x.toFixed(1)}" data-y="${o.y.toFixed(1)}" data-ax="${o.ax.toFixed(1)}" data-ay="${o.ay.toFixed(1)}" aria-label="${esc(cn(o.c))}: ${o.n} ${KT('ЖОО','вузов','universities')}">${Math.hypot(o.x-o.ax,o.y-o.ay)>2?`<line class="km-lead" x1="${o.ax.toFixed(1)}" y1="${o.ay.toFixed(1)}" x2="${o.x.toFixed(1)}" y2="${o.y.toFixed(1)}"/>`:''}<circle class="km-pulse" cx="${o.x.toFixed(1)}" cy="${o.y.toFixed(1)}" r="${o.r.toFixed(1)}" style="animation-delay:${(i*.27%2.4).toFixed(2)}s"/><circle class="km-halo" cx="${o.x.toFixed(1)}" cy="${o.y.toFixed(1)}" r="${(o.r+5).toFixed(1)}"/><circle class="km-dot" cx="${o.x.toFixed(1)}" cy="${o.y.toFixed(1)}" r="${o.r.toFixed(1)}"/>${o.n>1?`<text class="km-n" x="${o.x.toFixed(1)}" y="${(o.y+3.6).toFixed(1)}">${o.n}</text>`:''}${P0?`<text class="km-lb${lab?'':' sm'}" x="${P0.x.toFixed(1)}" y="${P0.y.toFixed(1)}" text-anchor="${P0.a}">${esc(cn(o.c))}</text>`:''}</g>`}).join('');
const nb=[[KT('РЕСЕЙ','РОССИЯ','RUSSIA'),62,55.5],[KT('ҚЫТАЙ','КИТАЙ','CHINA'),85.5,45.0],[KT('ӨЗБЕКСТАН','УЗБЕКИСТАН','UZBEKISTAN'),60,41.6],[KT('ҚЫРҒЫЗСТАН','КЫРГЫЗСТАН','KYRGYZSTAN'),75.5,41.5],[KT('ТҮРІКМЕНСТАН','ТУРКМЕНИСТАН','TURKMENISTAN'),55.5,40.0]].map(([t,a,b])=>`<text class="km-nb" x="${mx(a).toFixed(0)}" y="${my(b).toFixed(0)}">${t}</text>`).join('');
const wl=[[KT('Каспий теңізі','Каспийское море','Caspian Sea'),47.6,43.0],[KT('Балқаш','Балхаш','Balkhash'),76.2,47.15],[KT('Арал','Арал','Aral'),61.0,47.0]].map(([t,a,b])=>`<text class="km-wl" x="${mx(a).toFixed(0)}" y="${my(b).toFixed(0)}">${t}</text>`).join('');
const rank=[...Object.entries(cnt)].sort((a,b)=>b[1]-a[1]),top=rank.length?rank[0][1]:1;
const rrank=Object.entries(rc).sort((a,b)=>b[1]-a[1]),rtop=rrank.length?rrank[0][1]:1;
const regs=REG.map(r=>`<path class="km-rg z${lvl(rc[r.k])}${S.mr===r.k?' on':''}" d="${r.d}" data-r="${r.k}"/>`).join('')+RC.map(r=>`<path class="km-rg km-rcity z${lvl(rc[r.k])}${S.mr===r.k?' on':''}" d="${r.d}" data-r="${r.k}"/>`).join('');
const MJ=majors.slice().sort((a,b)=>a.code.localeCompare(b.code));
e.innerHTML=`<p class="km-intro">${KT('Облыс неғұрлым ашық түсті болса, онда университет соғұрлым көп. Қаланы немесе облысты басыңыз, картаны дөңгелекшемен не саусақпен үлкейтіп, жылжытыңыз. Мамандықты таңдасаңыз, тек сол мамандық оқытылатын ЖОО қалады.','Чем ярче область, тем больше в ней вузов. Нажмите на город или область; карту можно приближать колёсиком или пальцами и перетаскивать. Выберите специальность — останутся только вузы, где её преподают.','The brighter a region, the more universities it has. Click a city or region; zoom with the wheel or pinch and drag to pan. Pick a major to keep only universities that teach it.')}</p>
<div class="km-ctl"><div class="km-ty">${['',...TY].map(t=>`<button class="${(S.mt||'')===t?'on':''}" data-t="${esc(t)}">${t?esc(t):KT('Барлығы','Все','All')} <small>${t?universities.filter(u=>u.type===t).length:universities.length}</small></button>`).join('')}</div>
<div class="km-f"><label><span>${KT('Мамандық','Специальность','Major')}</span><select id="kmMj"><option value="">${KT('Барлық мамандықтар','Все специальности','All majors')}</option>${MJ.map(m=>`<option value="${m.code}"${S.mj===m.code?' selected':''}>${m.code} — ${esc(m.name)}</option>`).join('')}</select></label>
<label class="km-s"><span>${KT('Іздеу','Поиск','Search')}</span><input id="kmQ" type="search" autocomplete="off" placeholder="${KT('Қала, облыс немесе ЖОО','Город, область или вуз','City, region or university')}"><ul id="kmSg" class="km-sg" hidden></ul></label></div></div>
${MS?`<p class="km-mj">${KT('Таңдалған мамандық','Выбранная специальность','Selected major')}: <b>${S.mj}</b> — ${tot} ${KT('ЖОО','вузов','universities')} (${KT('дерек','данные','data')} ${MS.y}) <button id="kmMx">✕</button></p>`:''}
<div class="kmw"><div class="kmap"><div class="km-top"><span><b>${tot}</b> ${KT('ЖОО','вузов','universities')}</span><span><b>${Object.keys(cnt).length}</b> ${KT('қала','городов','cities')}</span><span><b>${Object.keys(rc).length}</b> ${KT('өңір','регионов','regions')}</span><span class="km-cl"><i class="z1"></i>1–2<i class="z2"></i>3–5<i class="z3"></i>6–12<i class="z4"></i>13+</span></div>
<div class="km-zb"><button data-z="in" aria-label="${KT('Үлкейту','Приблизить','Zoom in')}">+</button><button data-z="out" aria-label="${KT('Кішірейту','Отдалить','Zoom out')}">−</button><button data-z="reset" aria-label="${KT('Бастапқы көрініс','Сбросить','Reset view')}">⟲</button></div>
<svg class="km-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${KT('Қазақстан университеттерінің интерактивті картасы','Интерактивная карта вузов Казахстана','Interactive map of Kazakhstan universities')}"><defs>
<linearGradient id="kmWater" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d3a4f"/><stop offset="1" stop-color="#0f2232"/></linearGradient>
<filter id="kmGlow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<radialGradient id="kmDot" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#fff3de"/><stop offset=".45" stop-color="#f2c98a"/><stop offset="1" stop-color="#c9772e"/></radialGradient>
<clipPath id="kmClip"><path d="${bd}"/></clipPath></defs>
<rect x="-2000" y="-2000" width="${W+4000}" height="${H+4000}" class="km-sky"/>${stars}
<path d="${caspian}" fill="url(#kmWater)" class="km-water"/>${nb}
<path d="${bd}" class="km-shadow"/><g class="km-rgs">${regs}</g>
<g clip-path="url(#kmClip)" class="km-lakes"><path d="${balkhash}"/>${ell(61.0,46.45,.75,.32)}${ell(81.7,46.1,.45,.18)}${ell(84.0,47.95,.6,.18)}</g>
<g clip-path="url(#kmClip)" class="km-rivs">${rivers}</g>${wl}
<g class="km-cs">${cities}</g>
</svg>
<div class="km-tip" id="kmTip" hidden></div><p class="km-src">${KT('Шекаралар','Границы','Boundaries')}: © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors (ODbL)</p></div>
<aside class="km-side"><div id="kmSel"></div><div class="km-tabs"><button data-tab="c" class="${S.mtab!=='r'?'on':''}">${KT('Қалалар','Города','Cities')}</button><button data-tab="r" class="${S.mtab==='r'?'on':''}">${KT('Облыстар','Области','Regions')}</button></div>
<ol class="km-rank" ${S.mtab==='r'?'hidden':''}>${rank.map(([c,n],i)=>`<li><button data-c="${esc(c)}"><span class="km-ri">${String(i+1).padStart(2,'0')}</span><span class="km-rn">${esc(cn(c))}</span><i style="--w:${(n/top*100).toFixed(0)}%"></i><b>${n}</b></button></li>`).join('')}</ol>
<ol class="km-rank km-rr" ${S.mtab==='r'?'':'hidden'}>${rrank.map(([k,n],i)=>`<li><button data-r="${k}"><span class="km-ri">${String(i+1).padStart(2,'0')}</span><span class="km-rn">${esc(RN(k))}</span><i style="--w:${(n/rtop*100).toFixed(0)}%"></i><b>${n}</b></button></li>`).join('')}${REG.concat(RC).filter(r=>!rc[r.k]).map(r=>`<li><button data-r="${r.k}" class="z0"><span class="km-ri">—</span><span class="km-rn">${esc(RN(r.k))}</span><i style="--w:0%"></i><b>0</b></button></li>`).join('')}</ol>${rest.length?`<p class="xm">${KT('Картада жоқ','Нет на карте','Not on the map')}: ${rest.map(c=>esc(cn(c))).join(', ')}</p>`:''}</aside></div>`;
const tip=$('kmTip'),svg=e.querySelector('.km-svg'),wrap=e.querySelector('.kmap');
/* --- үлкейту / жылжыту --- */
let V=S.mvb||[0,0,W,H];const Z=()=>W/V[2];
const setV=v=>{const z=Math.min(8,Math.max(1,W/v[2])),w=W/z,h=H/z;let x=v[0],y=v[1];x=Math.min(Math.max(x,-w*.25),W-w*.75);y=Math.min(Math.max(y,-h*.25),H-h*.75);V=[x,y,w,h];S.mvb=z>1.01?V:null;svg.setAttribute('viewBox',V.map(n=>n.toFixed(2)).join(' '));wrap.classList.toggle('zoomed',z>1.01);
 const k=1/Z();svg.querySelectorAll('.km-c').forEach(g=>{const x0=+g.dataset.x,y0=+g.dataset.y,ax=+g.dataset.ax,ay=+g.dataset.ay,px=ax+(x0-ax)*k,py=ay+(y0-ay)*k;g.setAttribute('transform',`translate(${px.toFixed(2)} ${py.toFixed(2)}) scale(${k.toFixed(4)}) translate(${-x0} ${-y0})`)});
 svg.style.setProperty('--k',k.toFixed(4))};
const zoomAt=(f,cx,cy)=>{const z=Math.min(8,Math.max(1,Z()*f)),w=W/z,h=H/z;setV([cx-(cx-V[0])*w/V[2],cy-(cy-V[1])*h/V[3],w,h])};
const toSvg=(px,py)=>{const r=svg.getBoundingClientRect();return[V[0]+(px-r.left)/r.width*V[2],V[1]+(py-r.top)/r.height*V[3]]};
const focusOn=(x,y,z)=>{const w=W/z,h=H/z;setV([x-w/2,y-h/2,w,h])};
setV(V);
svg.addEventListener('wheel',ev=>{ev.preventDefault();const[x,y]=toSvg(ev.clientX,ev.clientY);zoomAt(ev.deltaY<0?1.25:.8,x,y)},{passive:false});
const ptrs=new Map;let drag=null,moved=0,pinch=null;
svg.addEventListener('pointerdown',ev=>{ptrs.set(ev.pointerId,[ev.clientX,ev.clientY]);moved=0;if(ptrs.size===1)drag={x:ev.clientX,y:ev.clientY,v:V.slice()};if(ptrs.size===2){const[a,b]=[...ptrs.values()];pinch={d:Math.hypot(a[0]-b[0],a[1]-b[1]),z:Z(),c:toSvg((a[0]+b[0])/2,(a[1]+b[1])/2)};drag=null}});
svg.addEventListener('pointermove',ev=>{if(!ptrs.has(ev.pointerId))return;ptrs.set(ev.pointerId,[ev.clientX,ev.clientY]);
 if(pinch&&ptrs.size===2){const[a,b]=[...ptrs.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);const z=Math.min(8,Math.max(1,pinch.z*d/pinch.d));zoomAt(z/Z(),pinch.c[0],pinch.c[1]);moved=99;return}
 if(drag&&Z()>1.01){const r=svg.getBoundingClientRect(),dx=(ev.clientX-drag.x)/r.width*V[2],dy=(ev.clientY-drag.y)/r.height*V[3];if(Math.abs(ev.clientX-drag.x)+Math.abs(ev.clientY-drag.y)>4){moved=9;if(!svg.hasPointerCapture(ev.pointerId))svg.setPointerCapture(ev.pointerId)}setV([drag.v[0]-dx,drag.v[1]-dy,V[2],V[3]])}});
const up=ev=>{ptrs.delete(ev.pointerId);if(ptrs.size<2)pinch=null;if(!ptrs.size)drag=null};svg.addEventListener('pointerup',up);svg.addEventListener('pointercancel',up);
e.querySelector('.km-zb').onclick=ev=>{const b=ev.target.closest('button');if(!b)return;const c=[V[0]+V[2]/2,V[1]+V[3]/2];if(b.dataset.z==='in')zoomAt(1.5,c[0],c[1]);else if(b.dataset.z==='out')zoomAt(1/1.5,c[0],c[1]);else setV([0,0,W,H])};
/* --- таңдау панелі --- */
const uniLi=u=>`<li><a href="#/uni/${u.code}">${lg(u)}<span>${esc(u.name)}<small>${esc(u.type||'')}</small></span></a></li>`;
const mark=(c,r)=>{e.querySelectorAll('.km-c').forEach(g=>g.classList.toggle('on',g.dataset.c===c));e.querySelectorAll('.km-rank button[data-c]').forEach(b=>b.classList.toggle('on',b.dataset.c===c));e.querySelectorAll('.km-rg').forEach(p=>p.classList.toggle('on',p.dataset.r===r));e.querySelectorAll('.km-rank button[data-r]').forEach(b=>b.classList.toggle('on',b.dataset.r===r));const sp=svg.querySelector('.km-rg.on');if(sp)sp.parentNode.appendChild(sp)};
const sel=c=>{S.mr=null;S.mc=c;mark(c,null);const L=(by[c]||[]).slice().sort((a,b)=>a.code.localeCompare(b.code)),types={};L.forEach(u=>types[u.type]=(types[u.type]||0)+1);const rk=regOf(c);
 $('kmSel').innerHTML=`<div class="km-card"><small>${KT('Таңдалған қала','Выбранный город','Selected city')}${rk?` · <a href="#" data-gor="${rk}">${esc(RN(rk))}</a>`:''}</small><h3>${esc(cn(c))}</h3><p><b>${L.length}</b> ${KT('ЖОО','вузов','universities')} · ${Object.entries(types).map(([t,n])=>`${esc(t)} ${n}`).join(' · ')}</p><ul>${L.map(uniLi).join('')}</ul><button class="btn" id="kmGo">${KT('Тізіммен ашу →','Открыть списком →','Open as list →')}</button></div>`;
 $('kmGo').onclick=()=>{S.uc=cn(c);go('#/universities');filterData()}};
const selR=k=>{S.mr=k;S.mc=null;mark(null,k);const C=(rcity[k]||[]).slice().sort((a,b)=>cnt[b]-cnt[a]),n=rc[k]||0;
 $('kmSel').innerHTML=`<div class="km-card"><small>${KT('Таңдалған өңір','Выбранный регион','Selected region')}</small><h3>${esc(RN(k))}</h3><p><b>${n}</b> ${KT('ЖОО','вузов','universities')} · ${C.length} ${KT('қала','городов','cities')}</p>${C.length?C.map(c=>`<div class="km-rc"><button data-c="${esc(c)}">${esc(cn(c))} <b>${cnt[c]}</b></button><ul>${by[c].slice().sort((a,b)=>a.code.localeCompare(b.code)).map(uniLi).join('')}</ul></div>`).join(''):`<p class="xm">${MS?KT('Бұл өңірде таңдалған мамандық бойынша ЖОО жоқ.','В этом регионе нет вузов по выбранной специальности.','No universities for this major in this region.'):KT('Бұл өңірде базада ЖОО жоқ.','В базе нет вузов этого региона.','No universities from this region in the database.')}</p>`}</div>`};
const showTip=(html,ev,el)=>{tip.innerHTML=html;tip.hidden=false;const r=wrap.getBoundingClientRect();let x,y;if(ev&&ev.clientX!=null){x=ev.clientX-r.left+16;y=ev.clientY-r.top-10}else{const b=el.getBoundingClientRect();x=b.left-r.left+b.width/2+14;y=b.top-r.top-10}if(x>r.width-230)x-=250;tip.style.left=Math.max(6,x)+'px';tip.style.top=Math.max(6,y)+'px'};
const cityTip=(g,ev)=>{const c=g.dataset.c,L=(by[c]||[]).slice().sort((a,b)=>a.code.localeCompare(b.code));showTip(`<b>${esc(cn(c))}</b><span>${L.length} ${KT('ЖОО','вузов','universities')}</span>${L.slice(0,3).map(u=>`<small>${u.code} · ${esc(u.name.length>42?u.name.slice(0,40)+'…':u.name)}</small>`).join('')}${L.length>3?`<small>${KT('және тағы','и ещё','and')} ${L.length-3}</small>`:''}`,ev,g.querySelector('.km-dot'))};
const regTip=(p,ev)=>{const k=p.dataset.r,C=(rcity[k]||[]);showTip(`<b>${esc(RN(k))}</b><span>${rc[k]||0} ${KT('ЖОО','вузов','universities')}</span>${C.slice(0,4).map(c=>`<small>${esc(cn(c))} · ${cnt[c]}</small>`).join('')}`,ev,p)};
svg.addEventListener('pointermove',ev=>{if(drag&&moved)return;const g=ev.target.closest('.km-c');if(g)return cityTip(g,ev);const p=ev.target.closest('.km-rg');if(p)return regTip(p,ev);tip.hidden=true});
svg.addEventListener('pointerleave',()=>tip.hidden=true);
svg.addEventListener('focusin',ev=>{const g=ev.target.closest('.km-c');if(g)cityTip(g)});svg.addEventListener('focusout',()=>tip.hidden=true);
svg.addEventListener('click',ev=>{if(moved>4)return;const g=ev.target.closest('.km-c');if(g){sel(g.dataset.c);return}const p=ev.target.closest('.km-rg');if(p){selR(p.dataset.r);tip.hidden=true}});
e.onclick=ev=>{const tb=ev.target.closest('.km-ty button');if(tb){S.mt=tb.dataset.t;P.map(e);return}
 const tab=ev.target.closest('.km-tabs button');if(tab){S.mtab=tab.dataset.tab;e.querySelectorAll('.km-tabs button').forEach(b=>b.classList.toggle('on',b===tab));e.querySelector('.km-rank:not(.km-rr)').hidden=S.mtab==='r';e.querySelector('.km-rr').hidden=S.mtab!=='r';return}
 if(ev.target.closest('#kmMx')){S.mj='';S.mvb=null;P.map(e);return}
 const gr=ev.target.closest('[data-gor]');if(gr){ev.preventDefault();selR(gr.dataset.gor);return}
 const b=ev.target.closest('.km-rank button,.km-rc button');if(b){if(b.dataset.c){sel(b.dataset.c);const g=svg.querySelector(`.km-c[data-c="${CSS.escape(b.dataset.c)}"]`);if(g&&Z()>1.01)focusOn(+g.dataset.ax,+g.dataset.ay,Z())}else selR(b.dataset.r)}};
e.onkeydown=ev=>{const g=ev.target.closest('.km-c');if(g&&(ev.key==='Enter'||ev.key===' ')){ev.preventDefault();sel(g.dataset.c)}};
$('kmMj').onchange=ev=>{S.mj=ev.target.value;S.mvb=null;P.map(e)};
/* --- іздеу --- */
const q=$('kmQ'),sg=$('kmSg'),low=s=>String(s||'').toLowerCase();
const goCity=c=>{sel(c);const g=svg.querySelector(`.km-c[data-c="${CSS.escape(c)}"]`);if(g)focusOn(+g.dataset.ax,+g.dataset.ay,3);sg.hidden=true};
q.oninput=()=>{const s=low(q.value.trim());if(s.length<2){sg.hidden=true;return}
 const C=Object.keys(cnt).filter(c=>low(c).includes(s)||low(cn(c)).includes(s)).slice(0,5).map(c=>`<li><button data-sc="${esc(c)}">${esc(cn(c))} <small>${cnt[c]} ${KT('ЖОО','вузов','univ.')}</small></button></li>`);
 const R=KZR.filter(r=>r.n.some(n=>low(n).includes(s))).slice(0,3).map(r=>`<li><button data-sr="${r.k}">${esc(RN(r.k))} <small>${rc[r.k]||0}</small></button></li>`);
 const U=UL.filter(u=>low(u.name).includes(s)||low(u.name_kk).includes(s)||low(u.code)===s||low(u.alt).includes(s)).slice(0,6).map(u=>`<li><button data-sc="${esc(CK(u))}">${esc(u.name)} <small>${esc(cn(CK(u)))}</small></button></li>`);
 const all=[...C,...R,...U];sg.innerHTML=all.length?all.join(''):`<li class="xm">${KT('Табылмады','Не найдено','Nothing found')}</li>`;sg.hidden=false};
q.onkeydown=ev=>{if(ev.key==='Enter'){const b=sg.querySelector('button');if(b)b.click()}if(ev.key==='Escape')sg.hidden=true};
sg.onclick=ev=>{const b=ev.target.closest('button');if(!b)return;q.value=b.textContent.replace(/\s+\d.*$/,'').trim();if(b.dataset.sc)goCity(b.dataset.sc);else{selR(b.dataset.sr);sg.hidden=true}};
if(!P.map._d){P.map._d=1;document.addEventListener('click',ev=>{const s=document.getElementById('kmSg');if(s&&!ev.target.closest('.km-s'))s.hidden=true})}
if(S.mr&&KZR.some(r=>r.k===S.mr))selR(S.mr);else if(S.mc&&cnt[S.mc])sel(S.mc);else if(rank.length)sel(rank[0][0]);else $('kmSel').innerHTML=`<div class="km-card"><p class="xm">${KT('Сүзгі бойынша ЖОО табылмады.','По фильтру вузов не найдено.','No universities match the filter.')}</p></div>`};
P.results=e=>window.BZ_RESULTS?BZ_RESULTS(e):(e.textContent='');P.news=e=>window.BZ_NEWS?BZ_NEWS(e):(e.textContent='');
P.test=e=>window.BZ_TEST?BZ_TEST(e):(e.textContent='');
const CK=['Жеке куәлік / төлқұжат','Аттестат немесе диплом','ҰБТ сертификаты','Медициналық анықтама 075-У','6 дана 3×4 фото','Қосымша құжаттар (жеңілдік, олимпиада)','Университет порталында өтініш'];
const CAL=[['20 маусым','ЖОО қабылдау комиссиялары жұмысын бастайды'],['13–20 шілде','Грант конкурсына өтінім: eGov.kz немесе eGov Mobile'],['10 тамызға дейін','Грант нәтижелері eGov жеке кабинетінде'],['25 тамызға дейін','ЖОО-ға құжат қабылдау аяқталады (ақылы бөлім де)'],['1 қыркүйек','Оқу жылының басы']];
P.admit=e=>{const c=LS.g('bz-ck',[]);e.innerHTML=`<div class="xg"><div class="xc"><h3>Чек-парақ</h3>${CK.map((t,i)=>`<label class="xk"><input type="checkbox" data-i="${i}" ${c.includes(i)?'checked':''}> ${t}</label>`).join('')}</div><div class="xc"><h3>Күнтізбе</h3><table class="xt">${CAL.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join('')}</table><p class="xm">2026 жылғы ресми мерзімдер (ҚР Ғылым және жоғары білім министрлігі). 2027 жылы күндер ауысуы мүмкін, сондықтан <a href="https://egov.kz" target="_blank" rel="noopener noreferrer">egov.kz</a> мен ЖОО сайтын тексеріңіз.</p></div></div>`;e.onchange=ev=>{const i=+ev.target.dataset.i;let a=LS.g('bz-ck',[]);a=ev.target.checked?[...a,i]:a.filter(x=>x!==i);LS.s('bz-ck',a)}};
const li=a=>'<ul>'+a.map(x=>`<li>${x}</li>`).join('')+'</ul>';
P.grants=e=>{const it=a=>a.map(([t,d,u,l])=>`<div class="gi"><b>${t}</b><p>${d}</p>${u?`<a href="${u}" target="_blank" rel="noopener noreferrer">${l} ↗</a>`:''}</div>`).join('');e.innerHTML=`<div class="xg"><div class="xc"><h3>Қазақстандағы мүмкіндіктер</h3>${it([['Мемлекеттік білім гранты','ҰБТ нәтижесі бойынша конкурс. Шектік балдан өту — тек қатысу шарты: грантты сол мамандыққа балы ең жоғары үміткерлер алады. Өтінім eGov арқылы беріледі (2026 жылы 13–20 шілде).','https://egov.kz','egov.kz'],['Ауылдық және әлеуметтік квоталар','Грант орындарының бір бөлігі ауыл жастарына, көпбалалы және әлеуметтік осал отбасылардан шыққан үміткерлерге, ерекше білім қажеттілігі бар жастарға бөлінеді. Квотада конкурс жалпы конкурстан бөлек өтеді.','',''],['«Болашақ» халықаралық стипендиясы','Әлемнің жетекші университеттерінде магистратура, докторантура және тағылымдама. Бакалавриатқа берілмейді.','https://bolashak.gov.kz','bolashak.gov.kz'],['Назарбаев Университеті','Түсу NUET және тіл сертификаты арқылы. Түскен студенттердің көпшілігі мемлекеттік грантпен оқиды.','https://nu.edu.kz','nu.edu.kz'],['ЖОО және әкімдік гранттары','Кейбір университеттер өз гранттары мен жеңілдіктерін береді, ал облыс әкімдіктері өңірге қажет мамандықтарға грант бөледі. Әр ЖОО-ның қабылдау комиссиясынан сұраңыз.','','']])}</div><div class="xc"><h3>Шетелдік бағдарламалар</h3>${it([['Chevening — Ұлыбритания','1 жылдық магистратураға толық стипендия. Кемінде 2 жыл жұмыс тәжірибесі керек.','https://www.chevening.org','chevening.org'],['DAAD — Германия','Магистратура, докторантура және зерттеу бағдарламаларына стипендиялар.','https://www.daad.de/en/','daad.de'],['Fulbright — АҚШ','Магистратура мен зерттеу бағдарламаларына АҚШ үкіметінің стипендиясы.','https://foreign.fulbrightonline.org','fulbrightonline.org'],['Erasmus+ / Erasmus Mundus — Еуропа','Алмасу семестрлері және бірнеше елде оқытылатын бірлескен магистратура.','https://erasmus-plus.ec.europa.eu','erasmus-plus.ec.europa.eu'],['Türkiye Bursları — Түркия','Бакалавриаттан докторантураға дейін: оқу ақысы, жатақхана және ай сайынғы шәкіртақы.','https://www.turkiyeburslari.gov.tr','turkiyeburslari.gov.tr'],['Stipendium Hungaricum — Венгрия','Бакалавриат, магистратура және докторантура. Қазақстан серіктес елдер қатарында.','https://stipendiumhungaricum.hu','stipendiumhungaricum.hu'],['GKS — Корея','Корея үкіметінің бакалавриат пен магистратураға арналған стипендиясы.','https://www.studyinkorea.go.kr','studyinkorea.go.kr'],['CSC — Қытай','Қытай үкіметінің стипендиясы: бакалавриат, магистратура, докторантура.','https://www.campuschina.org','campuschina.org']])}</div></div><p class="xm">Талаптар мен мерзім жыл сайын өзгереді. Өтініш бермес бұрын әр бағдарламаның ресми сайтын тексеріңіз.</p>`};
const FAQ_KZ=[["ҰБТ-ға қанша пән кіреді?", "Үш міндетті пән (Қазақстан тарихы, Оқу сауаттылығы, Математикалық сауаттылық) және екі бейіндік пән. Барлығы 120 тапсырма, ең жоғары нәтиже — 140 балл."], ["Шекті балл дегеніміз не?", "Грант конкурсына және ақылы бөлімге қатысу үшін жинау керек ең төменгі балл. 2026 жылы: жалпы 50 балл, ұлттық ЖОО-ларда 65, педагогика мен құқық бағыттарында 75, медицинада 70, ауыл шаруашылығы мен ветеринарияда 50. ЖОО өз шегін бұдан жоғары қоюы мүмкін — оны ЖОО бетіндегі кестеден қара."], ["Шекті балл мен өту балының айырмашылығы неде?", "Шекті балл — конкурсқа қатысуға рұқсат беретін ең төменгі балл. Өту балы — сол жылы грант алған соңғы талапкердің балы; ол бәсекеге байланысты жыл сайын өзгереді. Өткен жылдардың өту балдарын «Өткен жылдар» бетінен көресің."], ["Грант пен ақылы бөлімнің айырмасы?", "Грантты мемлекет төлейді: оқу ақысы толық жабылады, үлгерімің жақсы болса шәкіртақы да төленеді. Ақылы бөлімде оқу ақысын өзің немесе отбасың төлейді."], ["Грантқа өтініш қашан және қалай беріледі?", "2026 жылы өтініштер 13–20 шілде аралығында eGov.kz порталы арқылы немесе ЖОО жанындағы қабылдау орталығында қабылданды. Грант иегерлерінің тізімі 7 тамызда жарияланды, ЖОО-ға құжат тапсыру 25 тамызға дейін созылды. Келер жылдың нақты күндерін министрлік жариялайды."], ["Ауылдық квота деген не?", "Гранттардың бір бөлігі ауылдық жерден келген талапкерлер арасында бөлек конкурспен бөлінеді. Ауылдық квотада өту балы көбіне жалпы конкурстан төмен болады — мамандық бетіндегі «Ауылдық квота» бағанынан көр."], ["Шығармашылық емтихан қай мамандықтарда?", "Өнер, дизайн, музыка, спорт, кейбір педагогикалық бағыттарда бейіндік пәндердің орнына ЖОО-ның өзінде шығармашылық емтихан тапсырылады. Мамандық бетінде «Шығармашылық» деп белгіленген."], ["Менің балыма қай мамандыққа грант бар?", "«Грант есептегіш» бетіне ҰБТ балыңды жаз: шектен өтетін мамандықтар, өткен жылғы өту балына жететіндері және 2026 жылғы грант саны шығады."], ["Балл жетпесе не істеймін?", "Ақылы бөлім, колледж негізінде қысқартылған бағдарлама, келесі жылы қайта тапсыру немесе өту балы төменірек ұқсас мамандық не ЖОО таңдау. Ауылдан болсаң, ауылдық квотаны да қарастыр."], ["Жатақхана мен әскери кафедра бар ма — қайдан білемін?", "Әр университеттің бетінде «Жатақхана» және «Әскери кафедра» карточкалары бар, әрқайсысының жанында дереккөз сілтемесі тұр."], ["Шетелге түсу үшін не керек?", "Тіл сертификаты (IELTS/TOEFL), мектеп транскрипті, мотивациялық хат, ұсыным хаттары, кейде SAT, содан соң виза. Дайындықты 12 ай бұрын баста. «Грант және шәкіртақы» бетінде шетелдік бағдарламалар бар."], ["Сайтқа неге тіркелу керек?", "Тіркелсең, жоспарың мен таңдаулыларың кез келген құрылғыда сақталады, университет беттерінде пікір жаза аласың."], ["Деректер қайдан алынған және қаншалықты жаңа?", "Гранттар мен өту балдары — Ғылым және жоғары білім министрлігінің 2026–2027 оқу жылының ресми құжаттарынан, мамандықтар тізімі — ЕПВО тізілімінен, ЖОО деректері — университеттердің ресми сайттарынан. Әр дерек жанында дереккөз сілтемесі бар. Түсер алдында ресми сайтпен салыстыр."]];
const FAQ_RU=[["Сколько предметов входит в ЕНТ?", "Три обязательных предмета (история Казахстана, грамотность чтения, математическая грамотность) и два профильных. Всего 120 заданий, максимальный результат — 140 баллов."], ["Что такое пороговый балл?", "Минимальный балл, который нужно набрать для участия в конкурсе на грант и для поступления на платное отделение. В 2026 году: в общем 50 баллов, в национальных вузах 65, по педагогике и праву 75, по медицине 70, по сельскому хозяйству и ветеринарии 50. Вуз может поставить свой порог выше — смотрите таблицу на странице вуза."], ["Чем пороговый балл отличается от проходного?", "Пороговый балл — минимум, который допускает к конкурсу. Проходной балл — балл последнего абитуриента, получившего грант в том году; он меняется каждый год в зависимости от конкуренции. Проходные баллы прошлых лет есть на странице «Прошлые годы»."], ["Чем грант отличается от платного отделения?", "Грант оплачивает государство: обучение покрывается полностью, а при хорошей успеваемости платится и стипендия. На платном отделении за учёбу платите вы или ваша семья."], ["Когда и как подаётся заявление на грант?", "В 2026 году заявления принимались 13–20 июля через портал eGov.kz или в приёмных центрах при вузах. Список обладателей грантов опубликовали 7 августа, документы в вузы сдавали до 25 августа. Точные даты следующего года объявит министерство."], ["Что такое сельская квота?", "Часть грантов распределяется отдельным конкурсом среди абитуриентов из сельской местности. По сельской квоте проходной балл обычно ниже, чем в общем конкурсе — смотрите столбец «Сельская квота» на странице специальности."], ["На какие специальности сдают творческий экзамен?", "В искусстве, дизайне, музыке, спорте и некоторых педагогических направлениях вместо профильных предметов сдаётся творческий экзамен в самом вузе. На странице специальности это отмечено как «Творческий экзамен»."], ["На какие специальности хватит моего балла?", "Введите свой балл ЕНТ на странице «Расчёт гранта»: появятся специальности, где вы проходите порог, где хватает прошлогоднего проходного балла, и число грантов на 2026 год."], ["Что делать, если не хватило баллов?", "Платное отделение, сокращённая программа после колледжа, пересдача в следующем году или похожая специальность либо вуз с более низким проходным баллом. Если вы из села, рассмотрите и сельскую квоту."], ["Как узнать, есть ли общежитие и военная кафедра?", "На странице каждого университета есть карточки «Общежитие» и «Военная кафедра», рядом с каждой — ссылка на источник."], ["Что нужно для поступления за рубеж?", "Языковой сертификат (IELTS/TOEFL), школьный транскрипт, мотивационное письмо, рекомендательные письма, иногда SAT, затем виза. Начинайте готовиться за 12 месяцев. Зарубежные программы есть на странице «Гранты и стипендии»."], ["Зачем регистрироваться на сайте?", "После регистрации ваш план и избранное сохраняются на любом устройстве, и вы можете оставлять отзывы на страницах университетов."], ["Откуда данные и насколько они свежие?", "Гранты и проходные баллы — из официальных документов Министерства науки и высшего образования на 2026–2027 учебный год, список специальностей — из реестра ЕПВО, данные вузов — с официальных сайтов университетов. Рядом с каждым фактом есть ссылка на источник. Перед поступлением сверяйтесь с официальным сайтом."]];
const FAQ_EN=[["How many subjects are in the UNT?", "Three compulsory subjects (History of Kazakhstan, Reading Literacy, Mathematical Literacy) and two profile subjects. 120 questions in total; the maximum score is 140."], ["What is the threshold score?", "The minimum score you need to enter the grant competition and to study on a paid basis. In 2026: 50 points in general, 65 at national universities, 75 for education and law, 70 for medicine, 50 for agriculture and veterinary science. A university may set a higher threshold — check the table on its page."], ["How is the threshold score different from the passing score?", "The threshold is the minimum that lets you into the competition. The passing score is the score of the last applicant who won a grant that year; it changes every year with competition. Past passing scores are on the “Past years” page."], ["What is the difference between a grant and paid study?", "A grant is paid by the state: tuition is fully covered, and with good grades you also get a stipend. On paid study you or your family pay the tuition."], ["When and how do I apply for a grant?", "In 2026 applications were accepted on 13–20 July via eGov.kz or at university admission centres. The list of grant winners was published on 7 August, and documents were submitted to universities until 25 August. The ministry announces next year’s exact dates."], ["What is the rural quota?", "Part of the grants is awarded in a separate competition for applicants from rural areas. The passing score under the rural quota is usually lower than in the general competition — see the “Rural quota” column on the major’s page."], ["Which majors require a creative exam?", "In arts, design, music, sport and some teacher-training programmes, a creative exam at the university replaces the profile subjects. Such majors are marked “Creative exam” on their page."], ["Which majors can I get a grant for with my score?", "Enter your UNT score on the “Grant calculator” page: it shows the majors where you pass the threshold, where you reach last year’s passing score, and the number of 2026 grants."], ["What if my score is not enough?", "Paid study, a shortened programme after college, retaking the test next year, or a similar major or university with a lower passing score. If you are from a rural area, consider the rural quota too."], ["How do I know if there is a dormitory and a military department?", "Each university page has “Dormitory” and “Military department” cards, each with a link to its source."], ["What do I need to study abroad?", "A language certificate (IELTS/TOEFL), a school transcript, a motivation letter, recommendation letters, sometimes the SAT, then a visa. Start preparing 12 months ahead. Foreign programmes are on the “Grants & scholarships” page."], ["Why should I register on the site?", "Once registered, your plan and favourites are saved on any device, and you can post reviews on university pages."], ["Where does the data come from and how fresh is it?", "Grants and passing scores come from the official 2026–2027 documents of the Ministry of Science and Higher Education, the list of majors from the EPVO register, and university data from the universities’ official websites. Every fact has a source link next to it. Check the official website before applying."]];
P.faq=e=>{e.innerHTML=L3(FAQ_KZ,FAQ_RU,FAQ_EN).map(([q,a])=>`<details class="xd"><summary>${q}</summary><p>${a}</p></details>`).join('')+`<p><a class="btn" href="#/ai">AI кеңесшіден сұрау</a></p>`};
P.club=async e=>{e.innerHTML=`<p class="xm">Өз пікіріңді немесе түсу тәжірибеңді жаз. Жазбалар барлық қолданушыларға көрінеді.</p><div class="xr"><input id="cu" placeholder="ЖОО немесе тақырып" maxlength="80"><textarea id="ct" placeholder="Әңгімең..." maxlength="600"></textarea><button class="btn" id="cb">Жариялау</button></div><p class="xm" id="cm"></p><div id="cl"><p class="xm">Жүктелуде…</p></div>`;
 const draw=r=>{$('cl').innerHTML=r.length?r.map(x=>`<div class="xc upost"><b>${esc(x.topic)}</b><p>${esc(x.text)}</p><small class="xm">${x.author?esc(x.author)+' · ':''}${esc((x.created_at||'').slice(0,10))}</small></div>`).join(''):`<div class="nodata"><p><b>Әзірге жазба жоқ.</b></p><p>Не жазуға болады: қай ЖОО-ға түстің, қанша балмен, қандай құжат керек болды, келесі талапкерге қандай кеңес бересің.</p></div>`};
 try{draw(await api('/api/club'))}catch(_){$('cl').innerHTML='<p class="xm">Серверге қосылу мүмкін болмады.</p>'}
 $('cb').onclick=async()=>{const u=$('cu').value.trim(),t=$('ct').value.trim();if(!t)return;$('cb').disabled=true;
  try{await api('/api/club',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({topic:u||'Пікір',text:t})});$('cu').value='';$('ct').value='';$('cm').textContent='Жарияланды, рахмет!';draw(await api('/api/club'))}
  catch(err){if(err.status===401){$('cm').textContent=(window.BZ_T||String)('Жазу үшін алдымен кір.');window.BZ_LOGIN&&BZ_LOGIN()}else $('cm').textContent=err.status===429?'Тым жиі жазып жатырсыз, біраз күте тұрыңыз.':'Жариялау мүмкін болмады. Кейінірек қайталап көріңіз.'}
  $('cb').disabled=false}};
const C0=P.compare;P.compare=e=>{C0(e);const o='<option value="">—</option>'+majors.map(m=>`<option value="${m.code}">${m.code} ${esc(m.name)}</option>`).join('');e.insertAdjacentHTML('beforeend',`<h3 style="margin:28px 0 12px">Мамандықтарды салыстыру</h3><div class="xr">${[0,1,2].map(i=>`<select class="cmm" aria-label="Мамандық ${i+1}">${o}</select>`).join('')}</div><div id="cmM" class="xs"></div>`);const Sl=[...e.querySelectorAll('.cmm')],sv=LS.g('bz-cmm',[]);Sl.forEach((s,i)=>s.value=sv[i]||'');
const up=()=>{const v=Sl.map(s=>s.value);LS.s('bz-cmm',v);const L=v.filter(Boolean).map(c=>majors.find(m=>m.code===c)),s=sc();$('cmM').innerHTML=L.length<2?'<p class="xm">Кемінде екі мамандық таңдаңыз.</p>':`<table class="xt"><tr><th></th>${L.map(m=>`<th>${m.code}</th>`).join('')}</tr><tr><td>Атауы</td>${L.map(m=>`<td>${esc(m.name)}</td>`).join('')}</tr><tr><td>Шектік балл</td>${L.map(m=>`<td>${thr(m)}</td>`).join('')}</tr><tr><td>Пәндер</td>${L.map(m=>`<td>${esc(m.combo||'ресми тізімнен тексеріңіз')}</td>`).join('')}</tr>${s!=null?`<tr><td>Сіздің балыңыз ${s}</td>${L.map(m=>`<td>${s>=thr(m)?'шектік балдан өтеді':thr(m)-s+' балл шектік балға жетпейді'}</td>`).join('')}</tr>`:''}</table>`};Sl.forEach(x=>x.onchange=up);up()};
route();
})();


/* Басты беттегі фото 10 секунд сайын ауысады; әр беттің басында тақырыбына сай фото (Unsplash License) */
(()=>{const hg=document.querySelector('.hero .wrap.hg');if(!hg)return;
/* Басты бет слайдшоуы: әр ауысу әртүрлі эффектпен (шеңбер, қиғаш перде, ортадан ашылу, фокус, сырғу) */
/* Фонда адам беті болмайды, тек білім тақырыбы (қолданушы талабы, 2026-12-18). Барлығы Unsplash License: [файл, unsplash id, автор, орны] */
const S=[['hs-library','dsvJgiBJTOs','Will van Wingerden','50% 50%'],['hs-blue','o9olH5LziVg','Bunly Hort','50% 40%'],['hs-hall','F8t2VGnI47I','','50% 60%'],['hs-globe','eeGPD_ESYMA','','60% 45%'],['hs-room','_YQyZRGWOR4','','50% 50%'],['hs-books','K6yl4glE65I','KANIKA PANT','50% 50%'],['hs-campus','KYIZbdm2dsU','Owen Yin','50% 60%'],['hs-notebook','6e7F96dBlAA','','60% 60%'],['hs-desks','dFohf_GUZJ0','','50% 50%'],['hs-chairs','DknG_UtWXyA','','50% 60%']];
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches,mob=matchMedia('(max-width:900px)').matches,src=s=>'/img/photos/'+s[0]+(mob?'-m':'')+'.webp',DUR=8000;
const box=document.createElement('span');box.className='hs';box.setAttribute('aria-hidden','true');hg.append(box);
const els=S.map(s=>{const i=document.createElement('i');i.style.backgroundPosition=s[3];box.append(i);return i});
/* Прогресс жолағы (01 / 08) алынды (2026-12-15): фото өзі ауысады; nav тек «тоқтатылды» күйін сақтайды */
const nav=document.createElement('div');
let k=-1,t=null,want=-1,pt=null,left=DUR,t0=Date.now();
const pre=n=>new Promise(r=>{const e=els[n];if(e.dataset.ok)return r();const im=new Image();im.onload=im.onerror=()=>{e.style.backgroundImage='url('+src(S[n])+')';e.dataset.ok=1;r()};im.src=src(S[n])});
const show=n=>{if(n===k||n===want)return;want=n;pre(n).then(()=>{if(want!==n)return;want=-1;const prev=k>=0?els[k]:null;clearTimeout(pt);
 els.forEach(e=>{e.classList.remove('on','prev','first')});const e=els[n];void e.offsetWidth;
 if(prev){prev.classList.add('prev');e.classList.add('on')}else e.classList.add('on','first');
 k=n;left=DUR;tick();pt=setTimeout(()=>{if(prev)prev.classList.remove('prev')},1600);pre((n+1)%S.length)})};
const active=()=>{const p=document.body.dataset.page;return !document.hidden&&(p==='home'||p==='search')};
function tick(){clearTimeout(t);if(RM)return;t0=Date.now();t=setTimeout(()=>{if(active())show((k+1)%S.length);else{left=DUR;tick()}},left)}
/* Бет жасырын болғанда тоқтайды */
const pause=()=>{if(RM||k<0||nav.classList.contains('paused'))return;clearTimeout(t);left=Math.max(400,left-(Date.now()-t0));nav.classList.add('paused')};
const resume=()=>{if(!nav.classList.contains('paused'))return;nav.classList.remove('paused');tick()};
document.addEventListener('visibilitychange',()=>document.hidden?pause():resume());
show(0)})();
(()=>{const PH={majors:'shelves',universities:'campus',abroad:'pg-abroad',ai:'pg-ai',test:'pg-test',compare:'pg-compare',map:'pg-map',admit:'pg-admit',grants:'pg-grants',faq:'pg-faq',club:'pg-club',fav:'shelves',plan:'pg-plan',unt:'pg-unt',about:'lecture',results:'pg-results',news:'pg-news'};
const b=document.body,up=()=>{const f=PH[b.dataset.page];b.classList.toggle('pgb',!!f);if(f)b.style.setProperty('--pg','url(/img/photos/'+f+'.webp)');else b.style.removeProperty('--pg')};
new MutationObserver(up).observe(b,{attributes:true,attributeFilter:['data-page']});up()})();
/* Сол жақ панель: белгінің үстіне апарғанда бөлімнің аты жанынан шығады (панель overflow-пен кесілмеуі үшін body-ге бекітілген) */
(()=>{const rail=document.querySelector('.rail');if(!rail)return;const l=document.documentElement.lang||'kk';
const tip=document.createElement('div');tip.className='rtip';tip.setAttribute('role','tooltip');tip.id='rtip';document.body.append(tip);
const lg=rail.querySelector('.rlogo');if(lg)lg.dataset.tip={kk:'Басты бет',ru:'Главная',en:'Home'}[l]||'Басты бет';
rail.querySelectorAll('.rnav>a').forEach(a=>{const s=a.querySelector('span');if(s){a.dataset.tip=s.textContent.trim();a.setAttribute('aria-label',a.dataset.tip)}});
let cur=null;const show=a=>{cur=a;tip.textContent=a.dataset.tip;const r=a.getBoundingClientRect();tip.style.top=(r.top+r.height/2)+'px';tip.style.left=(r.right+14)+'px';tip.classList.add('on');a.setAttribute('aria-describedby','rtip')};
const hide=()=>{if(cur)cur.removeAttribute('aria-describedby');cur=null;tip.classList.remove('on')};
rail.addEventListener('pointerover',e=>{const a=e.target.closest('[data-tip]');if(a&&a!==cur)show(a)});
rail.addEventListener('pointerleave',hide);rail.addEventListener('focusin',e=>{const a=e.target.closest('[data-tip]');if(a)show(a)});rail.addEventListener('focusout',hide);
rail.addEventListener('scroll',hide,{passive:true});rail.addEventListener('click',hide);addEventListener('resize',hide);addEventListener('keydown',e=>{if(e.key==='Escape')hide()})})();

/* === Телефон нұсқасы: төменгі панель, «Тағы» парағы, басты беттегі «Қызметтер» торы (2026-12-09) === */
(()=>{
const L=document.documentElement.lang==='ru'?'ru':document.documentElement.lang==='en'?'en':'kk';
const N={kk:{calc:'Есептегіш',majors:'Мамандықтар',universities:'ЖОО-лар',abroad:'Шетел',results:'Нәтижелер',news:'Жаңалықтар',ai:'AI кеңесші',test:'Тест',unt:'ҰБТ',grants:'Гранттар',plan:'Жоспарым',compare:'Салыстыру',map:'Карта',admit:'Құжаттар',faq:'Сұрақтар',club:'Пікірлер'},
 ru:{calc:'Расчёт',majors:'Специальности',universities:'Вузы',abroad:'Зарубеж',results:'Итоги',news:'Новости',ai:'AI-советник',test:'Тест',unt:'ЕНТ',grants:'Гранты',plan:'Мой план',compare:'Сравнение',map:'Карта',admit:'Документы',faq:'Вопросы',club:'Отзывы'},
 en:{calc:'Calculator',majors:'Majors',universities:'Universities',abroad:'Abroad',results:'Results',news:'News',ai:'AI advisor',test:'Quiz',unt:'UNT',grants:'Grants',plan:'My plan',compare:'Compare',map:'Map',admit:'Documents',faq:'FAQ',club:'Reviews'}}[L];
const W={kk:{home:'Басты',calc:'Есептегіш',majors:'Мамандық',universities:'ЖОО',more:'Тағы',all:'Барлық бөлімдер',svc:'Қызметтер',q:'Грантқа өтесің бе?',ph:'ҰБТ балың',go:'Тексеру',new:'Жаңа',close:'Жабу',hint:'Балыңды енгіз – 2026 жылғы өту балдарымен салыстырамыз'},
 ru:{home:'Главная',calc:'Расчёт',majors:'Специальн.',universities:'Вузы',more:'Ещё',all:'Все разделы',svc:'Сервисы',q:'Пройдёшь на грант?',ph:'Твой балл ЕНТ',go:'Проверить',new:'Новое',close:'Закрыть',hint:'Введи балл – сравним с проходными баллами 2026 года'},
 en:{home:'Home',calc:'Calculator',majors:'Majors',universities:'Universities',more:'More',all:'All sections',svc:'Services',q:'Will you get a grant?',ph:'Your UNT score',go:'Check',new:'New',close:'Close',hint:'Enter your score – we compare it with 2026 passing scores'}}[L];
const ORD=['calc','majors','universities','abroad','results','news','ai','test','unt','grants','plan','compare','map','admit','faq','club'];
const HUE={calc:0,majors:0,universities:0,abroad:0,results:1,news:1,ai:1,test:1,unt:2,grants:2,plan:2,compare:2,map:3,admit:3,faq:3,club:3};
const NEW=new Set(['results','news']);
const ico=k=>{const s=document.querySelector(`.rnav a[href="#/${k}"] svg`);return s?`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${s.innerHTML}</svg>`:''};
/* «Тағы» мәзірінде алғашқы қатар (Есептегіш, Мамандықтар, ЖОО-лар, Шетел) көрсетілмейді; басты беттегі «Қызметтер»-де бәрі бар */
const grid=(skip=[])=>`<div class="msv">${ORD.filter(k=>!skip.includes(k)).map(k=>`<a href="#/${k}" class="h${HUE[k]}"><span class="msv-i">${ico(k)}${NEW.has(k)?`<em>${W.new}</em>`:''}</span><b>${N[k]}</b></a>`).join('')}</div>`;
const I={home:'<path d="M3.5 10.5 12 4l8.5 6.5V19a1.5 1.5 0 0 1-1.5 1.5h-4v-6h-6v6H5A1.5 1.5 0 0 1 3.5 19z"/>',more:'<circle cx="6" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="18" cy="12" r="1.6"/>'};
const sv=p=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
/* төменгі панель */
const tb=document.createElement('nav');tb.className='mtab';tb.setAttribute('aria-label',W.all);
tb.innerHTML=`<a href="#/" data-k="home">${sv(I.home)}<span>${W.home}</span></a><a href="#/calc" data-k="calc">${ico('calc')}<span>${W.calc}</span></a><a href="#/majors" data-k="majors">${ico('majors')}<span>${W.majors}</span></a><a href="#/universities" data-k="universities">${ico('universities')}<span>${W.universities}</span></a><button type="button" data-k="more" aria-haspopup="dialog" aria-expanded="false">${sv(I.more)}<span>${W.more}</span></button>`;
document.body.append(tb);
/* «Тағы» парағы */
const sh=document.createElement('div');sh.className='msh';sh.hidden=true;
sh.innerHTML=`<div class="msh-bg" data-x></div><div class="msh-p" role="dialog" aria-modal="true" aria-label="${W.all}"><i class="msh-hd" aria-hidden="true"></i><div class="msh-t"><h2>${W.all}</h2><button type="button" class="msh-x" data-x aria-label="${W.close}">${sv('<path d="M6 6l12 12M18 6 6 18"/>')}</button></div>${grid(['calc','majors','universities','abroad'])}</div>`;
document.body.append(sh);
const mb=tb.querySelector('[data-k=more]');
const open=()=>{sh.hidden=false;requestAnimationFrame(()=>sh.classList.add('on'));mb.setAttribute('aria-expanded','true');document.documentElement.classList.add('msh-lock');const f=sh.querySelector('.msv a');f&&f.focus({preventScroll:true})};
const close=(back)=>{if(sh.hidden)return;sh.classList.remove('on');mb.setAttribute('aria-expanded','false');document.documentElement.classList.remove('msh-lock');setTimeout(()=>{sh.hidden=true},220);back&&mb.focus()};
mb.onclick=()=>sh.hidden?open():close(true);
sh.addEventListener('click',e=>{if(e.target.closest('[data-x]'))close(true);else if(e.target.closest('a'))close()});
addEventListener('keydown',e=>{if(e.key==='Escape')close(true)});
/* басты бет: балл өрісі және «Қызметтер» торы */
const hw=document.querySelector('section.hero');
if(hw){const m=document.createElement('section');m.className='mhome';
 m.innerHTML=`<div class="wrap"><form class="msc" novalidate><label for="mScore">${W.q}</label><div class="msc-r"><input id="mScore" type="number" inputmode="numeric" min="0" max="140" placeholder="${W.ph}" aria-describedby="mScoreH"><button class="btn" type="submit">${W.go}</button></div><small id="mScoreH">${W.hint}</small></form><h2 class="msv-h">${W.svc}</h2>${grid()}</div>`;
 hw.after(m);
 m.querySelector('form').onsubmit=e=>{e.preventDefault();const v=parseInt(m.querySelector('input').value);location.hash='#/calc';setTimeout(()=>{const s=document.getElementById('score');if(s&&!isNaN(v)){s.value=Math.max(0,Math.min(140,v));window.calc&&window.calc();toRes()}},60)};}
/* есептегіш: телефонда нәтижеге өзі жылжиды */
const mob=()=>matchMedia('(max-width:760px)').matches;
const toRes=()=>{if(!mob())return;setTimeout(()=>{const o=document.getElementById('calcOut');if(o&&o.firstElementChild){const y=o.getBoundingClientRect().top+scrollY-70;scrollTo({top:y,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}},120)};
const an=document.getElementById('analyzer');
if(an){an.addEventListener('click',e=>{if(e.target.closest('.row .btn'))toRes()});const sc=document.getElementById('score');sc&&sc.addEventListener('keydown',e=>{if(e.key==='Enter')toRes()})}
/* белсенді батырма */
const act=()=>{const h=location.hash||'#/';let k='more';if(h==='#/'||h==='#'||h==='#/search')k='home';else if(h.startsWith('#/calc'))k='calc';else if(h.startsWith('#/majors')||h.startsWith('#/major/'))k='majors';else if(h.startsWith('#/universities')||h.startsWith('#/uni/'))k='universities';
 tb.querySelectorAll('[data-k]').forEach(a=>{const on=a.dataset.k===k;a.classList.toggle('on',on);on&&a.tagName==='A'?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});close()};
addEventListener('hashchange',act);act();
})();


/* === Ұзын түсініктемелер мен дереккөздер «Түсініктеме және дереккөз» блогына жиналады (2026-12-09) === */
(()=>{
const SEL='p.note,p.rs-note,p.fnote,p.km-intro,#nwN';
const SKIP=new Set(['unt','grants','about','faq']);
const lbl=()=>({ru:'Пояснение и источники',en:'Notes and sources'})[document.documentElement.lang]||'Түсініктеме және дереккөз';
const fold=()=>{const pg=(location.hash.match(/^#\/([a-z]+)/)||[])[1]||'';if(SKIP.has(pg))return;
 document.querySelectorAll(SEL.split(',').map(x=>'main '+x).join(',')).forEach(n=>{
  if(n.closest('details.fold')||!n.parentNode)return;
  const grp=[n];let s=n.nextElementSibling;while(s&&s.matches(SEL)){grp.push(s);s=s.nextElementSibling}
  if(grp.reduce((t,x)=>t+x.textContent.trim().length,0)<90)return;
  const d=document.createElement('details');d.className='fold';d.innerHTML=`<summary><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>${lbl()}</summary>`;
  n.before(d);grp.forEach(x=>d.append(x))})};
let t;new MutationObserver(()=>{clearTimeout(t);t=setTimeout(fold,60)}).observe(document.querySelector('main'),{childList:true,subtree:true});
addEventListener('hashchange',()=>setTimeout(fold,80));setTimeout(fold,500);
})();

/* Грант есептегіш: балл өрісінің «/ 140» белгісі (2026-12-09) */
(()=>{const s=document.getElementById('score');if(s&&!(s.nextElementSibling&&s.nextElementSibling.classList.contains('sc-max')))s.insertAdjacentHTML('afterend','<span class="sc-max" aria-hidden="true">/ 140</span>')})();
/* Телефонда: төмен айналдырғанда жоғарғы жолақ жасырылады, жоғары айналдырғанда шығады (қолданбалардағыдай) */
(()=>{const mq=matchMedia('(max-width:760px)');let y=scrollY,acc=0,raf=0;const b=document.body;
const on=()=>{raf=0;const n=scrollY,d=n-y;y=n;if(!mq.matches||n<80||document.querySelector('.msh.on,.msh[open]')){b.classList.remove('hdr-off');acc=0;return}
 acc=(d>0)===(acc>0)?acc+d:d;if(acc>24)b.classList.add('hdr-off');else if(acc<-12)b.classList.remove('hdr-off')};
addEventListener('scroll',()=>{if(!raf)raf=requestAnimationFrame(on)},{passive:true});
addEventListener('hashchange',()=>{b.classList.remove('hdr-off');acc=0});
document.addEventListener('focusin',e=>{if(e.target.closest&&e.target.closest('header'))b.classList.remove('hdr-off')})})();
/* Телефонда «Іздеу» батырмасын (немесе Enter) басқанда пернетақта жабылып, бет бірінші табылған нәтижеге жылжиды */
(()=>{const q=document.getElementById('q');if(!q)return;const mq=matchMedia('(max-width:760px)');
const jump=()=>{if(!mq.matches)return;q.blur();setTimeout(()=>{const s=['majors','universities','abroad'].map(id=>document.getElementById(id)).find(s=>s&&!s.hidden&&[...s.querySelectorAll('.lc,.lcl>*,.uni>*')].some(e=>e.offsetParent&&!e.classList.contains('empty')))||document.getElementById('majors');if(s)s.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'start'})},300)};
q.addEventListener('keydown',e=>{if(e.key==='Enter')jump()});const b=q.nextElementSibling;if(b)b.addEventListener('click',jump);
const h=window.hint;if(typeof h==='function')window.hint=v=>{h(v);jump()}})();
/* ===== Телефон: қолданба тәжірибесі (2026-12-15) =====
   1) Тізімге артқа қайтқанда бұрынғы орынға оралу  2) Толық беттерде «Бөлісу»
   3) Басты бетте «Соңғы қаралғандар»  4) «Қолданбаны орнату» ұсынысы (Android — бір басу, iPhone — нұсқаулық) */
(()=>{const L=document.documentElement.lang||'kk',T=(k,r,e)=>({kk:k,ru:r,en:e})[L]||k,b=document.body,
 LSg=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(_){return d}},LSs=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(_){}},
 mob=()=>matchMedia('(max-width:760px)').matches,esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
 /* 1) Айналдыру орнын есте сақтау */
 try{history.scrollRestoration='manual'}catch(_){}
 const POS={};let prevPage=b.dataset.page;
 addEventListener('scroll',()=>{POS[location.hash||'#/']=scrollY},{passive:true});
 const after=()=>{const p=b.dataset.page,h=location.hash||'#/';
  if(prevPage==='detail'&&p!=='detail'&&POS[h]>0){const y=POS[h];requestAnimationFrame(()=>requestAnimationFrame(()=>scrollTo(0,y)))}
  prevPage=p;if(p==='detail')setTimeout(detail,60);if(p==='home'){rec();card()}};
 /* 2) Бөлісу + 3) Соңғы қаралғандар тізіміне жазу */
 const detail=()=>{const d=document.getElementById('detBody');if(!d)return;const h=location.hash,t=((d.querySelector('h3')||{}).textContent||'').trim();
  if(t&&!d.querySelector('.nf')){let r=LSg('bz-recent',[]).filter(x=>x.h!==h.replace(/\/h$/,''));r.unshift({h:h.replace(/\/h$/,''),t:t.slice(0,80)});LSs('bz-recent',r.slice(0,8))}
  const a=d.querySelector('.det-acts');if(a&&navigator.share&&!a.querySelector('.shareb')){const s=document.createElement('button');s.type='button';s.className='btn shareb';s.textContent='↗ '+T('Бөлісу','Поделиться','Share');
   s.onclick=()=>navigator.share({title:t+' · BilimIzde',url:location.href}).catch(()=>{});a.append(s)}};
 const m=document.querySelector('.mhome .wrap');let box=null,ins=null;
 const rec=()=>{if(!m)return;const r=LSg('bz-recent',[]);if(!box){box=document.createElement('div');box.className='mrec';const f=m.querySelector('.msc');f?f.after(box):m.prepend(box)}
  box.hidden=!r.length;
  /* Эмодзи орнына сайттағы сызықтық белгішелер; түрі жазумен де көрсетіледі */
  const IC={uni:'<path d="M3 10l9-6 9 6"/><path d="M5 10v9M19 10v9M9 10v9M15 10v9M3 21h18"/>',major:'<path d="M4 5a2 2 0 0 1 2-2h12v16H6a2 2 0 0 0-2 2z"/><path d="M4 21V5"/>',abroad:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>'};
  const kind=h=>h.includes('/uni/')?'uni':h.includes('/major/')?'major':'abroad',KN={uni:T('ЖОО','Вуз','University'),major:T('Мамандық','Специальность','Major'),abroad:T('Шетел ЖОО','Зарубежный вуз','Abroad')};
  box.innerHTML=r.length?`<div class="mrec-h"><h2 class="msv-h">${T('Соңғы қаралғандар','Недавно смотрели','Recently viewed')}</h2><button type="button" class="mrec-x">${T('Тазалау','Очистить','Clear')}</button></div><div class="mrec-r">${r.map(x=>{const k=kind(x.h);return `<a href="${esc(x.h)}" class="k-${k}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[k]}</svg><span><small>${KN[k]}</small><em>${esc(x.t)}</em></span></a>`}).join('')}</div>`:'';
  const c=box.querySelector('.mrec-x');if(c)c.onclick=()=>{LSs('bz-recent',[]);rec()}};
 /* 5) Басты бет: балын бұрын енгізген талапкерге жеке қорытынды карточка (2026 өту балдары бойынша) */
 let me=null;
 const card=()=>{if(!m)return;const f=m.querySelector('.msc');if(!f)return;const v=LSg('bz-score',null),s=parseInt(v);
  if(isNaN(s)||s<0||s>140||!window.PS||!window.majors){if(me)me.hidden=true;f.hidden=false;return}
  const pair=(LSg('bz-calc',{})||{}).pair||'',PS=window.PS,yr='2026';
  const pool=majors.filter(x=>(!pair||x.combo_kk===pair)&&s>=(parseInt(x.grantScore)||0));
  let pass=0,rural=0,near=0;pool.forEach(x=>{const d=PS[x.code]||{},g=(d.gen||{})[yr],r=(d.rural||{})[yr];if(!g)return;if(s>=g[1])pass++;else{if(r&&s>=r[1])rural++;if(g[1]-s<=10)near++}});
  const pn=pair&&((majors.find(x=>x.combo_kk===pair)||{}).combo||'');
  if(!me){me=document.createElement('div');me.className='mme';f.before(me)}
  me.hidden=false;f.hidden=true;
  me.innerHTML=`<div class="mme-t"><span class="mme-s" aria-label="${s} / 140"><b>${s}</b><small>/ 140</small></span><div><p class="mme-k">${T('Сенің ҰБТ балың','Твой балл ЕНТ','Your UNT score')}</p><h3>${pass?T(`${pass} мамандыққа грант мүмкіндігі бар`,`Шанс на грант по ${pass} специальностям`,`Grant chance for ${pass} majors`):T('Жалпы конкурс бойынша әзірге жетпейді','По общему конкурсу пока не хватает','Not enough for the general competition yet')}</h3></div></div>
   <div class="mme-n"><span><b>${rural}</b>${T('ауыл квотасымен','по сельской квоте','with rural quota')}</span><span><b>${near}</b>${T('10 балға жетпейді','не хватает до 10 б.','up to 10 points short')}</span></div>
   <div class="mme-a"><button type="button" class="btn mme-go">${T('Толық нәтиже','Подробный результат','Full result')}</button><button type="button" class="mme-e">${T('Балды өзгерту','Изменить балл','Change score')}</button></div>
   <small class="mme-f">${T('2026 жылғы өту балдары бойынша','По проходным баллам 2026 года','Based on 2026 passing scores')}${pn?' · '+esc(pn):''}</small>`;
  me.querySelector('.mme-go').onclick=()=>{const i=f.querySelector('input');i.value=s;f.requestSubmit()};
  me.querySelector('.mme-e').onclick=()=>{me.hidden=true;f.hidden=false;const i=f.querySelector('input');i.value=s;i.focus();i.select()};
 };
 window.BZ_HOMECARD=card;
 /* Телефонда іздеу жолағының жазуы қысқа (толық нұсқасы кесіліп қалатын) */
 const shortPh=()=>{const q=document.getElementById('q');if(q&&mob())q.placeholder=T('Мамандық, шифр немесе ЖОО','Специальность, шифр или вуз','Major, code or university')};setTimeout(shortPh,400);
 /* 4) Орнату ұсынысы */
 const standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone;let evt=null;
 const ios=/iphone|ipad|ipod/i.test(navigator.userAgent)&&!/crios|fxios|edgios/i.test(navigator.userAgent);
 const showIns=()=>{if(!m||standalone||ins||Date.now()<(LSg('bz-inst-x',0)||0))return;if(!evt&&!ios)return;
  ins=document.createElement('div');ins.className='minst';ins.setAttribute('role','region');ins.setAttribute('aria-label',T('Қолданбаны орнату','Установить приложение','Install app'));
  ins.innerHTML=`<img src="/icon.svg" alt="" width="40" height="40"><div><b>${T('BilimIzde-ні телефонға орнат','Установи BilimIzde на телефон','Install BilimIzde')}</b><small>${evt?T('Басты экраннан бір басумен ашылады','Открывается с главного экрана в одно касание','Opens from your home screen in one tap'):T('Safari-де «Бөлісу» ⬆ → «Басты экранға қосу»','В Safari: «Поделиться» ⬆ → «На экран Домой»','In Safari: Share ⬆ → “Add to Home Screen”')}</small></div>${evt?`<button type="button" class="btn minst-go">${T('Орнату','Установить','Install')}</button>`:''}<button type="button" class="minst-x" aria-label="${T('Жабу','Закрыть','Close')}">✕</button>`;
  (m.querySelector('.mrec')||m.querySelector('.msc')||m.firstChild).after(ins);
  ins.querySelector('.minst-x').onclick=()=>{LSs('bz-inst-x',Date.now()+30*864e5);ins.remove()};
  const g=ins.querySelector('.minst-go');if(g)g.onclick=async()=>{evt.prompt();try{await evt.userChoice}catch(_){}evt=null;ins.remove()}};
 addEventListener('beforeinstallprompt',e=>{e.preventDefault();evt=e;showIns()});
 addEventListener('appinstalled',()=>{ins&&ins.remove()});
 addEventListener('hashchange',after);addEventListener('popstate',()=>setTimeout(after,0));
 const _go=window.go;if(typeof _go==='function')window.go=p=>{_go(p);after()};
 after();if(ios)showIns()})();
