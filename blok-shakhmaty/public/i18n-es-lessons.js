// Уроки, задачи, соперники, путь

// Уроки «собери звёздочки»: одна фигура на пустой доске
export const STAR_LESSONS = {
  rook:   { title:'Torre', piece:'r', tip:'La torre se mueve en línea recta (arriba, abajo, izquierda, derecha) tantas casillas como quiera.',
            ex:[{ from:'a1', stars:['a5','e5','e8'] }, { from:'h8', stars:['h3','c3','c6'] }] },
  bishop: { title:'Alfil', piece:'b', tip:'El alfil se mueve en diagonal y siempre se queda en casillas de su color.',
            ex:[{ from:'c1', stars:['e3','g5','d8'] }, { from:'f8', stars:['c5','e3','g1'] }] },
  queen:  { title:'Dama', piece:'q', tip:'La dama es la pieza más fuerte: se mueve como la torre y como el alfil.',
            ex:[{ from:'d1', stars:['d5','h5','e8'] }, { from:'a8', stars:['h1','h6','c6'] }] },
  king:   { title:'Rey', piece:'k', tip:'El rey se mueve una casilla en cualquier dirección. ¡Hay que protegerlo!',
            ex:[{ from:'e1', stars:['e2','f3','g3'] }, { from:'d5', stars:['c6','b6','b5'] }] },
  knight: { title:'Caballo', piece:'n', tip:'El caballo se mueve en forma de «L»: dos casillas recto y una de lado. ¡Puede saltar!',
            ex:[{ from:'b1', stars:['c3','e4','f6'] }, { from:'g8', stars:['f6','d5','c3'] }] },
  pawn:   { title:'Peón', piece:'p', tip:'El peón avanza una casilla, o dos en su primer movimiento. ¡Si llega al final, se convierte en dama!',
            ex:[{ from:'e2', stars:['e4','e6','e8'] }, { from:'a2', stars:['a4','a5','a8'] }] },
};

// Задачи. goal: 'mate' — поставь мат в 1 ход; 'capture:XX' — забери фигуру на клетке XX
export const PUZZLES = {
  cap1: { fen:'4k3/8/8/3q4/8/8/8/3RK3 w - - 0 1', goal:'capture:d5', text:'La dama rival está sin protección. ¡Captúrala!' },
  cap2: { fen:'4k3/8/8/1b6/8/2N5/8/4K3 w - - 0 1', goal:'capture:b5', text:'El caballo puede comerse al alfil. ¡Encuentra la jugada!' },
  cap3: { fen:'r3k3/8/8/8/8/8/8/R3K3 w - - 0 1', goal:'capture:a8', text:'Torre contra torre. ¡Cómetela!' },
  cap4: { fen:'4k3/8/2n5/8/8/5B2/8/4K3 w - - 0 1', goal:'capture:c6', text:'El alfil ve al caballo en diagonal. ¡Captúralo!' },
  m1:  { fen:'6k1/5ppp/8/8/8/8/5PPP/R5K1 w - - 0 1', goal:'mate', text:'¡Mate en la última fila! El rey está encerrado por sus peones.' },
  m2:  { fen:'7k/8/5K2/8/8/8/8/6Q1 w - - 0 1', goal:'mate', text:'Dama y rey juntos: ¡da jaque mate!' },
  m3:  { fen:'r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4', goal:'mate', text:'¡Mate del pastor! Dama y alfil atacan la misma casilla.' },
  m4:  { fen:'rnbqkbnr/pppp1ppp/8/4p3/6P1/5P2/PPPPP2P/RNBQKBNR b KQkq - 0 2', goal:'mate', text:'¡Mate del loco! Juegas con negras: mate en 1.' },
  m5:  { fen:'k7/7R/8/8/8/8/8/6RK w - - 0 1', goal:'mate', text:'Dos torres: la «escalera». ¡Da mate!' },
  m6:  { fen:'6rk/6pp/8/6N1/8/8/8/6K1 w - - 0 1', goal:'mate', text:'Mate de la coz: el rey está rodeado de sus piezas. ¡Caballo!' },
  m7:  { fen:'rnbqkbnr/ppppp2p/5p2/6p1/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 3', goal:'mate', text:'Las negras han dejado al rey expuesto. ¡Mate con la dama!' },
  m8:  { fen:'4k3/R7/4K3/8/8/8/8/8 w - - 0 1', goal:'mate', text:'El rey ayuda a la torre. ¡Mate!' },
  m9:  { fen:'3k4/8/3K4/8/8/8/8/7Q w - - 0 1', goal:'mate', text:'Dama desde lejos. ¡Encuentra el mate!' },
  m10: { fen:'r5k1/8/8/8/8/8/5PPP/6K1 b - - 0 1', goal:'mate', text:'Juegas con negras. ¡Mate en la primera fila!' },
  m11: { fen:'7k/R7/1R6/8/8/8/8/7K w - - 0 1', goal:'mate', text:'Dos torres. Una sujeta y la otra ataca.' },
  m12: { fen:'k7/2P5/1K6/8/8/8/8/8 w - - 0 1', goal:'mate', text:'¡El peón corona y es mate al instante!' },
  m13: { fen:'3r2k1/5ppp/8/8/8/8/5PPP/6K1 b - - 0 1', goal:'mate', text:'Negras. ¡La torre busca la primera fila!' },
  m14: { fen:'6k1/6pp/8/8/8/8/1B6/1K4Q1 w - - 0 1', goal:'mate', text:'El alfil controla la diagonal, la dama ataca. ¡Mate!' },
  m15: { fen:'k7/pp6/8/8/8/8/8/K6R w - - 0 1', goal:'mate', text:'El rey está encerrado por peones. ¡Encuentra el mate!' },
  m16: { fen:'6k1/8/8/8/8/5q2/6PP/7K b - - 0 1', goal:'mate', text:'Negras. La dama entra por el lado: ¡mate!' },
  m17: { fen:'3r3k/8/8/8/8/8/PPP5/1K6 b - - 0 1', goal:'mate', text:'Negras. El rey blanco se esconde tras sus peones…' },
  c1:  { fen:'r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5Q2/PPPP1PPP/RNB1K1NR w KQkq - 0 1', goal:'mate', text:'Truco de circo: ¡dama y alfil atacan la misma casilla!' },
  c2:  { fen:'1k6/8/1K6/8/8/8/8/7R w - - 0 1', goal:'mate', text:'La torre vuela por toda la pista. ¡Mate!' },
  c3:  { fen:'5rk1/5p1p/5PpQ/8/8/8/6PP/6K1 w - - 0 1', goal:'mate', text:'El peón sujeta la red, la dama da un salto mortal. ¡Mate!' },
  c4:  { fen:'7k/5Q2/6K1/8/8/8/8/8 w - - 0 1', goal:'mate', text:'¡Abracadabra! Encuentra cualquier mate con la dama.' },
  m18: { fen:'6k1/5ppp/8/8/8/1Q6/5PPP/6K1 w - - 0 1', goal:'mate', text:'¡Dama por la última fila!' },
};

// Соперники-боты (картинка = лицо из пазлов). level — сила движка 1..5, prize — алмазы за победу
export const BOTS = [
  { id:'chicken', name:'Gallina', level:1, prize:2, phrase:'¡Coc, coc! ¡Todavía estoy aprendiendo!',
    story:'La Gallina encontró hace poco un tablero en su gallinero. Mueve casi al azar, pero le encanta picotear piezas sin protección. ¡Un primer rival estupendo!' },
  { id:'bunny', name:'Conejito', level:1, prize:3, phrase:'¡Salta que salta, como el caballo!',
    story:'El Conejito adora los caballos: ¡saltan como él! Juega rápido y alegre, pero a menudo se olvida de su rey.' },
  { id:'cat', name:'Gatito', level:2, prize:5, phrase:'Rrr… Atrapo todo lo que está mal colocado.',
    story:'El Gatito es perezoso pero atento. Si dejas una pieza sin proteger, la cazará como a un ratón. Piensa una jugada por delante.' },
  { id:'wolf', name:'Lobo', level:2, prize:10, phrase:'¡Grrr! Cazo en manada.',
    story:'El Lobo juega agresivo: le encanta atacar con todas sus piezas a la vez. Defiéndete sin miedo: el lobo deja huecos en su defensa.' },
  { id:'fox', name:'Zorrita', level:3, prize:15, phrase:'Soy astuta, ¡cuidado con las trampas!',
    story:'La Zorrita es experta en trampas. Piensa dos jugadas por delante y le gusta atraer tus piezas a donde se las comerán. Antes de cada jugada, comprueba: ¿será una trampa?' },
  { id:'skeleton', name:'Esqueleto', level:3, prize:25, phrase:'¡Mis torres disparan con puntería!',
    story:'El Esqueleto vive en una vieja mazmorra y entrena con sus torres. Ve muy bien las columnas abiertas y le encanta el mate en la última fila.' },
  { id:'zombie', name:'Zombi', level:4, prize:35, phrase:'Cere-e-ebros… ¡digo, ajedrez!',
    story:'El Zombi es lento pero muy tenaz. No comete errores tontos y calcula todos los cambios hasta el final. Ganarle ya es todo un logro.' },
  { id:'golem', name:'Gólem', level:4, prize:50, phrase:'Soy un muro de piedra.',
    story:'El Gólem de piedra ha custodiado el castillo del ajedrez durante siglos. Su defensa es casi imposible de romper y golpea fuerte y preciso. ¡Necesitarás una estrategia de verdad!' },
  { id:'dragon', name:'Dragón', level:5, prize:100, boss:true, phrase:'Soy el JEFE. ¿Podrás ganarme?',
    story:'El Dragón es el rival más fuerte del mundo. Piensa tres jugadas por delante, ve todos los cambios y nunca se rinde. ¡Quien venza al Dragón recibirá 100 diamantes y el título de Campeón!' },
  { id:'drice', name:'Dragón de hielo', level:3, prize:30, dragon:true, phrase:'¡Brrr! ¡Congelaré tus piezas!',
    story:'El Dragón de hielo vive en la cima de una montaña nevada. Juega con calma y frialdad: aprieta poco a poco tus piezas hasta que no puedan moverse.' },
  { id:'drwater', name:'Dragón de agua', level:3, prize:30, dragon:true, phrase:'¡Glu, glu! ¡No hay quien me atrape!',
    story:'El Dragón de agua nada en un lago profundo. Sus piezas fluyen por el tablero como olas y atacan de repente por todos lados.' },
  { id:'drfire', name:'Dragón de fuego', level:4, prize:45, dragon:true, phrase:'¡Shhh! ¡Esto se va a poner caliente!',
    story:'El Dragón de fuego es muy fogoso: le encanta atacar desde el principio y sacrificar piezas para dar mate. ¡Protege a tu rey!' },
  { id:'drgold', name:'Dragón dorado', level:4, prize:60, dragon:true, phrase:'¡No entregaré mis tesoros!',
    story:'El Dragón dorado custodia una montaña de tesoros. Cuida cada pieza como una moneda de oro: es muy difícil pillarle en un error.' },
  { id:'drgem', name:'Dragón de diamante', level:5, prize:80, dragon:true, phrase:'Soy duro como el diamante.',
    story:'El Dragón de diamante es el más raro del valle. Piensa tres jugadas por delante y brilla cuando encuentra una combinación bonita.' },
];

// В режиме «Только животные» монстры-боты становятся животными
export const BOT_ALT = {
  skeleton: { face:'hedgehog', name:'Erizo', story:'El Erizo es pinchudo y prudente: sus piezas siempre se protegen entre sí. Ve muy bien las columnas abiertas para las torres.' },
  zombie:   { face:'frog', name:'Rana', story:'La Rana salta por el tablero rápido y con precisión. No comete errores tontos y calcula todos los cambios hasta el final.' },
  golem:    { face:'panda', name:'Panda', story:'El Panda es tranquilo y muy fuerte. Su defensa es casi imposible de romper: ¡necesitarás una estrategia de verdad!' },
  dragon:   { face:'owl', name:'Búho sabio', story:'El Búho sabio es el rival más fuerte. Piensa tres jugadas por delante y ve todas las trampas. ¡Si le ganas, recibirás 100 diamantes!' },
};

// Уровни при первом входе: с какого раздела начинать
export const LEVELS = [
  { id:1, icon:'🐣', title:'Estoy empezando', text:'Enséñame cómo se mueven las piezas', startUnit:0 },
  { id:2, icon:'🐰', title:'Sé un poco', text:'Sé cómo se mueven las piezas, algo de ataque y el mate del pastor', startUnit:1 },
  { id:3, icon:'🦊', title:'Sé jugar', text:'Juego partidas hasta el final', startUnit:3 },
  { id:4, icon:'🏆', title:'Juego muy bien', text:'Tengo muchos trofeos', startUnit:4 },
  { id:5, icon:'🐉', title:'Soy un genio del ajedrez', text:'¡Dadme el rival más fuerte!', startUnit:5 },
];

// Путь: разделы и узлы
export const PATH = [
  { title:'Sección 1', name:'Cómo se mueven las piezas', color:'#58cc02', nodes:[
    { id:'s-rook', type:'stars', lesson:'rook' },
    { id:'s-bishop', type:'stars', lesson:'bishop' },
    { id:'s-queen', type:'stars', lesson:'queen' },
    { id:'s-king', type:'stars', lesson:'king' },
    { id:'s-knight', type:'stars', lesson:'knight' },
    { id:'s-pawn', type:'stars', lesson:'pawn' },
    { id:'bot-chicken', type:'bot', bot:'chicken' },
  ]},
  { title:'Sección 2', name:'¡Al ataque!', color:'#1cb0f6', nodes:[
    { id:'p-cap1', type:'puzzles', title:'Come una pieza', set:['cap1','cap2'] },
    { id:'p-cap2', type:'puzzles', title:'Más ataques', set:['cap3','cap4'] },
    { id:'bot-bunny', type:'bot', bot:'bunny' },
  ]},
  { title:'Sección 3', name:'Primeros mates', color:'#ce82ff', nodes:[
    { id:'p-kid', type:'puzzles', title:'Mate del pastor', set:['m3','m4','m7'] },
    { id:'p-m1', type:'puzzles', title:'Mate en 1', set:['m2','m8','m9'] },
    { id:'bot-cat', type:'bot', bot:'cat' },
  ]},
  { title:'Sección 4', name:'Sé jugar', color:'#ff9600', nodes:[
    { id:'p-m2', type:'puzzles', title:'Torres', set:['m5','m11','m15'] },
    { id:'bot-wolf', type:'bot', bot:'wolf' },
    { id:'online-1', type:'online', title:'Juega con un amigo' },
    { id:'bot-fox', type:'bot', bot:'fox' },
  ]},
  { title:'Sección 5', name:'Maestro', color:'#ff4b4b', nodes:[
    { id:'p-m3', type:'puzzles', title:'Última fila', set:['m1','m10','m13','m18'] },
    { id:'bot-skeleton', type:'bot', bot:'skeleton' },
    { id:'p-m4', type:'puzzles', title:'Mates astutos', set:['m6','m12','m14','m16','m17'] },
    { id:'bot-zombie', type:'bot', bot:'zombie' },
    { id:'bot-golem', type:'bot', bot:'golem' },
  ]},
  { title:'Sección 6', name:'Genio', color:'#2b2d42', nodes:[
    { id:'online-2', type:'online', title:'Gana a un amigo' },
    { id:'bot-dragon', type:'bot', bot:'dragon' },
  ]},
  { title:'Sección 7', name:'🎪 Circo', color:'#ff006e', nodes:[
    { id:'p-circus1', type:'puzzles', title:'Trucos de circo', set:['c1','c4'] },
    { id:'p-circus2', type:'puzzles', title:'Acrobacias', set:['c2','c3'] },
    { id:'bot-circus-cat', type:'bot', bot:'cat' },
    { id:'p-circus3', type:'puzzles', title:'El gran espectáculo', set:['c1','c2','c3','c4'] },
    { id:'online-circus', type:'online', title:'Circo con un amigo' },
  ]},
  { title:'Sección 8', name:'🐉 Valle de los dragones', color:'#3a0ca3', dragons:true, nodes:[
    { id:'bot-drice', type:'bot', bot:'drice' },
    { id:'bot-drwater', type:'bot', bot:'drwater' },
    { id:'p-dragon1', type:'puzzles', title:'Acertijos de dragones', set:['m6','m14','m17'] },
    { id:'bot-drfire', type:'bot', bot:'drfire' },
    { id:'bot-drgold', type:'bot', bot:'drgold' },
    { id:'bot-drgem', type:'bot', bot:'drgem' },
  ]},
  { title:'Sección especial', name:'🎄 Año Nuevo', color:'#1d3557', free:true, icon:'🎁', nodes:[
    { id:'ny-1', type:'puzzles', title:'Regalos bajo el árbol', set:['cap1','cap3'] },
    { id:'ny-2', type:'puzzles', title:'Mates nevados', set:['m2','m8','m9'] },
    { id:'ny-bot1', type:'bot', bot:'bunny' },
    { id:'ny-3', type:'puzzles', title:'Estrellas del árbol', set:['m12','m5'] },
    { id:'ny-bot2', type:'bot', bot:'drice' },
  ]},
  { title:'Sección especial', name:'🎃 Halloween', color:'#5a189a', free:true, icon:'🎃', nodes:[
    { id:'hw-1', type:'puzzles', title:'Acertijos de calabaza', set:['m6','m15'] },
    { id:'hw-bot1', type:'bot', bot:'skeleton' },
    { id:'hw-2', type:'puzzles', title:'Noche del mate', set:['m10','m13','m16'] },
    { id:'hw-bot2', type:'bot', bot:'zombie' },
  ]},
  { title:'Sección especial', name:'✨ Bosque encantado', color:'#2d6a4f', free:true, icon:'🍄', nodes:[
    { id:'mf-1', type:'puzzles', title:'Sendero de las hadas', set:['f1','f3'] },
    { id:'mf-2', type:'puzzles', title:'Árboles parlantes', set:['c1','c4'] },
    { id:'mf-bot1', type:'bot', bot:'fox' },
    { id:'mf-3', type:'puzzles', title:'Lago mágico', set:['m11','m14'] },
    { id:'mf-bot2', type:'bot', bot:'golem' },
  ]},
  { title:'Sección especial', name:'🔮 Magia estelar', color:'#240046', free:true, icon:'🔮', nodes:[
    { id:'sm-1', type:'puzzles', title:'Constelaciones', set:['f2','f5','f6'] },
    { id:'sm-bot1', type:'bot', bot:'drgem' },
    { id:'sm-2', type:'puzzles', title:'Lluvia de estrellas', set:['m17','m18','c2','c3'] },
    { id:'sm-bot2', type:'bot', bot:'phoenix' },
  ]},
  { title:'Para el estilo adulto', name:'🏴‍☠️ Mar Pirata', color:'#14213d', free:true, adult:true, icon:'⚓', nodes:[
    { id:'pr-1', type:'puzzles', title:'Mapa del tesoro', set:['cap2','cap4','m15'] },
    { id:'pr-2', type:'puzzles', title:'Abordaje', set:['m1','m10','m13'] },
    { id:'pr-bot1', type:'bot', bot:'pirateskel' },
    { id:'pr-3', type:'puzzles', title:'Tormenta', set:['m16','m17','f2'] },
    { id:'pr-bot2', type:'bot', bot:'drwater' },
  ]},
  { title:'Para el estilo adulto', name:'🪄 Academia de magia', color:'#3c096c', free:true, adult:true, icon:'📜', nodes:[
    { id:'ma-1', type:'puzzles', title:'Primer hechizo', set:['f3','m12'] },
    { id:'ma-2', type:'puzzles', title:'Elaboración de pociones', set:['m6','f6','c3'] },
    { id:'ma-bot1', type:'bot', bot:'owlsky' },
    { id:'ma-3', type:'puzzles', title:'Examen de archimago', set:['m14','f5','m18','c1'] },
    { id:'ma-bot2', type:'bot', bot:'phoenix' },
  ]},
];

// Готовые сообщения в партии
export const PHRASES = [
  '¡Hola! ¡Suerte! 🍀', '¡Qué bien juegas!', 'Un consejo: protege a tu rey 👑',
  'Pista: mira qué puedes comer 👀', '¡Vaya, qué jugada!', 'Ay, ay, ay…', '¡Ji, ji, una trampa!',
  '¡Ríndete! 😎', '¡Gracias por la partida! 🤝', '¡Otra vez!',
];
export const EMOJIS = ['👍','😂','😮','🔥','😎','🤝','💎','❤️','😭','🎉'];
