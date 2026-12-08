// Приключения, миры за порталами, достижения, сезонные события

// ---------- Миры и карты приключений ----------
// type: puzzle (set задач), bot, chest (награда), castle (замок), pet (спаси питомца — задача), portal (конец мира)
export const WORLDS = [
  { id:'normal', name:'Зелёный мир', icon:'🌳', need:0, bg:'linear-gradient(#b7e4c7,#74c69d)', road:'#d4a373', castleName:'Замок героев',
    stages:[
      { name:'Лесная тропинка', icon:'🌲', type:'puzzle', set:['m2','m8'], text:'На тропинке тебя ждут первые загадки.' },
      { name:'Речка', icon:'🏞️', type:'chest', diamonds:10, text:'У речки лежит сундук!' },
      { name:'Мост Курочки', icon:'🌉', type:'bot', bot:'chicken', text:'Курочка охраняет мост. Обыграй её!' },
      { name:'Тёмная пещера', icon:'🕳️', type:'puzzle', set:['m6','m15'], text:'В пещере темно — найди мат, чтобы пройти.' },
      { name:'Цветочная поляна', icon:'🌼', type:'chest', diamonds:15, blocks:true, text:'На поляне растут кубики и сокровища.' },
      { name:'Башня Котика', icon:'🗼', type:'bot', bot:'cat', text:'Котик не пускает в башню без партии.' },
      { name:'Ворота замка', icon:'🚪', type:'puzzle', set:['m1','m18','m11'], text:'Открой ворота тремя точными ходами.' },
      { name:'Замок героев', icon:'🏰', type:'castle', text:'Здесь можно прокачать героя и купить волшебные вещи!' },
    ] },
  { id:'sky', name:'Воздушные острова', icon:'☁️', need:-1, bg:'linear-gradient(#caf0f8,#90e0ef)', road:'#ffffff', castleName:'Небесный дворец',
    stages:[
      { name:'Облачный мост', icon:'☁️', type:'puzzle', set:['f5','m12'], text:'Мост из облаков держится только на точных ходах.' },
      { name:'Радужный водопад', icon:'🌈', type:'chest', diamonds:30, blocks:true, text:'Под водопадом — сокровища!' },
      { name:'Гнездо Совы', icon:'🦉', type:'bot', bot:'owlsky', text:'Мудрая небесная сова проверит твою смекалку.' },
      { name:'Парящий сад', icon:'🌸', type:'puzzle', set:['f6','m14','c3'], text:'В саду растут хитрые задачи.' },
      { name:'Небесный дворец', icon:'🏛️', type:'castle', text:'Самые редкие вещи — только здесь.' },
      { name:'Звёздный портал', icon:'🌀', type:'portal', text:'Дальше — космос! Он откроется в следующих обновлениях.' },
    ] },
  { id:'fire', name:'Огненный мир', icon:'🔥', need:50, bg:'linear-gradient(#6a040f,#370617)', road:'#ff9f1c', castleName:'Огненная крепость', dark:true,
    stages:[
      { name:'Огненные врата', icon:'⛩️', type:'puzzle', set:['f1','f3'], text:'Врата открываются только тем, кто знает маты.' },
      { name:'Лавовая река', icon:'🌋', type:'chest', diamonds:25, blocks:true, text:'По берегу лавы рассыпаны сокровища.' },
      { name:'Логово Саламандры', icon:'🦎', type:'bot', bot:'salamander', text:'Саламандра бросает вызов!' },
      { name:'Пещера испытаний', icon:'🔥', type:'puzzle', set:['f2','f5','f6'], text:'Три огненных испытания подряд.' },
      { name:'Спаси котёнка!', icon:'🐱', type:'pet', pet:'firekitty', set:['f4'], text:'Красный котёнок попал в ловушку — забери вражеского ферзя, чтобы спасти его!' },
      { name:'Башня Огненной лисы', icon:'🦊', type:'bot', bot:'firefox', text:'Огненная лиса хитрее обычной.' },
      { name:'Гнездо Феникса', icon:'🐦‍🔥', type:'bot', bot:'phoenix', text:'Феникс — повелитель Огненного мира. Победи его!' },
      { name:'Огненная крепость', icon:'🏯', type:'castle', text:'Огненные вещи, которых нет больше нигде.' },
      { name:'Новый портал', icon:'🌀', type:'portal', text:'Ты прошла все испытания! Новый портал будет ждать тебя здесь.' },
    ] },
];
export const PORTAL_EVERY = 50;

// Боты Огненного мира
export const FIRE_BOTS = [
  { id:'owlsky', face:'owl', name:'Небесная сова', level:4, prize:70, world:'sky', phrase:'Угу! Думай выше облаков!',
    story:'Небесная сова живёт на самом высоком облаке. Она видит всю доску сверху и редко ошибается.' },
  { id:'salamander', name:'Саламандра', level:3, prize:40, world:'fire', phrase:'Ш-ш-ш! Горячо!',
    story:'Саламандра живёт прямо в лаве. Она быстрая и любит неожиданные нападения конями.' },
  { id:'firefox', name:'Огненная лиса', level:4, prize:60, world:'fire', phrase:'Мои ловушки горят!',
    story:'Огненная лиса — двоюродная сестра Лисички, только хитрее в два раза. Она видит все твои ошибки.' },
  { id:'phoenix', name:'Феникс', level:5, prize:150, world:'fire', boss:true, phrase:'Я возрождаюсь из пепла!',
    story:'Феникс — повелитель Огненного мира. Он думает на три хода вперёд и никогда не сдаётся. Победишь — станешь героем двух миров!' },
];
export const FIRE_PUZZLES = {
  f1: { fen:'6k1/5ppp/8/8/8/8/5PPP/4R1K1 w - - 0 1', goal:'mate', text:'Ладья прыгает через огонь на последнюю линию!' },
  f2: { fen:'7k/8/5N2/8/8/8/8/6RK w - - 0 1', goal:'mate', text:'Арабский мат: конь и ладья вместе.' },
  f3: { fen:'4k3/4P3/4K3/8/8/8/8/7R w - - 0 1', goal:'mate', text:'Король и пешка держат клетки, ладья бьёт.' },
  f4: { fen:'4k3/8/8/8/2q5/8/3N4/4K3 w - - 0 1', goal:'capture:c4', text:'Ферзь охраняет клетку с котёнком. Забери его конём!' },
  f5: { fen:'k7/8/1K6/8/8/8/8/2Q5 w - - 0 1', goal:'mate', text:'Ферзь и король загоняют врага в угол.' },
  f6: { fen:'kr6/pp6/8/1N6/8/8/8/6K1 w - - 0 1', goal:'mate', text:'Король зажат своими фигурами. Конь!' },
};

// Прокачка героя в замке
export const UPGRADES = [
  { id:'wisdom',   icon:'🧠', name:'Мудрость', text:'+1 подсказка в каждой партии с ботом', max:3, cost:[20, 40, 70] },
  { id:'luck',     icon:'🍀', name:'Удача',    text:'+10% алмазов за каждую победу', max:5, cost:[20, 35, 50, 70, 100] },
  { id:'strength', icon:'💪', name:'Сила',     text:'+2 опыта за каждое задание', max:5, cost:[15, 30, 45, 60, 80] },
];

// ---------- Достижения ----------
// check(S) → true, если выполнено. prog(S) → [сейчас, нужно]
export const ACHIEVEMENTS = [
  { id:'first',    icon:'👣', name:'Первый шаг',       text:'Пройди первый урок', prize:10, prog: S => [Math.min(1, S.stats.lessons), 1] },
  { id:'streak7',  icon:'🔥', name:'Огненная серия',   text:'7 дней занятий подряд', prize:50, prog: S => [Math.min(7, S.streak.best || 0), 7] },
  { id:'knight',   icon:'🐴', name:'Мастер коня',      text:'100 верных ходов конём', prize:40, prog: S => [Math.min(100, S.stats.knight), 100] },
  { id:'defender', icon:'🛡️', name:'Защитник',         text:'10 раз уйти от шаха в партиях', prize:30, prog: S => [Math.min(10, S.stats.escapes), 10] },
  { id:'tactic',   icon:'🎯', name:'Тактик',           text:'Реши 50 задач', prize:60, prog: S => [Math.min(50, S.stats.puzzles), 50] },
  { id:'perfect',  icon:'✨', name:'Безупречный',      text:'Пройди урок без единой ошибки', prize:20, prog: S => [Math.min(1, S.stats.perfect), 1] },
  { id:'dragons',  icon:'🐉', name:'Повелитель драконов', text:'Стань 5 разными драконами', prize:80, prog: S => [Math.min(5, S.owned.costumes.filter(c => c[0] === 'f' && c.startsWith('fdr') || c === 'fdragon' || c === 'dragon').length), 5] },
  { id:'champion', icon:'🏆', name:'Чемпион',          text:'Выиграй турнир', prize:100, prog: S => [Math.min(1, S.stats.tournaments), 1] },
  { id:'legend',   icon:'👑', name:'Легенда',          text:'100 дней занятий подряд', prize:500, prog: S => [Math.min(100, S.streak.best || 0), 100] },
];

// ---------- Турнир ----------
export const TOURNAMENTS = [
  { id:'small', name:'Турнир новичков', icon:'🥉', bots:['chicken','bunny','cat'], prize:60 },
  { id:'mid',   name:'Турнир мастеров', icon:'🥈', bots:['wolf','fox','skeleton'], prize:150 },
  { id:'big',   name:'Большой турнир',  icon:'🥇', bots:['zombie','golem','dragon'], prize:300 },
];

// ---------- Сезонные события ----------
// from/to — 'ММ-ДД' (может переходить через Новый год)
export const EVENTS = [
  { id:'newyear',  name:'Новый год', icon:'🎄', from:'12-01', to:'01-10', color:'#1d3557',
    text:'Снежный дракон прилетел! Выполни 10 заданий за праздники — и он станет твоим.',
    goal:10, reward:{ costume:'fdrsnow' }, daily:20 },
  { id:'halloween',name:'Хэллоуин', icon:'🎃', from:'10-20', to:'11-02', color:'#3c096c',
    text:'Призрачный дракон бродит по доскам! Выполни 10 заданий — и он твой.',
    goal:10, reward:{ costume:'fdrghost' }, daily:20, pieceSet:'halloween' },
  { id:'easter',   name:'Поиск магических яиц', icon:'🥚', from:'03-25', to:'04-25', color:'#52b788',
    text:'Магические яйца прячутся в сундуках! Найди 5 яиц — из них вылупится дракончик-питомец.',
    goal:5, eggs:true, reward:{ pet:'babydragon' }, daily:15 },
  { id:'summer',   name:'Лето', icon:'☀️', from:'06-01', to:'08-31', color:'#f77f00',
    text:'Летние каникулы! Выполни 15 заданий — получишь пляжные очки и арбуз.',
    goal:15, reward:{ acc:'sunglasses', tool:'watermelon' }, daily:10 },
  { id:'chessday', name:'День шахмат — Большой турнир', icon:'♟️', from:'07-17', to:'07-23', color:'#2b2d42',
    text:'20 июля — Международный день шахмат! Все призы в турнирах удвоены.',
    goal:3, reward:{ diamonds:100 }, daily:20, doubleTournament:true },
  { id:'pirates',  name:'Пиратская неделя', icon:'🏴‍☠️', from:'09-15', to:'09-25', color:'#264653',
    text:'Персональный подарок от авторов игры: пиратская шляпа и попугай-питомец! Выполни 5 заданий.',
    goal:5, reward:{ acc:'piratehat', pet:'parrot' }, daily:15 },
];
export const BIRTHDAY_GIFT = 100;

export function activeEvents(date = new Date()) {
  const md = `${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  const forced = typeof location !== 'undefined' && new URLSearchParams(location.search).get('event');
  return EVENTS.filter(e => forced ? e.id === forced : (e.from <= e.to ? md >= e.from && md <= e.to : md >= e.from || md <= e.to));
}

// ---------- Тайные места и приручение драконов ----------
export const ITEMS = {
  fish:    { name:'Рыбка', icon:'🐟' },
  meat:    { name:'Мясо', icon:'🍖' },
  leather: { name:'Кожа', icon:'🟫' },
  saddle:  { name:'Седло', icon:'🪢' },
};
export const SECRET_PLACES = [
  { id:'lake',    name:'Озеро рыбака', icon:'🎣', kind:'gather', set:['m9','m12'], gives:{ fish:2 },
    text:'Реши задачи у озера — и поймаешь 2 рыбки. Приходить можно сколько угодно раз.' },
  { id:'farm',    name:'Ферма', icon:'🧑‍🌾', kind:'gather', set:['m2','m15'], gives:{ meat:2, leather:1 },
    text:'Помоги фермеру — он даст мясо и кожу. Овечки и коровки остаются целы и счастливы!' },
  { id:'workshop',name:'Мастерская седёл', icon:'🛠️', kind:'craft',
    text:'Мастер сделает седло из 3 кусочков кожи. С седлом можно летать на драконе!' },
  { id:'library', name:'Тайная библиотека', icon:'📚', kind:'tame', set:['m14','m17'], dragon:'fbook', food:{ fish:3 }, pet:'knizhka',
    text:'Среди древних книг живёт Книжный дракон — он обожает рыбку. А между полками прячется серый котик Книжка…' },
  { id:'underwater', name:'Подводное королевство', icon:'🫧', kind:'tame', set:['m5','m11'], dragon:'fsea', food:{ fish:4 },
    text:'Морской дракон плавает среди кораллов. Приручи его рыбкой!' },
  { id:'potions', name:'Лаборатория зелий', icon:'⚗️', kind:'tame', set:['m6','m16'], dragon:'fpotion', food:{ meat:3 },
    text:'Зельевой дракон охраняет котлы с зельями. Он любит мясо.' },
  { id:'cave',    name:'Пещера тайн', icon:'💎', kind:'tame', set:['m10','m13'], dragon:'fcave', food:{ meat:4 },
    text:'Кристальный дракон спит в глубине пещеры. Угости его мясом!' },
  { id:'pirates', name:'Остров пиратов', icon:'🏴‍☠️', kind:'tame', bot:'pirateskel', dragon:'fpirate', food:{ fish:2, meat:2 },
    text:'Морские скелеты-пираты охраняют своего дракона. Победи капитана — и приручи дракона рыбкой и мясом.' },
  { id:'sky',     name:'Полёт на воздушные острова', icon:'☁️', kind:'fly',
    text:'Нужны седло и любой прирученный дракон. На воздушных островах ещё много тайн!' },
];
export const PIRATE_BOT = { id:'pirateskel', name:'Капитан морских скелетов', level:3, prize:35, phrase:'Йо-хо-хо! Сдавай фигуры!',
  story:'Капитан морских скелетов плавает на старом корабле. Он любит атаковать ладьями — как пушками!' };
