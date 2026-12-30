// Приключения, миры за порталами, достижения, сезонные события

// ---------- Миры и карты приключений ----------
// type: puzzle (set задач), bot, chest (награда), castle (замок), pet (спаси питомца — задача), portal (конец мира)
export const WORLDS = [
  { id:'normal', name:'Green World', icon:'🌳', need:0, bg:'linear-gradient(#b7e4c7,#74c69d)', road:'#d4a373', castleName:'Heroes’ Castle',
    stages:[
      { name:'Forest path', icon:'🌲', type:'puzzle', set:['m2','m8'], text:'Your first puzzles await on the path.' },
      { name:'River', icon:'🏞️', type:'chest', diamonds:10, text:'There’s a chest by the river!' },
      { name:'Hen’s Bridge', icon:'🌉', type:'bot', bot:'chicken', text:'The Hen guards the bridge. Beat her!' },
      { name:'Dark cave', icon:'🕳️', type:'puzzle', set:['m6','m15'], text:'It’s dark in the cave — find a mate to get through.' },
      { name:'Flower meadow', icon:'🌼', type:'chest', diamonds:15, blocks:true, text:'Blocks and treasure grow in the meadow.' },
      { name:'Kitty’s Tower', icon:'🗼', type:'bot', bot:'cat', text:'Kitty won’t let you into the tower without a game.' },
      { name:'Castle gates', icon:'🚪', type:'puzzle', set:['m1','m18','m11'], text:'Open the gates with three precise moves.' },
      { name:'Heroes’ Castle', icon:'🏰', type:'castle', text:'Here you can upgrade your hero and buy magic items!' },
    ] },
  { id:'sky', name:'Sky Islands', icon:'☁️', need:-1, bg:'linear-gradient(#caf0f8,#90e0ef)', road:'#ffffff', castleName:'Sky Palace',
    stages:[
      { name:'Cloud bridge', icon:'☁️', type:'puzzle', set:['f5','m12'], text:'The cloud bridge holds only with precise moves.' },
      { name:'Rainbow waterfall', icon:'🌈', type:'chest', diamonds:30, blocks:true, text:'There’s treasure under the waterfall!' },
      { name:'Owl’s Nest', icon:'🦉', type:'bot', bot:'owlsky', text:'The wise sky owl will test your wits.' },
      { name:'Floating garden', icon:'🌸', type:'puzzle', set:['f6','m14','c3'], text:'Tricky puzzles grow in the garden.' },
      { name:'Sky Palace', icon:'🏛️', type:'castle', text:'The rarest items — only here.' },
      { name:'Star portal', icon:'🌀', type:'portal', text:'Next stop: space! It opens in a future update.' },
    ] },
  { id:'fire', name:'Fire World', icon:'🔥', need:50, bg:'linear-gradient(#6a040f,#370617)', road:'#ff9f1c', castleName:'Fire fortress', dark:true,
    stages:[
      { name:'Fire gates', icon:'⛩️', type:'puzzle', set:['f1','f3'], text:'The gates open only for those who know their mates.' },
      { name:'Lava river', icon:'🌋', type:'chest', diamonds:25, blocks:true, text:'Treasure is scattered along the lava bank.' },
      { name:'Salamander’s lair', icon:'🦎', type:'bot', bot:'salamander', text:'The Salamander challenges you!' },
      { name:'Cave of trials', icon:'🔥', type:'puzzle', set:['f2','f5','f6'], text:'Three fiery trials in a row.' },
      { name:'Save the kitten!', icon:'🐱', type:'pet', pet:'firekitty', set:['f4'], text:'The red kitten is trapped — capture the enemy queen to save it!' },
      { name:'Fire Fox’s Tower', icon:'🦊', type:'bot', bot:'firefox', text:'The Fire Fox is slyer than an ordinary one.' },
      { name:'Phoenix’s Nest', icon:'🐦‍🔥', type:'bot', bot:'phoenix', text:'The Phoenix rules the Fire World. Defeat him!' },
      { name:'Fire fortress', icon:'🏯', type:'castle', text:'Fiery items you won’t find anywhere else.' },
      { name:'New portal', icon:'🌀', type:'portal', text:'You’ve passed every trial! A new portal will await you here.' },
    ] },
];
export const PORTAL_EVERY = 50;

// Боты Огненного мира
export const FIRE_BOTS = [
  { id:'owlsky', face:'owl', name:'Sky Owl', level:4, prize:70, world:'sky', phrase:'Hoo! Think above the clouds!',
    story:'The Sky Owl lives on the highest cloud. She sees the whole board from above and rarely makes mistakes.' },
  { id:'salamander', name:'Salamander', level:3, prize:40, world:'fire', phrase:'Hsss! Hot!',
    story:'The Salamander lives right in the lava. She’s fast and loves surprise knight attacks.' },
  { id:'firefox', name:'Fire Fox', level:4, prize:60, world:'fire', phrase:'My traps are on fire!',
    story:'The Fire Fox is Little Fox’s cousin, only twice as sly. She sees all your mistakes.' },
  { id:'phoenix', name:'Phoenix', level:5, prize:150, world:'fire', boss:true, phrase:'I rise from the ashes!',
    story:'The Phoenix rules the Fire World. He thinks three moves ahead and never gives up. Beat him and you’ll be the hero of two worlds!' },
];
export const FIRE_PUZZLES = {
  f1: { fen:'6k1/5ppp/8/8/8/8/5PPP/4R1K1 w - - 0 1', goal:'mate', text:'The rook leaps through fire to the back rank!' },
  f2: { fen:'7k/8/5N2/8/8/8/8/6RK w - - 0 1', goal:'mate', text:'Arabian mate: knight and rook together.' },
  f3: { fen:'4k3/4P3/4K3/8/8/8/8/7R w - - 0 1', goal:'mate', text:'King and pawn cover the squares, the rook strikes.' },
  f4: { fen:'4k3/8/8/8/2q5/8/3N4/4K3 w - - 0 1', goal:'capture:c4', text:'The queen guards the kitten’s square. Take her with the knight!' },
  f5: { fen:'k7/8/1K6/8/8/8/8/2Q5 w - - 0 1', goal:'mate', text:'Queen and king drive the enemy into the corner.' },
  f6: { fen:'kr6/pp6/8/1N6/8/8/8/6K1 w - - 0 1', goal:'mate', text:'The king is hemmed in by its own pieces. Knight!' },
};

// Прокачка героя в замке
export const UPGRADES = [
  { id:'wisdom',   icon:'🧠', name:'Wisdom', text:'+1 hint in every bot game', max:3, cost:[20, 40, 70] },
  { id:'luck',     icon:'🍀', name:'Luck',    text:'+10% diamonds for every win', max:5, cost:[20, 35, 50, 70, 100] },
  { id:'strength', icon:'💪', name:'Strength',     text:'+2 XP for every task', max:5, cost:[15, 30, 45, 60, 80] },
];

// ---------- Достижения ----------
// check(S) → true, если выполнено. prog(S) → [сейчас, нужно]
export const ACHIEVEMENTS = [
  { id:'first',    icon:'👣', name:'First step',       text:'Complete the first lesson', prize:10, prog: S => [Math.min(1, S.stats.lessons), 1] },
  { id:'streak7',  icon:'🔥', name:'Fire streak',   text:'7 days of practice in a row', prize:50, prog: S => [Math.min(7, S.streak.best || 0), 7] },
  { id:'knight',   icon:'🐴', name:'Knight master',      text:'100 correct knight moves', prize:40, prog: S => [Math.min(100, S.stats.knight), 100] },
  { id:'defender', icon:'🛡️', name:'Defender',         text:'Escape check 10 times in games', prize:30, prog: S => [Math.min(10, S.stats.escapes), 10] },
  { id:'tactic',   icon:'🎯', name:'Tactician',           text:'Solve 50 puzzles', prize:60, prog: S => [Math.min(50, S.stats.puzzles), 50] },
  { id:'perfect',  icon:'✨', name:'Flawless',      text:'Complete a lesson without a single mistake', prize:20, prog: S => [Math.min(1, S.stats.perfect), 1] },
  { id:'dragons',  icon:'🐉', name:'Dragon Lord', text:'Become 5 different dragons', prize:80, prog: S => [Math.min(5, S.owned.costumes.filter(c => c[0] === 'f' && c.startsWith('fdr') || c === 'fdragon' || c === 'dragon').length), 5] },
  { id:'champion', icon:'🏆', name:'Champion',          text:'Win a tournament', prize:100, prog: S => [Math.min(1, S.stats.tournaments), 1] },
  { id:'legend',   icon:'👑', name:'Legend',          text:'100 days of practice in a row', prize:500, prog: S => [Math.min(100, S.streak.best || 0), 100] },
];

// ---------- Турнир ----------
export const TOURNAMENTS = [
  { id:'small', name:'Beginners’ tournament', icon:'🥉', bots:['chicken','bunny','cat'], prize:60 },
  { id:'mid',   name:'Masters’ tournament', icon:'🥈', bots:['wolf','fox','skeleton'], prize:150 },
  { id:'big',   name:'Grand tournament',  icon:'🥇', bots:['zombie','golem','dragon'], prize:300 },
];

// ---------- Сезонные события ----------
// from/to — 'ММ-ДД' (может переходить через Новый год)
export const EVENTS = [
  { id:'newyear',  name:'New Year', icon:'🎄', from:'12-01', to:'01-10', color:'#1d3557',
    text:'The Snow Dragon has arrived! Complete 10 tasks over the holidays and he’s yours.',
    goal:10, reward:{ costume:'fdrsnow' }, daily:20 },
  { id:'halloween',name:'Halloween', icon:'🎃', from:'10-20', to:'11-02', color:'#3c096c',
    text:'The Ghost Dragon roams the boards! Complete 10 tasks and he’s yours.',
    goal:10, reward:{ costume:'fdrghost' }, daily:20, pieceSet:'halloween' },
  { id:'easter',   name:'Magic egg hunt', icon:'🥚', from:'03-25', to:'04-25', color:'#52b788',
    text:'Magic eggs are hiding in chests! Find 5 eggs and a baby dragon pet will hatch.',
    goal:5, eggs:true, reward:{ pet:'babydragon' }, daily:15 },
  { id:'summer',   name:'Summer', icon:'☀️', from:'06-01', to:'08-31', color:'#f77f00',
    text:'Summer holidays! Complete 15 tasks to get sunglasses and a watermelon.',
    goal:15, reward:{ acc:'sunglasses', tool:'watermelon' }, daily:10 },
  { id:'chessday', name:'Chess Day — Grand tournament', icon:'♟️', from:'07-17', to:'07-23', color:'#2b2d42',
    text:'20 July is International Chess Day! All tournament prizes are doubled.',
    goal:3, reward:{ diamonds:100 }, daily:20, doubleTournament:true },
  { id:'pirates',  name:'Pirate week', icon:'🏴‍☠️', from:'09-15', to:'09-25', color:'#264653',
    text:'A personal gift from the game’s creators: a pirate hat and a parrot pet! Complete 5 tasks.',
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
  fish:    { name:'Fish', icon:'🐟' },
  meat:    { name:'Meat', icon:'🍖' },
  leather: { name:'Leather', icon:'🟫' },
  saddle:  { name:'Saddle', icon:'🪢' },
};
export const SECRET_PLACES = [
  { id:'lake',    name:'Fisher’s lake', icon:'🎣', kind:'gather', set:['m9','m12'], gives:{ fish:2 },
    text:'Solve puzzles by the lake to catch 2 fish. Come back as often as you like.' },
  { id:'farm',    name:'Farm', icon:'🧑‍🌾', kind:'gather', set:['m2','m15'], gives:{ meat:2, leather:1 },
    text:'Help the farmer and he’ll give you meat and leather. The sheep and cows stay safe and happy!' },
  { id:'workshop',name:'Saddle workshop', icon:'🛠️', kind:'craft',
    text:'The craftsman makes a saddle from 3 pieces of leather. With a saddle you can fly on a dragon!' },
  { id:'library', name:'Secret Library', icon:'📚', kind:'tame', set:['m14','m17'], dragon:'fbook', food:{ fish:3 }, pet:'knizhka',
    text:'The Book Dragon lives among ancient books — he loves fish. And a grey kitten called Booky hides between the shelves…' },
  { id:'underwater', name:'Underwater Kingdom', icon:'🫧', kind:'tame', set:['m5','m11'], dragon:'fsea', food:{ fish:4 },
    text:'The Sea Dragon swims among the corals. Tame him with fish!' },
  { id:'potions', name:'Potion lab', icon:'⚗️', kind:'tame', set:['m6','m16'], dragon:'fpotion', food:{ meat:3 },
    text:'The Potion Dragon guards the cauldrons. He loves meat.' },
  { id:'cave',    name:'Cave of secrets', icon:'💎', kind:'tame', set:['m10','m13'], dragon:'fcave', food:{ meat:4 },
    text:'The Crystal Dragon sleeps deep in the cave. Treat him to some meat!' },
  { id:'pirates', name:'Pirate island', icon:'🏴‍☠️', kind:'tame', bot:'pirateskel', dragon:'fpirate', food:{ fish:2, meat:2 },
    text:'Skeleton pirates guard their dragon. Beat the captain, then tame the dragon with fish and meat.' },
  { id:'sky',     name:'Flight to the Sky Islands', icon:'☁️', kind:'fly',
    text:'You need a saddle and any tamed dragon. The Sky Islands hold many more secrets!' },
];
export const PIRATE_BOT = { id:'pirateskel', name:'Skeleton Sea Captain', level:3, prize:35, phrase:'Yo-ho-ho! Hand over your pieces!',
  story:'The Skeleton Sea Captain sails an old ship. He loves attacking with rooks — like cannons!' };
