// Приключения, миры за порталами, достижения, сезонные события

// ---------- Миры и карты приключений ----------
// type: puzzle (set задач), bot, chest (награда), castle (замок), pet (спаси питомца — задача), portal (конец мира)
export const WORLDS = [
  { id:'normal', name:'Зелений світ', icon:'🌳', need:0, bg:'linear-gradient(#b7e4c7,#74c69d)', road:'#d4a373', castleName:'Замок героїв',
    stages:[
      { name:'Лісова стежка', icon:'🌲', type:'puzzle', set:['m2','m8'], text:'На стежці на тебе чекають перші загадки.' },
      { name:'Річка', icon:'🏞️', type:'chest', diamonds:10, text:'Біля річки лежить скриня!' },
      { name:'Міст Курочки', icon:'🌉', type:'bot', bot:'chicken', text:'Курочка охороняє міст. Обіграй її!' },
      { name:'Темна печера', icon:'🕳️', type:'puzzle', set:['m6','m15'], text:'У печері темно — знайди мат, щоб пройти.' },
      { name:'Квіткова галявина', icon:'🌼', type:'chest', diamonds:15, blocks:true, text:'На галявині ростуть кубики й скарби.' },
      { name:'Вежа Котика', icon:'🗼', type:'bot', bot:'cat', text:'Котик не пускає у вежу без партії.' },
      { name:'Ворота замку', icon:'🚪', type:'puzzle', set:['m1','m18','m11'], text:'Відчини ворота трьома точними ходами.' },
      { name:'Замок героїв', icon:'🏰', type:'castle', text:'Тут можна прокачати героя й купити чарівні речі!' },
    ] },
  { id:'sky', name:'Повітряні острови', icon:'☁️', need:-1, bg:'linear-gradient(#caf0f8,#90e0ef)', road:'#ffffff', castleName:'Небесний палац',
    stages:[
      { name:'Хмарний міст', icon:'☁️', type:'puzzle', set:['f5','m12'], text:'Міст із хмар тримається лише на точних ходах.' },
      { name:'Райдужний водоспад', icon:'🌈', type:'chest', diamonds:30, blocks:true, text:'Під водоспадом — скарби!' },
      { name:'Гніздо Сови', icon:'🦉', type:'bot', bot:'owlsky', text:'Мудра небесна сова перевірить твою кмітливість.' },
      { name:'Ширяючий сад', icon:'🌸', type:'puzzle', set:['f6','m14','c3'], text:'У саду ростуть хитрі задачі.' },
      { name:'Небесний палац', icon:'🏛️', type:'castle', text:'Найрідкісніші речі — лише тут.' },
      { name:'Зоряний портал', icon:'🌀', type:'portal', text:'Далі — космос! Він відкриється в наступних оновленнях.' },
    ] },
  { id:'fire', name:'Вогняний світ', icon:'🔥', need:50, bg:'linear-gradient(#6a040f,#370617)', road:'#ff9f1c', castleName:'Вогняна фортеця', dark:true,
    stages:[
      { name:'Вогняна брама', icon:'⛩️', type:'puzzle', set:['f1','f3'], text:'Брама відчиняється лише тим, хто знає мати.' },
      { name:'Лавова річка', icon:'🌋', type:'chest', diamonds:25, blocks:true, text:'Берегом лави розсипані скарби.' },
      { name:'Лігво Саламандри', icon:'🦎', type:'bot', bot:'salamander', text:'Саламандра кидає виклик!' },
      { name:'Печера випробувань', icon:'🔥', type:'puzzle', set:['f2','f5','f6'], text:'Три вогняні випробування поспіль.' },
      { name:'Врятуй кошеня!', icon:'🐱', type:'pet', pet:'firekitty', set:['f4'], text:'Червоне кошеня потрапило в пастку — забери ворожого ферзя, щоб урятувати його!' },
      { name:'Вежа Вогняної лисиці', icon:'🦊', type:'bot', bot:'firefox', text:'Вогняна лисиця хитріша за звичайну.' },
      { name:'Гніздо Фенікса', icon:'🐦‍🔥', type:'bot', bot:'phoenix', text:'Фенікс — володар Вогняного світу. Переможи його!' },
      { name:'Вогняна фортеця', icon:'🏯', type:'castle', text:'Вогняні речі, яких більше ніде немає.' },
      { name:'Новий портал', icon:'🌀', type:'portal', text:'Ти пройшла всі випробування! Новий портал чекатиме на тебе тут.' },
    ] },
];
export const PORTAL_EVERY = 50;

// Боты Огненного мира
export const FIRE_BOTS = [
  { id:'owlsky', face:'owl', name:'Небесна сова', level:4, prize:70, world:'sky', phrase:'Угу! Думай вище хмар!',
    story:'Небесна сова живе на найвищій хмарі. Вона бачить усю дошку згори й рідко помиляється.' },
  { id:'salamander', name:'Саламандра', level:3, prize:40, world:'fire', phrase:'Ш-ш-ш! Гаряче!',
    story:'Саламандра живе просто в лаві. Вона швидка й любить несподівані напади кіньми.' },
  { id:'firefox', name:'Вогняна лисиця', level:4, prize:60, world:'fire', phrase:'Мої пастки горять!',
    story:'Вогняна лисиця — двоюрідна сестра Лисички, тільки вдвічі хитріша. Вона бачить усі твої помилки.' },
  { id:'phoenix', name:'Фенікс', level:5, prize:150, world:'fire', boss:true, phrase:'Я відроджуюся з попелу!',
    story:'Фенікс — володар Вогняного світу. Він думає на три ходи вперед і ніколи не здається. Переможеш — станеш героєм двох світів!' },
];
export const FIRE_PUZZLES = {
  f1: { fen:'6k1/5ppp/8/8/8/8/5PPP/4R1K1 w - - 0 1', goal:'mate', text:'Тура стрибає крізь вогонь на останню лінію!' },
  f2: { fen:'7k/8/5N2/8/8/8/8/6RK w - - 0 1', goal:'mate', text:'Арабський мат: кінь і тура разом.' },
  f3: { fen:'4k3/4P3/4K3/8/8/8/8/7R w - - 0 1', goal:'mate', text:'Король і пішак тримають клітинки, тура б’є.' },
  f4: { fen:'4k3/8/8/8/2q5/8/3N4/4K3 w - - 0 1', goal:'capture:c4', text:'Ферзь охороняє клітинку з кошеням. Забери його конем!' },
  f5: { fen:'k7/8/1K6/8/8/8/8/2Q5 w - - 0 1', goal:'mate', text:'Ферзь і король заганяють ворога в кут.' },
  f6: { fen:'kr6/pp6/8/1N6/8/8/8/6K1 w - - 0 1', goal:'mate', text:'Король затиснутий своїми фігурами. Кінь!' },
};

// Прокачка героя в замке
export const UPGRADES = [
  { id:'wisdom',   icon:'🧠', name:'Мудрість', text:'+1 підказка в кожній партії з ботом', max:3, cost:[20, 40, 70] },
  { id:'luck',     icon:'🍀', name:'Удача',    text:'+10% діамантів за кожну перемогу', max:5, cost:[20, 35, 50, 70, 100] },
  { id:'strength', icon:'💪', name:'Сила',     text:'+2 досвіду за кожне завдання', max:5, cost:[15, 30, 45, 60, 80] },
];

// ---------- Достижения ----------
// check(S) → true, если выполнено. prog(S) → [сейчас, нужно]
export const ACHIEVEMENTS = [
  { id:'first',    icon:'👣', name:'Перший крок',       text:'Пройди перший урок', prize:10, prog: S => [Math.min(1, S.stats.lessons), 1] },
  { id:'streak7',  icon:'🔥', name:'Вогняна серія',   text:'7 днів занять поспіль', prize:50, prog: S => [Math.min(7, S.streak.best || 0), 7] },
  { id:'knight',   icon:'🐴', name:'Майстер коня',      text:'100 правильних ходів конем', prize:40, prog: S => [Math.min(100, S.stats.knight), 100] },
  { id:'defender', icon:'🛡️', name:'Захисник',         text:'10 разів уникнути шаху в партіях', prize:30, prog: S => [Math.min(10, S.stats.escapes), 10] },
  { id:'tactic',   icon:'🎯', name:'Тактик',           text:'Розв’яжи 50 задач', prize:60, prog: S => [Math.min(50, S.stats.puzzles), 50] },
  { id:'perfect',  icon:'✨', name:'Бездоганний',      text:'Пройди урок без жодної помилки', prize:20, prog: S => [Math.min(1, S.stats.perfect), 1] },
  { id:'dragons',  icon:'🐉', name:'Володар драконів', text:'Стань 5 різними драконами', prize:80, prog: S => [Math.min(5, S.owned.costumes.filter(c => c[0] === 'f' && c.startsWith('fdr') || c === 'fdragon' || c === 'dragon').length), 5] },
  { id:'champion', icon:'🏆', name:'Чемпіон',          text:'Виграй турнір', prize:100, prog: S => [Math.min(1, S.stats.tournaments), 1] },
  { id:'legend',   icon:'👑', name:'Легенда',          text:'100 днів занять поспіль', prize:500, prog: S => [Math.min(100, S.streak.best || 0), 100] },
];

// ---------- Турнир ----------
export const TOURNAMENTS = [
  { id:'small', name:'Турнір новачків', icon:'🥉', bots:['chicken','bunny','cat'], prize:60 },
  { id:'mid',   name:'Турнір майстрів', icon:'🥈', bots:['wolf','fox','skeleton'], prize:150 },
  { id:'big',   name:'Великий турнір',  icon:'🥇', bots:['zombie','golem','dragon'], prize:300 },
];

// ---------- Сезонные события ----------
// from/to — 'ММ-ДД' (может переходить через Новый год)
export const EVENTS = [
  { id:'newyear',  name:'Новий рік', icon:'🎄', from:'12-01', to:'01-10', color:'#1d3557',
    text:'Сніговий дракон прилетів! Виконай 10 завдань за свята — і він стане твоїм.',
    goal:10, reward:{ costume:'fdrsnow' }, daily:20 },
  { id:'halloween',name:'Гелловін', icon:'🎃', from:'10-20', to:'11-02', color:'#3c096c',
    text:'Примарний дракон блукає дошками! Виконай 10 завдань — і він твій.',
    goal:10, reward:{ costume:'fdrghost' }, daily:20, pieceSet:'halloween' },
  { id:'easter',   name:'Пошук чарівних яєць', icon:'🥚', from:'03-25', to:'04-25', color:'#52b788',
    text:'Чарівні яйця ховаються в скринях! Знайди 5 яєць — з них вилупиться драконятко-улюбленець.',
    goal:5, eggs:true, reward:{ pet:'babydragon' }, daily:15 },
  { id:'summer',   name:'Літо', icon:'☀️', from:'06-01', to:'08-31', color:'#f77f00',
    text:'Літні канікули! Виконай 15 завдань — отримаєш пляжні окуляри й кавун.',
    goal:15, reward:{ acc:'sunglasses', tool:'watermelon' }, daily:10 },
  { id:'chessday', name:'День шахів — Великий турнір', icon:'♟️', from:'07-17', to:'07-23', color:'#2b2d42',
    text:'20 липня — Міжнародний день шахів! Усі призи в турнірах подвоєні.',
    goal:3, reward:{ diamonds:100 }, daily:20, doubleTournament:true },
  { id:'pirates',  name:'Піратський тиждень', icon:'🏴‍☠️', from:'09-15', to:'09-25', color:'#264653',
    text:'Персональний подарунок від авторів гри: піратський капелюх і папуга-улюбленець! Виконай 5 завдань.',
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
  fish:    { name:'Рибка', icon:'🐟' },
  meat:    { name:'М’ясо', icon:'🍖' },
  leather: { name:'Шкіра', icon:'🟫' },
  saddle:  { name:'Сідло', icon:'🪢' },
};
export const SECRET_PLACES = [
  { id:'lake',    name:'Озеро рибалки', icon:'🎣', kind:'gather', set:['m9','m12'], gives:{ fish:2 },
    text:'Розв’яжи задачі біля озера — і впіймаєш 2 рибки. Приходити можна скільки завгодно разів.' },
  { id:'farm',    name:'Ферма', icon:'🧑‍🌾', kind:'gather', set:['m2','m15'], gives:{ meat:2, leather:1 },
    text:'Допоможи фермеру — він дасть м’ясо й шкіру. Овечки й корівки залишаються цілими й щасливими!' },
  { id:'workshop',name:'Майстерня сідел', icon:'🛠️', kind:'craft',
    text:'Майстер зробить сідло з 3 шматочків шкіри. Із сідлом можна літати на драконі!' },
  { id:'library', name:'Таємна бібліотека', icon:'📚', kind:'tame', set:['m14','m17'], dragon:'fbook', food:{ fish:3 }, pet:'knizhka',
    text:'Серед давніх книжок живе Книжковий дракон — він обожнює рибку. А між полицями ховається сірий котик Книжка…' },
  { id:'underwater', name:'Підводне королівство', icon:'🫧', kind:'tame', set:['m5','m11'], dragon:'fsea', food:{ fish:4 },
    text:'Морський дракон плаває серед коралів. Приборкай його рибкою!' },
  { id:'potions', name:'Лабораторія зілля', icon:'⚗️', kind:'tame', set:['m6','m16'], dragon:'fpotion', food:{ meat:3 },
    text:'Зіллєвий дракон охороняє казани із зіллям. Він любить м’ясо.' },
  { id:'cave',    name:'Печера таємниць', icon:'💎', kind:'tame', set:['m10','m13'], dragon:'fcave', food:{ meat:4 },
    text:'Кришталевий дракон спить у глибині печери. Пригости його м’ясом!' },
  { id:'pirates', name:'Острів піратів', icon:'🏴‍☠️', kind:'tame', bot:'pirateskel', dragon:'fpirate', food:{ fish:2, meat:2 },
    text:'Морські скелети-пірати охороняють свого дракона. Переможи капітана — і приборкай дракона рибкою та м’ясом.' },
  { id:'sky',     name:'Політ на повітряні острови', icon:'☁️', kind:'fly',
    text:'Потрібні сідло й будь-який приборканий дракон. На повітряних островах ще багато таємниць!' },
];
export const PIRATE_BOT = { id:'pirateskel', name:'Капітан морських скелетів', level:3, prize:35, phrase:'Йо-хо-хо! Здавай фігури!',
  story:'Капітан морських скелетів плаває на старому кораблі. Він любить атакувати турами — як гарматами!' };
