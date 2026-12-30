// Уроки, задачи, соперники, путь

// Уроки «собери звёздочки»: одна фигура на пустой доске
export const STAR_LESSONS = {
  rook:   { title:'Тура', piece:'r', tip:'Тура ходить по прямій — угору, униз, ліворуч, праворуч — на скільки завгодно клітинок.',
            ex:[{ from:'a1', stars:['a5','e5','e8'] }, { from:'h8', stars:['h3','c3','c6'] }] },
  bishop: { title:'Слон', piece:'b', tip:'Слон ходить по діагоналі й завжди залишається на клітинках свого кольору.',
            ex:[{ from:'c1', stars:['e3','g5','d8'] }, { from:'f8', stars:['c5','e3','g1'] }] },
  queen:  { title:'Ферзь', piece:'q', tip:'Ферзь — найсильніша фігура: ходить і як тура, і як слон.',
            ex:[{ from:'d1', stars:['d5','h5','e8'] }, { from:'a8', stars:['h1','h6','c6'] }] },
  king:   { title:'Король', piece:'k', tip:'Король ходить на одну клітинку в будь-який бік. Його треба берегти!',
            ex:[{ from:'e1', stars:['e2','f3','g3'] }, { from:'d5', stars:['c6','b6','b5'] }] },
  knight: { title:'Кінь', piece:'n', tip:'Кінь ходить буквою «Г»: дві клітинки прямо й одну вбік. Він уміє перестрибувати!',
            ex:[{ from:'b1', stars:['c3','e4','f6'] }, { from:'g8', stars:['f6','d5','c3'] }] },
  pawn:   { title:'Пішак', piece:'p', tip:'Пішак ходить уперед на одну клітинку, а з першого ходу — можна на дві. Дійде до кінця — стане ферзем!',
            ex:[{ from:'e2', stars:['e4','e6','e8'] }, { from:'a2', stars:['a4','a5','a8'] }] },
};

// Задачи. goal: 'mate' — поставь мат в 1 ход; 'capture:XX' — забери фигуру на клетке XX
export const PUZZLES = {
  cap1: { fen:'4k3/8/8/3q4/8/8/8/3RK3 w - - 0 1', goal:'capture:d5', text:'Ферзь суперника без захисту. Забери його!' },
  cap2: { fen:'4k3/8/8/1b6/8/2N5/8/4K3 w - - 0 1', goal:'capture:b5', text:'Кінь може з’їсти слона. Знайди хід!' },
  cap3: { fen:'r3k3/8/8/8/8/8/8/R3K3 w - - 0 1', goal:'capture:a8', text:'Тура проти тури. З’їж її!' },
  cap4: { fen:'4k3/8/2n5/8/8/5B2/8/4K3 w - - 0 1', goal:'capture:c6', text:'Слон бачить коня по діагоналі. Забери!' },
  m1:  { fen:'6k1/5ppp/8/8/8/8/5PPP/R5K1 w - - 0 1', goal:'mate', text:'Мат на останній лінії! Король замкнений своїми пішаками.' },
  m2:  { fen:'7k/8/5K2/8/8/8/8/6Q1 w - - 0 1', goal:'mate', text:'Ферзь і король разом — постав мат!' },
  m3:  { fen:'r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4', goal:'mate', text:'Дитячий мат! Ферзь і слон б’ють в одну точку.' },
  m4:  { fen:'rnbqkbnr/pppp1ppp/8/4p3/6P1/5P2/PPPPP2P/RNBQKBNR b KQkq - 0 2', goal:'mate', text:'Дурний мат! Ти граєш чорними — мат в 1 хід.' },
  m5:  { fen:'k7/7R/8/8/8/8/8/6RK w - - 0 1', goal:'mate', text:'Дві тури — «драбинка». Постав мат!' },
  m6:  { fen:'6rk/6pp/8/6N1/8/8/8/6K1 w - - 0 1', goal:'mate', text:'Задушений мат: король оточений своїми фігурами. Кінь!' },
  m7:  { fen:'rnbqkbnr/ppppp2p/5p2/6p1/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 3', goal:'mate', text:'Чорні відкрили короля. Мат ферзем!' },
  m8:  { fen:'4k3/R7/4K3/8/8/8/8/8 w - - 0 1', goal:'mate', text:'Король допомагає турі. Мат!' },
  m9:  { fen:'3k4/8/3K4/8/8/8/8/7Q w - - 0 1', goal:'mate', text:'Ферзь здалеку. Знайди мат!' },
  m10: { fen:'r5k1/8/8/8/8/8/5PPP/6K1 b - - 0 1', goal:'mate', text:'Граєш чорними. Мат на першій лінії!' },
  m11: { fen:'7k/R7/1R6/8/8/8/8/7K w - - 0 1', goal:'mate', text:'Дві тури. Одна тримає, друга б’є!' },
  m12: { fen:'k7/2P5/1K6/8/8/8/8/8 w - - 0 1', goal:'mate', text:'Пішак перетворюється — і одразу мат!' },
  m13: { fen:'3r2k1/5ppp/8/8/8/8/5PPP/6K1 b - - 0 1', goal:'mate', text:'Чорні. Тура шукає першу лінію!' },
  m14: { fen:'6k1/6pp/8/8/8/8/1B6/1K4Q1 w - - 0 1', goal:'mate', text:'Слон тримає діагональ, ферзь б’є. Мат!' },
  m15: { fen:'k7/pp6/8/8/8/8/8/K6R w - - 0 1', goal:'mate', text:'Король замкнений пішаками. Знайди мат!' },
  m16: { fen:'6k1/8/8/8/8/5q2/6PP/7K b - - 0 1', goal:'mate', text:'Чорні. Ферзь заходить збоку — мат!' },
  m17: { fen:'3r3k/8/8/8/8/8/PPP5/1K6 b - - 0 1', goal:'mate', text:'Чорні. Білий король сховався за пішаками…' },
  c1:  { fen:'r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5Q2/PPPP1PPP/RNB1K1NR w KQkq - 0 1', goal:'mate', text:'Цирковий трюк: ферзь і слон б’ють в одну точку!' },
  c2:  { fen:'1k6/8/1K6/8/8/8/8/7R w - - 0 1', goal:'mate', text:'Тура летить через усю арену. Мат!' },
  c3:  { fen:'5rk1/5p1p/5PpQ/8/8/8/6PP/6K1 w - - 0 1', goal:'mate', text:'Пішак тримає страховку, ферзь робить сальто. Мат!' },
  c4:  { fen:'7k/5Q2/6K1/8/8/8/8/8 w - - 0 1', goal:'mate', text:'Фокус-покус! Знайди будь-який мат ферзем.' },
  m18: { fen:'6k1/5ppp/8/8/8/1Q6/5PPP/6K1 w - - 0 1', goal:'mate', text:'Ферзь по останній лінії!' },
};

// Соперники-боты (картинка = лицо из пазлов). level — сила движка 1..5, prize — алмазы за победу
export const BOTS = [
  { id:'chicken', name:'Курочка', level:1, prize:2, phrase:'Ко-ко! Я тільки вчуся!',
    story:'Курочка нещодавно знайшла шахівницю у своєму курнику. Вона ходить майже навмання, але дуже любить клювати фігури без захисту. Чудовий перший суперник!' },
  { id:'bunny', name:'Зайчик', level:1, prize:3, phrase:'Стриб-скок, як кінь!',
    story:'Зайчик обожнює коней — вони ж стрибають, як він! Грає весело й швидко, але часто забуває про свого короля.' },
  { id:'cat', name:'Котик', level:2, prize:5, phrase:'Мур-р. Я ловлю все, що погано лежить.',
    story:'Котик лінивий, але уважний. Залишиш фігуру без захисту — він одразу її спіймає, як мишку. Думає на один хід уперед.' },
  { id:'wolf', name:'Вовк', level:2, prize:10, phrase:'Р-р-р! Я полюю зграєю.',
    story:'Вовк грає агресивно: любить нападати всіма фігурами одразу. Захищайся й не лякайся — у вовка бувають дірки в обороні.' },
  { id:'fox', name:'Лисичка', level:3, prize:15, phrase:'Я хитра, стережися пасток!',
    story:'Лисичка — майстриня пасток. Вона думає на два ходи вперед і любить заманити твою фігуру туди, де її з’їдять. Перед кожним ходом перевіряй: а чи не пастка це?' },
  { id:'skeleton', name:'Скелет', level:3, prize:25, phrase:'Мої тури стріляють влучно!',
    story:'Скелет живе в старому підземеллі й тренується з турами. Він чудово бачить відкриті лінії й любить мат на останній горизонталі.' },
  { id:'zombie', name:'Зомбі', level:4, prize:35, phrase:'Мо-о-озок… тобто шахи!',
    story:'Зомбі повільний, але дуже впертий. Він не робить дурних помилок і прораховує всі розміни до кінця. Перемогти його — уже серйозне досягнення.' },
  { id:'golem', name:'Голем', level:4, prize:50, phrase:'Я — кам’яна стіна.',
    story:'Кам’яний Голем століттями охороняв шаховий замок. Його оборону майже неможливо пробити, а сам він б’є важко й точно. Потрібна справжня стратегія!' },
  { id:'dragon', name:'Дракон', level:5, prize:100, boss:true, phrase:'Я — БОС. Зможеш перемогти?',
    story:'Дракон — найсильніший суперник у всьому світі. Він думає на три ходи вперед, бачить усі розміни й ніколи не здається. Хто переможе Дракона, отримає 100 діамантів і звання Чемпіона!' },
  { id:'drice', name:'Крижаний дракон', level:3, prize:30, dragon:true, phrase:'Бр-р-р! Заморожу твої фігури!',
    story:'Крижаний дракон живе на вершині сніжної гори. Він грає спокійно й холодно: повільно стискає твої фігури, поки їм нікуди ходити.' },
  { id:'drwater', name:'Водяний дракон', level:3, prize:30, dragon:true, phrase:'Буль-буль! Я невловимий!',
    story:'Водяний дракон плаває в глибокому озері. Його фігури течуть дошкою, як хвилі, і раптово нападають з усіх боків.' },
  { id:'drfire', name:'Вогняний дракон', level:4, prize:45, dragon:true, phrase:'Ш-ш-ш! Зараз буде спекотно!',
    story:'Вогняний дракон дуже гарячий: любить атакувати з перших ходів і жертвувати фігури заради мату. Тримай короля в безпеці!' },
  { id:'drgold', name:'Золотий дракон', level:4, prize:60, dragon:true, phrase:'Мої скарби не віддам!',
    story:'Золотий дракон охороняє гору скарбів. Кожну свою фігуру він береже, як золоту монету, — його дуже важко впіймати на помилці.' },
  { id:'drgem', name:'Діамантовий дракон', level:5, prize:80, dragon:true, phrase:'Я твердий, як діамант.',
    story:'Діамантовий дракон — найрідкісніший у долині. Він думає на три ходи вперед і виблискує, коли знаходить гарну комбінацію.' },
];

// В режиме «Только животные» монстры-боты становятся животными
export const BOT_ALT = {
  skeleton: { face:'hedgehog', name:'Їжачок', story:'Їжачок колючий і обережний: його фігури завжди захищають одна одну. Він чудово бачить відкриті лінії для тур.' },
  zombie:   { face:'frog', name:'Жабка', story:'Жабка стрибає дошкою швидко й влучно. Вона не робить дурних помилок і прораховує всі розміни до кінця.' },
  golem:    { face:'panda', name:'Панда', story:'Панда спокійна й дуже сильна. Її оборону майже неможливо пробити — потрібна справжня стратегія!' },
  dragon:   { face:'owl', name:'Мудра Сова', story:'Мудра Сова — найсильніший суперник. Вона думає на три ходи вперед і бачить усі пастки. Переможеш її — отримаєш 100 діамантів!' },
};

// Уровни при первом входе: с какого раздела начинать
export const LEVELS = [
  { id:1, icon:'🐣', title:'Я тільки починаю', text:'Покажи, як ходять фігури', startUnit:0 },
  { id:2, icon:'🐰', title:'Трохи знаю', text:'Знаю, як ходять фігури, трохи атаки й дитячий мат', startUnit:1 },
  { id:3, icon:'🦊', title:'Я вмію грати', text:'Граю партії до кінця', startUnit:3 },
  { id:4, icon:'🏆', title:'Дуже добре граю', text:'У мене багато кубків', startUnit:4 },
  { id:5, icon:'🐉', title:'Я геній шахів', text:'Дайте мені найсильнішого суперника!', startUnit:5 },
];

// Путь: разделы и узлы
export const PATH = [
  { title:'Розділ 1', name:'Як ходять фігури', color:'#58cc02', nodes:[
    { id:'s-rook', type:'stars', lesson:'rook' },
    { id:'s-bishop', type:'stars', lesson:'bishop' },
    { id:'s-queen', type:'stars', lesson:'queen' },
    { id:'s-king', type:'stars', lesson:'king' },
    { id:'s-knight', type:'stars', lesson:'knight' },
    { id:'s-pawn', type:'stars', lesson:'pawn' },
    { id:'bot-chicken', type:'bot', bot:'chicken' },
  ]},
  { title:'Розділ 2', name:'Атакуємо!', color:'#1cb0f6', nodes:[
    { id:'p-cap1', type:'puzzles', title:'З’їж фігуру', set:['cap1','cap2'] },
    { id:'p-cap2', type:'puzzles', title:'Ще атаки', set:['cap3','cap4'] },
    { id:'bot-bunny', type:'bot', bot:'bunny' },
  ]},
  { title:'Розділ 3', name:'Перші мати', color:'#ce82ff', nodes:[
    { id:'p-kid', type:'puzzles', title:'Дитячий мат', set:['m3','m4','m7'] },
    { id:'p-m1', type:'puzzles', title:'Мат в 1 хід', set:['m2','m8','m9'] },
    { id:'bot-cat', type:'bot', bot:'cat' },
  ]},
  { title:'Розділ 4', name:'Я вмію грати', color:'#ff9600', nodes:[
    { id:'p-m2', type:'puzzles', title:'Тури', set:['m5','m11','m15'] },
    { id:'bot-wolf', type:'bot', bot:'wolf' },
    { id:'online-1', type:'online', title:'Зіграй із другом' },
    { id:'bot-fox', type:'bot', bot:'fox' },
  ]},
  { title:'Розділ 5', name:'Майстер', color:'#ff4b4b', nodes:[
    { id:'p-m3', type:'puzzles', title:'Остання лінія', set:['m1','m10','m13','m18'] },
    { id:'bot-skeleton', type:'bot', bot:'skeleton' },
    { id:'p-m4', type:'puzzles', title:'Хитрі мати', set:['m6','m12','m14','m16','m17'] },
    { id:'bot-zombie', type:'bot', bot:'zombie' },
    { id:'bot-golem', type:'bot', bot:'golem' },
  ]},
  { title:'Розділ 6', name:'Геній', color:'#2b2d42', nodes:[
    { id:'online-2', type:'online', title:'Переможи друга' },
    { id:'bot-dragon', type:'bot', bot:'dragon' },
  ]},
  { title:'Розділ 7', name:'🎪 Цирк', color:'#ff006e', nodes:[
    { id:'p-circus1', type:'puzzles', title:'Циркові трюки', set:['c1','c4'] },
    { id:'p-circus2', type:'puzzles', title:'Акробатика', set:['c2','c3'] },
    { id:'bot-circus-cat', type:'bot', bot:'cat' },
    { id:'p-circus3', type:'puzzles', title:'Велике шоу', set:['c1','c2','c3','c4'] },
    { id:'online-circus', type:'online', title:'Цирк із другом' },
  ]},
  { title:'Розділ 8', name:'🐉 Долина драконів', color:'#3a0ca3', dragons:true, nodes:[
    { id:'bot-drice', type:'bot', bot:'drice' },
    { id:'bot-drwater', type:'bot', bot:'drwater' },
    { id:'p-dragon1', type:'puzzles', title:'Драконячі загадки', set:['m6','m14','m17'] },
    { id:'bot-drfire', type:'bot', bot:'drfire' },
    { id:'bot-drgold', type:'bot', bot:'drgold' },
    { id:'bot-drgem', type:'bot', bot:'drgem' },
  ]},
  { title:'Особливий розділ', name:'🎄 Новорічний', color:'#1d3557', free:true, icon:'🎁', nodes:[
    { id:'ny-1', type:'puzzles', title:'Подарунки під ялинкою', set:['cap1','cap3'] },
    { id:'ny-2', type:'puzzles', title:'Сніжні мати', set:['m2','m8','m9'] },
    { id:'ny-bot1', type:'bot', bot:'bunny' },
    { id:'ny-3', type:'puzzles', title:'Ялинкові зірки', set:['m12','m5'] },
    { id:'ny-bot2', type:'bot', bot:'drice' },
  ]},
  { title:'Особливий розділ', name:'🎃 Гелловінський', color:'#5a189a', free:true, icon:'🎃', nodes:[
    { id:'hw-1', type:'puzzles', title:'Гарбузові загадки', set:['m6','m15'] },
    { id:'hw-bot1', type:'bot', bot:'skeleton' },
    { id:'hw-2', type:'puzzles', title:'Ніч мату', set:['m10','m13','m16'] },
    { id:'hw-bot2', type:'bot', bot:'zombie' },
  ]},
  { title:'Особливий розділ', name:'✨ Чарівний ліс', color:'#2d6a4f', free:true, icon:'🍄', nodes:[
    { id:'mf-1', type:'puzzles', title:'Стежка фей', set:['f1','f3'] },
    { id:'mf-2', type:'puzzles', title:'Дерева, що говорять', set:['c1','c4'] },
    { id:'mf-bot1', type:'bot', bot:'fox' },
    { id:'mf-3', type:'puzzles', title:'Чарівне озеро', set:['m11','m14'] },
    { id:'mf-bot2', type:'bot', bot:'golem' },
  ]},
  { title:'Особливий розділ', name:'🔮 Зоряна магія', color:'#240046', free:true, icon:'🔮', nodes:[
    { id:'sm-1', type:'puzzles', title:'Сузір’я', set:['f2','f5','f6'] },
    { id:'sm-bot1', type:'bot', bot:'drgem' },
    { id:'sm-2', type:'puzzles', title:'Зорепад', set:['m17','m18','c2','c3'] },
    { id:'sm-bot2', type:'bot', bot:'phoenix' },
  ]},
  { title:'Для дорослого стилю', name:'🏴‍☠️ Піратське море', color:'#14213d', free:true, adult:true, icon:'⚓', nodes:[
    { id:'pr-1', type:'puzzles', title:'Карта скарбів', set:['cap2','cap4','m15'] },
    { id:'pr-2', type:'puzzles', title:'Абордаж', set:['m1','m10','m13'] },
    { id:'pr-bot1', type:'bot', bot:'pirateskel' },
    { id:'pr-3', type:'puzzles', title:'Шторм', set:['m16','m17','f2'] },
    { id:'pr-bot2', type:'bot', bot:'drwater' },
  ]},
  { title:'Для дорослого стилю', name:'🪄 Академія магії', color:'#3c096c', free:true, adult:true, icon:'📜', nodes:[
    { id:'ma-1', type:'puzzles', title:'Перше заклинання', set:['f3','m12'] },
    { id:'ma-2', type:'puzzles', title:'Зіллєваріння', set:['m6','f6','c3'] },
    { id:'ma-bot1', type:'bot', bot:'owlsky' },
    { id:'ma-3', type:'puzzles', title:'Іспит архімага', set:['m14','f5','m18','c1'] },
    { id:'ma-bot2', type:'bot', bot:'phoenix' },
  ]},
];

// Готовые сообщения в партии
export const PHRASES = [
  'Привіт! Удачі! 🍀', 'Як добре ти граєш!', 'Маю для тебе підказку: бережи короля 👑',
  'Підказка: подивися, що можна з’їсти 👀', 'Ого, класний хід!', 'Ой-ой-ой…', 'Хі-хі, пастка!',
  'Здавайся! 😎', 'Дякую за гру! 🤝', 'Давай ще раз!',
];
export const EMOJIS = ['👍','😂','😮','🔥','😎','🤝','💎','❤️','😭','🎉'];
