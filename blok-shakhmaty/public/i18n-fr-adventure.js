// Приключения, миры за порталами, достижения, сезонные события

// ---------- Миры и карты приключений ----------
// type: puzzle (set задач), bot, chest (награда), castle (замок), pet (спаси питомца — задача), portal (конец мира)
export const WORLDS = [
  { id:'normal', name:'Monde vert', icon:'🌳', need:0, bg:'linear-gradient(#b7e4c7,#74c69d)', road:'#d4a373', castleName:'Château des héros',
    stages:[
      { name:'Sentier forestier', icon:'🌲', type:'puzzle', set:['m2','m8'], text:'Les premières énigmes t’attendent sur le sentier.' },
      { name:'Rivière', icon:'🏞️', type:'chest', diamonds:10, text:'Il y a un coffre près de la rivière !' },
      { name:'Pont de la Poulette', icon:'🌉', type:'bot', bot:'chicken', text:'La Poulette garde le pont. Bats-la !' },
      { name:'Grotte sombre', icon:'🕳️', type:'puzzle', set:['m6','m15'], text:'Il fait noir dans la grotte — trouve le mat pour passer.' },
      { name:'Prairie fleurie', icon:'🌼', type:'chest', diamonds:15, blocks:true, text:'Des cubes et des trésors poussent dans la prairie.' },
      { name:'Tour de Chaton', icon:'🗼', type:'bot', bot:'cat', text:'Chaton ne te laisse pas entrer sans une partie.' },
      { name:'Portes du château', icon:'🚪', type:'puzzle', set:['m1','m18','m11'], text:'Ouvre les portes en trois coups précis.' },
      { name:'Château des héros', icon:'🏰', type:'castle', text:'Ici tu peux améliorer ton héros et acheter des objets magiques !' },
    ] },
  { id:'sky', name:'Îles célestes', icon:'☁️', need:-1, bg:'linear-gradient(#caf0f8,#90e0ef)', road:'#ffffff', castleName:'Palais céleste',
    stages:[
      { name:'Pont de nuages', icon:'☁️', type:'puzzle', set:['f5','m12'], text:'Le pont de nuages ne tient que grâce à des coups précis.' },
      { name:'Cascade arc-en-ciel', icon:'🌈', type:'chest', diamonds:30, blocks:true, text:'Un trésor sous la cascade !' },
      { name:'Nid du Hibou', icon:'🦉', type:'bot', bot:'owlsky', text:'Le sage hibou céleste va tester ton intelligence.' },
      { name:'Jardin flottant', icon:'🌸', type:'puzzle', set:['f6','m14','c3'], text:'Des problèmes astucieux poussent dans le jardin.' },
      { name:'Palais céleste', icon:'🏛️', type:'castle', text:'Les objets les plus rares — seulement ici.' },
      { name:'Portail des étoiles', icon:'🌀', type:'portal', text:'Prochaine étape : l’espace ! Il ouvrira dans une prochaine mise à jour.' },
    ] },
  { id:'fire', name:'Monde de feu', icon:'🔥', need:50, bg:'linear-gradient(#6a040f,#370617)', road:'#ff9f1c', castleName:'Forteresse de feu', dark:true,
    stages:[
      { name:'Portes de feu', icon:'⛩️', type:'puzzle', set:['f1','f3'], text:'Les portes ne s’ouvrent qu’à ceux qui connaissent les mats.' },
      { name:'Rivière de lave', icon:'🌋', type:'chest', diamonds:25, blocks:true, text:'Des trésors sont éparpillés au bord de la lave.' },
      { name:'Antre de la Salamandre', icon:'🦎', type:'bot', bot:'salamander', text:'La Salamandre te défie !' },
      { name:'Grotte des épreuves', icon:'🔥', type:'puzzle', set:['f2','f5','f6'], text:'Trois épreuves de feu d’affilée.' },
      { name:'Sauve le chaton !', icon:'🐱', type:'pet', pet:'firekitty', set:['f4'], text:'Le chaton rouge est piégé — prends la dame ennemie pour le sauver !' },
      { name:'Tour de la Renarde de feu', icon:'🦊', type:'bot', bot:'firefox', text:'La Renarde de feu est plus rusée qu’une renarde ordinaire.' },
      { name:'Nid du Phénix', icon:'🐦‍🔥', type:'bot', bot:'phoenix', text:'Le Phénix règne sur le Monde de feu. Bats-le !' },
      { name:'Forteresse de feu', icon:'🏯', type:'castle', text:'Des objets de feu introuvables ailleurs.' },
      { name:'Nouveau portail', icon:'🌀', type:'portal', text:'Tu as réussi toutes les épreuves ! Un nouveau portail t’attendra ici.' },
    ] },
];
export const PORTAL_EVERY = 50;

// Боты Огненного мира
export const FIRE_BOTS = [
  { id:'owlsky', face:'owl', name:'Hibou céleste', level:4, prize:70, world:'sky', phrase:'Hou hou ! Pense plus haut que les nuages !',
    story:'Le Hibou céleste vit sur le plus haut nuage. Il voit tout l’échiquier d’en haut et se trompe rarement.' },
  { id:'salamander', name:'Salamandre', level:3, prize:40, world:'fire', phrase:'Chhh ! Ça brûle !',
    story:'La Salamandre vit dans la lave. Elle est rapide et adore les attaques surprises au cavalier.' },
  { id:'firefox', name:'Renarde de feu', level:4, prize:60, world:'fire', phrase:'Mes pièges brûlent !',
    story:'La Renarde de feu est la cousine de Petite renarde, en deux fois plus rusée. Elle voit toutes tes erreurs.' },
  { id:'phoenix', name:'Phénix', level:5, prize:150, world:'fire', boss:true, phrase:'Je renais de mes cendres !',
    story:'Le Phénix règne sur le Monde de feu. Il voit trois coups à l’avance et n’abandonne jamais. Bats-le et tu deviendras l’héroïne de deux mondes !' },
];
export const FIRE_PUZZLES = {
  f1: { fen:'6k1/5ppp/8/8/8/8/5PPP/4R1K1 w - - 0 1', goal:'mate', text:'La tour saute à travers le feu jusqu’à la dernière rangée !' },
  f2: { fen:'7k/8/5N2/8/8/8/8/6RK w - - 0 1', goal:'mate', text:'Mat arabe : cavalier et tour ensemble.' },
  f3: { fen:'4k3/4P3/4K3/8/8/8/8/7R w - - 0 1', goal:'mate', text:'Le roi et le pion tiennent les cases, la tour frappe.' },
  f4: { fen:'4k3/8/8/8/2q5/8/3N4/4K3 w - - 0 1', goal:'capture:c4', text:'La dame garde la case du chaton. Prends-la avec le cavalier !' },
  f5: { fen:'k7/8/1K6/8/8/8/8/2Q5 w - - 0 1', goal:'mate', text:'La dame et le roi acculent l’ennemi dans le coin.' },
  f6: { fen:'kr6/pp6/8/1N6/8/8/8/6K1 w - - 0 1', goal:'mate', text:'Le roi est coincé par ses pièces. Cavalier !' },
};

// Прокачка героя в замке
export const UPGRADES = [
  { id:'wisdom',   icon:'🧠', name:'Sagesse', text:'+1 indice dans chaque partie contre un bot', max:3, cost:[20, 40, 70] },
  { id:'luck',     icon:'🍀', name:'Chance',    text:'+10 % de diamants par victoire', max:5, cost:[20, 35, 50, 70, 100] },
  { id:'strength', icon:'💪', name:'Force',     text:'+2 XP par tâche', max:5, cost:[15, 30, 45, 60, 80] },
];

// ---------- Достижения ----------
// check(S) → true, если выполнено. prog(S) → [сейчас, нужно]
export const ACHIEVEMENTS = [
  { id:'first',    icon:'👣', name:'Premier pas',       text:'Termine la première leçon', prize:10, prog: S => [Math.min(1, S.stats.lessons), 1] },
  { id:'streak7',  icon:'🔥', name:'Série de feu',   text:'7 jours d’entraînement d’affilée', prize:50, prog: S => [Math.min(7, S.streak.best || 0), 7] },
  { id:'knight',   icon:'🐴', name:'Maître du cavalier',      text:'100 bons coups de cavalier', prize:40, prog: S => [Math.min(100, S.stats.knight), 100] },
  { id:'defender', icon:'🛡️', name:'Défenseur',         text:'Échapper à l’échec 10 fois en partie', prize:30, prog: S => [Math.min(10, S.stats.escapes), 10] },
  { id:'tactic',   icon:'🎯', name:'Tacticien',           text:'Résous 50 problèmes', prize:60, prog: S => [Math.min(50, S.stats.puzzles), 50] },
  { id:'perfect',  icon:'✨', name:'Parfait',      text:'Termine une leçon sans aucune erreur', prize:20, prog: S => [Math.min(1, S.stats.perfect), 1] },
  { id:'dragons',  icon:'🐉', name:'Seigneur des dragons', text:'Deviens 5 dragons différents', prize:80, prog: S => [Math.min(5, S.owned.costumes.filter(c => c[0] === 'f' && c.startsWith('fdr') || c === 'fdragon' || c === 'dragon').length), 5] },
  { id:'champion', icon:'🏆', name:'Champion',          text:'Gagne un tournoi', prize:100, prog: S => [Math.min(1, S.stats.tournaments), 1] },
  { id:'legend',   icon:'👑', name:'Légende',          text:'100 jours d’entraînement d’affilée', prize:500, prog: S => [Math.min(100, S.streak.best || 0), 100] },
];

// ---------- Турнир ----------
export const TOURNAMENTS = [
  { id:'small', name:'Tournoi des débutants', icon:'🥉', bots:['chicken','bunny','cat'], prize:60 },
  { id:'mid',   name:'Tournoi des maîtres', icon:'🥈', bots:['wolf','fox','skeleton'], prize:150 },
  { id:'big',   name:'Grand tournoi',  icon:'🥇', bots:['zombie','golem','dragon'], prize:300 },
];

// ---------- Сезонные события ----------
// from/to — 'ММ-ДД' (может переходить через Новый год)
export const EVENTS = [
  { id:'newyear',  name:'Nouvel An', icon:'🎄', from:'12-01', to:'01-10', color:'#1d3557',
    text:'Le Dragon des neiges est arrivé ! Fais 10 tâches pendant les fêtes et il sera à toi.',
    goal:10, reward:{ costume:'fdrsnow' }, daily:20 },
  { id:'halloween',name:'Halloween', icon:'🎃', from:'10-20', to:'11-02', color:'#3c096c',
    text:'Le Dragon fantôme rôde sur les échiquiers ! Fais 10 tâches et il est à toi.',
    goal:10, reward:{ costume:'fdrghost' }, daily:20, pieceSet:'halloween' },
  { id:'easter',   name:'Chasse aux œufs magiques', icon:'🥚', from:'03-25', to:'04-25', color:'#52b788',
    text:'Des œufs magiques se cachent dans les coffres ! Trouve-en 5 et un bébé dragon en sortira.',
    goal:5, eggs:true, reward:{ pet:'babydragon' }, daily:15 },
  { id:'summer',   name:'Été', icon:'☀️', from:'06-01', to:'08-31', color:'#f77f00',
    text:'Vacances d’été ! Fais 15 tâches pour gagner des lunettes de plage et une pastèque.',
    goal:15, reward:{ acc:'sunglasses', tool:'watermelon' }, daily:10 },
  { id:'chessday', name:'Journée des échecs — Grand tournoi', icon:'♟️', from:'07-17', to:'07-23', color:'#2b2d42',
    text:'Le 20 juillet, c’est la Journée internationale des échecs ! Tous les prix des tournois sont doublés.',
    goal:3, reward:{ diamonds:100 }, daily:20, doubleTournament:true },
  { id:'pirates',  name:'Semaine pirate', icon:'🏴‍☠️', from:'09-15', to:'09-25', color:'#264653',
    text:'Un cadeau des créateurs du jeu : un chapeau de pirate et un perroquet ! Fais 5 tâches.',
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
  fish:    { name:'Poisson', icon:'🐟' },
  meat:    { name:'Viande', icon:'🍖' },
  leather: { name:'Cuir', icon:'🟫' },
  saddle:  { name:'Selle', icon:'🪢' },
};
export const SECRET_PLACES = [
  { id:'lake',    name:'Lac du pêcheur', icon:'🎣', kind:'gather', set:['m9','m12'], gives:{ fish:2 },
    text:'Résous des problèmes près du lac et attrape 2 poissons. Reviens autant que tu veux.' },
  { id:'farm',    name:'Ferme', icon:'🧑‍🌾', kind:'gather', set:['m2','m15'], gives:{ meat:2, leather:1 },
    text:'Aide le fermier, il te donnera de la viande et du cuir. Les moutons et les vaches restent sains et heureux !' },
  { id:'workshop',name:'Atelier de selles', icon:'🛠️', kind:'craft',
    text:'L’artisan fabrique une selle avec 3 morceaux de cuir. Avec une selle, tu peux voler à dos de dragon !' },
  { id:'library', name:'Bibliothèque secrète', icon:'📚', kind:'tame', set:['m14','m17'], dragon:'fbook', food:{ fish:3 }, pet:'knizhka',
    text:'Parmi les livres anciens vit le Dragon des livres — il adore le poisson. Et entre les étagères se cache un chaton gris, Bouquin…' },
  { id:'underwater', name:'Royaume sous-marin', icon:'🫧', kind:'tame', set:['m5','m11'], dragon:'fsea', food:{ fish:4 },
    text:'Le Dragon des mers nage parmi les coraux. Apprivoise-le avec du poisson !' },
  { id:'potions', name:'Laboratoire des potions', icon:'⚗️', kind:'tame', set:['m6','m16'], dragon:'fpotion', food:{ meat:3 },
    text:'Le Dragon des potions garde les chaudrons. Il adore la viande.' },
  { id:'cave',    name:'Grotte des secrets', icon:'💎', kind:'tame', set:['m10','m13'], dragon:'fcave', food:{ meat:4 },
    text:'Le Dragon de cristal dort au fond de la grotte. Offre-lui de la viande !' },
  { id:'pirates', name:'Île des pirates', icon:'🏴‍☠️', kind:'tame', bot:'pirateskel', dragon:'fpirate', food:{ fish:2, meat:2 },
    text:'Les squelettes pirates gardent leur dragon. Bats le capitaine, puis apprivoise le dragon avec du poisson et de la viande.' },
  { id:'sky',     name:'Vol vers les îles célestes', icon:'☁️', kind:'fly',
    text:'Il faut une selle et un dragon apprivoisé. Les îles célestes cachent encore bien des secrets !' },
];
export const PIRATE_BOT = { id:'pirateskel', name:'Capitaine des squelettes des mers', level:3, prize:35, phrase:'Yo-ho-ho ! Rends tes pièces !',
  story:'Le capitaine des squelettes des mers navigue sur un vieux navire. Il adore attaquer avec ses tours — comme des canons !' };
