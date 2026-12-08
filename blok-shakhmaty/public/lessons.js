// Уроки, задачи, соперники, путь

// Уроки «собери звёздочки»: одна фигура на пустой доске
export const STAR_LESSONS = {
  rook:   { title:'Ладья', piece:'r', tip:'Ладья ходит по прямой — вверх, вниз, влево, вправо — на сколько угодно клеток.',
            ex:[{ from:'a1', stars:['a5','e5','e8'] }, { from:'h8', stars:['h3','c3','c6'] }] },
  bishop: { title:'Слон', piece:'b', tip:'Слон ходит по диагонали и всегда остаётся на клетках своего цвета.',
            ex:[{ from:'c1', stars:['e3','g5','d8'] }, { from:'f8', stars:['c5','e3','g1'] }] },
  queen:  { title:'Ферзь', piece:'q', tip:'Ферзь — самая сильная фигура: ходит и как ладья, и как слон.',
            ex:[{ from:'d1', stars:['d5','h5','e8'] }, { from:'a8', stars:['h1','h6','c6'] }] },
  king:   { title:'Король', piece:'k', tip:'Король ходит на одну клетку в любую сторону. Его надо беречь!',
            ex:[{ from:'e1', stars:['e2','f3','g3'] }, { from:'d5', stars:['c6','b6','b5'] }] },
  knight: { title:'Конь', piece:'n', tip:'Конь ходит буквой «Г»: две клетки прямо и одну в сторону. Он умеет перепрыгивать!',
            ex:[{ from:'b1', stars:['c3','e4','f6'] }, { from:'g8', stars:['f6','d5','c3'] }] },
  pawn:   { title:'Пешка', piece:'p', tip:'Пешка ходит вперёд на одну клетку, а с первого хода — можно на две. Дойдёт до конца — станет ферзём!',
            ex:[{ from:'e2', stars:['e4','e6','e8'] }, { from:'a2', stars:['a4','a5','a8'] }] },
};

// Задачи. goal: 'mate' — поставь мат в 1 ход; 'capture:XX' — забери фигуру на клетке XX
export const PUZZLES = {
  cap1: { fen:'4k3/8/8/3q4/8/8/8/3RK3 w - - 0 1', goal:'capture:d5', text:'Ферзь соперника без защиты. Забери его!' },
  cap2: { fen:'4k3/8/8/1b6/8/2N5/8/4K3 w - - 0 1', goal:'capture:b5', text:'Конь может съесть слона. Найди ход!' },
  cap3: { fen:'r3k3/8/8/8/8/8/8/R3K3 w - - 0 1', goal:'capture:a8', text:'Ладья против ладьи. Съешь её!' },
  cap4: { fen:'4k3/8/2n5/8/8/5B2/8/4K3 w - - 0 1', goal:'capture:c6', text:'Слон видит коня по диагонали. Забери!' },
  m1:  { fen:'6k1/5ppp/8/8/8/8/5PPP/R5K1 w - - 0 1', goal:'mate', text:'Мат по последней линии! Король заперт своими пешками.' },
  m2:  { fen:'7k/8/5K2/8/8/8/8/6Q1 w - - 0 1', goal:'mate', text:'Ферзь и король вместе — поставь мат!' },
  m3:  { fen:'r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4', goal:'mate', text:'Детский мат! Ферзь и слон бьют в одну точку.' },
  m4:  { fen:'rnbqkbnr/pppp1ppp/8/4p3/6P1/5P2/PPPPP2P/RNBQKBNR b KQkq - 0 2', goal:'mate', text:'Дурацкий мат! Ты играешь чёрными — мат в 1 ход.' },
  m5:  { fen:'k7/7R/8/8/8/8/8/6RK w - - 0 1', goal:'mate', text:'Две ладьи — «лесенка». Поставь мат!' },
  m6:  { fen:'6rk/6pp/8/6N1/8/8/8/6K1 w - - 0 1', goal:'mate', text:'Спёртый мат: король окружён своими фигурами. Конь!' },
  m7:  { fen:'rnbqkbnr/ppppp2p/5p2/6p1/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 3', goal:'mate', text:'Чёрные открыли короля. Мат ферзём!' },
  m8:  { fen:'4k3/R7/4K3/8/8/8/8/8 w - - 0 1', goal:'mate', text:'Король помогает ладье. Мат!' },
  m9:  { fen:'3k4/8/3K4/8/8/8/8/7Q w - - 0 1', goal:'mate', text:'Ферзь издалека. Найди мат!' },
  m10: { fen:'r5k1/8/8/8/8/8/5PPP/6K1 b - - 0 1', goal:'mate', text:'Играешь чёрными. Мат по первой линии!' },
  m11: { fen:'7k/R7/1R6/8/8/8/8/7K w - - 0 1', goal:'mate', text:'Две ладьи. Одна держит, вторая бьёт!' },
  m12: { fen:'k7/2P5/1K6/8/8/8/8/8 w - - 0 1', goal:'mate', text:'Пешка превращается — и сразу мат!' },
  m13: { fen:'3r2k1/5ppp/8/8/8/8/5PPP/6K1 b - - 0 1', goal:'mate', text:'Чёрные. Ладья ищет первую линию!' },
  m14: { fen:'6k1/6pp/8/8/8/8/1B6/1K4Q1 w - - 0 1', goal:'mate', text:'Слон держит диагональ, ферзь бьёт. Мат!' },
  m15: { fen:'k7/pp6/8/8/8/8/8/K6R w - - 0 1', goal:'mate', text:'Король заперт пешками. Найди мат!' },
  m16: { fen:'6k1/8/8/8/8/5q2/6PP/7K b - - 0 1', goal:'mate', text:'Чёрные. Ферзь заходит сбоку — мат!' },
  m17: { fen:'3r3k/8/8/8/8/8/PPP5/1K6 b - - 0 1', goal:'mate', text:'Чёрные. Белый король спрятался за пешками…' },
  c1:  { fen:'r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5Q2/PPPP1PPP/RNB1K1NR w KQkq - 0 1', goal:'mate', text:'Цирковой трюк: ферзь и слон бьют в одну точку!' },
  c2:  { fen:'1k6/8/1K6/8/8/8/8/7R w - - 0 1', goal:'mate', text:'Ладья летит через всю арену. Мат!' },
  c3:  { fen:'5rk1/5p1p/5PpQ/8/8/8/6PP/6K1 w - - 0 1', goal:'mate', text:'Пешка держит страховку, ферзь делает сальто. Мат!' },
  c4:  { fen:'7k/5Q2/6K1/8/8/8/8/8 w - - 0 1', goal:'mate', text:'Фокус-покус! Найди любой мат ферзём.' },
  m18: { fen:'6k1/5ppp/8/8/8/1Q6/5PPP/6K1 w - - 0 1', goal:'mate', text:'Ферзь по последней линии!' },
};

// Соперники-боты (картинка = лицо из пазлов). level — сила движка 1..5, prize — алмазы за победу
export const BOTS = [
  { id:'chicken', name:'Курочка', level:1, prize:2, phrase:'Ко-ко! Я только учусь!',
    story:'Курочка недавно нашла шахматную доску у себя в курятнике. Она ходит почти наугад, но очень любит клевать фигуры, которые стоят без защиты. Отличный первый соперник!' },
  { id:'bunny', name:'Зайчик', level:1, prize:3, phrase:'Прыг-скок, как конь!',
    story:'Зайчик обожает коней — ведь они прыгают, как он! Играет весело и быстро, но часто забывает про своего короля.' },
  { id:'cat', name:'Котик', level:2, prize:5, phrase:'Мур-р. Я ловлю всё, что плохо лежит.',
    story:'Котик ленивый, но внимательный. Если оставишь фигуру без защиты — он тут же её поймает, как мышку. Думает на один ход вперёд.' },
  { id:'wolf', name:'Волк', level:2, prize:10, phrase:'Р-р-р! Я охочусь стаей.',
    story:'Волк играет агрессивно: любит нападать всеми фигурами сразу. Защищайся и не пугайся — у волка бывают дыры в обороне.' },
  { id:'fox', name:'Лисичка', level:3, prize:15, phrase:'Я хитрая, берегись ловушек!',
    story:'Лисичка — мастер ловушек. Она думает на два хода вперёд и любит заманить твою фигуру туда, где её съедят. Перед каждым ходом проверяй: а не ловушка ли это?' },
  { id:'skeleton', name:'Скелет', level:3, prize:25, phrase:'Мои ладьи стреляют метко!',
    story:'Скелет живёт в старом подземелье и тренируется с ладьями. Он отлично видит открытые линии и любит мат по последней горизонтали.' },
  { id:'zombie', name:'Зомби', level:4, prize:35, phrase:'Мо-о-озги… то есть шахматы!',
    story:'Зомби медленный, но очень упорный. Он не делает глупых ошибок и считает все размены до конца. Победить его — уже серьёзное достижение.' },
  { id:'golem', name:'Голем', level:4, prize:50, phrase:'Я — каменная стена.',
    story:'Каменный Голем веками охранял шахматный замок. Его оборону почти невозможно пробить, а сам он бьёт тяжело и точно. Нужна настоящая стратегия!' },
  { id:'dragon', name:'Дракон', level:5, prize:100, boss:true, phrase:'Я — БОСС. Сможешь победить?',
    story:'Дракон — самый сильный соперник во всём мире. Он думает на три хода вперёд, видит все размены и никогда не сдаётся. Тот, кто победит Дракона, получит 100 алмазов и звание Чемпиона!' },
  { id:'drice', name:'Ледяной дракон', level:3, prize:30, dragon:true, phrase:'Бр-р-р! Заморожу твоих фигур!',
    story:'Ледяной дракон живёт на вершине снежной горы. Он играет спокойно и холодно: медленно сжимает твои фигуры, пока им некуда ходить.' },
  { id:'drwater', name:'Водный дракон', level:3, prize:30, dragon:true, phrase:'Буль-буль! Я неуловимый!',
    story:'Водный дракон плавает в глубоком озере. Его фигуры текут по доске, как волны, и внезапно нападают со всех сторон.' },
  { id:'drfire', name:'Огненный дракон', level:4, prize:45, dragon:true, phrase:'Ш-ш-ш! Сейчас будет жарко!',
    story:'Огненный дракон очень горячий: он любит атаковать с первых ходов и жертвовать фигуры ради мата. Держи короля в безопасности!' },
  { id:'drgold', name:'Золотой дракон', level:4, prize:60, dragon:true, phrase:'Мои сокровища не отдам!',
    story:'Золотой дракон охраняет гору сокровищ. Каждую свою фигуру он бережёт, как золотую монету, — его очень трудно поймать на ошибке.' },
  { id:'drgem', name:'Алмазный дракон', level:5, prize:80, dragon:true, phrase:'Я твёрдый, как алмаз.',
    story:'Алмазный дракон — самый редкий в долине. Он думает на три хода вперёд и сверкает, когда находит красивую комбинацию.' },
];

// В режиме «Только животные» монстры-боты становятся животными
export const BOT_ALT = {
  skeleton: { face:'hedgehog', name:'Ёжик', story:'Ёжик колючий и осторожный: его фигуры всегда защищают друг друга. Он отлично видит открытые линии для ладей.' },
  zombie:   { face:'frog', name:'Лягушка', story:'Лягушка прыгает по доске быстро и метко. Она не делает глупых ошибок и считает все размены до конца.' },
  golem:    { face:'panda', name:'Панда', story:'Панда спокойная и очень сильная. Её оборону почти невозможно пробить — нужна настоящая стратегия!' },
  dragon:   { face:'owl', name:'Мудрая Сова', story:'Мудрая Сова — самый сильный соперник. Она думает на три хода вперёд и видит все ловушки. Победишь её — получишь 100 алмазов!' },
};

// Уровни при первом входе: с какого раздела начинать
export const LEVELS = [
  { id:1, icon:'🐣', title:'Я только начинаю', text:'Покажи, как ходят фигуры', startUnit:0 },
  { id:2, icon:'🐰', title:'Немного знаю', text:'Знаю, как ходят фигуры, немного атаки и детский мат', startUnit:1 },
  { id:3, icon:'🦊', title:'Я умею играть', text:'Играю партии до конца', startUnit:3 },
  { id:4, icon:'🏆', title:'Очень хорошо играю', text:'У меня много кубков', startUnit:4 },
  { id:5, icon:'🐉', title:'Я гений шахмат', text:'Дайте мне самого сильного соперника!', startUnit:5 },
];

// Путь: разделы и узлы
export const PATH = [
  { title:'Раздел 1', name:'Как ходят фигуры', color:'#58cc02', nodes:[
    { id:'s-rook', type:'stars', lesson:'rook' },
    { id:'s-bishop', type:'stars', lesson:'bishop' },
    { id:'s-queen', type:'stars', lesson:'queen' },
    { id:'s-king', type:'stars', lesson:'king' },
    { id:'s-knight', type:'stars', lesson:'knight' },
    { id:'s-pawn', type:'stars', lesson:'pawn' },
    { id:'bot-chicken', type:'bot', bot:'chicken' },
  ]},
  { title:'Раздел 2', name:'Атакуем!', color:'#1cb0f6', nodes:[
    { id:'p-cap1', type:'puzzles', title:'Съешь фигуру', set:['cap1','cap2'] },
    { id:'p-cap2', type:'puzzles', title:'Ещё атаки', set:['cap3','cap4'] },
    { id:'bot-bunny', type:'bot', bot:'bunny' },
  ]},
  { title:'Раздел 3', name:'Первые маты', color:'#ce82ff', nodes:[
    { id:'p-kid', type:'puzzles', title:'Детский мат', set:['m3','m4','m7'] },
    { id:'p-m1', type:'puzzles', title:'Мат в 1 ход', set:['m2','m8','m9'] },
    { id:'bot-cat', type:'bot', bot:'cat' },
  ]},
  { title:'Раздел 4', name:'Я умею играть', color:'#ff9600', nodes:[
    { id:'p-m2', type:'puzzles', title:'Ладьи', set:['m5','m11','m15'] },
    { id:'bot-wolf', type:'bot', bot:'wolf' },
    { id:'online-1', type:'online', title:'Сыграй с другом' },
    { id:'bot-fox', type:'bot', bot:'fox' },
  ]},
  { title:'Раздел 5', name:'Мастер', color:'#ff4b4b', nodes:[
    { id:'p-m3', type:'puzzles', title:'Последняя линия', set:['m1','m10','m13','m18'] },
    { id:'bot-skeleton', type:'bot', bot:'skeleton' },
    { id:'p-m4', type:'puzzles', title:'Хитрые маты', set:['m6','m12','m14','m16','m17'] },
    { id:'bot-zombie', type:'bot', bot:'zombie' },
    { id:'bot-golem', type:'bot', bot:'golem' },
  ]},
  { title:'Раздел 6', name:'Гений', color:'#2b2d42', nodes:[
    { id:'online-2', type:'online', title:'Победи друга' },
    { id:'bot-dragon', type:'bot', bot:'dragon' },
  ]},
  { title:'Раздел 7', name:'🎪 Цирк', color:'#ff006e', nodes:[
    { id:'p-circus1', type:'puzzles', title:'Цирковые трюки', set:['c1','c4'] },
    { id:'p-circus2', type:'puzzles', title:'Акробатика', set:['c2','c3'] },
    { id:'bot-circus-cat', type:'bot', bot:'cat' },
    { id:'p-circus3', type:'puzzles', title:'Большое шоу', set:['c1','c2','c3','c4'] },
    { id:'online-circus', type:'online', title:'Цирк с другом' },
  ]},
  { title:'Раздел 8', name:'🐉 Долина драконов', color:'#3a0ca3', dragons:true, nodes:[
    { id:'bot-drice', type:'bot', bot:'drice' },
    { id:'bot-drwater', type:'bot', bot:'drwater' },
    { id:'p-dragon1', type:'puzzles', title:'Драконьи загадки', set:['m6','m14','m17'] },
    { id:'bot-drfire', type:'bot', bot:'drfire' },
    { id:'bot-drgold', type:'bot', bot:'drgold' },
    { id:'bot-drgem', type:'bot', bot:'drgem' },
  ]},
  { title:'Особый раздел', name:'🎄 Новогодний', color:'#1d3557', free:true, icon:'🎁', nodes:[
    { id:'ny-1', type:'puzzles', title:'Подарки под ёлкой', set:['cap1','cap3'] },
    { id:'ny-2', type:'puzzles', title:'Снежные маты', set:['m2','m8','m9'] },
    { id:'ny-bot1', type:'bot', bot:'bunny' },
    { id:'ny-3', type:'puzzles', title:'Ёлочные звёзды', set:['m12','m5'] },
    { id:'ny-bot2', type:'bot', bot:'drice' },
  ]},
  { title:'Особый раздел', name:'🎃 Хэллоуинский', color:'#5a189a', free:true, icon:'🎃', nodes:[
    { id:'hw-1', type:'puzzles', title:'Тыквенные загадки', set:['m6','m15'] },
    { id:'hw-bot1', type:'bot', bot:'skeleton' },
    { id:'hw-2', type:'puzzles', title:'Ночь мата', set:['m10','m13','m16'] },
    { id:'hw-bot2', type:'bot', bot:'zombie' },
  ]},
  { title:'Особый раздел', name:'✨ Волшебный лес', color:'#2d6a4f', free:true, icon:'🍄', nodes:[
    { id:'mf-1', type:'puzzles', title:'Тропа фей', set:['f1','f3'] },
    { id:'mf-2', type:'puzzles', title:'Говорящие деревья', set:['c1','c4'] },
    { id:'mf-bot1', type:'bot', bot:'fox' },
    { id:'mf-3', type:'puzzles', title:'Волшебное озеро', set:['m11','m14'] },
    { id:'mf-bot2', type:'bot', bot:'golem' },
  ]},
  { title:'Особый раздел', name:'🔮 Звёздная магия', color:'#240046', free:true, icon:'🔮', nodes:[
    { id:'sm-1', type:'puzzles', title:'Созвездия', set:['f2','f5','f6'] },
    { id:'sm-bot1', type:'bot', bot:'drgem' },
    { id:'sm-2', type:'puzzles', title:'Звездопад', set:['m17','m18','c2','c3'] },
    { id:'sm-bot2', type:'bot', bot:'phoenix' },
  ]},
  { title:'Для взрослого стиля', name:'🏴‍☠️ Пиратское море', color:'#14213d', free:true, adult:true, icon:'⚓', nodes:[
    { id:'pr-1', type:'puzzles', title:'Карта сокровищ', set:['cap2','cap4','m15'] },
    { id:'pr-2', type:'puzzles', title:'Абордаж', set:['m1','m10','m13'] },
    { id:'pr-bot1', type:'bot', bot:'pirateskel' },
    { id:'pr-3', type:'puzzles', title:'Шторм', set:['m16','m17','f2'] },
    { id:'pr-bot2', type:'bot', bot:'drwater' },
  ]},
  { title:'Для взрослого стиля', name:'🪄 Академия магии', color:'#3c096c', free:true, adult:true, icon:'📜', nodes:[
    { id:'ma-1', type:'puzzles', title:'Первое заклинание', set:['f3','m12'] },
    { id:'ma-2', type:'puzzles', title:'Зельеварение', set:['m6','f6','c3'] },
    { id:'ma-bot1', type:'bot', bot:'owlsky' },
    { id:'ma-3', type:'puzzles', title:'Экзамен архимага', set:['m14','f5','m18','c1'] },
    { id:'ma-bot2', type:'bot', bot:'phoenix' },
  ]},
];

// Готовые сообщения в партии
export const PHRASES = [
  'Привет! Удачи! 🍀', 'Как хорошо ты играешь!', 'У меня для тебя подсказка: береги короля 👑',
  'Подсказка: посмотри, что можно съесть 👀', 'Ого, классный ход!', 'Ой-ой-ой…', 'Хи-хи, ловушка!',
  'Сдавайся! 😎', 'Спасибо за игру! 🤝', 'Давай ещё раз!',
];
export const EMOJIS = ['👍','😂','😮','🔥','😎','🤝','💎','❤️','😭','🎉'];
