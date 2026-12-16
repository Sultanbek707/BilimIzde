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

/* II бөлім — Холланд типологиясы (RIASEC). Қоғамдық игілік (public domain) «RIASEC Markers»:
   Liao, Armstrong & Rounds (2008), J. Vocational Behavior, doi:10.1016/j.jvb.2007.12.002. 48 іс-әрекет, 1–5 шкала
   (1 — ұнамайды … 5 — ұнайды). Әр шкала 8 сұрақ → 8–40 ұпай. Мәтін қазақ/орыс тіліне аударылды. */
const RT = {
  R: { n: ['Реалистік', 'Реалистический', 'Realistic'], f: 'eng:3,agr:1', d: ['Қолмен, құралмен, техникамен нақты нәтиже беретін жұмыс.', 'Практическая работа руками, инструментами, техникой.', 'Hands-on work with tools, machines and materials.'], j: ['инженер, құрылысшы, механик, агроном', 'инженер, строитель, механик, агроном', 'engineer, builder, mechanic, agronomist'] },
  I: { n: ['Зерттеушілік', 'Исследовательский', 'Investigative'], f: 'nat:3,health:2,ict:1', d: ['Зерттеу, талдау, себебін табу, ғылыми ойлау.', 'Исследование, анализ, поиск причин, научное мышление.', 'Research, analysis and scientific thinking.'], j: ['ғалым, дәрігер, биолог, бағдарламашы', 'учёный, врач, биолог, программист', 'scientist, doctor, biologist, programmer'] },
  A: { n: ['Артистік', 'Артистический', 'Artistic'], f: 'art:3,hum:1,soc:1', d: ['Шығармашылық, өзін еркін көрсету, жаңа идея жасау.', 'Творчество, самовыражение, создание нового.', 'Creativity, self-expression and original ideas.'], j: ['дизайнер, музыкант, жазушы, сәулетші', 'дизайнер, музыкант, писатель, архитектор', 'designer, musician, writer, architect'] },
  S: { n: ['Әлеуметтік', 'Социальный', 'Social'], f: 'ped:3,health:1,soc:1,serv:1', d: ['Адамдарға көмектесу, оқыту, кеңес беру, қамқорлық.', 'Помощь людям, обучение, консультирование, забота.', 'Helping, teaching, advising and caring for people.'], j: ['мұғалім, психолог, медбике, әлеуметтік қызметкер', 'учитель, психолог, медсестра, социальный работник', 'teacher, psychologist, nurse, social worker'] },
  E: { n: ['Кәсіпкерлік', 'Предприимчивый', 'Enterprising'], f: 'bus:3,serv:1', d: ['Басқару, сату, сендіру, жоба жүргізу, көшбасшылық.', 'Управление, продажи, убеждение, лидерство.', 'Leading, selling, persuading and managing projects.'], j: ['менеджер, кәсіпкер, маркетолог, заңгер', 'менеджер, предприниматель, маркетолог, юрист', 'manager, entrepreneur, marketer, lawyer'] },
  C: { n: ['Жүйелеуші', 'Конвенциональный', 'Conventional'], f: 'bus:2,ict:1', d: ['Құжат, сандар, кесте, тәртіп пен дәлдік.', 'Документы, числа, таблицы, порядок и точность.', 'Records, numbers, data, order and accuracy.'], j: ['бухгалтер, аудитор, логист, банк маманы', 'бухгалтер, аудитор, логист, банковский специалист', 'accountant, auditor, logistician, bank clerk'] },
};
const RK = ['R', 'I', 'A', 'S', 'E', 'C'];
const RI = {
 R: [['Жөнелтер алдында бөлшектердің сапасын тексеру', 'Проверять качество деталей перед отправкой', 'Test the quality of parts before shipment'], ['Кірпіш немесе плитка қалау', 'Класть кирпич или плитку', 'Lay brick or tile'], ['Теңіздегі мұнай бұрғылау қондырғысында жұмыс істеу', 'Работать на морской буровой установке', 'Work on an offshore oil-drilling rig'], ['Электрондық бөлшектерді құрастыру', 'Собирать электронные детали', 'Assemble electronic parts'], ['Зауытта ажарлау станогында жұмыс істеу', 'Работать на шлифовальном станке на заводе', 'Operate a grinding machine in a factory'], ['Бұзылған су шүмегін жөндеу', 'Чинить сломанный кран', 'Fix a broken faucet'], ['Зауытта бұйымдарды құрастыру', 'Собирать изделия на заводе', 'Assemble products in a factory'], ['Үйлерге еден төсеу', 'Укладывать полы в домах', 'Install flooring in houses']],
 I: [['Адам денесінің құрылысын зерттеу', 'Изучать строение тела человека', 'Study the structure of the human body'], ['Жануарлардың мінез-құлқын зерттеу', 'Изучать поведение животных', 'Study animal behavior'], ['Өсімдіктер немесе жануарлар туралы зерттеу жүргізу', 'Проводить исследования растений или животных', 'Do research on plants or animals'], ['Жаңа емдеу әдісін әзірлеу', 'Разрабатывать новый метод лечения', 'Develop a new medical treatment or procedure'], ['Биологиялық зерттеу жүргізу', 'Проводить биологические исследования', 'Conduct biological research'], ['Киттер мен теңіз тіршілігін зерттеу', 'Изучать китов и морскую жизнь', 'Study whales and other types of marine life'], ['Биология зертханасында жұмыс істеу', 'Работать в биологической лаборатории', 'Work in a biology lab'], ['Мұхит түбінің картасын жасау', 'Составлять карту дна океана', 'Make a map of the bottom of an ocean']],
 A: [['Хорға дирижерлық ету', 'Дирижировать хором', 'Conduct a musical choir'], ['Спектакль қою', 'Ставить спектакль', 'Direct a play'], ['Журналдарға көркем безендіру жасау', 'Создавать оформление для журналов', 'Design artwork for magazines'], ['Ән шығару', 'Сочинять песни', 'Write a song'], ['Кітап немесе пьеса жазу', 'Писать книги или пьесы', 'Write books or plays'], ['Музыкалық аспапта ойнау', 'Играть на музыкальном инструменте', 'Play a musical instrument'], ['Кино немесе телешоуда трюк орындау', 'Выполнять трюки для кино или телешоу', 'Perform stunts for a movie or television show'], ['Спектакльге декорация жасау', 'Создавать декорации для спектаклей', 'Design sets for plays']],
 S: [['Адамдарға мансап таңдауда кеңес беру', 'Консультировать людей по выбору профессии', 'Give career guidance to people'], ['Қайырымдылық ұйымында ерікті болу', 'Быть волонтёром в некоммерческой организации', 'Do volunteer work at a non-profit organization'], ['Есірткіге немесе алкогольге тәуелді адамдарға көмектесу', 'Помогать людям с зависимостью от наркотиков или алкоголя', 'Help people who have problems with drugs or alcohol'], ['Адамға жаттығулар кешенін үйрету', 'Обучать человека комплексу упражнений', 'Teach an individual an exercise routine'], ['Отбасылық мәселесі бар адамдарға көмектесу', 'Помогать людям с семейными проблемами', 'Help people with family-related problems'], ['Балалар лагерінде балаларды қадағалау', 'Руководить занятиями детей в лагере', 'Supervise the activities of children at a camp'], ['Балаларды оқуға үйрету', 'Учить детей читать', 'Teach children how to read'], ['Қарт адамдарға күнделікті істерінде көмектесу', 'Помогать пожилым в повседневных делах', 'Help elderly people with their daily activities']],
 E: [['Мейрамхана франшизасын сату', 'Продавать франшизы ресторанов', 'Sell restaurant franchises to individuals'], ['Сауда орталығында тауар сату', 'Продавать товары в универмаге', 'Sell merchandise at a department store'], ['Қонақүй жұмысын басқару', 'Управлять работой гостиницы', 'Manage the operations of a hotel'], ['Сұлулық салонын немесе шаштаразды басқару', 'Руководить салоном красоты или парикмахерской', 'Operate a beauty salon or barber shop'], ['Ірі компанияда бөлім басқару', 'Руководить отделом в крупной компании', 'Manage a department within a large company'], ['Киім дүкенін басқару', 'Управлять магазином одежды', 'Manage a clothing store'], ['Үй сату (риелтор болу)', 'Продавать дома (быть риелтором)', 'Sell houses'], ['Ойыншық дүкенін жүргізу', 'Вести магазин игрушек', 'Run a toy store']],
 C: [['Кеңсе қызметкерлеріне айлық жалақы есептеу', 'Начислять ежемесячную зарплату в офисе', 'Generate the monthly payroll checks for an office'], ['Қол компьютерімен қойма қорын түгендеу', 'Проводить инвентаризацию с помощью ручного компьютера', 'Inventory supplies using a hand-held computer'], ['Бағдарлама арқылы клиенттерге шот жасау', 'Выставлять счета клиентам в компьютерной программе', 'Use a computer program to generate customer bills'], ['Қызметкерлердің құжаттарын жүргізу', 'Вести личные дела сотрудников', 'Maintain employee records'], ['Статистикалық және сандық деректерді есептеп, тіркеу', 'Считать и записывать статистические и числовые данные', 'Compute and record statistical and other numerical data'], ['Калькулятормен есептеу', 'Работать с калькулятором', 'Operate a calculator'], ['Клиенттердің банк операцияларын жүргізу', 'Проводить банковские операции клиентов', 'Handle customers\' bank transactions'], ['Жүк жөнелту мен қабылдау құжаттарын жүргізу', 'Вести учёт отправки и приёма грузов', 'Keep shipping and receiving records']],
};
/* Сұрақтар аралас ретпен: R1, I1, A1, S1, E1, C1, R2 … */
const RQ = []; for (let k = 0; k < 8; k++) RK.forEach(t => RQ.push([t, RI[t][k]]));
const LIK = [['Ұнамайды', 'Не нравится', 'Dislike'], ['Аздап ұнамайды', 'Скорее не нравится', 'Slightly dislike'], ['Бейтарап', 'Нейтрально', 'Neutral'], ['Аздап ұнайды', 'Скорее нравится', 'Slightly enjoy'], ['Ұнайды', 'Нравится', 'Enjoy']];
const SRC = 'https://sh37-smolensk-r66.gosweb.gosuslugi.ru/netcat_files/30/50/kl_0.pdf';
const SRC_R = 'https://doi.org/10.1016/j.jvb.2007.12.002';
const KEYS = ['P', 'T', 'H', 'Z', 'A'];
const QD = Q.filter(q => q[0] === 1), QS = Q.filter(q => q[0] === 2);
/* Модульдер: ДДО (20 жұп), Холланд (48), Пәндер (7) */
const MODS = [
  { k: 'ddo', n: ['Кәсіп түрі (Климов)', 'Тип профессий (Климов)', 'Career type (Klimov)'], c: () => QD.length, min: 4 },
  { k: 'ria', n: ['Қызығушылық типі (Холланд)', 'Тип интересов (Холланд)', 'Interest type (Holland)'], c: () => RQ.length, min: 6 },
  { k: 'sub', n: ['Ұнайтын пәндер', 'Любимые предметы', 'Favourite subjects'], c: () => QS.length, min: 2 },
];
const AK = 'bz-test3';
const load = () => { let st = LS.g(AK, null); if (!st || typeof st !== 'object' || Array.isArray(st)) { st = { ddo: [], ria: [], sub: [] }; const o = LS.g('bz-test-ddo', []); if (Array.isArray(o) && o.length) { st.ddo = o.slice(0, 20); st.sub = o.slice(20, 27); } } MODS.forEach(m => { if (!Array.isArray(st[m.k])) st[m.k] = []; }); return st; };
const doneM = (st, m) => st[m.k].length >= m.c() && st[m.k].slice(0, m.c()).every(a => a != null);
const ddoOf = a => { const c = { P: 0, T: 0, H: 0, Z: 0, A: 0 }; QD.forEach((q, i) => { if (a[i] != null) c[q[2][a[i]][4]]++; }); return c; };
const riaOf = a => { const c = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 }; RQ.forEach((q, i) => { if (a[i] != null) c[q[0]] += a[i] + 1; }); return c; };
const addTags = (w, tags, k) => (tags || '').split(',').filter(Boolean).forEach(t => { const [a, v] = t.split(':'); w[a] = (w[a] || 0) + (+v || 1) * k; });
const norm = w => { const F = Object.keys(FN), mx = Math.max(1e-9, ...F.map(k => w[k] || 0)); return Object.fromEntries(F.map(k => [k, (w[k] || 0) / mx])); };
const tagKeys = f => f.split(',').map(x => x.split(':')[0]);
function score(st) {
  const D = ddoOf(st.ddo), R = riaOf(st.ria);
  const wd = {}; QD.forEach((q, i) => { if (st.ddo[i] != null) addTags(wd, q[2][st.ddo[i]][3], 1); });
  const wr = {}; RK.forEach(t => addTags(wr, RT[t].f, Math.max(0, R[t] - 8) / 32));
  const ws = {}; QS.forEach((q, i) => { if (st.sub[i] != null) addTags(ws, q[2][st.sub[i]][3], 1); });
  const fd = norm(wd), fr = norm(wr), fsub = norm(ws);
  const F = Object.keys(FN), fs = Object.fromEntries(F.map(k => [k, fd[k] * 0.45 + fr[k] * 0.45 + fsub[k] * 0.10]));
  const fm = Math.max(1e-9, ...Object.values(fs)); F.forEach(k => { fs[k] /= fm; });
  const S = Object.keys(SUBJ), smax = Math.max(1, ...S.map(k => ws[k] || 0)), ss = Object.fromEntries(S.map(k => [k, (ws[k] || 0) / smax]));
  const dTop = KEYS.slice().sort((a, b) => D[b] - D[a]), rTop = RK.slice().sort((a, b) => R[b] - R[a] || RK.indexOf(a) - RK.indexOf(b));
  const res = (window.majors || []).map(m => {
    const f = fieldOf(m.code), sj = subjOf(m), cre = isCre(m), fv = f ? fs[f] || 0 : 0;
    const sv = sj.length ? sj.reduce((a, k) => a + (ss[k] || 0), 0) / sj.length : (cre ? fs.art || 0 : fv * 0.6);
    let v = fv * 0.7 + sv * 0.3; if (cre && (fs.art || 0) < 0.5) v *= 0.4;
    const why = [];
    const dl = dTop.filter(k => D[k] === D[dTop[0]]).find(k => tagKeys(DT[k].f).includes(f)); if (f && dl) why.push(t3('Климов: «', 'Климов: «', 'Klimov: "') + DT[dl].n[li()] + t3('»', '»', '"'));
    const hr = rTop.slice(0, 2).find(t => tagKeys(RT[t].f).includes(f)); if (f && hr) why.push(t3('Холланд: ', 'Холланд: ', 'Holland: ') + hr + ' — ' + RT[hr].n[li()]);
    sj.filter(k => (ss[k] || 0) >= 0.6).forEach(k => why.push(t3('ұнайтын пән: ', 'любимый предмет: ', 'favourite subject: ') + SUBJ[k][li()]));
    return { m, v, why };
  }).filter(x => x.v > 0.15).sort((a, b) => b.v - a.v);
  return { D, R, dTop, rTop, fs, ss, res };
}
/* Холланд алтыбұрышы (SVG) */
const hexSvg = R => {
  const c = 110, r = 80, pt = (i, k) => { const a = -Math.PI / 2 + i * Math.PI / 3; return [c + Math.cos(a) * r * k, c + Math.sin(a) * r * k]; };
  const ring = k => RK.map((_, i) => pt(i, k).map(v => v.toFixed(1)).join(',')).join(' ');
  const poly = RK.map((t, i) => pt(i, Math.max(.04, (R[t] - 8) / 32)).map(v => v.toFixed(1)).join(',')).join(' ');
  return `<svg class="tq-hex" viewBox="0 0 220 220" role="img" aria-label="RIASEC">${[1, .66, .33].map(k => `<polygon points="${ring(k)}" class="g"/>`).join('')}${RK.map((_, i) => { const [x, y] = pt(i, 1); return `<line x1="${c}" y1="${c}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" class="g"/>`; }).join('')}<polygon points="${poly}" class="v"/>${RK.map((t, i) => { const [x, y] = pt(i, 1.2); return `<text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}">${t}</text>`; }).join('')}</svg>`;
};
window.BZ_TEST = el => {
  const st = load(); const save = () => LS.s(AK, st);
  let cur = null, pos = 0;
  const allDone = () => MODS.every(m => doneM(st, m));
  let view = allDone() ? 'res' : 'home';
  const pct = x => Math.round(x * 100);
  const srcNote = () => `<p class="tq-src">${t3('Әдістемелер', 'Методики', 'Methods')}: <a href="${SRC}" target="_blank" rel="noopener noreferrer">${t3('Е.А. Климов, ДДО (кілті мен түсіндірмесі)', 'Е.А. Климов, ДДО (ключ и интерпретация)', 'E.A. Klimov, DDO (key and interpretation)')} ↗</a> · <a href="${SRC_R}" target="_blank" rel="noopener noreferrer">${t3('Холланд RIASEC: Liao, Armstrong, Rounds (2008), қоғамдық игілік', 'Холланд RIASEC: Liao, Armstrong, Rounds (2008), общественное достояние', 'Holland RIASEC: Liao, Armstrong, Rounds (2008), public domain')} ↗</a>. ${t3('Тест — кәсіптік бағдар құралы, психологиялық диагноз емес.', 'Тест — инструмент профориентации, а не психологический диагноз.', 'This is a career-guidance tool, not a psychological diagnosis.')}</p>`;
  const typeGrid = () => `<div class="tq-types">${KEYS.map(k => `<div class="tq-ty t-${k}"><b>${esc(DT[k].n[li()])}</b><small>${esc(DT[k].j[li()])}</small></div>`).join('')}</div>`;
  const side = () => `<aside class="tq-side"><h4 class="tq-h">${t3('Е.А. Климов бойынша кәсіптердің 5 түрі', '5 типов профессий по Е.А. Климову', 'Klimov\'s 5 career types')}</h4>${typeGrid()}</aside>`;
  const sideR = () => `<aside class="tq-side"><h4 class="tq-h">${t3('Холландтың 6 типі (RIASEC)', '6 типов Холланда (RIASEC)', 'Holland\'s 6 types (RIASEC)')}</h4><div class="tq-types">${RK.map(t => `<div class="tq-ty r-${t}"><b>${t} · ${esc(RT[t].n[li()])}</b><small>${esc(RT[t].j[li()])}</small></div>`).join('')}</div></aside>`;
  const firstGap = m => { const n = m.c(), a = st[m.k]; for (let i = 0; i < n; i++) if (a[i] == null) return i; return n; };
  const nextMod = () => MODS.find(m => !doneM(st, m));
  const go = m => { cur = m.k; pos = Math.min(firstGap(m), m.c() - 1); view = 'q'; draw(); };
  const home = () => {
    const nx = nextMod(), total = MODS.reduce((a, m) => a + m.c(), 0), ans = MODS.reduce((a, m) => a + st[m.k].filter(x => x != null).length, 0);
    el.innerHTML = `<div class="tq-w"><div class="tq tq-in"><p class="tq-k">${t3('Кәсіби бағдар диагностикасы', 'Профориентационная диагностика', 'Career guidance assessment')}</p>
    <h3>${t3('Саған сай кәсіп пен мамандықты екі ғылыми әдістемемен анықта', 'Определи подходящую профессию двумя научными методиками', 'Find the right career with two research-based methods')}</h3>
    <p>${t3('Диагностика үш бөлімнен тұрады. Әр бөлім бөлек сақталады — үзіліс жасап, кейін жалғастыра аласың. Барлығы біткен соң Климов пен Холланд профилің, ҰБТ пәндері және саған сай мамандықтар бір есепте шығады.', 'Диагностика состоит из трёх частей. Каждая сохраняется отдельно — можно прерваться и продолжить позже. В конце — единый отчёт: профиль по Климову и Холланду, предметы ЕНТ и подходящие специальности.', 'Three parts, each saved separately so you can pause and resume. At the end you get one report: your Klimov and Holland profiles, UNT subjects and matching majors.')}</p>
    <div class="tq-mods">${MODS.map((m, k) => { const n = m.c(), a = st[m.k].filter(x => x != null).length, d = doneM(st, m); return `<button type="button" class="tq-mod${d ? ' done' : ''}" data-m="${m.k}"><i>${d ? '✓' : k + 1}</i><span><b>${esc(m.n[li()])}</b><small>${n} ${t3('сұрақ', 'вопр.', 'questions')} · ~${m.min} ${t3('мин', 'мин', 'min')}${a && !d ? ` · ${a}/${n}` : ''}</small></span><u style="width:${a / n * 100}%"></u></button>`; }).join('')}</div>
    <div class="tq-acts"><button class="btn tq-go" type="button">${nx ? (ans ? t3('Жалғастыру', 'Продолжить', 'Continue') : t3('Диагностиканы бастау', 'Начать диагностику', 'Start the assessment')) : t3('Есепті көру', 'Смотреть отчёт', 'View report')} →</button><small>${ans}/${total} ${t3('жауап', 'ответов', 'answers')} · ~12 ${t3('минут', 'минут', 'minutes')}</small></div></div>${side()}</div>${srcNote()}`;
    el.querySelector('.tq-go').onclick = () => { const m = nextMod(); if (m) go(m); else { view = 'res'; draw(); } };
    el.querySelector('.tq-mods').onclick = e => { const b = e.target.closest('.tq-mod'); if (!b) return; const m = MODS.find(x => x.k === b.dataset.m); if (doneM(st, m)) { cur = m.k; pos = 0; view = 'q'; draw(); } else go(m); };
  };
  const question = () => {
    const m = MODS.find(x => x.k === cur), n = m.c(), mi = MODS.indexOf(m), a = st[cur];
    let h = '', opts = '';
    if (cur === 'ddo') { const [, q, o] = QD[pos]; h = q[li()]; opts = `<div class="tq-o pair">${o.map((x, j) => `<button type="button" class="${a[pos] === j ? 'on' : ''}" data-j="${j}"><i>${j ? t3('Б', 'Б', 'B') : t3('А', 'А', 'A')}</i><span>${esc(x[li()])}</span></button>`).join('')}</div>`; }
    else if (cur === 'ria') { h = RQ[pos][1][li()]; opts = `<p class="tq-ask">${t3('Бұл іс-әрекетті орындау саған қаншалықты ұнар еді?', 'Насколько тебе понравилось бы этим заниматься?', 'How much would you enjoy doing this?')}</p><div class="tq-lk">${LIK.map((x, j) => `<button type="button" class="${a[pos] === j ? 'on' : ''}" data-j="${j}"><i>${j + 1}</i><span>${esc(x[li()])}</span></button>`).join('')}</div>`; }
    else { const [, q, o] = QS[pos]; h = q[li()]; opts = `<div class="tq-o">${o.map((x, j) => `<button type="button" class="${a[pos] === j ? 'on' : ''}" data-j="${j}"><span>${esc(x[li()])}</span></button>`).join('')}</div>`; }
    const hint = cur === 'ddo' ? t3('Тиісті оқудан кейін кез келген жұмысты істей аласың делік. Екеуінің біреуін ғана таңда.', 'Предположим, после обучения ты сможешь выполнять любую работу. Выбери только одно из двух.', 'Imagine you could do any job after training. Pick only one of the two.') : cur === 'ria' ? t3('Білімің мен тәжірибеңді ойлама — тек ұнай ма, соны бағала.', 'Не думай о знаниях и опыте — оцени только интерес.', 'Ignore your skills or experience; rate only how much you would enjoy it.') : '';
    el.innerHTML = `<div class="tq-w"><div class="tq"><div class="tq-top"><span>${t3('Бөлім', 'Часть', 'Part')} ${mi + 1}/3 · ${esc(m.n[li()])}</span><b>${pos + 1} / ${n}</b></div>
    <div class="tq-bar" role="progressbar" aria-valuemin="0" aria-valuemax="${n}" aria-valuenow="${pos}"><i style="width:${pos / n * 100}%"></i></div>
    ${hint ? `<p class="tq-hint">${hint}</p>` : ''}<h3>${esc(h)}</h3>${opts}
    <div class="tq-nav"><button class="tq-bk" type="button">← ${pos ? t3('Артқа', 'Назад', 'Back') : t3('Бөлімдер', 'Разделы', 'Sections')}</button><small>${t3('Жауаптар автоматты сақталады', 'Ответы сохраняются автоматически', 'Answers are saved automatically')}</small></div></div>${cur === 'ria' ? sideR() : side()}</div>${srcNote()}`;
    el.querySelector('.tq-bk').onclick = () => { if (pos) { pos--; draw(); } else { view = 'home'; draw(); } };
    el.querySelector('.tq-o,.tq-lk').onclick = ev => { const b = ev.target.closest('button'); if (!b) return; a[pos] = +b.dataset.j; save(); b.classList.add('on');
      setTimeout(() => { if (pos < n - 1) pos++; else { const nx = nextMod(); if (nx) { cur = nx.k; pos = firstGap(nx); } else view = 'res'; } draw(); const t = el.querySelector('.tq'); if (t && t.getBoundingClientRect().top < 60) t.scrollIntoView({ block: 'start' }); }, 140); };
  };
  const result = () => {
    const { D, R, dTop, rTop, ss, res } = score(st);
    const mx = D[dTop[0]], leads = dTop.filter(k => D[k] === mx), code = rTop.slice(0, 3).join('');
    const sc = parseInt((document.getElementById('score') || {}).value) || LS.g('bz-score', null);
    const sTop = Object.entries(ss).filter(x => x[1] > 0).sort((a, b) => b[1] - a[1]).slice(0, 4);
    const top = res.slice(0, 12), best = top[0] ? top[0].v : 1;
    const plan = window.BZ_PLAN_GET ? BZ_PLAN_GET() : { majors: [] };
    const g26 = c => (window.G26 || {})[c];
    /* Климов ↔ Холланд сәйкестігі (типтердің мазмұны бойынша) */
    const MAP = { P: ['R', 'I'], T: ['R'], H: ['S', 'E'], Z: ['C', 'I'], A: ['A'] };
    const agree = leads.some(k => MAP[k].some(t => rTop.slice(0, 2).includes(t)));
    const flat = R[rTop[0]] - R[rTop[2]] <= 2;
    const fTop = top[0] && FN[fieldOf(top[0].m.code)] ? FN[fieldOf(top[0].m.code)][li()] : '—';
    el.innerHTML = `<div class="tq tq-res" id="tqRep"><div class="tq-rh"><div><p class="tq-k">${t3('Кәсіби бағдар есебі', 'Профориентационный отчёт', 'Career guidance report')}${sc != null ? ` · ${t3('ҰБТ балың', 'твой балл ЕНТ', 'your UNT score')}: ${sc}` : ''}</p>
     <h3>${t3('Сенің кәсіби профилің', 'Твой профессиональный профиль', 'Your career profile')}</h3></div>
     <div class="tq-ra"><button type="button" class="tq-b" data-a="print">${t3('PDF / басып шығару', 'PDF / печать', 'PDF / print')}</button><button type="button" class="tq-b" data-a="share">${t3('Бөлісу', 'Поделиться', 'Share')}</button></div></div>
     <div class="tq-badges"><div><small>${t3('Холланд коды', 'Код Холланда', 'Holland code')}</small><b>${code}</b><span>${rTop.slice(0, 3).map(t => esc(RT[t].n[li()])).join(' · ')}</span></div>
      <div><small>${t3('Климов бойынша кәсіп түрі', 'Тип профессий по Климову', 'Klimov career type')}</small><b>${leads.map(k => esc(DT[k].n[li()])).join(' / ')}</b><span>${mx}/8 ${t3('ұпай', 'баллов', 'points')}</span></div>
      <div><small>${t3('Ең жақын сала', 'Ближайшая сфера', 'Closest field')}</small><b>${esc(fTop)}</b><span>${top.length} ${t3('мамандық ұсынылды', 'специальностей подобрано', 'majors matched')}</span></div></div>
     <p class="tq-agree${agree ? ' ok' : ''}">${agree ? t3('Екі әдістеменің нәтижесі бір-бірін растайды — бұл бағыт саған шынымен жақын.', 'Результаты двух методик согласуются — это направление тебе действительно близко.', 'Both methods agree, which makes this direction a strong fit.') : t3('Екі әдістеме сенің әртүрлі қырыңды көрсетті: мамандық таңдағанда екеуін де ескер.', 'Две методики показали разные стороны твоих интересов — учитывай обе при выборе.', 'The two methods show different sides of your interests; consider both.')}${flat ? ' ' + t3('Холланд бойынша алғашқы үш тип ұпайы жақын — қызығушылығың әлі кең, бірнеше бағытты қарастыр.', 'По Холланду три ведущих типа близки по баллам — интересы пока широкие, рассмотри несколько направлений.', 'Your top three Holland types are close, so your interests are broad: explore several directions.') : ''}</p>
     <div class="tq-two"><section><h4>${t3('Холланд профилі (RIASEC)', 'Профиль Холланда (RIASEC)', 'Holland profile (RIASEC)')}</h4>${hexSvg(R)}
      <div class="tq-prof">${rTop.map((t, i) => `<div class="tq-pr${i < 3 ? ' on' : ''}"><span>${t} · ${esc(RT[t].n[li()])}</span><i><u style="width:${(R[t] - 8) / 32 * 100}%"></u></i><b>${R[t]}<small>/40</small></b></div>`).join('')}</div>
      ${rTop.slice(0, 3).map(t => `<p class="tq-d"><b>${t} · ${esc(RT[t].n[li()])}.</b> ${esc(RT[t].d[li()])} <span>${t3('Мысалы', 'Например', 'E.g.')}: ${esc(RT[t].j[li()])}.</span></p>`).join('')}</section>
     <section><h4>${t3('Климов профилі (ДДО)', 'Профиль по Климову (ДДО)', 'Klimov profile (DDO)')}</h4>
      <div class="tq-prof">${dTop.map(k => `<div class="tq-pr${leads.includes(k) ? ' on' : ''}"><span>${esc(DT[k].n[li()])}</span><i><u style="width:${D[k] / 8 * 100}%"></u></i><b>${D[k]}<small>/8</small></b></div>`).join('')}</div>
      ${leads.map(k => `<p class="tq-d"><b>${esc(DT[k].n[li()])}.</b> ${esc(DT[k].d[li()])} <span>${t3('Мысалы', 'Например', 'E.g.')}: ${esc(DT[k].j[li()])}.</span></p>`).join('')}
      <p class="tq-note">${t3('Әдістеме бойынша ең көп ұпай жинаған кәсіп түрін таңдау ұсынылады.', 'По методике рекомендуется тип с наибольшим числом баллов.', 'The method recommends the type with the highest score.')}</p>
      ${sTop.length ? `<h4>${t3('Саған жақын ҰБТ пәндері', 'Подходящие предметы ЕНТ', 'UNT subjects that suit you')}</h4><div class="tq-prof">${sTop.map(([k, v]) => `<div class="tq-pr on"><span>${esc(SUBJ[k][li()])}</span><i><u style="width:${pct(v)}%"></u></i><b>${pct(v)}<small>%</small></b></div>`).join('')}</div>` : ''}</section></div>
    <h4 class="tq-mh">${t3('Саған сай мамандықтар', 'Подходящие специальности', 'Majors that suit you')}</h4>
    <div class="tres">${top.map(({ m, v, why }) => {
      const t = parseInt(m.grantScore), g = g26(m.code), inP = (plan.majors || []).includes(m.code);
      const ch = sc == null ? '' : sc >= t ? `<span class="chance hi">${t3('Шекке жетесің', 'Порог пройден', 'Above threshold')}</span>` : `<span class="chance low">${t3('Шекке', 'До порога', 'Short by')} ${t - sc} ${t3('балл жетпейді', 'балл.', 'pts')}</span>`;
      return `<div class="trow"><div class="tmain"><span class="code">${m.code}</span> <b>${esc(m.name)}</b> <small class="tm">${t3('сәйкестік', 'совпадение', 'match')} ${pct(v / best)}%</small>
       <div class="tmeta">${m.combo ? esc(m.combo) + ' · ' : ''}${t3('шектік', 'порог', 'threshold')} ${t}${g ? ` · ${t3('грант 2026', 'гранты 2026', 'grants 2026')}: ${g[0]}` : ''} ${ch}</div>
       ${why.length ? `<div class="twhy">${t3('Неге', 'Почему', 'Why')}: ${esc(why.slice(0, 3).join('; '))}</div>` : ''}</div>
       <div class="tact"><button class="ch" data-open="${m.code}">${t3('Толығырақ', 'Подробнее', 'Details')}</button><button class="ch" data-plan="${m.code}" ${inP ? 'disabled' : ''}>${inP ? t3('✓ Жоспарда', '✓ В плане', '✓ In plan') : t3('＋ Жоспарға', '＋ В план', '＋ To plan')}</button></div></div>`;
    }).join('')}</div>
    <p class="note">${t3('Сәйкестік екі әдістеме (45% + 45%) мен ұнайтын пәндер (10%) бойынша есептеледі. Шектік балл мен грант саны — 2026 жылғы ресми деректер. Нәтиже — бағдар; шешім қабылдамас бұрын мектеп психологымен немесе кәсіптік кеңесшімен ақылдас.', 'Совпадение считается по двум методикам (45% + 45%) и любимым предметам (10%). Порог и число грантов — официальные данные 2026. Результат — ориентир; перед решением посоветуйся со школьным психологом или профконсультантом.', 'The match uses both methods (45% + 45%) and favourite subjects (10%). Thresholds and grant numbers are official 2026 data. Treat this as guidance and talk to a school psychologist or career counsellor before deciding.')}</p></div>
    ${srcNote()}
    <p class="tq-end"><button class="btn" type="button" data-a="home">${t3('Бөлімдерді қайта өту', 'Пройти разделы заново', 'Redo sections')}</button><button class="tq-b" type="button" data-a="reset">${t3('Барлығын тазалау', 'Сбросить всё', 'Reset all')}</button></p>`;
    el.onclick = ev => {
      const b = ev.target.closest('button'); if (!b || !el.contains(b)) return;
      if (b.dataset.open) openMajor(b.dataset.open);
      if (b.dataset.plan && window.BZ_PLAN_GET) { const p = BZ_PLAN_GET(); if (!p.majors.includes(b.dataset.plan)) { p.majors.push(b.dataset.plan); BZ_PLAN_SET(p); } b.disabled = true; b.textContent = t3('✓ Жоспарда', '✓ В плане', '✓ In plan'); }
      const a = b.dataset.a;
      if (a === 'print') window.print();
      if (a === 'share') { const txt = `BilimIzde · ${t3('Холланд коды', 'Код Холланда', 'Holland code')}: ${code} · ${t3('Климов', 'Климов', 'Klimov')}: ${leads.map(k => DT[k].n[li()]).join(' / ')}${top[0] ? ' · ' + top.slice(0, 3).map(x => x.m.name).join(', ') : ''}`; if (navigator.share) navigator.share({ title: 'BilimIzde', text: txt, url: location.origin + '/#/test' }).catch(() => {}); else if (navigator.clipboard) navigator.clipboard.writeText(txt).then(() => { b.textContent = t3('Көшірілді ✓', 'Скопировано ✓', 'Copied ✓'); }); }
      if (a === 'home') { el.onclick = null; view = 'home'; draw(); }
      if (a === 'reset') { el.onclick = null; MODS.forEach(m => { st[m.k] = []; }); save(); view = 'home'; draw(); }
    };
    try { window.BZ_TRACK && BZ_TRACK('page', 'test-done'); } catch (e) {}
  };
  const draw = () => { if (view !== 'res') el.onclick = null; if (view === 'res' && allDone()) return result(); if (view === 'q' && cur) return question(); view = 'home'; home(); };
  draw();
};
window.BZ_TEST_Q = Q.length + RQ.length;
})();
