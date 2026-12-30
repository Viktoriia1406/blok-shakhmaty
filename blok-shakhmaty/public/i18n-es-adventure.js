// Приключения, миры за порталами, достижения, сезонные события

// ---------- Миры и карты приключений ----------
// type: puzzle (set задач), bot, chest (награда), castle (замок), pet (спаси питомца — задача), portal (конец мира)
export const WORLDS = [
  { id:'normal', name:'Mundo Verde', icon:'🌳', need:0, bg:'linear-gradient(#b7e4c7,#74c69d)', road:'#d4a373', castleName:'Castillo de los héroes',
    stages:[
      { name:'Sendero del bosque', icon:'🌲', type:'puzzle', set:['m2','m8'], text:'En el sendero te esperan los primeros acertijos.' },
      { name:'Río', icon:'🏞️', type:'chest', diamonds:10, text:'¡Hay un cofre junto al río!' },
      { name:'Puente de la Gallina', icon:'🌉', type:'bot', bot:'chicken', text:'La Gallina vigila el puente. ¡Gánale!' },
      { name:'Cueva oscura', icon:'🕳️', type:'puzzle', set:['m6','m15'], text:'La cueva está oscura: encuentra el mate para pasar.' },
      { name:'Prado de flores', icon:'🌼', type:'chest', diamonds:15, blocks:true, text:'En el prado crecen bloques y tesoros.' },
      { name:'Torre del Gatito', icon:'🗼', type:'bot', bot:'cat', text:'El Gatito no te deja entrar en la torre sin jugar una partida.' },
      { name:'Puertas del castillo', icon:'🚪', type:'puzzle', set:['m1','m18','m11'], text:'Abre las puertas con tres jugadas precisas.' },
      { name:'Castillo de los héroes', icon:'🏰', type:'castle', text:'¡Aquí puedes mejorar a tu héroe y comprar objetos mágicos!' },
    ] },
  { id:'sky', name:'Islas del Cielo', icon:'☁️', need:-1, bg:'linear-gradient(#caf0f8,#90e0ef)', road:'#ffffff', castleName:'Palacio del Cielo',
    stages:[
      { name:'Puente de nubes', icon:'☁️', type:'puzzle', set:['f5','m12'], text:'El puente de nubes solo aguanta con jugadas precisas.' },
      { name:'Cascada arcoíris', icon:'🌈', type:'chest', diamonds:30, blocks:true, text:'¡Bajo la cascada hay tesoros!' },
      { name:'Nido del Búho', icon:'🦉', type:'bot', bot:'owlsky', text:'El sabio búho del cielo pondrá a prueba tu ingenio.' },
      { name:'Jardín flotante', icon:'🌸', type:'puzzle', set:['f6','m14','c3'], text:'En el jardín crecen problemas difíciles.' },
      { name:'Palacio del Cielo', icon:'🏛️', type:'castle', text:'Los objetos más raros, solo aquí.' },
      { name:'Portal estelar', icon:'🌀', type:'portal', text:'¡Lo siguiente es el espacio! Se abrirá en próximas actualizaciones.' },
    ] },
  { id:'fire', name:'Mundo de Fuego', icon:'🔥', need:50, bg:'linear-gradient(#6a040f,#370617)', road:'#ff9f1c', castleName:'Fortaleza de fuego', dark:true,
    stages:[
      { name:'Puertas de fuego', icon:'⛩️', type:'puzzle', set:['f1','f3'], text:'Las puertas solo se abren a quien conoce los mates.' },
      { name:'Río de lava', icon:'🌋', type:'chest', diamonds:25, blocks:true, text:'Hay tesoros esparcidos por la orilla de lava.' },
      { name:'Guarida de la Salamandra', icon:'🦎', type:'bot', bot:'salamander', text:'¡La Salamandra te desafía!' },
      { name:'Cueva de las pruebas', icon:'🔥', type:'puzzle', set:['f2','f5','f6'], text:'Tres pruebas de fuego seguidas.' },
      { name:'¡Salva al gatito!', icon:'🐱', type:'pet', pet:'firekitty', set:['f4'], text:'El gatito rojo está atrapado: ¡captura la dama enemiga para salvarlo!' },
      { name:'Torre de la Zorra de fuego', icon:'🦊', type:'bot', bot:'firefox', text:'La Zorra de fuego es más astuta que una normal.' },
      { name:'Nido del Fénix', icon:'🐦‍🔥', type:'bot', bot:'phoenix', text:'El Fénix es el señor del Mundo de Fuego. ¡Derrótalo!' },
      { name:'Fortaleza de fuego', icon:'🏯', type:'castle', text:'Objetos de fuego que no hay en ningún otro sitio.' },
      { name:'Nuevo portal', icon:'🌀', type:'portal', text:'¡Has superado todas las pruebas! Aquí te esperará un nuevo portal.' },
    ] },
];
export const PORTAL_EVERY = 50;

// Боты Огненного мира
export const FIRE_BOTS = [
  { id:'owlsky', face:'owl', name:'Búho del cielo', level:4, prize:70, world:'sky', phrase:'¡Uh, uh! ¡Piensa por encima de las nubes!',
    story:'El Búho del cielo vive en la nube más alta. Ve todo el tablero desde arriba y casi nunca se equivoca.' },
  { id:'salamander', name:'Salamandra', level:3, prize:40, world:'fire', phrase:'¡Shhh! ¡Quema!',
    story:'La Salamandra vive en la propia lava. Es rápida y le encantan los ataques sorpresa con caballos.' },
  { id:'firefox', name:'Zorra de fuego', level:4, prize:60, world:'fire', phrase:'¡Mis trampas arden!',
    story:'La Zorra de fuego es prima de la Zorrita, pero el doble de astuta. Ve todos tus errores.' },
  { id:'phoenix', name:'Fénix', level:5, prize:150, world:'fire', boss:true, phrase:'¡Renazco de mis cenizas!',
    story:'El Fénix es el señor del Mundo de Fuego. Piensa tres jugadas por delante y nunca se rinde. ¡Si le ganas, serás la heroína de dos mundos!' },
];
export const FIRE_PUZZLES = {
  f1: { fen:'6k1/5ppp/8/8/8/8/5PPP/4R1K1 w - - 0 1', goal:'mate', text:'¡La torre salta por el fuego hasta la última fila!' },
  f2: { fen:'7k/8/5N2/8/8/8/8/6RK w - - 0 1', goal:'mate', text:'Mate árabe: caballo y torre juntos.' },
  f3: { fen:'4k3/4P3/4K3/8/8/8/8/7R w - - 0 1', goal:'mate', text:'El rey y el peón controlan las casillas; la torre ataca.' },
  f4: { fen:'4k3/8/8/8/2q5/8/3N4/4K3 w - - 0 1', goal:'capture:c4', text:'La dama vigila la casilla del gatito. ¡Cómetela con el caballo!' },
  f5: { fen:'k7/8/1K6/8/8/8/8/2Q5 w - - 0 1', goal:'mate', text:'La dama y el rey arrinconan al enemigo.' },
  f6: { fen:'kr6/pp6/8/1N6/8/8/8/6K1 w - - 0 1', goal:'mate', text:'El rey está encerrado por sus piezas. ¡Caballo!' },
};

// Прокачка героя в замке
export const UPGRADES = [
  { id:'wisdom',   icon:'🧠', name:'Sabiduría', text:'+1 pista en cada partida contra un bot', max:3, cost:[20, 40, 70] },
  { id:'luck',     icon:'🍀', name:'Suerte',    text:'+10 % de diamantes por cada victoria', max:5, cost:[20, 35, 50, 70, 100] },
  { id:'strength', icon:'💪', name:'Fuerza',     text:'+2 de experiencia por cada tarea', max:5, cost:[15, 30, 45, 60, 80] },
];

// ---------- Достижения ----------
// check(S) → true, если выполнено. prog(S) → [сейчас, нужно]
export const ACHIEVEMENTS = [
  { id:'first',    icon:'👣', name:'Primer paso',       text:'Completa la primera lección', prize:10, prog: S => [Math.min(1, S.stats.lessons), 1] },
  { id:'streak7',  icon:'🔥', name:'Racha de fuego',   text:'7 días de práctica seguidos', prize:50, prog: S => [Math.min(7, S.streak.best || 0), 7] },
  { id:'knight',   icon:'🐴', name:'Maestro del caballo',      text:'100 jugadas correctas con el caballo', prize:40, prog: S => [Math.min(100, S.stats.knight), 100] },
  { id:'defender', icon:'🛡️', name:'Defensor',         text:'Escapar del jaque 10 veces en partidas', prize:30, prog: S => [Math.min(10, S.stats.escapes), 10] },
  { id:'tactic',   icon:'🎯', name:'Táctico',           text:'Resuelve 50 problemas', prize:60, prog: S => [Math.min(50, S.stats.puzzles), 50] },
  { id:'perfect',  icon:'✨', name:'Impecable',      text:'Completa una lección sin un solo error', prize:20, prog: S => [Math.min(1, S.stats.perfect), 1] },
  { id:'dragons',  icon:'🐉', name:'Señor de los dragones', text:'Conviértete en 5 dragones distintos', prize:80, prog: S => [Math.min(5, S.owned.costumes.filter(c => c[0] === 'f' && c.startsWith('fdr') || c === 'fdragon' || c === 'dragon').length), 5] },
  { id:'champion', icon:'🏆', name:'Campeón',          text:'Gana un torneo', prize:100, prog: S => [Math.min(1, S.stats.tournaments), 1] },
  { id:'legend',   icon:'👑', name:'Leyenda',          text:'100 días de práctica seguidos', prize:500, prog: S => [Math.min(100, S.streak.best || 0), 100] },
];

// ---------- Турнир ----------
export const TOURNAMENTS = [
  { id:'small', name:'Torneo de principiantes', icon:'🥉', bots:['chicken','bunny','cat'], prize:60 },
  { id:'mid',   name:'Torneo de maestros', icon:'🥈', bots:['wolf','fox','skeleton'], prize:150 },
  { id:'big',   name:'Gran torneo',  icon:'🥇', bots:['zombie','golem','dragon'], prize:300 },
];

// ---------- Сезонные события ----------
// from/to — 'ММ-ДД' (может переходить через Новый год)
export const EVENTS = [
  { id:'newyear',  name:'Año Nuevo', icon:'🎄', from:'12-01', to:'01-10', color:'#1d3557',
    text:'¡Ha llegado el Dragón de nieve! Completa 10 tareas en las fiestas y será tuyo.',
    goal:10, reward:{ costume:'fdrsnow' }, daily:20 },
  { id:'halloween',name:'Halloween', icon:'🎃', from:'10-20', to:'11-02', color:'#3c096c',
    text:'¡El Dragón fantasma ronda los tableros! Completa 10 tareas y será tuyo.',
    goal:10, reward:{ costume:'fdrghost' }, daily:20, pieceSet:'halloween' },
  { id:'easter',   name:'Búsqueda de huevos mágicos', icon:'🥚', from:'03-25', to:'04-25', color:'#52b788',
    text:'¡Los huevos mágicos se esconden en los cofres! Encuentra 5 y nacerá un dragoncito mascota.',
    goal:5, eggs:true, reward:{ pet:'babydragon' }, daily:15 },
  { id:'summer',   name:'Verano', icon:'☀️', from:'06-01', to:'08-31', color:'#f77f00',
    text:'¡Vacaciones de verano! Completa 15 tareas y recibirás gafas de playa y una sandía.',
    goal:15, reward:{ acc:'sunglasses', tool:'watermelon' }, daily:10 },
  { id:'chessday', name:'Día del Ajedrez: Gran torneo', icon:'♟️', from:'07-17', to:'07-23', color:'#2b2d42',
    text:'¡El 20 de julio es el Día Internacional del Ajedrez! Todos los premios de los torneos se duplican.',
    goal:3, reward:{ diamonds:100 }, daily:20, doubleTournament:true },
  { id:'pirates',  name:'Semana pirata', icon:'🏴‍☠️', from:'09-15', to:'09-25', color:'#264653',
    text:'Regalo personal de los creadores del juego: ¡un sombrero pirata y un loro mascota! Completa 5 tareas.',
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
  fish:    { name:'Pescado', icon:'🐟' },
  meat:    { name:'Carne', icon:'🍖' },
  leather: { name:'Cuero', icon:'🟫' },
  saddle:  { name:'Silla', icon:'🪢' },
};
export const SECRET_PLACES = [
  { id:'lake',    name:'Lago del pescador', icon:'🎣', kind:'gather', set:['m9','m12'], gives:{ fish:2 },
    text:'Resuelve problemas junto al lago y pescarás 2 peces. Puedes venir tantas veces como quieras.' },
  { id:'farm',    name:'Granja', icon:'🧑‍🌾', kind:'gather', set:['m2','m15'], gives:{ meat:2, leather:1 },
    text:'Ayuda al granjero y te dará carne y cuero. ¡Las ovejas y las vacas siguen sanas y felices!' },
  { id:'workshop',name:'Taller de sillas', icon:'🛠️', kind:'craft',
    text:'El artesano hace una silla con 3 trozos de cuero. ¡Con la silla puedes volar en un dragón!' },
  { id:'library', name:'Biblioteca secreta', icon:'📚', kind:'tame', set:['m14','m17'], dragon:'fbook', food:{ fish:3 }, pet:'knizhka',
    text:'Entre libros antiguos vive el Dragón de los libros, al que le encanta el pescado. Y entre las estanterías se esconde un gatito gris, Librito…' },
  { id:'underwater', name:'Reino submarino', icon:'🫧', kind:'tame', set:['m5','m11'], dragon:'fsea', food:{ fish:4 },
    text:'El Dragón marino nada entre corales. ¡Dómalo con pescado!' },
  { id:'potions', name:'Laboratorio de pociones', icon:'⚗️', kind:'tame', set:['m6','m16'], dragon:'fpotion', food:{ meat:3 },
    text:'El Dragón de pociones vigila los calderos. Le encanta la carne.' },
  { id:'cave',    name:'Cueva de los secretos', icon:'💎', kind:'tame', set:['m10','m13'], dragon:'fcave', food:{ meat:4 },
    text:'El Dragón de cristal duerme en el fondo de la cueva. ¡Ofrécele carne!' },
  { id:'pirates', name:'Isla de los piratas', icon:'🏴‍☠️', kind:'tame', bot:'pirateskel', dragon:'fpirate', food:{ fish:2, meat:2 },
    text:'Los esqueletos piratas vigilan a su dragón. Vence al capitán y doma al dragón con pescado y carne.' },
  { id:'sky',     name:'Vuelo a las Islas del Cielo', icon:'☁️', kind:'fly',
    text:'Necesitas una silla y cualquier dragón domado. ¡Las Islas del Cielo guardan muchos secretos!' },
];
export const PIRATE_BOT = { id:'pirateskel', name:'Capitán de los esqueletos marinos', level:3, prize:35, phrase:'¡Yo-ho-ho! ¡Entrega tus piezas!',
  story:'El Capitán de los esqueletos marinos navega en un viejo barco. ¡Le encanta atacar con las torres, como si fueran cañones!' };
