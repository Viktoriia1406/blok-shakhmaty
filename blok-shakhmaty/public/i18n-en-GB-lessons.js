// Уроки, задачи, соперники, путь

// Уроки «собери звёздочки»: одна фигура на пустой доске
export const STAR_LESSONS = {
  rook:   { title:'Rook', piece:'r', tip:'The rook moves in straight lines — up, down, left, right — as many squares as it likes.',
            ex:[{ from:'a1', stars:['a5','e5','e8'] }, { from:'h8', stars:['h3','c3','c6'] }] },
  bishop: { title:'Bishop', piece:'b', tip:'The bishop moves diagonally and always stays on squares of its colour.',
            ex:[{ from:'c1', stars:['e3','g5','d8'] }, { from:'f8', stars:['c5','e3','g1'] }] },
  queen:  { title:'Queen', piece:'q', tip:'The queen is the strongest piece: she moves like a rook and like a bishop.',
            ex:[{ from:'d1', stars:['d5','h5','e8'] }, { from:'a8', stars:['h1','h6','c6'] }] },
  king:   { title:'King', piece:'k', tip:'The king moves one square in any direction. Keep him safe!',
            ex:[{ from:'e1', stars:['e2','f3','g3'] }, { from:'d5', stars:['c6','b6','b5'] }] },
  knight: { title:'Knight', piece:'n', tip:'The knight moves in an “L”: two squares straight and one to the side. It can jump over pieces!',
            ex:[{ from:'b1', stars:['c3','e4','f6'] }, { from:'g8', stars:['f6','d5','c3'] }] },
  pawn:   { title:'Pawn', piece:'p', tip:'The pawn moves forward one square, or two on its first move. If it reaches the end, it becomes a queen!',
            ex:[{ from:'e2', stars:['e4','e6','e8'] }, { from:'a2', stars:['a4','a5','a8'] }] },
};

// Задачи. goal: 'mate' — поставь мат в 1 ход; 'capture:XX' — забери фигуру на клетке XX
export const PUZZLES = {
  cap1: { fen:'4k3/8/8/3q4/8/8/8/3RK3 w - - 0 1', goal:'capture:d5', text:'The opponent’s queen is unprotected. Take it!' },
  cap2: { fen:'4k3/8/8/1b6/8/2N5/8/4K3 w - - 0 1', goal:'capture:b5', text:'The knight can capture the bishop. Find the move!' },
  cap3: { fen:'r3k3/8/8/8/8/8/8/R3K3 w - - 0 1', goal:'capture:a8', text:'Rook against rook. Capture it!' },
  cap4: { fen:'4k3/8/2n5/8/8/5B2/8/4K3 w - - 0 1', goal:'capture:c6', text:'The bishop sees the knight on the diagonal. Take it!' },
  m1:  { fen:'6k1/5ppp/8/8/8/8/5PPP/R5K1 w - - 0 1', goal:'mate', text:'Back-rank mate! The king is trapped by its own pawns.' },
  m2:  { fen:'7k/8/5K2/8/8/8/8/6Q1 w - - 0 1', goal:'mate', text:'Queen and king together — deliver mate!' },
  m3:  { fen:'r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4', goal:'mate', text:'Scholar’s mate! Queen and bishop hit the same square.' },
  m4:  { fen:'rnbqkbnr/pppp1ppp/8/4p3/6P1/5P2/PPPPP2P/RNBQKBNR b KQkq - 0 2', goal:'mate', text:'Fool’s mate! You’re playing black — mate in 1.' },
  m5:  { fen:'k7/7R/8/8/8/8/8/6RK w - - 0 1', goal:'mate', text:'Two rooks — the “ladder”. Deliver mate!' },
  m6:  { fen:'6rk/6pp/8/6N1/8/8/8/6K1 w - - 0 1', goal:'mate', text:'Smothered mate: the king is surrounded by its own pieces. Knight!' },
  m7:  { fen:'rnbqkbnr/ppppp2p/5p2/6p1/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 3', goal:'mate', text:'Black has opened up their king. Mate with the queen!' },
  m8:  { fen:'4k3/R7/4K3/8/8/8/8/8 w - - 0 1', goal:'mate', text:'The king helps the rook. Mate!' },
  m9:  { fen:'3k4/8/3K4/8/8/8/8/7Q w - - 0 1', goal:'mate', text:'Queen from afar. Find the mate!' },
  m10: { fen:'r5k1/8/8/8/8/8/5PPP/6K1 b - - 0 1', goal:'mate', text:'You’re playing black. Mate on the first rank!' },
  m11: { fen:'7k/R7/1R6/8/8/8/8/7K w - - 0 1', goal:'mate', text:'Two rooks. One holds, the other strikes!' },
  m12: { fen:'k7/2P5/1K6/8/8/8/8/8 w - - 0 1', goal:'mate', text:'The pawn promotes — and it’s mate at once!' },
  m13: { fen:'3r2k1/5ppp/8/8/8/8/5PPP/6K1 b - - 0 1', goal:'mate', text:'Black. The rook is looking for the first rank!' },
  m14: { fen:'6k1/6pp/8/8/8/8/1B6/1K4Q1 w - - 0 1', goal:'mate', text:'The bishop holds the diagonal, the queen strikes. Mate!' },
  m15: { fen:'k7/pp6/8/8/8/8/8/K6R w - - 0 1', goal:'mate', text:'The king is trapped by pawns. Find the mate!' },
  m16: { fen:'6k1/8/8/8/8/5q2/6PP/7K b - - 0 1', goal:'mate', text:'Black. The queen comes in from the side — mate!' },
  m17: { fen:'3r3k/8/8/8/8/8/PPP5/1K6 b - - 0 1', goal:'mate', text:'Black. The white king is hiding behind his pawns…' },
  c1:  { fen:'r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5Q2/PPPP1PPP/RNB1K1NR w KQkq - 0 1', goal:'mate', text:'Circus trick: queen and bishop hit the same square!' },
  c2:  { fen:'1k6/8/1K6/8/8/8/8/7R w - - 0 1', goal:'mate', text:'The rook flies across the whole arena. Mate!' },
  c3:  { fen:'5rk1/5p1p/5PpQ/8/8/8/6PP/6K1 w - - 0 1', goal:'mate', text:'The pawn holds the safety line, the queen does a somersault. Mate!' },
  c4:  { fen:'7k/5Q2/6K1/8/8/8/8/8 w - - 0 1', goal:'mate', text:'Hocus-pocus! Find any mate with the queen.' },
  m18: { fen:'6k1/5ppp/8/8/8/1Q6/5PPP/6K1 w - - 0 1', goal:'mate', text:'Queen along the back rank!' },
};

// Соперники-боты (картинка = лицо из пазлов). level — сила движка 1..5, prize — алмазы за победу
export const BOTS = [
  { id:'chicken', name:'Hen', level:1, prize:2, phrase:'Cluck-cluck! I’m still learning!',
    story:'The Hen recently found a chessboard in her henhouse. She moves almost at random but loves pecking at unprotected pieces. A great first opponent!' },
  { id:'bunny', name:'Bunny', level:1, prize:3, phrase:'Hop-hop, like a knight!',
    story:'The Bunny adores knights — they jump just like him! He plays fast and cheerfully but often forgets about his king.' },
  { id:'cat', name:'Kitty', level:2, prize:5, phrase:'Purr. I catch anything left lying around.',
    story:'Kitty is lazy but watchful. Leave a piece unprotected and he’ll pounce on it like a mouse. He thinks one move ahead.' },
  { id:'wolf', name:'Wolf', level:2, prize:10, phrase:'Grrr! I hunt in a pack.',
    story:'The Wolf plays aggressively and loves attacking with all his pieces at once. Defend and don’t panic — the wolf leaves holes in his defence.' },
  { id:'fox', name:'Little Fox', level:3, prize:15, phrase:'I’m sly — watch out for traps!',
    story:'Little Fox is a master of traps. She thinks two moves ahead and loves luring your pieces where they’ll be captured. Before each move, check: is it a trap?' },
  { id:'skeleton', name:'Skeleton', level:3, prize:25, phrase:'My rooks are sharpshooters!',
    story:'The Skeleton lives in an old dungeon and trains with his rooks. He spots open files and loves back-rank mates.' },
  { id:'zombie', name:'Zombie', level:4, prize:35, phrase:'Brai-i-ins… I mean, chess!',
    story:'The Zombie is slow but very persistent. He makes no silly mistakes and calculates every exchange to the end. Beating him is a real achievement.' },
  { id:'golem', name:'Golem', level:4, prize:50, phrase:'I am a stone wall.',
    story:'The Stone Golem has guarded the chess castle for centuries. His defence is almost impossible to break, and he strikes hard and accurately. You’ll need real strategy!' },
  { id:'dragon', name:'Dragon', level:5, prize:100, boss:true, phrase:'I’m the BOSS. Can you beat me?',
    story:'The Dragon is the strongest opponent in the whole world. He thinks three moves ahead, sees every exchange and never gives up. Whoever beats the Dragon gets 100 diamonds and the title of Champion!' },
  { id:'drice', name:'Ice Dragon', level:3, prize:30, dragon:true, phrase:'Brrr! I’ll freeze your pieces!',
    story:'The Ice Dragon lives on top of a snowy mountain. He plays calmly and coolly, slowly squeezing your pieces until they have nowhere to go.' },
  { id:'drwater', name:'Water Dragon', level:3, prize:30, dragon:true, phrase:'Blub-blub! You can’t catch me!',
    story:'The Water Dragon swims in a deep lake. His pieces flow across the board like waves and suddenly attack from all sides.' },
  { id:'drfire', name:'Fire Dragon', level:4, prize:45, dragon:true, phrase:'Hsss! Things are about to heat up!',
    story:'The Fire Dragon is hot-headed: he loves attacking from the first moves and sacrificing pieces for mate. Keep your king safe!' },
  { id:'drgold', name:'Golden Dragon', level:4, prize:60, dragon:true, phrase:'I won’t give up my treasure!',
    story:'The Golden Dragon guards a mountain of treasure. He protects every piece like a gold coin — he’s very hard to catch making a mistake.' },
  { id:'drgem', name:'Diamond Dragon', level:5, prize:80, dragon:true, phrase:'I’m as hard as diamond.',
    story:'The Diamond Dragon is the rarest in the valley. He thinks three moves ahead and sparkles when he finds a beautiful combination.' },
];

// В режиме «Только животные» монстры-боты становятся животными
export const BOT_ALT = {
  skeleton: { face:'hedgehog', name:'Hedgehog', story:'The Hedgehog is prickly and careful: his pieces always protect each other. He spots open files for his rooks.' },
  zombie:   { face:'frog', name:'Frog', story:'The Frog hops across the board fast and accurately. She makes no silly mistakes and calculates every exchange to the end.' },
  golem:    { face:'panda', name:'Panda', story:'The Panda is calm and very strong. Her defence is almost impossible to break — you’ll need real strategy!' },
  dragon:   { face:'owl', name:'Wise Owl', story:'The Wise Owl is the strongest opponent. She thinks three moves ahead and sees every trap. Beat her and you’ll get 100 diamonds!' },
};

// Уровни при первом входе: с какого раздела начинать
export const LEVELS = [
  { id:1, icon:'🐣', title:'I’m just starting', text:'Show me how the pieces move', startUnit:0 },
  { id:2, icon:'🐰', title:'I know a bit', text:'I know how the pieces move, some attacks and Scholar’s mate', startUnit:1 },
  { id:3, icon:'🦊', title:'I can play', text:'I play games to the end', startUnit:3 },
  { id:4, icon:'🏆', title:'I play very well', text:'I have lots of trophies', startUnit:4 },
  { id:5, icon:'🐉', title:'I’m a chess genius', text:'Give me the strongest opponent!', startUnit:5 },
];

// Путь: разделы и узлы
export const PATH = [
  { title:'Section 1', name:'How the pieces move', color:'#58cc02', nodes:[
    { id:'s-rook', type:'stars', lesson:'rook' },
    { id:'s-bishop', type:'stars', lesson:'bishop' },
    { id:'s-queen', type:'stars', lesson:'queen' },
    { id:'s-king', type:'stars', lesson:'king' },
    { id:'s-knight', type:'stars', lesson:'knight' },
    { id:'s-pawn', type:'stars', lesson:'pawn' },
    { id:'bot-chicken', type:'bot', bot:'chicken' },
  ]},
  { title:'Section 2', name:'Attack!', color:'#1cb0f6', nodes:[
    { id:'p-cap1', type:'puzzles', title:'Capture a piece', set:['cap1','cap2'] },
    { id:'p-cap2', type:'puzzles', title:'More attacks', set:['cap3','cap4'] },
    { id:'bot-bunny', type:'bot', bot:'bunny' },
  ]},
  { title:'Section 3', name:'First checkmates', color:'#ce82ff', nodes:[
    { id:'p-kid', type:'puzzles', title:'Scholar’s mate', set:['m3','m4','m7'] },
    { id:'p-m1', type:'puzzles', title:'Mate in 1', set:['m2','m8','m9'] },
    { id:'bot-cat', type:'bot', bot:'cat' },
  ]},
  { title:'Section 4', name:'I can play', color:'#ff9600', nodes:[
    { id:'p-m2', type:'puzzles', title:'Rooks', set:['m5','m11','m15'] },
    { id:'bot-wolf', type:'bot', bot:'wolf' },
    { id:'online-1', type:'online', title:'Play a friend' },
    { id:'bot-fox', type:'bot', bot:'fox' },
  ]},
  { title:'Section 5', name:'Master', color:'#ff4b4b', nodes:[
    { id:'p-m3', type:'puzzles', title:'Back rank', set:['m1','m10','m13','m18'] },
    { id:'bot-skeleton', type:'bot', bot:'skeleton' },
    { id:'p-m4', type:'puzzles', title:'Tricky mates', set:['m6','m12','m14','m16','m17'] },
    { id:'bot-zombie', type:'bot', bot:'zombie' },
    { id:'bot-golem', type:'bot', bot:'golem' },
  ]},
  { title:'Section 6', name:'Genius', color:'#2b2d42', nodes:[
    { id:'online-2', type:'online', title:'Beat a friend' },
    { id:'bot-dragon', type:'bot', bot:'dragon' },
  ]},
  { title:'Section 7', name:'🎪 Circus', color:'#ff006e', nodes:[
    { id:'p-circus1', type:'puzzles', title:'Circus tricks', set:['c1','c4'] },
    { id:'p-circus2', type:'puzzles', title:'Acrobatics', set:['c2','c3'] },
    { id:'bot-circus-cat', type:'bot', bot:'cat' },
    { id:'p-circus3', type:'puzzles', title:'The big show', set:['c1','c2','c3','c4'] },
    { id:'online-circus', type:'online', title:'Circus with a friend' },
  ]},
  { title:'Section 8', name:'🐉 Dragon Valley', color:'#3a0ca3', dragons:true, nodes:[
    { id:'bot-drice', type:'bot', bot:'drice' },
    { id:'bot-drwater', type:'bot', bot:'drwater' },
    { id:'p-dragon1', type:'puzzles', title:'Dragon riddles', set:['m6','m14','m17'] },
    { id:'bot-drfire', type:'bot', bot:'drfire' },
    { id:'bot-drgold', type:'bot', bot:'drgold' },
    { id:'bot-drgem', type:'bot', bot:'drgem' },
  ]},
  { title:'Special section', name:'🎄 New Year', color:'#1d3557', free:true, icon:'🎁', nodes:[
    { id:'ny-1', type:'puzzles', title:'Gifts under the tree', set:['cap1','cap3'] },
    { id:'ny-2', type:'puzzles', title:'Snowy mates', set:['m2','m8','m9'] },
    { id:'ny-bot1', type:'bot', bot:'bunny' },
    { id:'ny-3', type:'puzzles', title:'Tree stars', set:['m12','m5'] },
    { id:'ny-bot2', type:'bot', bot:'drice' },
  ]},
  { title:'Special section', name:'🎃 Halloween', color:'#5a189a', free:true, icon:'🎃', nodes:[
    { id:'hw-1', type:'puzzles', title:'Pumpkin riddles', set:['m6','m15'] },
    { id:'hw-bot1', type:'bot', bot:'skeleton' },
    { id:'hw-2', type:'puzzles', title:'Checkmate night', set:['m10','m13','m16'] },
    { id:'hw-bot2', type:'bot', bot:'zombie' },
  ]},
  { title:'Special section', name:'✨ Enchanted Forest', color:'#2d6a4f', free:true, icon:'🍄', nodes:[
    { id:'mf-1', type:'puzzles', title:'Fairy trail', set:['f1','f3'] },
    { id:'mf-2', type:'puzzles', title:'Talking trees', set:['c1','c4'] },
    { id:'mf-bot1', type:'bot', bot:'fox' },
    { id:'mf-3', type:'puzzles', title:'Magic lake', set:['m11','m14'] },
    { id:'mf-bot2', type:'bot', bot:'golem' },
  ]},
  { title:'Special section', name:'🔮 Star Magic', color:'#240046', free:true, icon:'🔮', nodes:[
    { id:'sm-1', type:'puzzles', title:'Constellations', set:['f2','f5','f6'] },
    { id:'sm-bot1', type:'bot', bot:'drgem' },
    { id:'sm-2', type:'puzzles', title:'Shooting stars', set:['m17','m18','c2','c3'] },
    { id:'sm-bot2', type:'bot', bot:'phoenix' },
  ]},
  { title:'For grown-up style', name:'🏴‍☠️ Pirate Sea', color:'#14213d', free:true, adult:true, icon:'⚓', nodes:[
    { id:'pr-1', type:'puzzles', title:'Treasure map', set:['cap2','cap4','m15'] },
    { id:'pr-2', type:'puzzles', title:'Boarding', set:['m1','m10','m13'] },
    { id:'pr-bot1', type:'bot', bot:'pirateskel' },
    { id:'pr-3', type:'puzzles', title:'Storm', set:['m16','m17','f2'] },
    { id:'pr-bot2', type:'bot', bot:'drwater' },
  ]},
  { title:'For grown-up style', name:'🪄 Magic Academy', color:'#3c096c', free:true, adult:true, icon:'📜', nodes:[
    { id:'ma-1', type:'puzzles', title:'First spell', set:['f3','m12'] },
    { id:'ma-2', type:'puzzles', title:'Potion-making', set:['m6','f6','c3'] },
    { id:'ma-bot1', type:'bot', bot:'owlsky' },
    { id:'ma-3', type:'puzzles', title:'Archmage exam', set:['m14','f5','m18','c1'] },
    { id:'ma-bot2', type:'bot', bot:'phoenix' },
  ]},
];

// Готовые сообщения в партии
export const PHRASES = [
  'Hi! Good luck! 🍀', 'You play so well!', 'A tip for you: protect your king 👑',
  'Tip: look at what you can capture 👀', 'Wow, great move!', 'Uh-oh…', 'Hee-hee, a trap!',
  'Give up! 😎', 'Thanks for the game! 🤝', 'Let’s go again!',
];
export const EMOJIS = ['👍','😂','😮','🔥','😎','🤝','💎','❤️','😭','🎉'];
