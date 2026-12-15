/* BilimIzde — мамандық таңдау тесті (2-нұсқа).
   3 бөлім: қызығушылық, пәндер, жұмыс стилі. Нәтиже: салалар, ҰБТ пәндері, нақты мамандықтар.
   Әр жауап тегтерге ұпай береді: сала кілттері (ped, art, hum, soc, bus, nat, ict, eng, agr, vet, health, serv)
   және ҰБТ бейіндік пәндері (M, P, I, B, C, G, H, F, L, K). */
(() => {
const L = () => window.BZ_LANG || 'kk';
const li = () => ({ kk: 0, ru: 1, en: 2 }[L()] || 0);
const t3 = (kk, ru, en) => [kk, ru, en][li()];
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const LS = { g(k, d) { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }, s(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };

/* ҰБТ бейіндік пәндері */
const SUBJ = {
  M: ['Математика', 'Математика', 'Mathematics'], P: ['Физика', 'Физика', 'Physics'], I: ['Информатика', 'Информатика', 'Computer Science'],
  B: ['Биология', 'Биология', 'Biology'], C: ['Химия', 'Химия', 'Chemistry'], G: ['География', 'География', 'Geography'],
  H: ['Дүниежүзі тарихы', 'Всемирная история', 'World History'], F: ['Шет тілі', 'Иностранный язык', 'Foreign Language'],
  L: ['Құқық негіздері', 'Основы права', 'Fundamentals of Law'], K: ['Тіл және әдебиет', 'Язык и литература', 'Language and literature'],
};
const SKEY = { 'Математика': 'M', 'Физика': 'P', 'Информатика': 'I', 'Биология': 'B', 'Химия': 'C', 'География': 'G', 'Дүниежүзі тарихы': 'H', 'Шет тілі': 'F', 'Құқық негіздері': 'L' };
const subjOf = m => { const c = m.combo_kk || m.combo || ''; if (c.startsWith('Шығарма')) return []; return c ? [...new Set(c.split('+').map(x => x.trim()).map(x => SKEY[x] || (/тіл|әдебиет/i.test(x) ? 'K' : null)).filter(Boolean))] : []; };

/* Салалар (FIELDS кілттері) */
const FN = {
  ped: ['Білім беру', 'Образование', 'Education'], art: ['Өнер', 'Искусство', 'Arts'], hum: ['Гуманитарлық ғылымдар', 'Гуманитарные науки', 'Humanities'],
  soc: ['Әлеуметтік ғылымдар, журналистика', 'Социальные науки, журналистика', 'Social sciences, journalism'], bus: ['Бизнес, басқару, құқық', 'Бизнес, управление, право', 'Business, management, law'],
  nat: ['Жаратылыстану ғылымдары', 'Естественные науки', 'Natural sciences'], ict: ['IT және байланыс', 'IT и связь', 'IT and communications'],
  eng: ['Инженерия, өндіріс, құрылыс', 'Инженерия, производство, строительство', 'Engineering, manufacturing, construction'],
  agr: ['Ауыл шаруашылығы', 'Сельское хозяйство', 'Agriculture'], vet: ['Ветеринария', 'Ветеринария', 'Veterinary'],
  health: ['Денсаулық сақтау', 'Здравоохранение', 'Healthcare'], serv: ['Қызмет көрсету, туризм, спорт', 'Услуги, туризм, спорт', 'Services, tourism, sport'],
};

/* I бөлім — Е.А. Климовтың «Дифференциалды-диагностикалық сауалнамасы» (ДДО, 1984): 20 жұп іс-әрекет, біреуін таңдайды.
   Кілт (ресми әдістемелік құжат бойынша): П — 1а 3б 6а 10а 11а 13б 16а 20а; Т — 1б 4а 7б 9а 11б 14а 17б 19а;
   Ч — 2а 4б 6б 8а 12а 14б 16б 18а; З — 2б 5а 9б 10б 12б 15а 19б 20б; Х — 3а 5б 7а 8б 13а 15б 17а 18б.
   Мәтін қазақ тіліне аударылған, ескірген мысалдар (жазу машинкасы, грампластинка) қазіргіге ауыстырылған. */
const DT = {
  P: { n: ['Адам — табиғат', 'Человек — природа', 'Human — nature'], f: 'agr:2,vet:2,nat:1',
    d: ['Өсімдіктер мен жануарлар, олардың өсу жағдайы. Терпеңділік, бақылағыштық, табиғи өзгерістерді болжай білу керек.', 'Растения и животные, условия их жизни. Нужны терпение, наблюдательность, умение предвидеть природные изменения.', 'Plants and animals and their living conditions. Needs patience, observation and foresight about natural factors.'],
    j: ['агроном, ветеринар, эколог, биолог, зоотехник', 'агроном, ветеринар, эколог, биолог, зоотехник', 'agronomist, vet, ecologist, biologist, livestock specialist'] },
  T: { n: ['Адам — техника', 'Человек — техника', 'Human — technology'], f: 'eng:3,ict:1',
    d: ['Машиналар, механизмдер, материалдар, энергия. Техникалық ойлау, қозғалыс үйлесімі, зейінді шоғырландыру керек.', 'Машины, механизмы, материалы, энергия. Нужны техническое мышление, координация, концентрация внимания.', 'Machines, mechanisms, materials and energy. Needs technical thinking, coordination and focus.'],
    j: ['инженер, құрылысшы, механик, энергетик, технолог', 'инженер, строитель, механик, энергетик, технолог', 'engineer, builder, mechanic, energy specialist, technologist'] },
  H: { n: ['Адам — адам', 'Человек — человек', 'Human — human'], f: 'ped:2,health:2,serv:1,soc:1,bus:1',
    d: ['Адамдармен жұмыс: оқыту, емдеу, қызмет көрсету, қорғау. Қарым-қатынасқа бейімділік, сабыр, сендіре білу керек.', 'Работа с людьми: обучение, лечение, обслуживание, защита. Нужны общительность, выдержка, умение убеждать.', 'Working with people: teaching, healing, service, protection. Needs sociability, composure and persuasion.'],
    j: ['мұғалім, дәрігер, психолог, заңгер, менеджер', 'учитель, врач, психолог, юрист, менеджер', 'teacher, doctor, psychologist, lawyer, manager'] },
  Z: { n: ['Адам — белгі жүйесі', 'Человек — знаковая система', 'Human — sign system'], f: 'ict:2,bus:2,hum:1,nat:1',
    d: ['Сандар, формулалар, мәтіндер, сызбалар, кестелер. Логикалық ойлау, ұзақ зейін, дәлдік пен ұқыптылық керек.', 'Числа, формулы, тексты, чертежи, таблицы. Нужны логика, долгая концентрация, точность и усидчивость.', 'Numbers, formulas, texts, drawings and tables. Needs logic, long concentration and accuracy.'],
    j: ['программист, экономист, бухгалтер, аудармашы, геодезист', 'программист, экономист, бухгалтер, переводчик, геодезист', 'programmer, economist, accountant, translator, surveyor'] },
  A: { n: ['Адам — көркем бейне', 'Человек — художественный образ', 'Human — artistic image'], f: 'art:3,soc:1,hum:1',
    d: ['Көркем шығарма жасау және орындау. Шығармашылық қиял, бейнелі ойлау, көркемдік қабілет керек.', 'Создание и исполнение художественных произведений. Нужны творческое воображение, образное мышление, художественные способности.', 'Creating and performing artistic works. Needs creative imagination, visual thinking and artistic ability.'],
    j: ['дизайнер, сәулетші, журналист, актер, музыкант', 'дизайнер, архитектор, журналист, актёр, музыкант', 'designer, architect, journalist, actor, musician'] },
};
/* [а, б]: [kk, ru, en, тип, қосымша тег] */
const DDO = [
 [['Жануарларды күтіп-баптау', 'Ухаживать за животными', 'Caring for animals', 'P', 'vet:1'], ['Машиналар мен құрылғыларға қызмет көрсету (бақылау, реттеу)', 'Обслуживать машины, приборы (следить, регулировать)', 'Servicing machines and devices (monitoring, adjusting)', 'T', '']],
 [['Науқастарға көмектесу', 'Помогать больным', 'Helping sick people', 'H', 'health:2'], ['Кесте, схема, компьютер бағдарламасын құру', 'Составлять таблицы, схемы, программы для компьютера', 'Making tables, diagrams, computer programs', 'Z', 'ict:1']],
 [['Кітап суреттерінің, плакаттардың, открыткалардың сапасын бақылау', 'Следить за качеством книжных иллюстраций, плакатов, открыток', 'Checking the quality of book illustrations, posters, cards', 'A', ''], ['Өсімдіктердің күйі мен өсуін бақылау', 'Следить за состоянием и развитием растений', 'Monitoring the condition and growth of plants', 'P', 'agr:1']],
 [['Материалдарды өңдеу (ағаш, мата, металл, пластмасса)', 'Обрабатывать материалы (дерево, ткань, металл, пластмассу)', 'Working materials (wood, fabric, metal, plastic)', 'T', ''], ['Тауарды тұтынушыға жеткізу, жарнамалау, сату', 'Доводить товары до потребителя, рекламировать, продавать', 'Bringing goods to customers, advertising, selling', 'H', 'bus:2']],
 [['Ғылыми-көпшілік кітаптар мен мақалаларды талқылау', 'Обсуждать научно-популярные книги, статьи', 'Discussing popular-science books and articles', 'Z', 'nat:1'], ['Көркем кітаптарды, спектакльдерді, концерттерді талқылау', 'Обсуждать художественные книги, пьесы, концерты', 'Discussing novels, plays, concerts', 'A', 'hum:1']],
 [['Жануарлардың төлін өсіру', 'Выращивать молодняк животных', 'Raising young animals', 'P', 'agr:1'], ['Жолдастарын немесе кішілерді бір іске (оқу, еңбек, спорт) жаттықтыру', 'Тренировать товарищей или младших (в учёбе, труде, спорте)', 'Coaching friends or younger kids (study, work, sport)', 'H', 'ped:2,serv:1']],
 [['Суреттерді көшіріп салу немесе музыкалық аспапты баптау', 'Копировать рисунки или настраивать музыкальные инструменты', 'Copying drawings or tuning musical instruments', 'A', ''], ['Жүк көтергіш немесе көлік техникасын басқару (кран, трактор, тепловоз)', 'Управлять подъёмной или транспортной техникой (кран, трактор, тепловоз)', 'Operating lifting or transport machinery (crane, tractor, locomotive)', 'T', '']],
 [['Адамдарға қажет мәліметті хабарлау, түсіндіру (анықтама орны, экскурсия)', 'Сообщать, разъяснять людям нужные сведения (справочная, экскурсия)', 'Giving people information they need (help desk, tours)', 'H', 'serv:1'], ['Көрме, витрина безендіру немесе спектакль, концерт дайындауға қатысу', 'Оформлять выставки, витрины или готовить спектакли, концерты', 'Designing exhibitions and shop windows or staging shows', 'A', '']],
 [['Заттарды, техниканы, киімді, үйді жөндеу', 'Ремонтировать вещи, технику, одежду, жилище', 'Repairing things, equipment, clothes, homes', 'T', ''], ['Мәтіндердегі, кестелердегі, суреттердегі қателерді табу және түзету', 'Искать и исправлять ошибки в текстах, таблицах, рисунках', 'Finding and fixing errors in texts, tables, drawings', 'Z', 'hum:1']],
 [['Жануарларды емдеу', 'Лечить животных', 'Treating animals', 'P', 'vet:3'], ['Есептеулер, есеп-қисап жүргізу', 'Выполнять вычисления, расчёты', 'Doing calculations', 'Z', 'bus:1']],
 [['Өсімдіктің жаңа сұрыптарын шығару', 'Выводить новые сорта растений', 'Breeding new plant varieties', 'P', 'agr:1,nat:1'], ['Жаңа бұйымдарды құрастыру, жобалау (машина, киім, үй, азық)', 'Конструировать, проектировать новые изделия (машины, одежду, дома, продукты)', 'Designing new products (machines, clothes, houses, food)', 'T', '']],
 [['Адамдар арасындағы дауды шешу, сендіру, түсіндіру, мадақтау', 'Разбирать споры между людьми, убеждать, разъяснять, поощрять', 'Settling disputes, persuading, explaining, encouraging', 'H', 'bus:1,soc:1'], ['Сызбаларды, схемаларды, кестелерді тексеру, ретке келтіру', 'Разбираться в чертежах, схемах, таблицах, приводить их в порядок', 'Checking and organising drawings, diagrams, tables', 'Z', 'eng:1']],
 [['Көркемөнерпаздар үйірмелерінің жұмысын бақылау, зерттеу', 'Наблюдать, изучать работу кружков художественной самодеятельности', 'Observing the work of amateur art clubs', 'A', ''], ['Микробтардың тіршілігін бақылау, зерттеу', 'Наблюдать, изучать жизнь микробов', 'Observing and studying microbes', 'P', 'nat:2,health:1']],
 [['Медициналық құрал-жабдықтарды баптау, жөндеу', 'Обслуживать, налаживать медицинские приборы', 'Servicing medical equipment', 'T', 'health:1'], ['Жарақат, соққы, күйік кезінде медициналық көмек көрсету', 'Оказывать медпомощь при ранениях, ушибах, ожогах', 'Giving first aid for injuries and burns', 'H', 'health:2']],
 [['Бақыланған құбылыстар мен өлшеулер туралы нақты есеп жазу', 'Составлять точные описания-отчёты о наблюдаемых явлениях и измерениях', 'Writing precise reports on observations and measurements', 'Z', 'nat:1'], ['Оқиғаларды көркем суреттеп жазу, бейнелеу', 'Художественно описывать, изображать события', 'Describing or depicting events artistically', 'A', 'soc:1']],
 [['Ауруханада зертханалық талдау жасау', 'Делать лабораторные анализы в больнице', 'Doing lab tests in a hospital', 'P', 'health:2'], ['Науқастарды қабылдап, тексеріп, ем тағайындау', 'Принимать, осматривать больных, назначать лечение', 'Seeing patients, examining them, prescribing treatment', 'H', 'health:3']],
 [['Қабырғаларды, бұйымдарды бояу немесе өрнектеу', 'Красить или расписывать стены, поверхности изделий', 'Painting or decorating walls and objects', 'A', ''], ['Машиналарды, құралдарды монтаждау, құрастыру', 'Осуществлять монтаж или сборку машин, приборов', 'Assembling machines and devices', 'T', '']],
 [['Құрдастарына театрға, музейге, саяхатқа бару ұйымдастыру', 'Организовывать походы сверстников в театр, музей, экскурсии', 'Organising trips to theatres, museums, hikes', 'H', 'ped:1,serv:1'], ['Сахнада ойнау, концерттерге қатысу', 'Играть на сцене, участвовать в концертах', 'Acting on stage, performing in concerts', 'A', '']],
 [['Сызба бойынша бөлшек, бұйым жасау, ғимарат салу', 'Изготовлять по чертежам детали, изделия, строить здания', 'Making parts or products from drawings, constructing buildings', 'T', ''], ['Сызу, сызбалар мен карталарды көшіру', 'Заниматься черчением, копировать чертежи, карты', 'Technical drawing, copying plans and maps', 'Z', 'eng:1']],
 [['Өсімдік аурулары мен бақ, орман зиянкестеріне қарсы күресу', 'Бороться с болезнями растений, вредителями леса, сада', 'Fighting plant diseases and garden or forest pests', 'P', 'agr:1'], ['Компьютерде мәтін мен деректерді теру, өңдеу', 'Набирать и обрабатывать тексты, данные на компьютере', 'Typing and processing texts and data on a computer', 'Z', 'ict:1']],
];
const QI = ['Екеуінің қайсысын таңдар едің?', 'Что бы ты предпочёл(ла)?', 'Which would you prefer?'];
/* Сұрақтар: [бөлім, [kk,ru,en], [[kk,ru,en,'тег:ұпай,...', тип?], ...]] */
const Q = [
 ...DDO.map(([a, b]) => [1, QI, [a, b].map(o => [o[0], o[1], o[2], [DT[o[3]].f, o[4]].filter(Boolean).join(','), o[3]])]),
 // II. Пәндер
 [2, ['Қай пән саған оңай әрі ұнайды?', 'Какой предмет даётся тебе легко и нравится?', 'Which subject is easy and enjoyable for you?'], [
   ['Математика', 'Математика', 'Mathematics', 'M:3'], ['Физика', 'Физика', 'Physics', 'P:3'],
   ['Информатика', 'Информатика', 'Computer Science', 'I:3'], ['Ешқайсысы', 'Ни один из них', 'None of these', '']]],
 [2, ['Ал мына пәндердің қайсысы?', 'А из этих предметов?', 'And among these subjects?'], [
   ['Биология', 'Биология', 'Biology', 'B:3'], ['Химия', 'Химия', 'Chemistry', 'C:3'],
   ['География', 'География', 'Geography', 'G:3'], ['Ешқайсысы', 'Ни один из них', 'None of these', '']]],
 [2, ['Мына пәндердің қайсысы жақын?', 'Какой из этих предметов тебе ближе?', 'Which of these subjects is closest to you?'], [
   ['Дүниежүзі тарихы', 'Всемирная история', 'World History', 'H:3'], ['Шет тілі', 'Иностранный язык', 'Foreign Language', 'F:3'],
   ['Құқық негіздері', 'Основы права', 'Fundamentals of Law', 'L:3'], ['Қазақ / орыс тілі мен әдебиеті', 'Казахский / русский язык и литература', 'Kazakh / Russian language and literature', 'K:3']]],
 [2, ['Есепті қалай шығарғанды ұнатасың?', 'Как тебе нравится решать задачи?', 'How do you like to solve problems?'], [
   ['Формула мен сандар арқылы', 'Через формулы и числа', 'With formulas and numbers', 'M:2,P:1'],
   ['Тәжірибе жасап, бақылап', 'Ставя опыты и наблюдая', 'By experimenting and observing', 'C:1,B:1,nat:2'],
   ['Мәтінді талдап, дәлел келтіріп', 'Анализируя текст и приводя доводы', 'By analysing texts and arguing', 'K:1,H:1,hum:1,L:1'],
   ['Сурет, схема, макет арқылы', 'Через рисунки, схемы, макеты', 'With drawings, diagrams, models', 'art:2,eng:1']]],
 [2, ['Олимпиадаға қай пәннен барар едің?', 'По какому предмету пошёл(ла) бы на олимпиаду?', 'Which subject olympiad would you enter?'], [
   ['Математика немесе информатика', 'Математика или информатика', 'Maths or computer science', 'M:2,I:2'],
   ['Биология немесе химия', 'Биология или химия', 'Biology or chemistry', 'B:2,C:2'],
   ['Тарих немесе география', 'История или география', 'History or geography', 'H:2,G:2'],
   ['Ағылшын тілі немесе әдебиет', 'Английский или литература', 'English or literature', 'F:2,K:2']]],
 [2, ['Ағылшын тілін қаншалықты жақсы көресің?', 'Насколько тебе нравится английский язык?', 'How much do you like English?'], [
   ['Өте ұнайды, еркін сөйлегім келеді', 'Очень нравится, хочу говорить свободно', 'I love it and want to be fluent', 'F:3,soc:1'],
   ['Қалыпты', 'Нормально', 'It\'s fine', 'F:1'],
   ['Онша емес', 'Не очень', 'Not really', ''],
   ['Басқа шет тілі (қытай, түрік, араб т.б.) қызық', 'Интересен другой язык (китайский, турецкий, арабский и т.д.)', 'Another language (Chinese, Turkish, Arabic etc.) interests me', 'hum:2,F:1']]],
 [2, ['Сурет, музыка немесе спорт бойынша дайындығың бар ма?', 'Есть ли у тебя подготовка в рисовании, музыке или спорте?', 'Do you have training in art, music or sport?'], [
   ['Иә, сурет немесе дизайн', 'Да, рисование или дизайн', 'Yes, drawing or design', 'art:3'],
   ['Иә, музыка, ән, би немесе театр', 'Да, музыка, вокал, танцы или театр', 'Yes, music, singing, dance or theatre', 'art:3'],
   ['Иә, спорт', 'Да, спорт', 'Yes, sport', 'serv:3'],
   ['Жоқ', 'Нет', 'No', '']]],
];
const PART = { 1: ['Кәсіп түріне бейімділік (ДДО)', 'Склонность к типу профессий (ДДО)', 'Career type (DDO)'], 2: ['Ұнайтын пәндер', 'Любимые предметы', 'Favourite subjects'] };

function score(ans) {
  const w = {};
  ans.forEach((a, i) => { if (a == null) return; const tags = Q[i][2][a][3]; tags && tags.split(',').forEach(t => { const [k, v] = t.split(':'); w[k] = (w[k] || 0) + (+v || 1); }); });
  const F = Object.keys(FN), S = Object.keys(SUBJ);
  const fmax = Math.max(1, ...F.map(k => w[k] || 0)), smax = Math.max(1, ...S.map(k => w[k] || 0));
  const fs = Object.fromEntries(F.map(k => [k, (w[k] || 0) / fmax])), ss = Object.fromEntries(S.map(k => [k, (w[k] || 0) / smax]));
  const res = (window.majors || []).map(m => {
    const f = fieldOf(m.code), sj = subjOf(m), cre = isCre(m);
    const fv = f ? fs[f] || 0 : 0;
    const sv = sj.length ? sj.reduce((a, k) => a + (ss[k] || 0), 0) / sj.length : (cre ? fs.art || 0 : fv * 0.6);
    let v = fv * 0.55 + sv * 0.45;
    if (cre && (fs.art || 0) < 0.5) v *= 0.4;
    const why = [];
    if (f && fv >= 0.6) why.push(t3('қызығушылығың «', 'твои интересы в сфере «', 'your interest in "') + (FN[f] || [])[li()] + t3('» саласына сай', '»', '"'));
    sj.filter(k => (ss[k] || 0) >= 0.6).forEach(k => why.push(t3('ұнайтын пәнің: ', 'любимый предмет: ', 'a favourite subject: ') + SUBJ[k][li()]));
    if (cre && (fs.art || 0) >= 0.6) why.push(t3('шығармашылық қабілетің бар', 'есть творческие способности', 'you have creative skills'));
    return { m, v, why };
  }).filter(x => x.v > 0.15).sort((a, b) => b.v - a.v);
  return { fs, ss, res };
}

const SRC = 'https://sh37-smolensk-r66.gosweb.gosuslugi.ru/netcat_files/30/50/kl_0.pdf';
const KEYS = ['P', 'T', 'H', 'Z', 'A'];
const ddoOf = ans => { const c = { P: 0, T: 0, H: 0, Z: 0, A: 0 }; ans.forEach((a, i) => { if (a == null || !Q[i] || Q[i][0] !== 1) return; const t = Q[i][2][a][4]; if (t) c[t]++; }); return c; };
const AK = 'bz-test-ddo';
window.BZ_TEST = el => {
  let i = -1; const ans = LS.g(AK, []).slice(0, Q.length);
  if (ans.length === Q.length && ans.every(a => a != null)) i = Q.length;
  else if (ans.some(a => a != null)) i = Math.max(0, ans.findIndex(a => a == null));
  const pct = x => Math.round(x * 100);
  const n1 = Q.filter(q => q[0] === 1).length, n2 = Q.length - n1;
  const typeGrid = () => `<div class="tq-types">${KEYS.map(k => `<div class="tq-ty t-${k}"><b>${esc(DT[k].n[li()])}</b><small>${esc(DT[k].j[li()])}</small></div>`).join('')}</div>`;
  const srcNote = () => `<p class="tq-src">${t3('Әдістеме: Е.А. Климовтың дифференциалды-диагностикалық сауалнамасы (ДДО) — мектептегі кәсіптік бағдар беруде қолданылатын классикалық әдістеме. ', 'Методика: дифференциально-диагностический опросник (ДДО) Е.А. Климова — классическая методика школьной профориентации. ', 'Method: E.A. Klimov\'s Differential-Diagnostic Questionnaire (DDO), a classic school career-guidance method. ')}<a href="${SRC}" target="_blank" rel="noopener noreferrer">${t3('Кілті мен түсіндірмесі', 'Ключ и интерпретация', 'Key and interpretation')} ↗</a></p>`;
  const side = () => `<aside class="tq-side"><h4 class="tq-h">${t3('Е.А. Климов бойынша кәсіптердің 5 түрі', '5 типов профессий по Е.А. Климову', 'Klimov\'s 5 career types')}</h4>${typeGrid()}</aside>`;
  const intro = () => {
    el.innerHTML = `<div class="tq-w"><div class="tq tq-in"><p class="tq-k">${t3('Кәсіптік бағдар тесті', 'Профориентационный тест', 'Career guidance test')}</p>
    <h3>${t3('Саған қай кәсіп түрі жақын екенін анықта', 'Узнай, какой тип профессий тебе ближе', 'Find out which type of work suits you')}</h3>
    <p>${t3('Алдымен 20 жұп іс-әрекеттің әрқайсысынан біреуін таңдайсың. Ресми нұсқаулық: «Тиісті оқудан кейін кез келген жұмысты атқара аласың делік. Бірақ екі мүмкіндіктің біреуін ғана таңдау керек болса, қайсысын таңдар едің?» Ұзақ ойланба — алғашқы ойың дұрыс. Соңынан ұнайтын пәндеріңді сұраймыз: олар бойынша ҰБТ пәндері мен мамандықтарды ұсынамыз.', 'Сначала в каждой из 20 пар занятий выбираешь одно. Официальная инструкция: «Предположим, после обучения ты сможешь выполнять любую работу. Но если бы пришлось выбирать только из двух возможностей, что бы ты предпочёл?» Долго не думай — первое решение обычно верное. Затем спросим о любимых предметах, чтобы подобрать предметы ЕНТ и специальности.', 'First, pick one activity in each of 20 pairs. Official instruction: “Imagine that after training you could do any job. If you had to choose between only two options, which would you prefer?” Don\'t overthink — your first choice is usually right. Then we ask about your favourite subjects to suggest UNT subjects and majors.')}</p>
    <div class="tq-f"><span><b>${n1 + n2}</b>${t3('сұрақ', 'вопросов', 'questions')}</span><span><b>~5</b>${t3('минут', 'минут', 'minutes')}</span><span><b>5</b>${t3('кәсіп түрі', 'типов профессий', 'career types')}</span></div>
    <button class="btn tq-go" type="button">${t3('Тестті бастау', 'Начать тест', 'Start the test')} →</button></div>
    ${side()}</div>${srcNote()}`;
    el.querySelector('.tq-go').onclick = () => { i = 0; draw(); };
  };
  const draw = () => {
    if (i < 0) return intro();
    if (i >= Q.length) return result();
    const [part, q, o] = Q[i], pair = part === 1, k = pair ? i + 1 : i - n1 + 1, n = pair ? n1 : n2;
    el.innerHTML = `<div class="tq-w"><div class="tq"><div class="tq-top"><span>${t3('Бөлім', 'Часть', 'Part')} ${part}/2 · ${esc(PART[part][li()])}</span><b>${k} / ${n}</b></div>
    <div class="tq-bar" role="progressbar" aria-valuemin="0" aria-valuemax="${Q.length}" aria-valuenow="${i}"><i style="width:${i / Q.length * 100}%"></i></div>
    <h3>${esc(q[li()])}</h3>
    <div class="tq-o${pair ? ' pair' : ''}">${o.map((a, j) => `<button type="button" class="${ans[i] === j ? 'on' : ''}" data-j="${j}">${pair ? `<i>${j ? t3('Б', 'Б', 'B') : t3('А', 'А', 'A')}</i>` : ''}<span>${esc(a[li()])}</span></button>`).join('')}</div>
    <div class="tq-nav">${i ? `<button class="tq-bk" type="button">← ${t3('Артқа', 'Назад', 'Back')}</button>` : '<span></span>'}<small>${pair ? t3('Ұзақ ойланба — алғашқы таңдауың', 'Не думай долго — первый выбор', 'Go with your first choice') : ''}</small></div></div>${side()}</div>${pair ? srcNote() : ''}`;
    const bk = el.querySelector('.tq-bk'); if (bk) bk.onclick = () => { i--; draw(); };
    el.querySelector('.tq-o').onclick = ev => { const b = ev.target.closest('button'); if (!b) return; ans[i] = +b.dataset.j; LS.s(AK, ans); b.classList.add('on'); setTimeout(() => { i++; draw(); const t = el.querySelector('.tq'); if (t && t.getBoundingClientRect().top < 60) t.scrollIntoView({ block: 'start' }); }, 140); };
  };
  const result = () => {
    const { fs, ss, res } = score(ans);
    const D = ddoOf(ans), dTop = KEYS.slice().sort((a, b) => D[b] - D[a]), mx = D[dTop[0]], leads = dTop.filter(k => D[k] === mx);
    const sc = parseInt((document.getElementById('score') || {}).value) || LS.g('bz-score', null);
    const sTop = Object.entries(ss).filter(x => x[1] > 0).sort((a, b) => b[1] - a[1]).slice(0, 4);
    const top = res.slice(0, 12), best = top[0] ? top[0].v : 1;
    const plan = window.BZ_PLAN_GET ? BZ_PLAN_GET() : { majors: [] };
    const bar = (l, v) => `<div class="drow"><span>${esc(l)}</span><b>${pct(v)}%</b></div><div class="gbar"><i style="left:0;width:${pct(v)}%"></i></div>`;
    const g26 = c => (window.G26 || {})[c];
    el.innerHTML = `<div class="tq tq-res"><p class="tq-k">${t3('Нәтиже', 'Результат', 'Result')}${sc != null ? ` · ${t3('ҰБТ балың', 'твой балл ЕНТ', 'your UNT score')}: ${sc}` : ''}</p>
    <h3>${t3('Саған ең жақын кәсіп түрі', 'Тебе ближе всего тип профессий', 'Your leading career type')}: ${leads.map(k => `«${esc(DT[k].n[li()])}»`).join(t3(' және ', ' и ', ' and '))}</h3>
    ${leads.map(k => `<p class="tq-d">${esc(DT[k].d[li()])} <span>${t3('Мысалы', 'Например', 'For example')}: ${esc(DT[k].j[li()])}.</span></p>`).join('')}
    <div class="tq-prof">${dTop.map(k => `<div class="tq-pr${leads.includes(k) ? ' on' : ''}"><span>${esc(DT[k].n[li()])}</span><i><u style="width:${D[k] / 8 * 100}%"></u></i><b>${D[k]}<small>/8</small></b></div>`).join('')}</div>
    <p class="tq-note">${t3('Әдістеме бойынша ең көп ұпай жинаған кәсіп түрін таңдау ұсынылады (әр түрге 8 ұпайға дейін).', 'По методике рекомендуется тип профессий с наибольшим числом баллов (до 8 по каждому типу).', 'The method recommends the career type with the highest score (up to 8 per type).')}</p></div>
    ${sTop.length ? `<div class="xc tq-subj"><h3>${t3('Саған жақын ҰБТ пәндері', 'Подходящие предметы ЕНТ', 'UNT subjects that suit you')}</h3>${sTop.map(([k, v]) => bar(SUBJ[k][li()], v)).join('')}</div>` : ''}
    <h3>${t3('Саған сай мамандықтар', 'Подходящие специальности', 'Majors that suit you')}</h3>
    <div class="tres">${top.map(({ m, v, why }) => {
      const t = parseInt(m.grantScore), g = g26(m.code), inP = (plan.majors || []).includes(m.code);
      const ch = sc == null ? '' : sc >= t ? `<span class="chance hi">${t3('Шекке жетесің', 'Порог пройден', 'Above threshold')}</span>` : `<span class="chance low">${t3('Шекке', 'До порога', 'Short by')} ${t - sc} ${t3('балл жетпейді', 'балл.', 'pts')}</span>`;
      return `<div class="trow"><div class="tmain"><span class="code">${m.code}</span> <b>${esc(m.name)}</b> <small class="tm">${t3('сәйкестік', 'совпадение', 'match')} ${pct(v / best)}%</small>
       <div class="tmeta">${m.combo ? esc(m.combo) + ' · ' : ''}${t3('шектік', 'порог', 'threshold')} ${t}${g ? ` · ${t3('грант 2026', 'гранты 2026', 'grants 2026')}: ${g[0]}` : ''} ${ch}</div>
       ${why.length ? `<div class="twhy">${t3('Неге', 'Почему', 'Why')}: ${esc(why.slice(0, 3).join('; '))}</div>` : ''}</div>
       <div class="tact"><button class="ch" data-open="${m.code}">${t3('Толығырақ', 'Подробнее', 'Details')}</button><button class="ch" data-plan="${m.code}" ${inP ? 'disabled' : ''}>${inP ? t3('✓ Жоспарда', '✓ В плане', '✓ In plan') : t3('＋ Жоспарға', '＋ В план', '＋ To plan')}</button></div></div>`;
    }).join('')}</div>
    <p class="note">${t3('Тест — бағдар ғана. Сәйкестік сенің жауаптарыңнан есептеледі, ал шектік балл мен грант саны — 2026 жылғы ресми деректер. Шешім қабылдамас бұрын мамандық бетін және ЖОО талаптарын қара.', 'Тест — лишь ориентир. Совпадение считается по твоим ответам, а пороговый балл и число грантов — официальные данные 2026 года. Перед решением изучи страницу специальности и требования вузов.', 'The quiz is only a guide. The match is based on your answers; thresholds and grant numbers are official 2026 data. Check the major page and university requirements before deciding.')}</p>
    ${srcNote()}
    <p><button class="btn" id="tRe">${t3('Қайта өту', 'Пройти заново', 'Retake')}</button></p>`;
    el.querySelector('#tRe').onclick = () => { ans.length = 0; LS.s(AK, []); i = -1; draw(); };
    el.querySelector('.tres').onclick = ev => {
      const b = ev.target.closest('button'); if (!b) return;
      if (b.dataset.open) openMajor(b.dataset.open);
      if (b.dataset.plan && window.BZ_PLAN_GET) { const p = BZ_PLAN_GET(); if (!p.majors.includes(b.dataset.plan)) { p.majors.push(b.dataset.plan); BZ_PLAN_SET(p); } b.disabled = true; b.textContent = t3('✓ Жоспарда', '✓ В плане', '✓ In plan'); }
    };
    try { window.BZ_TRACK && BZ_TRACK('page', 'test-done'); } catch (e) {}
  };
  draw();
};
window.BZ_TEST_Q = Q.length;
})();
