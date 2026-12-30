// Уроки, задачи, соперники, путь

// Уроки «собери звёздочки»: одна фигура на пустой доске
export const STAR_LESSONS = {
  rook:   { title:'Tour', piece:'r', tip:'La tour se déplace en ligne droite — en haut, en bas, à gauche, à droite — d’autant de cases qu’elle veut.',
            ex:[{ from:'a1', stars:['a5','e5','e8'] }, { from:'h8', stars:['h3','c3','c6'] }] },
  bishop: { title:'Fou', piece:'b', tip:'Le fou se déplace en diagonale et reste toujours sur les cases de sa couleur.',
            ex:[{ from:'c1', stars:['e3','g5','d8'] }, { from:'f8', stars:['c5','e3','g1'] }] },
  queen:  { title:'Dame', piece:'q', tip:'La dame est la pièce la plus forte : elle se déplace comme la tour et comme le fou.',
            ex:[{ from:'d1', stars:['d5','h5','e8'] }, { from:'a8', stars:['h1','h6','c6'] }] },
  king:   { title:'Roi', piece:'k', tip:'Le roi avance d’une case dans n’importe quelle direction. Protège-le !',
            ex:[{ from:'e1', stars:['e2','f3','g3'] }, { from:'d5', stars:['c6','b6','b5'] }] },
  knight: { title:'Cavalier', piece:'n', tip:'Le cavalier se déplace en « L » : deux cases tout droit et une sur le côté. Il peut sauter !',
            ex:[{ from:'b1', stars:['c3','e4','f6'] }, { from:'g8', stars:['f6','d5','c3'] }] },
  pawn:   { title:'Pion', piece:'p', tip:'Le pion avance d’une case, ou de deux au premier coup. S’il arrive au bout, il devient une dame !',
            ex:[{ from:'e2', stars:['e4','e6','e8'] }, { from:'a2', stars:['a4','a5','a8'] }] },
};

// Задачи. goal: 'mate' — поставь мат в 1 ход; 'capture:XX' — забери фигуру на клетке XX
export const PUZZLES = {
  cap1: { fen:'4k3/8/8/3q4/8/8/8/3RK3 w - - 0 1', goal:'capture:d5', text:'La dame adverse n’est pas protégée. Prends-la !' },
  cap2: { fen:'4k3/8/8/1b6/8/2N5/8/4K3 w - - 0 1', goal:'capture:b5', text:'Le cavalier peut prendre le fou. Trouve le coup !' },
  cap3: { fen:'r3k3/8/8/8/8/8/8/R3K3 w - - 0 1', goal:'capture:a8', text:'Tour contre tour. Prends-la !' },
  cap4: { fen:'4k3/8/2n5/8/8/5B2/8/4K3 w - - 0 1', goal:'capture:c6', text:'Le fou voit le cavalier en diagonale. Prends-le !' },
  m1:  { fen:'6k1/5ppp/8/8/8/8/5PPP/R5K1 w - - 0 1', goal:'mate', text:'Mat du couloir ! Le roi est enfermé par ses propres pions.' },
  m2:  { fen:'7k/8/5K2/8/8/8/8/6Q1 w - - 0 1', goal:'mate', text:'Dame et roi ensemble — fais mat !' },
  m3:  { fen:'r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4', goal:'mate', text:'Le coup du berger ! Dame et fou visent la même case.' },
  m4:  { fen:'rnbqkbnr/pppp1ppp/8/4p3/6P1/5P2/PPPPP2P/RNBQKBNR b KQkq - 0 2', goal:'mate', text:'Le mat du lion ! Tu joues les noirs — mat en 1 coup.' },
  m5:  { fen:'k7/7R/8/8/8/8/8/6RK w - - 0 1', goal:'mate', text:'Deux tours — « l’escalier ». Fais mat !' },
  m6:  { fen:'6rk/6pp/8/6N1/8/8/8/6K1 w - - 0 1', goal:'mate', text:'Mat à l’étouffée : le roi est entouré de ses pièces. Cavalier !' },
  m7:  { fen:'rnbqkbnr/ppppp2p/5p2/6p1/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 3', goal:'mate', text:'Les noirs ont découvert leur roi. Mat avec la dame !' },
  m8:  { fen:'4k3/R7/4K3/8/8/8/8/8 w - - 0 1', goal:'mate', text:'Le roi aide la tour. Mat !' },
  m9:  { fen:'3k4/8/3K4/8/8/8/8/7Q w - - 0 1', goal:'mate', text:'La dame de loin. Trouve le mat !' },
  m10: { fen:'r5k1/8/8/8/8/8/5PPP/6K1 b - - 0 1', goal:'mate', text:'Tu joues les noirs. Mat sur la première rangée !' },
  m11: { fen:'7k/R7/1R6/8/8/8/8/7K w - - 0 1', goal:'mate', text:'Deux tours. L’une bloque, l’autre frappe !' },
  m12: { fen:'k7/2P5/1K6/8/8/8/8/8 w - - 0 1', goal:'mate', text:'Le pion se promeut — et c’est mat aussitôt !' },
  m13: { fen:'3r2k1/5ppp/8/8/8/8/5PPP/6K1 b - - 0 1', goal:'mate', text:'Les noirs. La tour cherche la première rangée !' },
  m14: { fen:'6k1/6pp/8/8/8/8/1B6/1K4Q1 w - - 0 1', goal:'mate', text:'Le fou tient la diagonale, la dame frappe. Mat !' },
  m15: { fen:'k7/pp6/8/8/8/8/8/K6R w - - 0 1', goal:'mate', text:'Le roi est enfermé par ses pions. Trouve le mat !' },
  m16: { fen:'6k1/8/8/8/8/5q2/6PP/7K b - - 0 1', goal:'mate', text:'Les noirs. La dame arrive par le côté — mat !' },
  m17: { fen:'3r3k/8/8/8/8/8/PPP5/1K6 b - - 0 1', goal:'mate', text:'Les noirs. Le roi blanc se cache derrière ses pions…' },
  c1:  { fen:'r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5Q2/PPPP1PPP/RNB1K1NR w KQkq - 0 1', goal:'mate', text:'Tour de cirque : dame et fou visent la même case !' },
  c2:  { fen:'1k6/8/1K6/8/8/8/8/7R w - - 0 1', goal:'mate', text:'La tour traverse toute la piste. Mat !' },
  c3:  { fen:'5rk1/5p1p/5PpQ/8/8/8/6PP/6K1 w - - 0 1', goal:'mate', text:'Le pion tient le filet, la dame fait un salto. Mat !' },
  c4:  { fen:'7k/5Q2/6K1/8/8/8/8/8 w - - 0 1', goal:'mate', text:'Abracadabra ! Trouve n’importe quel mat avec la dame.' },
  m18: { fen:'6k1/5ppp/8/8/8/1Q6/5PPP/6K1 w - - 0 1', goal:'mate', text:'La dame sur la dernière rangée !' },
};

// Соперники-боты (картинка = лицо из пазлов). level — сила движка 1..5, prize — алмазы за победу
export const BOTS = [
  { id:'chicken', name:'Poulette', level:1, prize:2, phrase:'Cot-cot ! J’apprends encore !',
    story:'La Poulette a trouvé un échiquier dans son poulailler. Elle joue presque au hasard mais adore picorer les pièces sans défense. Un super premier adversaire !' },
  { id:'bunny', name:'Lapinou', level:1, prize:3, phrase:'Hop hop, comme le cavalier !',
    story:'Lapinou adore les cavaliers — ils sautent comme lui ! Il joue vite et gaiement, mais oublie souvent son roi.' },
  { id:'cat', name:'Chaton', level:2, prize:5, phrase:'Rrrr. J’attrape tout ce qui traîne.',
    story:'Chaton est paresseux mais attentif. Laisse une pièce sans défense et il l’attrape comme une souris. Il voit un coup à l’avance.' },
  { id:'wolf', name:'Loup', level:2, prize:10, phrase:'Grrr ! Je chasse en meute.',
    story:'Le Loup joue de façon agressive et attaque avec toutes ses pièces. Défends-toi sans paniquer — sa défense a des trous.' },
  { id:'fox', name:'Petite renarde', level:3, prize:15, phrase:'Je suis rusée, gare aux pièges !',
    story:'Petite renarde est une experte des pièges. Elle voit deux coups à l’avance et adore attirer tes pièces là où elles seront prises. Avant chaque coup, vérifie : est-ce un piège ?' },
  { id:'skeleton', name:'Squelette', level:3, prize:25, phrase:'Mes tours visent juste !',
    story:'Le Squelette vit dans un vieux donjon et s’entraîne avec ses tours. Il repère les colonnes ouvertes et adore le mat du couloir.' },
  { id:'zombie', name:'Zombie', level:4, prize:35, phrase:'Cerve-e-eaux… euh, échecs !',
    story:'Le Zombie est lent mais très tenace. Il ne fait pas d’erreurs bêtes et calcule chaque échange jusqu’au bout. Le battre, c’est un vrai exploit.' },
  { id:'golem', name:'Golem', level:4, prize:50, phrase:'Je suis un mur de pierre.',
    story:'Le Golem de pierre garde le château des échecs depuis des siècles. Sa défense est presque impénétrable et il frappe fort et juste. Il te faudra une vraie stratégie !' },
  { id:'dragon', name:'Dragon', level:5, prize:100, boss:true, phrase:'Je suis le BOSS. Tu peux me battre ?',
    story:'Le Dragon est l’adversaire le plus fort du monde. Il voit trois coups à l’avance, tous les échanges, et n’abandonne jamais. Celui qui bat le Dragon gagne 100 diamants et le titre de Champion !' },
  { id:'drice', name:'Dragon de glace', level:3, prize:30, dragon:true, phrase:'Brrr ! Je vais geler tes pièces !',
    story:'Le Dragon de glace vit au sommet d’une montagne enneigée. Il joue calmement et froidement, serrant tes pièces jusqu’à ce qu’elles n’aient plus de cases.' },
  { id:'drwater', name:'Dragon d’eau', level:3, prize:30, dragon:true, phrase:'Blub blub ! Insaisissable !',
    story:'Le Dragon d’eau nage dans un lac profond. Ses pièces coulent sur l’échiquier comme des vagues et attaquent soudain de tous côtés.' },
  { id:'drfire', name:'Dragon de feu', level:4, prize:45, dragon:true, phrase:'Chhh ! Ça va chauffer !',
    story:'Le Dragon de feu est fougueux : il attaque dès les premiers coups et sacrifie des pièces pour mater. Mets ton roi à l’abri !' },
  { id:'drgold', name:'Dragon d’or', level:4, prize:60, dragon:true, phrase:'Je ne donnerai pas mon trésor !',
    story:'Le Dragon d’or garde une montagne de trésors. Il protège chaque pièce comme une pièce d’or — difficile de le prendre en faute.' },
  { id:'drgem', name:'Dragon de diamant', level:5, prize:80, dragon:true, phrase:'Je suis dur comme le diamant.',
    story:'Le Dragon de diamant est le plus rare de la vallée. Il voit trois coups à l’avance et scintille quand il trouve une belle combinaison.' },
];

// В режиме «Только животные» монстры-боты становятся животными
export const BOT_ALT = {
  skeleton: { face:'hedgehog', name:'Hérisson', story:'Le Hérisson est piquant et prudent : ses pièces se protègent toujours. Il repère bien les colonnes ouvertes pour ses tours.' },
  zombie:   { face:'frog', name:'Grenouille', story:'La Grenouille saute sur l’échiquier vite et juste. Elle ne fait pas d’erreurs bêtes et calcule chaque échange jusqu’au bout.' },
  golem:    { face:'panda', name:'Panda', story:'Le Panda est calme et très fort. Sa défense est presque impénétrable — il te faudra une vraie stratégie !' },
  dragon:   { face:'owl', name:'Hibou sage', story:'Le Hibou sage est l’adversaire le plus fort. Il voit trois coups à l’avance et tous les pièges. Bats-le et tu gagneras 100 diamants !' },
};

// Уровни при первом входе: с какого раздела начинать
export const LEVELS = [
  { id:1, icon:'🐣', title:'Je débute', text:'Montre-moi comment bougent les pièces', startUnit:0 },
  { id:2, icon:'🐰', title:'J’en sais un peu', text:'Je connais les déplacements, un peu d’attaque et le coup du berger', startUnit:1 },
  { id:3, icon:'🦊', title:'Je sais jouer', text:'Je joue des parties jusqu’au bout', startUnit:3 },
  { id:4, icon:'🏆', title:'Je joue très bien', text:'J’ai plein de trophées', startUnit:4 },
  { id:5, icon:'🐉', title:'Je suis un génie des échecs', text:'Donnez-moi l’adversaire le plus fort !', startUnit:5 },
];

// Путь: разделы и узлы
export const PATH = [
  { title:'Partie 1', name:'Comment bougent les pièces', color:'#58cc02', nodes:[
    { id:'s-rook', type:'stars', lesson:'rook' },
    { id:'s-bishop', type:'stars', lesson:'bishop' },
    { id:'s-queen', type:'stars', lesson:'queen' },
    { id:'s-king', type:'stars', lesson:'king' },
    { id:'s-knight', type:'stars', lesson:'knight' },
    { id:'s-pawn', type:'stars', lesson:'pawn' },
    { id:'bot-chicken', type:'bot', bot:'chicken' },
  ]},
  { title:'Partie 2', name:'À l’attaque !', color:'#1cb0f6', nodes:[
    { id:'p-cap1', type:'puzzles', title:'Prends une pièce', set:['cap1','cap2'] },
    { id:'p-cap2', type:'puzzles', title:'Encore des attaques', set:['cap3','cap4'] },
    { id:'bot-bunny', type:'bot', bot:'bunny' },
  ]},
  { title:'Partie 3', name:'Premiers mats', color:'#ce82ff', nodes:[
    { id:'p-kid', type:'puzzles', title:'Coup du berger', set:['m3','m4','m7'] },
    { id:'p-m1', type:'puzzles', title:'Mat en 1 coup', set:['m2','m8','m9'] },
    { id:'bot-cat', type:'bot', bot:'cat' },
  ]},
  { title:'Partie 4', name:'Je sais jouer', color:'#ff9600', nodes:[
    { id:'p-m2', type:'puzzles', title:'Tours', set:['m5','m11','m15'] },
    { id:'bot-wolf', type:'bot', bot:'wolf' },
    { id:'online-1', type:'online', title:'Joue avec un ami' },
    { id:'bot-fox', type:'bot', bot:'fox' },
  ]},
  { title:'Partie 5', name:'Maître', color:'#ff4b4b', nodes:[
    { id:'p-m3', type:'puzzles', title:'Dernière rangée', set:['m1','m10','m13','m18'] },
    { id:'bot-skeleton', type:'bot', bot:'skeleton' },
    { id:'p-m4', type:'puzzles', title:'Mats astucieux', set:['m6','m12','m14','m16','m17'] },
    { id:'bot-zombie', type:'bot', bot:'zombie' },
    { id:'bot-golem', type:'bot', bot:'golem' },
  ]},
  { title:'Partie 6', name:'Génie', color:'#2b2d42', nodes:[
    { id:'online-2', type:'online', title:'Bats un ami' },
    { id:'bot-dragon', type:'bot', bot:'dragon' },
  ]},
  { title:'Partie 7', name:'🎪 Cirque', color:'#ff006e', nodes:[
    { id:'p-circus1', type:'puzzles', title:'Tours de cirque', set:['c1','c4'] },
    { id:'p-circus2', type:'puzzles', title:'Acrobaties', set:['c2','c3'] },
    { id:'bot-circus-cat', type:'bot', bot:'cat' },
    { id:'p-circus3', type:'puzzles', title:'Le grand spectacle', set:['c1','c2','c3','c4'] },
    { id:'online-circus', type:'online', title:'Cirque avec un ami' },
  ]},
  { title:'Partie 8', name:'🐉 Vallée des dragons', color:'#3a0ca3', dragons:true, nodes:[
    { id:'bot-drice', type:'bot', bot:'drice' },
    { id:'bot-drwater', type:'bot', bot:'drwater' },
    { id:'p-dragon1', type:'puzzles', title:'Énigmes de dragons', set:['m6','m14','m17'] },
    { id:'bot-drfire', type:'bot', bot:'drfire' },
    { id:'bot-drgold', type:'bot', bot:'drgold' },
    { id:'bot-drgem', type:'bot', bot:'drgem' },
  ]},
  { title:'Partie spéciale', name:'🎄 Nouvel An', color:'#1d3557', free:true, icon:'🎁', nodes:[
    { id:'ny-1', type:'puzzles', title:'Cadeaux sous le sapin', set:['cap1','cap3'] },
    { id:'ny-2', type:'puzzles', title:'Mats enneigés', set:['m2','m8','m9'] },
    { id:'ny-bot1', type:'bot', bot:'bunny' },
    { id:'ny-3', type:'puzzles', title:'Étoiles du sapin', set:['m12','m5'] },
    { id:'ny-bot2', type:'bot', bot:'drice' },
  ]},
  { title:'Partie spéciale', name:'🎃 Halloween', color:'#5a189a', free:true, icon:'🎃', nodes:[
    { id:'hw-1', type:'puzzles', title:'Énigmes citrouille', set:['m6','m15'] },
    { id:'hw-bot1', type:'bot', bot:'skeleton' },
    { id:'hw-2', type:'puzzles', title:'La nuit du mat', set:['m10','m13','m16'] },
    { id:'hw-bot2', type:'bot', bot:'zombie' },
  ]},
  { title:'Partie spéciale', name:'✨ Forêt enchantée', color:'#2d6a4f', free:true, icon:'🍄', nodes:[
    { id:'mf-1', type:'puzzles', title:'Sentier des fées', set:['f1','f3'] },
    { id:'mf-2', type:'puzzles', title:'Arbres qui parlent', set:['c1','c4'] },
    { id:'mf-bot1', type:'bot', bot:'fox' },
    { id:'mf-3', type:'puzzles', title:'Lac magique', set:['m11','m14'] },
    { id:'mf-bot2', type:'bot', bot:'golem' },
  ]},
  { title:'Partie spéciale', name:'🔮 Magie des étoiles', color:'#240046', free:true, icon:'🔮', nodes:[
    { id:'sm-1', type:'puzzles', title:'Constellations', set:['f2','f5','f6'] },
    { id:'sm-bot1', type:'bot', bot:'drgem' },
    { id:'sm-2', type:'puzzles', title:'Pluie d’étoiles', set:['m17','m18','c2','c3'] },
    { id:'sm-bot2', type:'bot', bot:'phoenix' },
  ]},
  { title:'Pour le style adulte', name:'🏴‍☠️ Mer des pirates', color:'#14213d', free:true, adult:true, icon:'⚓', nodes:[
    { id:'pr-1', type:'puzzles', title:'Carte au trésor', set:['cap2','cap4','m15'] },
    { id:'pr-2', type:'puzzles', title:'À l’abordage', set:['m1','m10','m13'] },
    { id:'pr-bot1', type:'bot', bot:'pirateskel' },
    { id:'pr-3', type:'puzzles', title:'Tempête', set:['m16','m17','f2'] },
    { id:'pr-bot2', type:'bot', bot:'drwater' },
  ]},
  { title:'Pour le style adulte', name:'🪄 Académie de magie', color:'#3c096c', free:true, adult:true, icon:'📜', nodes:[
    { id:'ma-1', type:'puzzles', title:'Premier sortilège', set:['f3','m12'] },
    { id:'ma-2', type:'puzzles', title:'Potions', set:['m6','f6','c3'] },
    { id:'ma-bot1', type:'bot', bot:'owlsky' },
    { id:'ma-3', type:'puzzles', title:'Examen d’archimage', set:['m14','f5','m18','c1'] },
    { id:'ma-bot2', type:'bot', bot:'phoenix' },
  ]},
];

// Готовые сообщения в партии
export const PHRASES = [
  'Salut ! Bonne chance ! 🍀', 'Tu joues super bien !', 'Un conseil : protège ton roi 👑',
  'Astuce : regarde ce que tu peux prendre 👀', 'Waouh, super coup !', 'Oh là là…', 'Hi hi, un piège !',
  'Rends-toi ! 😎', 'Merci pour la partie ! 🤝', 'On recommence !',
];
export const EMOJIS = ['👍','😂','😮','🔥','😎','🤝','💎','❤️','😭','🎉'];
