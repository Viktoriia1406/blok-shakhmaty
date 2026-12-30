// Блок-Шахматы — всё приложение
import { Chess } from '/lib/chess.js';
import * as ART from '/i18n-uk-art.js';
import { STAR_LESSONS, PUZZLES, BOTS, BOT_ALT, LEVELS, PATH, PHRASES, EMOJIS } from '/i18n-uk-lessons.js';
import * as ADV from '/i18n-uk-adventure.js';
import { startMusic, stopMusic, setMusicVolume, isPlaying } from '/music.js';
import { PLANE_LEVELS, parse as planeParse, canStep, solved as planeSolved, solve as planeSolve } from '/plane.js';

// ================= Состояние =================
// ---------- Игроки (профили) на этом устройстве ----------
const PKEY = 'blockchess_profiles';
let PROF = null;
try { PROF = JSON.parse(localStorage.getItem(PKEY) || 'null'); } catch {}
if (!PROF || !PROF.list) {
  PROF = { active: 'p1', list: [] };
  try { const old = localStorage.getItem('blockchess_v1'); if (old) { localStorage.setItem('blockchess_v1:p1', old); PROF.list.push({ id: 'p1', name: JSON.parse(old).name || 'Гравець' }); } } catch {}
}
const saveProf = () => { try { localStorage.setItem(PKEY, JSON.stringify(PROF)); } catch {} };
if (!PROF.list.find(p => p.id === PROF.active)) PROF.list.push({ id: PROF.active, name: '' });
saveProf();
const KEY = 'blockchess_v1:' + PROF.active;
const XP_PER_LEVEL = 100;
const POTION_PRICE = 30, POTION_MIN = 10;
const DEF = () => ({
  onboarded:false, name:'', level:1, animalsOnly:false,
  costume:'cat', acc:'', tool:'', shirt:'',
  owned:{ costumes:['cat','blackcat'], shirts:[''], acc:[], tools:[] },
  pieces:{}, done:{}, diamonds:40, music:false, musicVol:0.5, trophies:0, beaten:{},
  xpLevel:1, xpBar:0, xpTotal:0, potionUntil:0, potions:1,
  streak:{ last:'', count:0 }, activities:0, planeLevel:0,
  pieceSet:'blocky', board:'grass', blocks:{}, hasWorld:false, world:{},
  rewardedOnline:{}, token:'', tab:'path',
  portals:['normal'], pets:[], pet:'', up:{ wisdom:0, luck:0, strength:0 }, rank:0,
  stats:{ lessons:0, knight:0, escapes:0, puzzles:0, perfect:0, tournaments:0 }, ach:{}, ev:{}, birthday:'', bdayYear:0,
  ui:'kids', pathMode:'lessons', advWorld:'normal', tour:null, items:{ fish:0, meat:0, leather:0, saddle:0 }, secPass:{},
});
Object.assign(PUZZLES, ADV.FIRE_PUZZLES);
BOTS.push(...ADV.FIRE_BOTS, { ...ADV.PIRATE_BOT, hidden:true });
const RANKS = [
  { name:'Новачок', cost:0 }, { name:'Учень', cost:25 }, { name:'Маленький дракон', cost:25 }, { name:'Шаховий лицар', cost:25 },
  { name:'Магістр тактики', cost:29 }, { name:'Великий стратег', cost:45 }, { name:'Королівський майстер', cost:45 }, { name:'Легендарний дракон', cost:115 },
];
let S;
try { S = Object.assign(DEF(), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch { S = DEF(); }
if (!S.token) S.token = (crypto.randomUUID ? crypto.randomUUID() : 'u' + Math.random().toString(36).slice(2) + Date.now());
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {}
  const me = PROF.list.find(p => p.id === PROF.active);
  if (me && S.name && me.name !== S.name) { me.name = S.name; saveProf(); }
}
// Переход со старой версии: персонаж всегда животное, новогодние наряды → украшения
(function migrate() {
  const ny = { santa:'santahat', reindeer:'antlers', snowman:'scarf', tree:'treestar' };
  for (const [o, a] of Object.entries(ny)) if (S.owned.costumes.includes(o) && !S.owned.acc.includes(a)) S.owned.acc.push(a);
  S.owned.costumes = [...new Set(['cat', 'blackcat', ...S.owned.costumes.filter(id => ART.isChar(id))])];
  if (!ART.isChar(S.costume)) S.costume = 'cat';
  S.owned.acc = S.owned.acc.filter(id => ART.ACCESSORIES[id]);
  S.owned.tools = S.owned.tools.filter(id => ART.TOOLS[id]);
  S.owned.shirts = S.owned.shirts.filter(id => id in ART.SHIRTS); if (!S.owned.shirts.includes('')) S.owned.shirts.push('');
  if (!(S.shirt in ART.SHIRTS) || !S.owned.shirts.includes(S.shirt)) S.shirt = '';
  if (S.acc && !ART.ACCESSORIES[S.acc]) S.acc = ''; if (S.tool && !ART.TOOLS[S.tool]) S.tool = '';
  const d = DEF(); S.stats = { ...d.stats, ...S.stats }; S.up = { ...d.up, ...S.up }; S.items = { ...d.items, ...S.items };
  if (!S.portals.includes('normal')) S.portals.unshift('normal');
  S.streak.best = Math.max(S.streak.best || 0, S.streak.count || 0);
})();
save();

// ================= Утилиты =================
const $ = sel => document.querySelector(sel);
const app = $('#app');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));
const rnd = a => a[Math.floor(Math.random() * a.length)];
const sleep = ms => new Promise(r => setTimeout(r, ms));
const SRV = {"Вы не игрок":"Ви не гравець","Вы уже друзья!":"Ви вже друзі!","Ждём соперника":"Чекаємо суперника","Игрок с таким кодом не найден":"Гравця з таким кодом не знайдено","Невозможный ход":"Неможливий хід","Нельзя":"Не можна","Нет токена":"Немає токена","Партия окончена":"Партію завершено","Партия с таким кодом не найдена":"Партію з таким кодом не знайдено","Сегодня ты уже отправляла подарок этому другу. Завтра можно снова!":"Сьогодні ти вже надсилала подарунок цьому другові. Завтра можна знову!","Сейчас не ваш ход":"Зараз не ваш хід","Слишком много друзей":"Забагато друзів","Сначала открой игру ещё раз":"Спочатку відкрий гру ще раз","Соперника ещё нет":"Суперника ще немає","Это не твой друг":"Це не твій друг","Это твой собственный код 🙂":"Це твій власний код 🙂"};
const LANGS = [['ru', 'Русский'], ['uk', 'Українська'], ['es', 'Español'], ['en-US', 'English (US)'], ['en-GB', 'English (UK)'], ['fr', 'Français']];
const curLang = () => window.__LANG || 'ru';
const langPicker = () => `<div class="langs">${LANGS.map(([id, n]) => `<button class="${curLang() === id ? 'on' : ''}" data-act="lang" data-v="${id}">${n}</button>`).join('')}</div>`;
function setLang(v) { if (v === curLang()) return; try { localStorage.setItem('blockchess_lang', v); } catch (e) {} location.reload(); }
function toast(msg, ms = 2400) { const t = $('#toast'); t.textContent = SRV[msg] || msg; t.classList.add('show'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), ms); }
const vib = (ms = 12) => navigator.vibrate && navigator.vibrate(ms);
const myAvatar = () => ART.avatarURL(S.costume, S.acc, S.tool, S.shirt);
// Аватар + питомец рядом
function avHTML(sk, h, extra = '') {
  sk = sk || {};
  const pet = sk.pet && ART.PETS[sk.pet] ? `<img class="px pet" src="${ART.petURL(sk.pet)}">` : '';
  return `<span class="avw ${extra}" style="height:${h}px"><img class="px" src="${ART.avatarURL(sk.costume || 'cat', sk.acc || '', sk.tool || '', sk.shirt || '')}" style="height:${h}px">${pet}</span>`;
}
const mySkin = () => ({ costume: S.costume, acc: S.acc, tool: S.tool, shirt: S.shirt, pet: S.pet });
const myAvHTML = (h, extra = '') => avHTML(mySkin(), h, (S.rank >= 5 ? 'glow ' : '') + extra);
const rankName = () => RANKS[S.rank].name;
const potionActive = () => S.potionUntil > Date.now();
const today = () => new Date().toLocaleDateString('sv');
const pics = () => ART.activePics(S.animalsOnly, S.portals);
function botView(b) { const a = S.animalsOnly && BOT_ALT[b.id]; return { ...b, face: a ? a.face : (b.face || b.id), name: a ? a.name : b.name, story: a ? a.story : b.story }; }

// Шторки (модальные окна снизу) — промис закрывается, когда окно закрыли
function sheet(html, mount) {
  return new Promise(resolve => {
    const bg = document.createElement('div');
    bg.className = 'sheet-bg';
    bg.innerHTML = `<div class="sheet">${html}</div>`;
    $('#sheets').appendChild(bg);
    let done = false;
    const close = v => { if (done) return; done = true; bg.remove(); resolve(v); };
    bg.addEventListener('click', e => { if (e.target === bg && bg.dataset.lock !== '1') close(); });
    mount && mount(bg.querySelector('.sheet'), close, bg);
  });
}

// ================= Экономика =================
function touchStreak() {
  const t = today();
  if (S.streak.last === t) return;
  const y = new Date(Date.now() - 864e5).toLocaleDateString('sv');
  S.streak.count = S.streak.last === y ? S.streak.count + 1 : 1;
  S.streak.last = t;
  S.streak.best = Math.max(S.streak.best || 0, S.streak.count);
  if (S.streak.count % STREAK_DAYS === 0) { S.diamonds += STREAK_PRIZE; S.streakBonus = S.streak.count; }
}
const STREAK_DAYS = 5, STREAK_PRIZE = 115;
async function streakSheet() {
  if (!S.streakBonus) return;
  const n = S.streakBonus; S.streakBonus = 0; save();
  await sheet(`<div class="big-emoji">🔥</div><h2>${n} днів поспіль!</h2>
    <p class="center" style="font-size:18px">Ти займалася ${n} днів без пропусків — ось подарунок:</p>
    <div class="center" style="font-size:44px;font-weight:900;color:var(--blue)">💎 ${STREAK_PRIZE}</div>
    <p class="center muted">Наступний подарунок — через ${STREAK_DAYS} днів. Не пропускай!</p>
    <button class="btn gold" id="ok">Ура!</button>`, (el, close, bg) => { bg.dataset.lock = '1'; el.querySelector('#ok').onclick = () => close(); });
}
function addXP(n) {
  const mult = potionActive() ? 3 : 1;
  const gained = n * mult;
  S.xpBar += gained; S.xpTotal += gained;
  const ups = [];
  while (S.xpBar >= XP_PER_LEVEL) { S.xpBar -= XP_PER_LEVEL; S.xpLevel++; S.diamonds += 50; ups.push(S.xpLevel); }
  return { gained, mult, ups };
}
function grantPieces(n) {
  const got = [], completed = [];
  for (let k = 0; k < n; k++) {
    const pic = pics().find(p => (S.pieces[p.id] || []).length < 9);
    if (!pic) { S.diamonds += 5; got.push({ bonus: 5 }); continue; }
    const have = S.pieces[pic.id] || (S.pieces[pic.id] = []);
    const miss = [...Array(9).keys()].filter(i => !have.includes(i));
    const idx = rnd(miss);
    have.push(idx);
    got.push({ pic: pic.id, idx });
    if (have.length === 9) {
      completed.push(pic);
      if (pic.costume && !S.owned.costumes.includes(pic.costume)) S.owned.costumes.push(pic.costume);
      if (pic.acc && !S.owned.acc.includes(pic.acc)) S.owned.acc.push(pic.acc);
      if (pic.tool && !S.owned.tools.includes(pic.tool)) S.owned.tools.push(pic.tool);
    }
  }
  return { got, completed };
}
const COMMON_BLOCKS = ['dirt','grass','stone','planks','log','leaves','glass','sand','brick'];
function grantBlocks(list) { list.forEach(([id, n]) => S.blocks[id] = (S.blocks[id] || 0) + n); return list; }
function randomBlocks(kinds, each) { const out = []; for (let i = 0; i < kinds; i++) out.push([rnd(COMMON_BLOCKS), each]); return out; }

const RARITY = {
  common:    { name:'Звичайний',     color:'#9e9e9e', icon:'📦' },
  rare:      { name:'Рідкісний',      color:'#1cb0f6', icon:'🎁' },
  epic:      { name:'Епічний',   color:'#ce82ff', icon:'💜' },
  legendary: { name:'Легендарний', color:'#ffc800', icon:'🌟' },
};
function rollGift(level) {
  const r = Math.random();
  const rarity = r < .04 ? 'legendary' : r < .16 ? 'epic' : r < .42 ? 'rare' : 'common';
  const items = [];
  const blocks = rarity === 'common' ? randomBlocks(2, 3) : rarity === 'rare' ? randomBlocks(3, 4) : rarity === 'epic' ? randomBlocks(3, 5) : [...randomBlocks(2, 6), ['gold', 3], ['gem', 3]];
  grantBlocks(blocks);
  blocks.forEach(([id, n]) => items.push({ img: ART.blockURL(id), text: `${ART.BLOCKS[id].name} ×${n}` }));
  if (rarity === 'rare') { S.diamonds += 20; items.push({ icon:'💎', text:'+20 діамантів' }); }
  if (rarity === 'epic' || rarity === 'legendary') { S.potions++; items.push({ icon:'🧪', text:'Пляшечка потрійного досвіду' }); }
  if (rarity === 'legendary') { S.diamonds += 100; items.push({ icon:'💎', text:'+100 діамантів' }); }
  if (!S.hasWorld && (rarity !== 'common' || level >= 3)) {
    S.hasWorld = true; grantBlocks([['grass', 10], ['dirt', 10], ['planks', 8], ['log', 6], ['leaves', 8]]);
    items.unshift({ icon:'🗺️', text:'Будівельний майданчик «Мій світ»!' });
  }
  return { rarity, items };
}

// ================= Окна наград =================
function tileHTML(picId, idx) {
  const x = (idx % 3) * 50, y = Math.floor(idx / 3) * 50;
  return `<div class="tile" style="background-image:url(${ART.picURL(picId)});background-position:${x}% ${y}%"></div>`;
}
async function rewardSheet({ title, emoji, diamonds, xpr, pieces, blocks, trophy, food }) {
  await sheet(`
    <div class="big-emoji">${emoji}</div><h2>${esc(title)}</h2>
    <p class="center muted" id="tapchest">Натисни на скриню!</p>
    <div class="chest" id="chest">🎁</div>
    <div id="loot" style="display:none">
      <div class="rewards">
        ${diamonds ? `<div class="rw">💎 +${diamonds}</div>` : ''}
        <div class="rw">⭐ +${xpr.gained} досвіду${xpr.mult > 1 ? ' 🧪×3' : ''}</div>
        ${trophy ? '<div class="rw">🏆 +1 кубок</div>' : ''}
        ${food ? `<div class="rw">${ADV.ITEMS[food].icon} +1 ${ADV.ITEMS[food].name.toLowerCase()}</div>` : ''}
      </div>
      ${pieces.got.filter(g => g.pic).length ? `<p class="center muted">Шматочки пазла:</p><div class="tiles">${pieces.got.filter(g => g.pic).map(g => tileHTML(g.pic, g.idx)).join('')}</div>` : ''}
      ${pieces.got.some(g => g.bonus) ? `<p class="center muted">Усі пазли зібрано — замість шматочків діаманти!</p>` : ''}
      ${blocks.length ? `<p class="center muted">Кубики для будівництва:</p><div class="tiles">${blocks.map(([id, n]) => `<div class="rw" style="display:flex;gap:6px;align-items:center"><img class="px" src="${ART.blockURL(id)}" width="28">×${n}</div>`).join('')}</div>` : ''}
      <button class="btn mt" id="take">Забрати!</button>
    </div>`, (el, close, bg) => {
      bg.dataset.lock = '1';
      el.querySelector('#chest').onclick = () => {
        vib(30);
        el.querySelector('#chest').remove(); el.querySelector('#tapchest').remove();
        el.querySelector('#loot').style.display = 'block';
      };
      el.querySelector('#take').onclick = () => close();
    });
}
function picReward(pic) {
  if (pic.costume) return { kind: 'Новий персонаж', name: ART.charName(pic.costume), img: ART.avatarURL(pic.costume, S.acc, S.tool, S.shirt), wear: () => S.costume = pic.costume };
  if (pic.acc) return { kind: 'Нова прикраса', name: ART.ACCESSORIES[pic.acc].name, img: ART.avatarURL(S.costume, pic.acc, S.tool, S.shirt), wear: () => S.acc = pic.acc };
  return { kind: 'Нове в лапки', name: ART.TOOLS[pic.tool].name, img: ART.avatarURL(S.costume, S.acc, pic.tool, S.shirt), wear: () => S.tool = pic.tool };
}
async function costumeSheet(pic) {
  const rw = picReward(pic);
  await sheet(`
    <div class="big-emoji">🎉</div><h2>Пазл «${esc(pic.name)}» зібрано!</h2>
    <div class="center"><img class="px" src="${ART.picURL(pic.id)}" style="width:180px;border-radius:12px"></div>
    <p class="center" style="font-size:18px">${rw.kind}: <b>${esc(rw.name)}</b></p>
    <div class="center"><img class="px" src="${rw.img}" style="height:150px"></div>
    <div class="row mt"><button class="btn white" id="later">Пізніше</button><button class="btn" id="wear">${pic.costume ? 'Стати ним!' : 'Вдягнути!'}</button></div>`,
    (el, close) => {
      el.querySelector('#later').onclick = () => close();
      el.querySelector('#wear').onclick = () => { rw.wear(); save(); close(); };
    });
}
async function levelUpSheet(level) {
  const gift = rollGift(level); save();
  const R = RARITY[gift.rarity];
  await sheet(`
    <div class="big-emoji">⭐</div><h2>Рівень ${level}!</h2>
    <p class="center" style="font-size:18px">Лінію досвіду заповнено — приз <b>💎 50 діамантів</b>!</p>
    <p class="center muted" id="tg">А ще подарунок… Натисни на нього!</p>
    <div class="chest" id="gift">🎁</div>
    <div id="gl" style="display:none">
      <div class="center" style="font-size:22px;font-weight:900;color:${R.color}">${R.icon} ${R.name} подарунок!</div>
      <div class="tiles">${gift.items.map(i => `<div class="rw" style="display:flex;gap:6px;align-items:center;border-color:${R.color}">${i.img ? `<img class="px" src="${i.img}" width="28">` : i.icon} ${esc(i.text)}</div>`).join('')}</div>
      <button class="btn gold mt" id="ok">Ура!</button>
    </div>`, (el, close, bg) => {
      bg.dataset.lock = '1';
      el.querySelector('#gift').onclick = () => { vib(40); el.querySelector('#gift').remove(); el.querySelector('#tg').remove(); el.querySelector('#gl').style.display = 'block'; };
      el.querySelector('#ok').onclick = () => close();
    });
}

// Окончание любого задания или партии
const queued = [];
async function finish({ title, emoji = '🎉', diamonds = 0, pieces = 0, xp = 10, trophy = false, back = 'tab' }) {
  touchStreak();
  S.diamonds += diamonds;
  if (trophy) S.trophies++;
  const xpr = addXP(xp + 2 * S.up.strength);
  const pz = grantPieces(pieces);
  const blocks = Math.random() < 0.3 ? grantBlocks(randomBlocks(1, 2)) : [];
  const food = Math.random() < 0.35 ? rnd(['fish', 'meat']) : null; if (food) giveItems({ [food]: 1 });
  save();
  await rewardSheet({ title, emoji, diamonds, xpr, pieces: pz, blocks, trophy, food });
  await streakSheet();
  for (const pic of pz.completed) await costumeSheet(pic);
  for (const lvl of xpr.ups) await levelUpSheet(lvl);
  for (const f of queued.splice(0)) await f();
  S.activities++; save();
  await eventProgress();
  await checkPortals();
  await checkAchievements();
  if (S.activities % 5 === 0) startBreak(back);
  else go(back);
}

// ================= Навигация =================
let screen = 'tab', acts = {};
app.addEventListener('click', e => {
  const t = e.target.closest('[data-act]');
  if (!t || !acts[t.dataset.act]) return;
  acts[t.dataset.act](t.dataset, t, e);
});
function go(s) { if (screen === 'fall' && s !== 'fall') stopFall(); if (s === 'friends') FR.loaded = false; screen = s; if (s !== 'online') leaveOnline(); render(); window.scrollTo(0, 0); }
function render() {
  applyUI();
  if (screen === 'profiles') return renderProfiles();
  if (!S.onboarded) return renderOnboarding();
  ({ tab: renderTab, stars: renderStars, puzzle: renderPuzzle, bot: renderBotGame, online: renderOnline, break: renderBreak, world: renderWorld, fall: renderFall, friends: renderFriends, castle: renderCastle, secrets: renderSecrets, profiles: renderProfiles })[screen]();
}

// ================= Первый вход =================
let onb = { step: 'who', level: 1, adult: false };
function renderOnboarding() {
  acts = {};
  if (onb.step === 'who') {
    app.innerHTML = `<div class="wrap full center">
      ${langPicker()}
      <div class="hero-board mt2">${heroBoard()}</div>
      <div class="logo" style="margin-top:18px;font-size:30px">Блок-Шахи</div>
      <h2 class="mt2">Хто грає?</h2>
      <div class="level" data-act="who" data-a="0" style="text-align:left"><span>🧒</span><div><b>Я дитина</b><small>Веселі персонажі, пригоди, пазли та костюми</small></div></div>
      <div class="level" data-act="who" data-a="1" style="text-align:left"><span>🧑</span><div><b>Я дорослий</b><small>Класичні фігури, дерев’яна дошка, спокійний скляний дизайн</small></div></div>
      ${(() => { const others = PROF.list.filter(p => p.id !== PROF.active).map(p => ({ ...p, st: loadProfile(p.id) })).filter(p => p.st && p.st.onboarded);
        return others.length ? `<div class="label mt2">Уже грали? Продовжити як:</div><div class="bots">${others.map(p => `<div class="bot" data-act="cont" data-id="${p.id}">
          ${avHTML({ costume: p.st.costume, acc: p.st.acc, tool: p.st.tool, shirt: p.st.shirt, pet: p.st.pet }, 50)}
          <div class="info" style="text-align:left"><b>${esc(p.st.name)}</b><div class="muted" style="font-size:13px">⭐ Рів. ${p.st.xpLevel || 1} · 💎 ${p.st.diamonds || 0}</div></div><div style="font-size:22px">›</div></div>`).join('')}</div>` : ''; })()}</div>`;
    acts.lang = d => setLang(d.v);
    acts.who = d => { onb.adult = d.a === '1'; onb.step = 0; render(); };
    acts.cont = d => switchTo(d.id);
    return;
  }
  if (onb.step === 0) {
    app.innerHTML = `<div class="wrap full center">
      <div class="hero-board mt2">${heroBoard()}</div>
      <div class="logo" style="margin-top:18px;font-size:30px">Блок-Шахи</div>
      <img class="px" src="${ART.avatarURL('cat')}" style="height:120px;margin:10px 0 0">
      <h2>${onb.adult ? 'Ласкаво просимо!' : 'Привіт! Це ти — котик 🐱'}</h2>
      <p class="muted">${onb.adult ? 'Розв’язуйте задачі, грайте з ботами й друзями онлайн.' : 'Вчися шахів, грай із друзями та збирай пазли, костюми й кубики!'}</p>
      <input class="inp mt" id="nm" maxlength="20" placeholder="${onb.adult ? 'Ваше ім’я' : 'Як тебе звати?'}" value="${esc(S.name)}">
      <button class="btn mt2" data-act="next">Далі</button>
</div>`;
    acts.next = () => { const n = $('#nm').value.trim(); if (!n) return toast('Напиши своє ім’я'); S.name = n; save(); onb.step = 1; render(); };
  } else if (onb.step === 1) {
    app.innerHTML = `<div class="wrap full"><h2 class="mt">Як добре ти знаєш шахи?</h2>
      ${LEVELS.map(l => `<div class="level ${onb.level === l.id ? 'on' : ''}" data-act="lv" data-id="${l.id}"><span>${l.icon}</span><div><b>${esc(l.title)}</b><small>${esc(l.text)}</small></div></div>`).join('')}
      <button class="btn mt" data-act="next">Далі</button></div>`;
    acts.lv = d => { onb.level = +d.id; render(); };
    acts.next = () => {
      if (!onb.adult) { onb.step = 2; return render(); }
      S.ui = 'classic'; S.board = 'walnut'; S.pieceSet = 'wood'; S.adult = true;
      S.level = onb.level; applyLevel(onb.level); S.onboarded = true; S.tab = 'path'; save();
      go('tab'); toast('🎁 Подарунок на старт: 40 💎 і пляшечка досвіду!');
    };
  } else {
    app.innerHTML = `<div class="wrap full"><h2 class="mt">Що тобі більше подобається?</h2>
      <div class="level" data-act="st" data-a="0"><span>🧟</span><div><b>Блокові істоти</b><small>Звірі, скелети, зомбі, дракон — усе з кубиків</small></div></div>
      <div class="level" data-act="st" data-a="1"><span>🐼</span><div><b>Лише тварини</b><small>Котики, песики, панди, сови — без монстрів</small></div></div>
      <div class="level" data-act="st" data-a="2"><span>♞</span><div><b>Класика для дорослих</b><small>Дерев’яна дошка, класичні фігури, скляний дизайн</small></div></div>
      <p class="muted center">Це можна змінити потім у профілі</p></div>`;
    acts.st = d => {
      S.animalsOnly = d.a === '1';
      S.pieceSet = S.animalsOnly ? 'cats' : 'blocky';
      if (d.a === '2') { S.ui = 'classic'; S.board = 'walnut'; S.pieceSet = 'wood'; }
      S.level = onb.level;
      applyLevel(onb.level);
      S.onboarded = true; S.tab = 'path'; save();
      go('tab');
      toast('🎁 Подарунок на старт: 40 💎 і пляшечка досвіду!');
    };
  }
}
// Мини-доска с деревянными фигурами для экрана входа
function heroBoard() {
  const row = ['r','n','b','q','k','b','n','r'];
  let h = '';
  for (let r = 0; r < 4; r++) for (let f = 0; f < 8; f++) {
    const light = (r + f) % 2 === 0;
    const pc = r === 0 ? [row[f], 'b'] : r === 1 ? ['p', 'b'] : r === 2 ? (f === 4 ? ['p', 'w'] : null) : r === 3 ? (f === 6 ? ['n', 'w'] : null) : null;
    h += `<div style="background-image:url(${ART.woodTileURL(light ? '#e8c99a' : '#7b4a2a', r * 8 + f)})">${pc ? `<img src="${ART.woodPieceURL(pc[0], pc[1])}">` : ''}</div>`;
  }
  return h;
}
function applyLevel(lv) {
  const start = LEVELS.find(l => l.id === lv).startUnit;
  PATH.forEach((u, i) => { if (i < start) u.nodes.forEach(n => S.done[n.id] = 1); });
}

// ================= Главные вкладки =================
const TABS = [['path','🗺️','Шлях'],['play','⚔️','Грати'],['puzzles','🧩','Пазли'],['wardrobe','👕','Гардероб'],['me','🐱','Я']];
// Линейные иконки для классического стиля
const ICONS = {
  path: '<path d="M4 19c4 0 4-6 8-6s4 6 8 6M8 7a2 2 0 1 0 4 0a2 2 0 1 0-4 0M16 4l3 3l-3 3"/>',
  play: '<path d="M8 20h8M9 20l1-5h4l1 5M9.5 15c-1-1-1.5-2.5-1-4l2-4l-1.5-2h4c2.5 1 4 3.5 3.5 6l-1 4"/>',
  puzzles: '<path d="M5 9V5h4a2 2 0 1 1 4 0h4v4a2 2 0 1 1 0 4v4h-4a2 2 0 1 0-4 0H5v-4a2 2 0 1 0 0-4z"/>',
  wardrobe: '<path d="M12 6a2 2 0 1 1 2 2l-2 1.5L3 16h18l-9-6.5"/>',
  me: '<path d="M12 12a4 4 0 1 0 0-8a4 4 0 1 0 0 8zM4 21c1-4 4.5-6 8-6s7 2 8 6"/>',
};
const icon = (id, size = 24) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${ICONS[id]}</svg>`;
const classic = () => S.ui === 'classic' || !S.onboarded;
// Цвет приложения (стеклянная тема для всех)
const THEMES = {
  wood:     { name:'Дерево',     a1:'rgba(214,166,96,.85)', a2:'rgba(160,110,50,.85)', b1:'#7a4a28', b2:'#3d5a80', b3:'#5a3e2b', base:'#140e0a', hl:'#f6dca8' },
  ocean:    { name:'Океан',      a1:'rgba(90,170,255,.85)', a2:'rgba(40,100,200,.85)', b1:'#1e5aa8', b2:'#0f766e', b3:'#1e3a8a', base:'#07101f', hl:'#bfe3ff' },
  rose:     { name:'Рожевий',    a1:'rgba(255,140,190,.85)', a2:'rgba(210,70,140,.85)', b1:'#be185d', b2:'#7c3aed', b3:'#9d174d', base:'#170a12', hl:'#ffd1e8' },
  mint:     { name:'М’ятний',     a1:'rgba(80,210,170,.85)', a2:'rgba(20,150,120,.85)', b1:'#0f766e', b2:'#4d7c0f', b3:'#065f46', base:'#06140f', hl:'#b9f5e0' },
  violet:   { name:'Фіолетовий', a1:'rgba(170,130,255,.85)', a2:'rgba(110,60,210,.85)', b1:'#6d28d9', b2:'#be185d', b3:'#4c1d95', base:'#0e0818', hl:'#e3d5ff' },
  graphite: { name:'Графіт',     a1:'rgba(210,210,220,.55)', a2:'rgba(120,120,135,.65)', b1:'#3f3f46', b2:'#1f2937', b3:'#27272a', base:'#0a0a0b', hl:'#f4f4f5' },
};
function applyUI() {
  document.body.classList.add('classic');
  const T = THEMES[S.theme] || THEMES[S.ui === 'classic' || !S.onboarded ? 'wood' : 'ocean'];
  const st = document.body.style;
  st.setProperty('--a1', T.a1); st.setProperty('--a2', T.a2); st.setProperty('--b1', T.b1); st.setProperty('--b2', T.b2);
  st.setProperty('--b3', T.b3); st.setProperty('--base', T.base); st.setProperty('--hl', T.hl);
  document.querySelector('meta[name=theme-color]').content = T.base;
}
function hud() {
  const left = Math.max(0, S.potionUntil - Date.now());
  return `<div class="hud"><div class="hud-top">
      ${myAvHTML(40, "ava-mini")}
      <div class="stat">🔥 ${S.streak.count}</div>
      <div class="stat">💎 ${S.diamonds}</div>
      <div class="stat">🏆 ${S.trophies}</div>
      <div class="grow"></div>
      ${left ? `<div class="potion" id="ptimer">🧪 ×3 ${fmt(left)}</div>` : ''}
    </div>
    <div class="xpbar"><span class="lvl">Рів. ${S.xpLevel}</span><div class="bar"><i style="width:${S.xpBar / XP_PER_LEVEL * 100}%"></i></div><small class="muted">${S.xpBar}/${XP_PER_LEVEL}</small></div></div>`;
}
const fmt = ms => { const s = Math.ceil(ms / 1000); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
setInterval(() => {
  const el = $('#ptimer'); if (!el) return;
  const left = S.potionUntil - Date.now();
  if (left <= 0) { if (screen === 'tab') render(); } else el.textContent = `🧪 ×3 ${fmt(left)}`;
}, 1000);

function renderTab() {
  acts = { tab: d => { S.tab = d.t; save(); render(); window.scrollTo(0, 0); },
    music: () => { S.music = !S.music; save(); S.music ? startMusic() : stopMusic(); toast(S.music ? '🎵 Музику ввімкнено' : '🔇 Музику вимкнено'); render(); } };
  const body = ({ path: tabPath, play: tabPlay, puzzles: tabPuzzles, wardrobe: tabWardrobe, me: tabMe })[S.tab]();
  app.innerHTML = `<div class="wrap">${hud()}${body}</div>
    <nav class="tabs"><div class="in">${TABS.map(([id, ic, nm]) => `<button class="${S.tab === id ? 'on' : ''}" data-act="tab" data-t="${id}"><span>${icon(id)}</span>${nm}</button>`).join('')}</div></nav>`;
}

// ---------- Путь ----------
const paths = () => PATH.filter(u => !(S.animalsOnly && u.dragons) && !(u.adult && S.ui !== 'classic'));
const allNodes = () => paths().filter(u => !u.free).flatMap(u => u.nodes);
const unitNodes = () => paths().flatMap(u => u.nodes);
function currentIndex() { const ns = allNodes(); const i = ns.findIndex(n => !S.done[n.id]); return i === -1 ? ns.length : i; }
function nodeIcon(n) {
  if (n.type === 'stars') return S.ui === 'classic' ? `<img src="${pieceSrc(STAR_LESSONS[n.lesson].piece, 'w', 'wood')}">` : `<img class="px" src="${pieceSrc(STAR_LESSONS[n.lesson].piece, 'w', 'blocky')}">`;
  if (n.type === 'bot') return `<img class="px" src="${ART.picURL(botView(BOTS.find(b => b.id === n.bot)).face)}">`;
  if (n.type === 'online') return '🌐';
  const u = PATH.find(x => x.nodes.includes(n));
  return u && u.icon ? u.icon : '🎯';
}
function nodeTitle(n) {
  if (n.type === 'stars') return STAR_LESSONS[n.lesson].title;
  if (n.type === 'bot') { const b = botView(BOTS.find(x => x.id === n.bot)); return 'Битва: ' + b.name; }
  return n.title;
}
function tabPath() {
  const cur = currentIndex(); let k = 0;
  const offs = [0, 44, 66, 44, 0, -44, -66, -44];
  acts.node = d => {
    const n = unitNodes().find(x => x.id === d.id);
    if (n.type === 'stars') startStars(n.lesson, n.id);
    else if (n.type === 'puzzles') startPuzzles(n.set, n.id, n.title);
    else if (n.type === 'bot') openBot(n.bot, n.id);
    else sheet(`<div class="big-emoji">🌐</div><h2>${esc(n.title)}</h2><p class="center">Зіграй партію з другом онлайн. Немає друга поруч? Цей етап можна пропустити.</p>
      <button class="btn" id="play">Грати з другом</button><button class="btn white mt" id="skip">У мене немає друга — пропустити</button>`, (el, close) => {
        el.querySelector('#play').onclick = () => { close(); onl.nodeId = n.id; go('online'); };
        el.querySelector('#skip').onclick = () => { close(); S.done[n.id] = 1; save(); render(); toast('Етап пропущено. Уперед! 🚀'); };
      });
  };
  acts.locked = () => toast('Спочатку пройди попередні завдання 🔒');
  const toggle = `<div class="seg"><button class="${S.pathMode !== 'adv' ? 'on' : ''}" data-act="mode" data-m="lessons">📚 Уроки</button><button class="${S.pathMode === 'adv' ? 'on' : ''}" data-act="mode" data-m="adv">🗺️ Пригоди</button></div>`;
  acts.mode = d => { S.pathMode = d.m; save(); render(); };
  if (S.pathMode === 'adv') return toggle + eventsHTML() + tabAdventure();
  return toggle + eventsHTML() + streakCard() + paths().map(u => {
    const ucur = u.free ? (() => { const x = u.nodes.findIndex(n => !S.done[n.id]); return x === -1 ? u.nodes.length : x; })() : null;
    return `
    <div class="unit" style="background:${u.color}"><small>${u.title}${u.free ? ' · відкрито завжди' : ''}</small><div>${esc(u.name)}</div></div>
    <div class="path">${u.nodes.map((n, j) => {
      const i = u.free ? j : k++; const c0 = u.free ? ucur : cur;
      const done = S.done[n.id], isCur = i === c0, locked = i > c0;
      return `<div style="transform:translateX(${offs[j % 8]}px);display:flex;flex-direction:column;align-items:center;gap:14px">
        <button class="node ${done ? 'done' : ''} ${isCur ? 'cur' : ''} ${locked ? 'locked' : ''}" style="background:${u.color}" data-act="${locked ? 'locked' : 'node'}" data-id="${n.id}">
          ${isCur ? '<span class="start">ПОЧАТИ</span>' : ''}${nodeIcon(n)}</button>
        <div class="node-label">${esc(nodeTitle(n))}</div></div>`;
    }).join('')}</div>`; }).join('') + (cur >= allNodes().length ? `<div class="card center"><div class="big-emoji">🏆</div><h2>Ти пройшла весь шлях!</h2><p class="muted">Грай з ботами й друзями, збирай пазли та будуй свій світ.</p></div>` : '');
}

function streakCard() {
  const alive = S.streak.last === today() || S.streak.last === new Date(Date.now() - 864e5).toLocaleDateString('sv');
  const cnt = alive ? S.streak.count : 0;
  const inCycle = cnt % STREAK_DAYS, doneToday = S.streak.last === today();
  const dots = [...Array(STREAK_DAYS).keys()].map(i => `<span style="font-size:22px;${i < inCycle || (doneToday && inCycle === 0 && cnt > 0) ? '' : 'filter:grayscale(1);opacity:.35'}">🔥</span>`).join('');
  const left = inCycle === 0 && doneToday && cnt > 0 ? STREAK_DAYS : STREAK_DAYS - inCycle;
  return `<div class="card" style="display:flex;align-items:center;gap:10px;border-color:#ff9600">
    <div style="flex:1"><b>${doneToday ? 'Сьогодні ти вже займалася ✓' : 'Зроби завдання сьогодні!'}</b>
      <div class="muted" style="font-size:13px">5 днів поспіль = подарунок 💎 ${STREAK_PRIZE}. ${doneToday && inCycle === 0 && cnt > 0 ? 'Подарунок отримано!' : `Залишилося днів: ${left}`}</div>
      <div style="margin-top:4px">${dots}</div></div><div style="font-size:30px">🎁</div></div>`;
}

// ---------- Играть ----------
function tabPlay() {
  acts.bot = d => openBot(d.id, null);
  acts.online = () => { onl.nodeId = null; go('online'); };
  acts.friends = () => go('friends');
  acts.tour = d => { if (S.tour) return toast('Спочатку закінчи розпочатий турнір'); startTournament(d.id); };
  acts.tourNext = () => nextTourGame();
  acts.world = () => S.hasWorld ? go('world') : toast('Майданчик випадає в подарунку за новий рівень ⭐');
  return `
    <div class="bot" data-act="online" style="border-color:var(--blue)"><div style="font-size:44px">🌐</div>
      <div class="info"><b>Грати з другом онлайн</b><div class="muted">Створи партію й надішли код</div></div><div class="prize">💎 10</div></div>
    <div class="bot mt" data-act="friends" style="border-color:#ff9600"><div style="font-size:44px">👫</div>
      <div class="info"><b>Друзі</b><div class="muted">Даруйте одне одному по 💎 5 щодня</div></div></div>
    <div class="bot mt" data-act="world" style="border-color:var(--green)"><div style="font-size:44px">🗺️</div>
      <div class="info"><b>Мій світ</b><div class="muted">${S.hasWorld ? 'Будуй із кубиків!' : 'Відкриється в подарунку за рівень 🔒'}</div></div></div>
    <h2 class="mt2">🏆 Турніри</h2>
    ${S.tour ? `<div class="bot" data-act="tourNext" style="border-color:var(--gold)"><div style="font-size:40px">⚔️</div><div class="info"><b>Продовжити: ${esc(ADV.TOURNAMENTS.find(t => t.id === S.tour.id).name)}</b><div class="muted">Партія ${S.tour.i + 1} з 3</div></div></div>` : ''}
    <div class="bots">${ADV.TOURNAMENTS.map(t => `<div class="bot" data-act="tour" data-id="${t.id}"><div style="font-size:40px">${t.icon}</div>
      <div class="info"><b>${esc(t.name)}</b><div class="muted" style="font-size:13px">3 партії поспіль: ${t.bots.map(id => esc(botView(BOTS.find(b => b.id === id)).name)).join(', ')}</div></div>
      <div class="prize">💎 ${t.prize * (ADV.activeEvents().some(e => e.doubleTournament) ? 2 : 1)}</div></div>`).join('')}</div>
    <h2 class="mt2">Суперники</h2>
    <div class="bots">${BOTS.filter(b => !(S.animalsOnly && b.dragon) && !b.hidden && (!b.world || S.portals.includes(b.world))).map(b0 => { const b = botView(b0); return `
      <div class="bot ${b.boss ? 'boss' : ''}" data-act="bot" data-id="${b.id}">
        <img src="${ART.picURL(b.face)}">
        <div class="info"><b>${esc(b.name)}</b> ${S.beaten[b.id] ? `<small class="muted">✓ ${S.beaten[b.id]}</small>` : ''}
          <div class="stars">${'★'.repeat(b.level)}${'☆'.repeat(5 - b.level)}</div></div>
        <div class="prize">💎 ${b.prize}</div></div>`; }).join('')}</div>`;
}

// ---------- Пазлы ----------
function tabPuzzles() {
  acts.pz = d => {
    const p = pics().find(x => x.id === d.id); const have = S.pieces[p.id] || []; const full = have.length === 9;
    sheet(`<h2>${esc(p.name)}</h2>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:4px;width:240px;margin:0 auto">${[...Array(9).keys()].map(i => have.includes(i)
        ? `<div style="aspect-ratio:1;background:url(${ART.picURL(p.id)});background-size:300% 300%;background-position:${(i % 3) * 50}% ${Math.floor(i / 3) * 50}%;image-rendering:pixelated;border-radius:6px"></div>`
        : `<div style="aspect-ratio:1;background:#eee;border-radius:6px;display:grid;place-items:center;color:#ccc;font-size:26px">?</div>`).join('')}</div>
      <p class="center mt">${full ? '✅ Зібрано! Відкрито:' : `Зібрано ${have.length} з 9. Коли збереш усе — отримаєш:`}</p>
      <div class="center"><img class="px" src="${picReward(p).img}" style="height:130px;${full ? '' : 'filter:grayscale(1) opacity(.5)'}"></div>
      <p class="center"><b>${esc(picReward(p).name)}</b></p>
      ${full ? `<button class="btn" id="wear">Вдягнути</button>` : `<p class="center muted">Шматочки дають за завдання, партії та перерви.</p>`}`,
      (el, close) => { const w = el.querySelector('#wear'); if (w) w.onclick = () => { picReward(p).wear(); save(); close(); render(); }; });
  };
  const ps = pics(); const full = ps.filter(p => (S.pieces[p.id] || []).length === 9).length;
  return `<h2>Пазли <small class="muted">${full}/${ps.length}</small></h2>
    <p class="muted" style="margin-top:0">Збери картинку з 9 шматочків — і отримаєш нового персонажа або прикрасу!</p>
    <div class="puzzles">${ps.map(p => { const have = S.pieces[p.id] || []; return `
      <div class="pz ${have.length === 9 ? 'full' : ''}" data-act="pz" data-id="${p.id}">
        <div class="grid">${[...Array(9).keys()].map(i => have.includes(i)
          ? `<div style="background-image:url(${ART.picURL(p.id)});background-position:${(i % 3) * 50}% ${Math.floor(i / 3) * 50}%"></div>`
          : '<div class="miss">?</div>').join('')}</div>
        <b>${esc(p.name)}</b><small>${have.length}/9</small></div>`; }).join('')}</div>`;
}

// ---------- Гардероб ----------
let wardTab = 'costumes';
function tabWardrobe() {
  acts.wt = d => { wardTab = d.t; render(); };
  acts.buyPotion = () => { if (S.diamonds < POTION_PRICE) return toast('Не вистачає діамантів 💎'); S.diamonds -= POTION_PRICE; S.potions++; save(); render(); toast('🧪 Пляшечку куплено!'); };
  acts.drink = () => { if (!S.potions) return; S.potions--; S.potionUntil = Math.max(Date.now(), S.potionUntil) + POTION_MIN * 60000; save(); render(); toast('🧪 Потрійний досвід на 10 хвилин!'); };
  const buy = (price, onOk) => { if (S.diamonds < price) { toast(`Потрібно ${price} 💎 — грай і перемагай!`); return false; } S.diamonds -= price; onOk(); return true; };
  acts.item = d => {
    const { kind, id } = d;
    if (kind === 'costumes') {
      if (!S.owned.costumes.includes(id)) {
        if (id === ART.LEGEND_DRAGON) {
          const have = S.owned.costumes.filter(c => ART.DRAGON_FORMS[c] && c !== id).length;
          if (have < ART.LEGEND_NEED) return toast(`Спочатку стань ${ART.LEGEND_NEED} різними драконами: у тебе ${have} з ${ART.LEGEND_NEED} 🐉`);
        }
        const price = ART.DRAGON_FORM_PRICES[id] || ART.COSTUME_PRICES[id];
        if (!price) { const p = ART.PICS.find(x => x.costume === id); return toast(`Збери пазл «${p ? p.name : ''}», щоб відкрити 🧩`); }
        if (!buy(price, () => S.owned.costumes.push(id))) return;
        toast(`🎉 Тепер ти — ${ART.charName(id)}!`);
      }
      S.costume = id; save(); return render();
    }
    const [ownKey, cat, slot] = { shirts:['shirts', ART.SHIRTS, 'shirt'], acc:['acc', ART.ACCESSORIES, 'acc'], tools:['tools', ART.TOOLS, 'tool'] }[kind];
    const it = cat[id];
    if (!S.owned[ownKey].includes(id) && !(slot === 'shirt' && id === '')) {
      if (it.puzzle) { const p = ART.PICS.find(x => x.id === it.puzzle); return toast(`Збери пазл «${p.name}», щоб відкрити 🧩`); }
      if (it.castle) return toast(it.castle === 'fire' ? 'Це продається у Вогняній фортеці 🏯' : 'Це продається в Замку героїв 🏰 (Пригоди)');
      if (it.gift) return toast('Це подарунок особливої події 🎉');
      if (!buy(it.price, () => S.owned[ownKey].push(id))) return;
      S[slot] = id; save(); toast(`Куплено: ${it.name}!`); return render();
    }
    S[slot] = slot === 'shirt' ? id : (S[slot] === id ? '' : id);
    save(); render();
  };
  const seg = [['costumes','Персонажі'],['shirts','Кофти'],['acc','Прикраси'],['tools','У лапки'],['pets','Улюбленці']];
  const priceTag = p => `<br><span class="price">💎 ${p}</span>`;
  let items = '';
  if (wardTab === 'pets') {
    acts.pet = d => { if (!S.pets.includes(d.id)) { const P = ART.PETS[d.id]; return toast(d.id === 'knizhka' ? 'Книжка ховається в Таємній бібліотеці 📚' : P.world ? 'Цього улюбленця треба врятувати у Вогняному світі 🔥' : P.price ? 'Його можна купити в замку героїв 🏰' : 'Його дають на особливій події 🎉'); } S.pet = S.pet === d.id ? '' : d.id; save(); render(); };
    items = Object.entries(ART.PETS).map(([id, P]) => { const own = S.pets.includes(id); return `<div class="item ${S.pet === id ? 'on' : ''} ${own ? '' : 'locked'}" data-act="pet" data-id="${id}">
      <img src="${ART.petURL(id)}" style="height:60px;margin:5px auto">${esc(P.name)}<br><small class="muted">${own ? (S.pet === id ? 'поруч із тобою' : 'покликати') : esc(P.desc)}</small></div>`; }).join('');
  } else if (wardTab === 'costumes') {
    const card = id => {
      const own = S.owned.costumes.includes(id), price = ART.DRAGON_FORM_PRICES[id] || ART.COSTUME_PRICES[id];
      const legend = id === ART.LEGEND_DRAGON;
      return `<div class="item ${S.costume === id ? 'on' : ''} ${own || price ? '' : 'locked'}" data-act="item" data-kind="costumes" data-id="${id}">
        ${own || price ? '' : '<span class="lock">🧩</span>'}<img src="${ART.avatarURL(id, '', '', S.shirt)}">${esc(ART.charName(id))}
        ${!own && price ? priceTag(price) : ''}
        ${!own && legend ? `<br><span class="price" style="background:#f3e8ff;color:#8b2fc9">🐉 ${Math.min(ART.LEGEND_NEED, S.owned.costumes.filter(c => ART.DRAGON_FORMS[c] && c !== id).length)}/${ART.LEGEND_NEED}</span>` : ''}</div>`;
    };
    const chars = [...ART.STARTERS, ...pics().map(p => p.costume).filter(id => id && ART.CHARACTERS[id] && !ART.STARTERS.includes(id) && !ART.CHARACTERS[id].secret)];
    items = chars.map(card).join('');
    const special = S.owned.costumes.filter(id => ART.SECRET[id] || (ART.DRAGON_FORMS[id] && ART.DRAGON_FORMS[id].event));
    if (special.length) items += `<div style="grid-column:1/-1" class="label">✨ Секретні та святкові</div>` + special.map(card).join('');
    if (!S.animalsOnly) {
      items += `<div style="grid-column:1/-1" class="label">🐉 Дракони</div>` +
        ['dragon', ...Object.keys(ART.DRAGON_FORMS).filter(id => id !== 'dragon' && id !== ART.LEGEND_DRAGON && !ART.DRAGON_FORMS[id].secret && !ART.DRAGON_FORMS[id].event)].map(card).join('') +
        `<div style="grid-column:1/-1" class="label">🌈 Легендарний дракон — потрібно 💎 215 і 5 драконів</div>` + card(ART.LEGEND_DRAGON);
    }
  } else {
    const cat = wardTab === 'shirts' ? ART.SHIRTS : wardTab === 'acc' ? ART.ACCESSORIES : ART.TOOLS;
    const own = wardTab === 'shirts' ? S.owned.shirts : wardTab === 'acc' ? S.owned.acc : S.owned.tools;
    const cur = wardTab === 'shirts' ? S.shirt : wardTab === 'acc' ? S.acc : S.tool;
    const img = id => wardTab === 'shirts' ? ART.avatarURL(S.costume, '', '', id) : wardTab === 'acc' ? ART.avatarURL(S.costume, id, '', S.shirt) : ART.toolURL(id);
    const card = ([id, it]) => { const o = own.includes(id) || (wardTab === 'shirts' && id === ''); return `
      <div class="item ${cur === id ? 'on' : ''}" data-act="item" data-kind="${wardTab}" data-id="${id}">
        <img src="${img(id)}" style="${wardTab === 'tools' ? 'height:56px;margin:7px auto' : ''}">${esc(it.name)}<br>${o ? (cur === id ? '<small>одягнено</small>' : '<small class="muted">одягнути</small>') : it.puzzle ? '<span class="price" style="background:#fff3cd;color:#8a6d00">🧩 пазл</span>' : it.castle ? '<span class="price" style="background:#f3e8ff;color:#8b2fc9">🏰 у замку</span>' : it.gift ? '<span class="price" style="background:#ffe5ec;color:#c9184a">🎉 подія</span>' : `<span class="price">💎 ${it.price}</span>`}</div>`; };
    const list = Object.entries(cat);
    items = list.filter(([, it]) => !it.ny).map(card).join('');
    const ny = list.filter(([, it]) => it.ny);
    if (ny.length) items += `<div style="grid-column:1/-1" class="label">🎄 Новорічні</div>` + ny.map(card).join('');
    if (wardTab === 'shirts' && ART.DRAGON_FORMS[S.costume]) items = `<p style="grid-column:1/-1" class="muted center">Дракони не носять кофт 🐉 Стань іншою твариною, щоб одягнути кофту.</p>` + items;
  }
  return `<div class="avatar-big">${myAvHTML(190)}<div style="position:absolute;bottom:8px;right:12px" class="rw">🎖️ ${esc(rankName())}</div></div>
    <div class="card" style="display:flex;align-items:center;gap:10px"><div style="font-size:38px">🧪</div>
      <div style="flex:1"><b>Пляшечка потрійного досвіду</b><div class="muted" style="font-size:13px">10 хвилин: 30 досвіду замість 10. У тебе: ${S.potions}</div></div>
      <div style="display:flex;flex-direction:column;gap:6px">${S.potions ? '<button class="btn small" data-act="drink">Випити</button>' : ''}<button class="btn small blue" data-act="buyPotion">💎 ${POTION_PRICE}</button></div></div>
    <div class="seg">${seg.map(([id, nm]) => `<button class="${wardTab === id ? 'on' : ''}" data-act="wt" data-t="${id}">${nm}</button>`).join('')}</div>
    <div class="items">${items}</div>`;
}

// ---------- Я ----------
function tabMe() {
  acts.set = d => { S[d.k] = d.v; save(); render(); };
  acts.logout = () => { save(); go('profiles'); };
  acts.theme = d => { S.theme = d.v; save(); render(); };
  acts.lang = d => setLang(d.v);
  acts.music = () => { S.music = !S.music; save(); S.music ? startMusic() : stopMusic(); render(); };
  acts.ui = d => {
    if (d.v === S.ui) return;
    if (d.v === 'classic') { S.kidsLook = { board: S.board, pieceSet: S.pieceSet }; S.board = 'walnut'; S.pieceSet = 'wood'; }
    else if (S.kidsLook) { S.board = S.kidsLook.board; S.pieceSet = S.kidsLook.pieceSet; }
    S.ui = d.v; save(); render(); toast(d.v === 'classic' ? '🧑 Дорослий режим: класика й дерево' : '🧒 Дитячий режим');
  };
  acts.animals = () => { S.animalsOnly = !S.animalsOnly; if (S.animalsOnly && S.pieceSet === 'blocky') S.pieceSet = 'cats'; save(); render(); toast(S.animalsOnly ? '🐼 Лише тварини' : '🧟 Блокові істоти'); };
  acts.rename = () => { const n = prompt('Твоє ім’я', S.name); if (n && n.trim()) { S.name = n.trim().slice(0, 20); save(); render(); } };
  acts.world = () => S.hasWorld ? go('world') : toast('Майданчик випадає в подарунку за новий рівень ⭐');
  acts.reset0 = null;
  acts.reset = () => sheet(`<div class="big-emoji">⚠️</div><h2>Почати знову?</h2><p class="center muted">Зникнуть усі діаманти, пазли, костюми та світ.</p>
    <div class="row"><button class="btn white" id="no">Ні</button><button class="btn red" id="yes">Так, знову</button></div>`,
    (el, close) => { el.querySelector('#no').onclick = () => close(); el.querySelector('#yes').onclick = () => { const t = S.token; S = DEF(); S.token = t; save(); onb = { step: 'who', level: 1, adult: false }; close(); render(); }; });
  const pc = Object.values(S.pieces).reduce((a, b) => a + b.length, 0);
  return `<div class="center">${myAvHTML(150)}<div class="muted" style="font-weight:900">🎖️ ${esc(rankName())}</div><h2 style="margin:4px 0">${esc(S.name)} <button class="btn small white" data-act="rename" style="display:inline-flex;vertical-align:middle">✏️</button></h2></div>
    <div class="card mt" style="display:flex;align-items:center;gap:10px"><div style="font-size:30px">👤</div>
      <div style="flex:1"><b>Гравець: ${esc(S.name)}</b><div class="muted" style="font-size:13px">Гравців на цьому пристрої: ${PROF.list.filter(p => p.name).length}</div></div>
      <button class="btn small white" data-act="logout">Вийти</button></div>
    <div class="stats mt">
      <div class="stat-c"><span>⭐</span><div><b>${S.xpLevel}</b><small>рівень</small></div></div>
      <div class="stat-c"><span>🔥</span><div><b>${S.streak.count}</b><small>днів поспіль</small></div></div>
      <div class="stat-c"><span>💎</span><div><b>${S.diamonds}</b><small>діамантів</small></div></div>
      <div class="stat-c"><span>🏆</span><div><b>${S.trophies}</b><small>кубків</small></div></div>
      <div class="stat-c"><span>🧩</span><div><b>${pc}</b><small>шматочків</small></div></div>
      <div class="stat-c"><span>🐾</span><div><b>${S.owned.costumes.length}</b><small>персонажів</small></div></div>
    </div>
    <div class="bot mt2" data-act="world"><div style="font-size:40px">🗺️</div><div class="info"><b>Мій світ</b><div class="muted">${S.hasWorld ? 'Будуй із кубиків' : 'Відкриється в подарунку за рівень 🔒'}</div></div></div>
    <div class="label">🏅 Досягнення (${Object.keys(S.ach).length}/${ADV.ACHIEVEMENTS.length})</div>
    ${achievementsHTML()}
    <div class="card mt switch"><div><b>🎂 Мій день народження</b><div class="muted" style="font-size:13px">Цього дня гра подарує 💎 ${ADV.BIRTHDAY_GIFT} і ковпак</div></div>
      <div style="display:flex;gap:4px"><select id="bdD" class="inp" style="padding:8px;width:64px">${['', ...Array.from({ length: 31 }, (_, i) => String(i + 1).padStart(2, '0'))].map(v => `<option ${S.birthday.slice(3) === v ? 'selected' : ''}>${v}</option>`).join('')}</select>
      <select id="bdM" class="inp" style="padding:8px;width:92px">${['', 'січ','лют','бер','квіт','трав','черв','лип','серп','вер','жовт','лист','груд'].map((m, i) => `<option value="${i ? String(i).padStart(2, '0') : ''}" ${S.birthday.slice(0, 2) === String(i).padStart(2, '0') ? 'selected' : ''}>${m}</option>`).join('')}</select></div></div>
    <div class="label">🌐 Мова</div>
    ${langPicker()}
    <div class="label">Колір застосунку</div>
    <div class="opts">${Object.entries(THEMES).map(([id, t]) => `<div class="opt ${(S.theme || (S.ui === 'classic' ? 'wood' : 'ocean')) === id ? 'on' : ''}" data-act="theme" data-v="${id}">
      <div style="height:34px;border-radius:12px;margin-bottom:6px;background:radial-gradient(circle at 30% 30%,${t.b1},transparent 70%),radial-gradient(circle at 80% 70%,${t.b2},transparent 70%),${t.base};box-shadow:inset 0 0 0 1px rgba(255,255,255,.15)"></div>${t.name}</div>`).join('')}</div>
    <div class="label">Режим</div>
    <div class="seg"><button class="${S.ui !== 'classic' ? 'on' : ''}" data-act="ui" data-v="kids">🧒 Дитячий</button><button class="${S.ui === 'classic' ? 'on' : ''}" data-act="ui" data-v="classic">🧑 Дорослий</button></div>
    <div class="label">Фігури</div>
    <div class="opts">${Object.entries(ART.PIECE_SETS).map(([id, ps]) => `<div class="opt ${S.pieceSet === id ? 'on' : ''}" data-act="set" data-k="pieceSet" data-v="${id}">
      <div class="pv">${['k', 'q', 'n', 'p'].map(t => id === 'classic' ? `<span class="glyph w" style="font-size:24px">${GLYPH[t]}&#xFE0E;</span>` : `<img class="${ps.svg ? '' : 'px'}" src="${pieceSrc(t, 'w', id)}">`).join('')}</div>${esc(ps.name)}</div>`).join('')}</div>
    <div class="label">Дошка</div>
    <div class="opts">${Object.entries(ART.BOARDS).filter(([, b]) => !b.world || S.portals.includes(b.world)).map(([id, b]) => `<div class="opt ${S.board === id ? 'on' : ''}" data-act="set" data-k="board" data-v="${id}">
      <div class="bp">${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<i style="background-image:url(${tileFor(id, ((i % 4) + Math.floor(i / 4)) % 2 === 0, i)})"></i>`).join('')}</div>${esc(b.name)}</div>`).join('')}</div>
    <div class="card mt switch"><div><b>Лише тварини</b><div class="muted" style="font-size:13px">Без скелетів, зомбі, привидів і драконів</div></div><button class="tog ${S.animalsOnly ? 'on' : ''}" data-act="animals"></button></div>
    <div class="label">Мій рівень у шахах</div>
    <div class="opts">${LEVELS.map(l => `<div class="opt ${S.level === l.id ? 'on' : ''}" data-act="lvl" data-id="${l.id}"><div style="font-size:26px">${l.icon}</div>${esc(l.title)}</div>`).join('')}</div>
    <button class="btn white mt2" data-act="reset" style="color:var(--red)">Почати знову</button>
    <p class="center muted" style="font-size:12px">${/iPhone|iPad/.test(navigator.userAgent) ? 'Встановити як застосунок: «Поділитися» → «На початковий екран»' : 'Встановити як застосунок: меню браузера → «Встановити»'}</p>`;
}
acts.lvl = null;
document.addEventListener('input', e => { if (e.target.id === 'mvol') { S.musicVol = e.target.value / 100; setMusicVolume(S.musicVol); save(); } });
// Музыка начинает играть после первого нажатия (так требуют браузеры)
setMusicVolume(S.musicVol);
document.addEventListener('change', e => {
  if (e.target.id === 'bdD' || e.target.id === 'bdM') {
    const d = $('#bdD').value, m = $('#bdM').value;
    S.birthday = d && m ? `${m}-${d}` : ''; save(); if (S.birthday) { toast('🎂 День народження збережено!'); birthdayCheck(); }
  }
});
document.addEventListener('click', e => {
  const t = e.target.closest('[data-act="lvl"]'); if (!t) return;
  S.level = +t.dataset.id; applyLevel(S.level); save(); render(); toast('Шлях оновлено!');
});

// ================= Доска =================
const GLYPH = { k:'♚', q:'♛', r:'♜', b:'♝', n:'♞', p:'♟' };
const FILES = 'abcdefgh';
function pieceSrc(type, color, set = S.pieceSet) { return ART.PIECE_SETS[set] && ART.PIECE_SETS[set].svg ? ART.svgPieceURL(set, type, color) : ART.setPieceURL(set, type, color); }
function tileFor(boardId, light, i) {
  const B = ART.BOARDS[boardId];
  if (B.wood) return ART.woodTileURL(light ? B.light : B.dark, i % 8);
  return ART.tileURL(light ? B.light : B.dark, B.noise, B.planks, i % 5);
}
// Быстрая кнопка ♞: детские фигурки ⇄ классические деревянные
function pieceToggleBtn() { return `<button class="btn small white" data-act="ptoggle" title="Фігури" style="padding:6px 10px">${S.pieceSet === 'wood' ? '🧸' : '♞'}</button>`; }
function pieceToggle(rerender) {
  if (S.pieceSet === 'wood') { S.pieceSet = S.prevPieceSet && S.prevPieceSet !== 'wood' ? S.prevPieceSet : 'blocky'; toast('🧸 Дитячі фігурки'); }
  else { S.prevPieceSet = S.pieceSet; S.pieceSet = 'wood'; toast('♞ Класичні фігури'); }
  save(); rerender();
}
function pieceHTML(p) {
  if (S.pieceSet === 'classic') return `<span class="glyph ${p.color}">${GLYPH[p.type]}&#xFE0E;</span>`;
  const svg = ART.PIECE_SETS[S.pieceSet] && ART.PIECE_SETS[S.pieceSet].svg;
  const small = p.type === 'p' && !svg && S.pieceSet !== 'blocky' ? 'small' : '';
  return `<img class="pc ${small} ${svg ? 'smooth' : ''}" src="${pieceSrc(p.type, p.color)}">`;
}
// o: { get(sq) → {type,color}|null, flipped, sel, targets:Set, last, check, stars:Set, hint:[sq] }
function boardHTML(o) {
  let h = '';
  const bev = S.board !== 'classic' && !ART.BOARDS[S.board].wood ? 'bev' : '';
  for (let r = 0; r < 8; r++) for (let f = 0; f < 8; f++) {
    const rr = o.flipped ? 7 - r : r, ff = o.flipped ? 7 - f : f;
    const sq = FILES[ff] + (8 - rr);
    const light = (rr + ff) % 2 === 0;
    const p = o.get(sq);
    let cls = `sq ${bev}`;
    if (o.last && (o.last.from === sq || o.last.to === sq)) cls += ' last';
    if (o.sel === sq) cls += ' sel';
    if (o.check === sq) cls += ' check';
    if (o.hint && o.hint.includes(sq)) cls += ' hint';
    let inner = p ? pieceHTML(p) : '';
    if (o.stars && o.stars.has(sq)) inner += '<span class="star">⭐</span>';
    if (o.targets && o.targets.has(sq)) inner += p ? '<span class="ring"></span>' : '<span class="dot"></span>';
    if (f === 7) inner += `<span class="co r">${8 - rr}</span>`;
    if (r === 7) inner += `<span class="co f">${FILES[ff]}</span>`;
    h += `<div class="${cls}" data-act="sq" data-sq="${sq}" style="background-image:url(${tileFor(S.board, light, rr * 3 + ff)})">${inner}</div>`;
  }
  return `<div class="board ${ART.BOARDS[S.board].wood ? 'woodboard' : ''}">${h}</div>`;
}
function kingSq(chess) { if (!chess.inCheck()) return null; for (const row of chess.board()) for (const p of row) if (p && p.type === 'k' && p.color === chess.turn()) return p.square; }
function capturedHTML(chess, side) {
  // фигуры цвета side, которых нет на доске
  const start = { p:8, n:2, b:2, r:2, q:1 }, left = { p:0, n:0, b:0, r:0, q:0 };
  chess.board().flat().forEach(p => { if (p && p.color === side && p.type !== 'k') left[p.type]++; });
  return Object.keys(start).flatMap(t => Array(Math.max(0, start[t] - left[t])).fill(t))
    .map(t => S.pieceSet === 'classic' ? `<span class="glyph ${side}" style="font-size:16px">${GLYPH[t]}&#xFE0E;</span>` : `<img src="${pieceSrc(t, side)}">`).join('');
}

// ================= Урок «Звёздочки» =================
let L = null;
function starTargets(type, from) {
  const f = from.charCodeAt(0) - 97, r = +from[1] - 1, out = new Set();
  const add = (x, y) => { if (x >= 0 && x < 8 && y >= 0 && y < 8) out.add(FILES[x] + (y + 1)); };
  const ray = dirs => dirs.forEach(([dx, dy]) => { for (let i = 1; i < 8; i++) add(f + dx * i, r + dy * i); });
  const R = [[1,0],[-1,0],[0,1],[0,-1]], D = [[1,1],[1,-1],[-1,1],[-1,-1]];
  if (type === 'r') ray(R); if (type === 'b') ray(D); if (type === 'q') ray([...R, ...D]);
  if (type === 'k') [...R, ...D].forEach(([dx, dy]) => add(f + dx, r + dy));
  if (type === 'n') [[1,2],[2,1],[2,-1],[1,-2],[-1,-2],[-2,-1],[-2,1],[-1,2]].forEach(([dx, dy]) => add(f + dx, r + dy));
  if (type === 'p') { add(f, r + 1); if (r === 1) add(f, r + 2); }
  return out;
}
function startStars(lessonId, nodeId) {
  const les = STAR_LESSONS[lessonId];
  L = { les, lessonId, nodeId, ex: 0, ok: false };
  loadStarEx(); go('stars');
}
function loadStarEx() { const e = L.les.ex[L.ex]; L.pos = e.from; L.type = L.les.piece; L.stars = new Set(e.stars); L.total = e.stars.length; L.moves = 0; L.ok = false; }
function renderStars() {
  const exN = L.les.ex.length;
  const prog = (L.ex + (L.total - L.stars.size) / L.total) / exN * 100;
  app.innerHTML = `<div class="wrap full">
    <div class="lesson-top"><button class="x" data-act="quit">✕</button><div class="bar green"><i style="width:${prog}%"></i></div>${pieceToggleBtn()}</div>
    <p class="task">Збери всі зірочки ⭐</p>
    <div class="tip"><img class="px" src="${myAvatar()}"><div><b>${esc(L.les.title)}.</b> ${esc(L.les.tip)}</div></div>
    ${boardHTML({ get: sq => sq === L.pos ? { type: L.type, color: 'w' } : null, sel: L.pos, targets: L.ok ? null : starTargets(L.type, L.pos), stars: L.stars })}
    <p class="center muted">Ходів: ${L.moves}</p></div>
    <div class="feedback ok ${L.ok ? 'show' : ''}"><div class="in"><b>Чудово! ⭐</b><button class="btn" data-act="next">${L.ex + 1 < exN ? 'Далі' : 'Готово'}</button></div></div>`;
  acts = {
    quit: () => go('tab'),
    ptoggle: () => pieceToggle(renderStars),
    sq: d => {
      if (L.ok || !starTargets(L.type, L.pos).has(d.sq)) return;
      L.pos = d.sq; L.moves++; vib(); if (L.type === 'n') S.stats.knight++;
      if (L.stars.delete(d.sq)) vib(25);
      if (L.type === 'p' && d.sq[1] === '8') { L.type = 'q'; toast('Пішак дійшов до кінця й став ферзем! 👑'); }
      if (!L.stars.size) L.ok = true;
      renderStars();
    },
    next: () => {
      if (L.ex + 1 < L.les.ex.length) { L.ex++; loadStarEx(); renderStars(); return; }
      const first = !S.done[L.nodeId]; if (L.nodeId) S.done[L.nodeId] = 1;
      S.stats.lessons++; if (L.moves <= L.les.ex.reduce((a, e) => a + e.stars.length, 0)) S.stats.perfect++;
      finish({ title: `Урок «${L.les.title}» пройдено!`, emoji: '⭐', diamonds: first ? 5 : 2, pieces: first ? 2 : 1, back: 'tab' });
    },
  };
}

// ================= Урок «Задачи» =================
function startPuzzles(set, nodeId, title) { L = { set, nodeId, title, i: 0, mistakes: 0 }; loadPuzzle(); go('puzzle'); }
function loadPuzzle() {
  const P = PUZZLES[L.set[L.i]];
  L.P = P; L.chess = new Chess(P.fen); L.color = L.chess.turn(); L.sel = null; L.last = null; L.state = 'play'; L.hint = null;
}
function puzzleSolutions() {
  const c = L.chess, goal = L.P.goal;
  return c.moves({ verbose: true }).filter(m => {
    if (goal === 'mate') { c.move(m); const r = c.isCheckmate(); c.undo(); return r; }
    return m.captured && m.to === goal.split(':')[1];
  });
}
function renderPuzzle() {
  const c = L.chess, n = L.set.length;
  const targets = L.sel ? new Set(c.moves({ square: L.sel, verbose: true }).map(m => m.to)) : null;
  const goalText = L.P.goal === 'mate' ? 'Постав мат в 1 хід' : 'Забери фігуру';
  app.innerHTML = `<div class="wrap full">
    <div class="lesson-top"><button class="x" data-act="quit">✕</button><div class="bar green"><i style="width:${(L.i + (L.state === 'ok' ? 1 : 0)) / n * 100}%"></i></div>${pieceToggleBtn()}</div>
    <p class="task">${goalText} ${L.color === 'w' ? '(ти білі)' : '(ти чорні)'}</p>
    <div class="tip"><img class="px" src="${myAvatar()}"><div>${esc(L.P.text)}</div></div>
    ${boardHTML({ get: sq => c.get(sq) || null, flipped: L.color === 'b', sel: L.sel, targets, last: L.last, check: kingSq(c), hint: L.hint })}
    <div class="row mt"><button class="btn white" data-act="hint">💡 Підказка</button></div></div>
    <div class="feedback ${L.state === 'ok' ? 'ok show' : L.state === 'bad' ? 'bad show' : ''}"><div class="in">
      ${L.state === 'ok' ? `<b>${L.P.goal === 'mate' ? 'Мат! 🎉' : 'З’їв! 😋'}</b><button class="btn" data-act="next">${L.i + 1 < n ? 'Далі' : 'Готово'}</button>`
        : `<b>Не те… Спробуй ще! 🙂</b>`}</div></div>`;
  acts = {
    quit: () => go('tab'),
    ptoggle: () => pieceToggle(renderPuzzle),
    hint: () => { const s = puzzleSolutions()[0]; if (s) { L.hint = [s.from]; L.usedHint = true; renderPuzzle(); } },
    sq: d => {
      if (L.state !== 'play') return;
      const p = c.get(d.sq);
      if (L.sel && targets && targets.has(d.sq)) {
        const ok = puzzleSolutions().some(m => m.from === L.sel && m.to === d.sq);
        if (ok && c.get(L.sel) && c.get(L.sel).type === 'n') S.stats.knight++;
        const mv = c.move({ from: L.sel, to: d.sq, promotion: 'q' });
        L.last = { from: mv.from, to: mv.to }; L.sel = null; L.hint = null;
        if (ok || (L.P.goal === 'mate' && c.isCheckmate())) { L.state = 'ok'; vib(40); renderPuzzle(); }
        else {
          L.state = 'bad'; L.mistakes++; vib(80); renderPuzzle();
          setTimeout(() => { c.undo(); L.last = null; L.state = 'play'; renderPuzzle(); }, 1300);
        }
        return;
      }
      L.sel = p && p.color === L.color && L.sel !== d.sq ? d.sq : null;
      renderPuzzle();
    },
    next: () => {
      if (L.i + 1 < L.set.length) { L.i++; loadPuzzle(); renderPuzzle(); return; }
      const first = !S.done[L.nodeId]; if (L.nodeId) S.done[L.nodeId] = 1;
      S.stats.lessons++; S.stats.puzzles += L.set.length; if (!L.mistakes && !L.usedHint) S.stats.perfect++;
      advHook(L.nodeId); secHook(L.nodeId);
      finish({ title: `«${L.title}» — розв’язано!`, emoji: L.mistakes ? '🎯' : '🏅', diamonds: first ? 8 : 3, pieces: first ? 3 : 1, back: 'tab' });
    },
  };
}

// ================= Чат (смайлики, фразы, стикеры, подарки) =================
function chatSheet({ online, onSend }) {
  const stickers = pics().filter(p => (S.pieces[p.id] || []).length === 9);
  return sheet(`<h2>Повідомлення суперникові</h2>
    <div class="emoji-row">${EMOJIS.map(e => `<button data-k="emoji" data-v="${e}">${e}</button>`).join('')}</div>
    <div class="label">Стікери</div>
    ${stickers.length ? `<div class="stickers">${stickers.map(p => `<button data-k="sticker" data-v="${p.id}"><img src="${ART.picURL(p.id)}"></button>`).join('')}</div>`
      : '<p class="muted" style="margin:0">Збери пазл — і картинка стане стікером!</p>'}
    <div class="label">Фрази</div>
    <div class="phrases">${PHRASES.map((p, i) => `<button data-k="phrase" data-v="${i}">${esc(p)}</button>`).join('')}</div>
    ${online ? `<div class="label">Подарувати діаманти (у тебе 💎 ${S.diamonds})</div>
      <div class="row">${[5, 10, 20].map(a => `<button class="btn blue small" data-k="gift" data-v="${a}">🎁 ${a} 💎</button>`).join('')}</div>` : ''}`,
    (el, close) => el.addEventListener('click', e => {
      const b = e.target.closest('button[data-k]'); if (!b) return;
      const k = b.dataset.k, v = k === 'phrase' || k === 'gift' ? +b.dataset.v : b.dataset.v;
      onSend(k, v); close();
    }));
}
function bubble(rowEl, kind, value) {
  if (!rowEl) return;
  const b = document.createElement('div');
  b.className = 'bubble' + (kind === 'emoji' || kind === 'sticker' ? ' big' : '');
  if (kind === 'emoji') b.textContent = value;
  else if (kind === 'sticker') b.innerHTML = `<img src="${ART.picURL(value)}">`;
  else b.textContent = kind === 'phrase' ? PHRASES[value] : value;
  rowEl.appendChild(b);
  setTimeout(() => b.remove(), 3300);
}

// ================= Игра с ботом =================
let G = null, worker = null, reqId = 0;
function getWorker() {
  if (!worker) {
    worker = new Worker('/bot-worker.js', { type: 'module' });
    worker.onmessage = e => { const cb = pending.get(e.data.id); pending.delete(e.data.id); cb && cb(e.data.move); };
  }
  return worker;
}
const pending = new Map();
function askBot(fen, level) { return new Promise(res => { const id = ++reqId; pending.set(id, res); getWorker().postMessage({ fen, level, id }); }); }

function openBot(botId, nodeId) {
  const b = botView(BOTS.find(x => x.id === botId));
  let color = 'w';
  sheet(`<div class="center"><img class="px" src="${ART.picURL(b.face)}" style="width:120px;border-radius:16px"></div>
    <h2 style="margin:8px 0 2px">${esc(b.name)}</h2>
    <div class="center stars" style="font-size:18px">${'★'.repeat(b.level)}${'☆'.repeat(5 - b.level)}</div>
    <p class="center" style="font-size:18px;margin:6px 0">Перемога = <b>💎 ${b.prize} діамантів</b> + 🏆</p>
    <div class="card" style="font-weight:600">${esc(b.story)}</div>
    <div class="seg"><button data-c="w" class="on">Білі</button><button data-c="r">Випадково</button><button data-c="b">Чорні</button></div>
    <button class="btn" id="go">Грати!</button>`, (el, close) => {
      el.querySelector('.seg').onclick = e => { const x = e.target.closest('button'); if (!x) return; color = x.dataset.c; el.querySelectorAll('.seg button').forEach(y => y.classList.toggle('on', y === x)); };
      el.querySelector('#go').onclick = () => { close(); startBotGame(b, color === 'r' ? rnd(['w', 'b']) : color, nodeId); };
    });
}
function startBotGame(bot, color, nodeId, tour = false) {
  G = { bot, color, nodeId, tour, chess: new Chess(), sel: null, last: null, thinking: false, hints: 3 + S.up.wisdom, hint: null, over: false };
  screen = 'bot'; renderBotGame(true);
  setTimeout(() => say('top', bot.phrase), 400);
  if (color === 'b') botMove();
}
function say(which, text, kind = 'text') { bubble($(which === 'top' ? '#rowTop' : '#rowBot'), kind, text); }
function renderBotGame(full) {
  if (full || !$('#gboard')) {
    app.innerHTML = `<div class="wrap full">
      <div class="lesson-top"><button class="x" data-act="quit">✕</button><b style="flex:1">Битва: ${esc(G.bot.name)}</b><span class="stars">${'★'.repeat(G.bot.level)}</span><span id="ptg"></span></div>
      <div class="player" id="rowTop"><div class="rc"></div></div>
      <div id="gboard"></div>
      <div class="player" id="rowBot"><div class="rc"></div></div>
      <div class="status" id="gstatus"></div>
      <div class="tools">
        <button class="btn white" data-act="hint"><span>💡</span>Підказка</button>
        <button class="btn white" data-act="undo"><span>↩️</span>Назад</button>
        <button class="btn white" data-act="chat"><span>💬</span>Сказати</button>
        <button class="btn white" data-act="resign" style="color:var(--red)"><span>🏳️</span>Здатися</button>
      </div></div>`;
  }
  const c = G.chess, opp = G.color === 'w' ? 'b' : 'w';
  const myTurn = c.turn() === G.color && !G.over;
  $('#rowTop').classList.toggle('turn', c.turn() === opp && !G.over);
  $('#rowBot').classList.toggle('turn', myTurn);
  $('#rowTop .rc').outerHTML = `<div class="rc" style="display:contents"><img class="face" src="${ART.picURL(G.bot.face)}"><div class="nm">${esc(G.bot.name)}<small>${G.thinking ? 'думає… 🤔' : 'бот'}</small></div><div class="caps">${capturedHTML(c, G.color)}</div></div>`;
  $('#rowBot .rc').outerHTML = `<div class="rc" style="display:contents">${myAvHTML(52)}<div class="nm">${esc(S.name)}<small>${esc(rankName())}</small></div><div class="caps">${capturedHTML(c, opp)}</div></div>`;
  const targets = G.sel ? new Set(c.moves({ square: G.sel, verbose: true }).map(m => m.to)) : null;
  $('#gboard').innerHTML = boardHTML({ get: sq => c.get(sq) || null, flipped: G.color === 'b', sel: G.sel, targets, last: G.last, check: kingSq(c), hint: G.hint });
  $('#ptg').innerHTML = pieceToggleBtn();
  $('#gstatus').textContent = G.over ? 'Партію завершено' : myTurn ? (c.inCheck() ? 'Шах! Твій хід' : 'Твій хід') : 'Хід суперника';
  acts = {
    quit: () => { if (G.over || !c.history().length) return go('tab'); confirmLeave(); },
    ptoggle: () => pieceToggle(() => renderBotGame()),
    sq: d => {
      if (!myTurn || G.thinking) return;
      if (G.sel && targets && targets.has(d.sq)) {
        const wasCheck = c.inCheck();
        const mv = c.move({ from: G.sel, to: d.sq, promotion: 'q' });
        if (mv.piece === 'n') S.stats.knight++;
        if (wasCheck) { S.stats.escapes++; toast('🛡️ Ти втекла від шаху!', 1200); }
        G.sel = null; G.hint = null; G.last = { from: mv.from, to: mv.to }; vib();
        if (mv.captured) setTimeout(() => say('top', rnd(['Ой!', 'Гей, це моя фігура!', 'Ой-ой-ой!', 'Гарний хід…'])), 200);
        renderBotGame();
        if (!checkEnd()) botMove();
        return;
      }
      const p = c.get(d.sq);
      G.sel = p && p.color === G.color && G.sel !== d.sq ? d.sq : null;
      renderBotGame();
    },
    hint: async () => {
      if (!myTurn || G.thinking) return;
      if (G.hints <= 0) return toast('Підказки в цій партії закінчилися');
      G.hints--; toast(`💡 Думаю… (залишилось ${G.hints})`);
      const m = await askBot(c.fen(), 4);
      if (m && G && !G.over) { G.hint = [m.from, m.to]; renderBotGame(); }
    },
    undo: () => {
      if (G.thinking || G.over) return;
      if (G.bot.level > 2) return toast('Хід назад можна лише з легкими суперниками');
      if (c.history().length < 2) return;
      c.undo(); if (c.turn() !== G.color) c.undo();
      const h = c.history({ verbose: true }); const l = h[h.length - 1];
      G.last = l ? { from: l.from, to: l.to } : null; G.sel = null; renderBotGame();
    },
    chat: () => chatSheet({ online: false, onSend: (k, v) => {
      say('bot', v, k);
      setTimeout(() => say('top', rnd(['Ха-ха! 😄', 'Дякую!', 'Не відволікай, я думаю 🤔', 'Ти теж молодець!', G.bot.phrase, '😎', 'Подивимось, хто кого!'])), 1100);
    } }),
    resign: () => sheet(`<div class="big-emoji">🏳️</div><h2>Здатися?</h2><div class="row"><button class="btn white" id="n">Ні</button><button class="btn red" id="y">Здатися</button></div>`,
      (el, close) => { el.querySelector('#n').onclick = () => close(); el.querySelector('#y').onclick = () => { close(); endBot('resign'); }; }),
  };
}
function confirmLeave() {
  sheet(`<div class="big-emoji">🚪</div><h2>Вийти з партії?</h2><p class="center muted">Партію не буде зараховано.</p><div class="row"><button class="btn white" id="n">Залишитися</button><button class="btn red" id="y">Вийти</button></div>`,
    (el, close) => { el.querySelector('#n').onclick = () => close(); el.querySelector('#y').onclick = () => { close(); G && (G.over = true); go('tab'); }; });
}
async function botMove() {
  G.thinking = true; renderBotGame();
  const g = G;
  const m = await askBot(g.chess.fen(), g.bot.level);
  if (G !== g || g.over || screen !== 'bot') return;
  g.thinking = false;
  if (!m) return;
  const mv = g.chess.move(m);
  g.last = { from: mv.from, to: mv.to }; vib(8);
  renderBotGame();
  if (mv.captured && Math.random() < .6) say('top', rnd(['Ням! 😋', 'Моє!', 'Попалась!', 'Хе-хе']));
  else if (g.chess.inCheck() && !g.chess.isCheckmate()) say('top', 'Шах! 👑');
  checkEnd();
}
function checkEnd() {
  const c = G.chess;
  if (!c.isGameOver()) return false;
  if (c.isCheckmate()) endBot(c.turn() === G.color ? 'lose' : 'win');
  else endBot('draw');
  return true;
}
async function endBot(res) {
  G.over = true; renderBotGame();
  const b = G.bot;
  if (res === 'win') say('top', rnd(['Ти перемогла! Вітаю! 🎉', 'Ого, як сильно! 👏', 'Гаразд-гаразд, твоя взяла!']));
  if (res === 'lose') say('top', rnd(['Мат! Приходь ще 😎', 'Гарна була гра!']));
  await sleep(1400);
  if (res === 'win') {
    S.beaten[b.id] = (S.beaten[b.id] || 0) + 1;
    allNodes().filter(n => n.type === 'bot' && n.bot === b.id).forEach(n => { if (allNodes().indexOf(n) <= currentIndex()) S.done[n.id] = 1; });
    if (G.nodeId && String(G.nodeId).startsWith('adv:')) { S.done[G.nodeId] = 1; advHook(G.nodeId); }
    secHook(G.nodeId);
    const tour = G.tour;
    await finish({ title: `Перемога над: ${b.name}!`, emoji: '🏆', diamonds: Math.round(b.prize * (1 + 0.1 * S.up.luck)), pieces: 3, trophy: true });
    if (tour && S.tour) tourResult(true);
    return;
  }
  if (res === 'draw') {
    allNodes().filter(n => n.type === 'bot' && n.bot === b.id).forEach(n => { if (allNodes().indexOf(n) <= currentIndex()) S.done[n.id] = 1; });
    const tour = G.tour;
    await finish({ title: 'Нічия!', emoji: '🤝', diamonds: Math.ceil(b.prize / 3), pieces: 2 });
    if (tour && S.tour) tourResult(false);
    return;
  }
  if (G.tour && S.tour) queued.push(() => tourResult(false));
  return finish({ title: res === 'resign' ? 'Ти здалася. Нічого, наступного разу!' : `${b.name} переміг. Спробуй ще!`, emoji: '💪', diamonds: 0, pieces: 1 });
}

// ================= Игра по сети =================
let socket = null;
const onl = { state: null, seat: null, code: null, flipped: false, sel: null, chess: new Chess(), color: 'r', nodeId: null };
function sock() {
  if (socket) return socket;
  socket = io();
  socket.on('state', s => {
    const prev = onl.state ? onl.state.moves.length : 0;
    onl.state = s; onl.chess = new Chess(s.fen);
    if (s.moves.length !== prev) { onl.sel = null; if (s.moves.length > prev) vib(10); }
    if (screen === 'online') renderOnline();
    onlineReward();
  });
  socket.on('swapped', () => { onl.seat = onl.seat === 'w' ? 'b' : onl.seat === 'b' ? 'w' : null; onl.flipped = onl.seat === 'b'; toast('Нова партія! Кольори помінялися'); });
  socket.on('chat', ({ seat, kind, value }) => {
    if (screen !== 'online') return;
    const top = seat !== (onl.seat || 'w');
    bubble($(top ? '#rowTop' : '#rowBot'), kind, value);
  });
  socket.on('gift', ({ from, to, amount, name }) => {
    if (to === onl.seat) { S.diamonds += amount; save(); toast(`🎁 ${name} подарував(ла) тобі ${amount} 💎!`, 3500); vib(60); }
    if (screen === 'online') bubble($(from === onl.seat ? '#rowBot' : '#rowTop'), 'text', `🎁 Подарунок: ${amount} 💎`);
  });
  socket.on('connect', () => { if (onl.code && screen === 'online') join(onl.code, true); });
  socket.on('disconnect', () => { if (screen === 'online') toast('Немає зв’язку… перепідключаємося'); });
  return socket;
}
const skin = () => mySkin();
function join(code, silent) {
  code = String(code || '').trim().toUpperCase();
  if (code.length < 5) return silent || toast('Введи код із 5 символів');
  sock().emit('join', { code, name: S.name, token: S.token, skin: skin() }, res => {
    if (res.error) { if (!silent) toast(res.error); return; }
    enterOnline(res); if (res.seat === null) toast('Місця зайняті — ти дивишся партію');
  });
}
function enterOnline(res) {
  onl.seat = res.seat; onl.code = res.code; onl.flipped = res.seat === 'b'; onl.sel = null;
  history.replaceState(null, '', `/?code=${res.code}`);
  screen = 'online'; renderOnline(true);
}
function leaveOnline() { if (onl.code) { onl.code = null; onl.state = null; history.replaceState(null, '', '/'); if (socket) { socket.disconnect(); socket = null; } } }
function onlineReward() {
  const s = onl.state; if (!s || !s.result || !onl.seat) return;
  const key = `${s.code}:${s.game}`;
  if (S.rewardedOnline[key]) return;
  S.rewardedOnline[key] = 1;
  const r = s.result, win = r.winner === onl.seat, draw = !r.winner;
  const node = allNodes().find(n => n.type === 'online' && !S.done[n.id] && allNodes().indexOf(n) <= currentIndex());
  if (node) S.done[node.id] = 1;
  save();
  setTimeout(() => finish(win ? { title: 'Перемога над другом!', emoji: '🏆', diamonds: Math.round(10 * (1 + 0.1 * S.up.luck)), pieces: 3, trophy: true, back: 'online' }
    : draw ? { title: 'Нічия!', emoji: '🤝', diamonds: 5, pieces: 2, back: 'online' }
    : { title: 'Гарна партія! Реванш?', emoji: '💪', diamonds: 2, pieces: 1, back: 'online' }), 1200);
}
function resultText(r) {
  if (!r) return '';
  if (r.winner) {
    if (!onl.seat) return (r.winner === 'w' ? 'Білі' : 'Чорні') + ' перемогли';
    return r.winner === onl.seat ? (r.type === 'checkmate' ? 'Мат! Ти перемогла! 🏆' : 'Суперник здався — перемога! 🏆') : (r.type === 'checkmate' ? 'Тобі поставили мат' : 'Ти здалася');
  }
  return 'Нічия — ' + ({ stalemate:'пат', repetition:'повторення ходів', material:'замало фігур для мату', fifty:'правило 50 ходів', agreed:'за згодою' }[r.type] || '');
}
function renderOnline(full) {
  const s = onl.state;
  if (!onl.code || !s) {
    // Лобби
    app.innerHTML = `<div class="wrap full">
      <div class="lesson-top"><button class="x" data-act="back">✕</button><b>Гра з другом онлайн</b></div>
      <div class="center"><img class="px" src="${myAvatar()}" style="height:120px"></div>
      <div class="card"><div class="label" style="margin-top:0">Нова партія</div>
        <div class="seg" id="cseg"><button data-c="w" class="${onl.color === 'w' ? 'on' : ''}">Білі</button><button data-c="r" class="${onl.color === 'r' ? 'on' : ''}">Випадково</button><button data-c="b" class="${onl.color === 'b' ? 'on' : ''}">Чорні</button></div>
        <button class="btn" data-act="create">Створити партію</button></div>
      <div class="card"><div class="label" style="margin-top:0">Маєш код від друга?</div>
        <input class="inp code" id="codeIn" maxlength="5" placeholder="•••••" autocomplete="off">
        <button class="btn blue mt" data-act="join">Увійти за кодом</button></div>
      <p class="muted center">Перемога над другом: 💎 10 + 🏆</p></div>`;
    $('#cseg').onclick = e => { const b = e.target.closest('button'); if (!b) return; onl.color = b.dataset.c; renderOnline(); };
    const urlCode = new URLSearchParams(location.search).get('code'); if (urlCode) $('#codeIn').value = urlCode.toUpperCase();
    acts = {
      back: () => go('tab'),
      create: () => sock().emit('create', { name: S.name, token: S.token, color: onl.color, skin: skin() }, res => res.error ? toast(res.error) : enterOnline(res)),
      join: () => join($('#codeIn').value),
    };
    return;
  }
  if (full || !$('#oboard')) {
    app.innerHTML = `<div class="wrap full">
      <div class="lesson-top"><button class="x" data-act="back">✕</button><b style="flex:1">Код: <span style="letter-spacing:3px;color:var(--blue)">${s.code}</span></b><span id="ptg"></span><button class="btn small blue" data-act="invite">Запросити</button></div>
      <div class="player" id="rowTop"><div class="rc"></div></div>
      <div id="oboard"></div>
      <div class="player" id="rowBot"><div class="rc"></div></div>
      <div class="status" id="ostatus"></div>
      <div id="owait"></div>
      <div class="tools" id="otools">
        <button class="btn white" data-act="chat"><span>💬</span>Сказати</button>
        <button class="btn white" data-act="draw"><span>🤝</span>Нічия</button>
        <button class="btn white" data-act="flip"><span>🔄</span>Повернути</button>
        <button class="btn white" data-act="resign" style="color:var(--red)"><span>🏳️</span>Здатися</button>
      </div></div>`;
  }
  const c = onl.chess;
  const topC = onl.flipped ? 'w' : 'b', botC = onl.flipped ? 'b' : 'w';
  const row = col => {
    const p = s.players[col];
    const avh = p ? avHTML(p.skin, 52) : avHTML({}, 52);
    const turn = !s.result && s.players.w && s.players.b && s.turn === col;
    return { html: `<div class="rc" style="display:contents"><span style="${p ? '' : 'opacity:.3'}">${avh}</span><div class="nm">${p ? esc(p.name) + (col === onl.seat ? ' (ти)' : '') : 'Чекаємо друга…'}${p ? `<span class="online-dot ${p.online ? 'on' : ''}"></span>` : ''}<small>${col === 'w' ? 'білі' : 'чорні'}</small></div><div class="caps">${capturedHTML(c, col === 'w' ? 'b' : 'w')}</div></div>`, turn };
  };
  const t = row(topC), b = row(botC);
  $('#rowTop .rc').outerHTML = t.html; $('#rowTop').classList.toggle('turn', !!t.turn);
  $('#rowBot .rc').outerHTML = b.html; $('#rowBot').classList.toggle('turn', !!b.turn);
  const waiting = !s.players.w || !s.players.b;
  const myTurn = onl.seat && !s.result && !waiting && s.turn === onl.seat;
  const targets = onl.sel ? new Set(c.moves({ square: onl.sel, verbose: true }).map(m => m.to)) : null;
  if ($('#ptg')) $('#ptg').innerHTML = pieceToggleBtn();
  $('#oboard').innerHTML = boardHTML({ get: sq => c.get(sq) || null, flipped: onl.flipped, sel: onl.sel, targets, last: s.lastMove, check: kingSq(c) });
  $('#ostatus').textContent = waiting ? 'Чекаємо на другого гравця' : s.result ? resultText(s.result) : !onl.seat ? 'Ти дивишся партію' : myTurn ? (s.inCheck ? 'Шах! Твій хід' : 'Твій хід') : 'Хід суперника';
  $('#owait').innerHTML = waiting ? `<div class="card center"><div class="label" style="margin-top:0">Надішли цей код другові</div><div class="code-big">${s.code}</div><button class="btn blue" data-act="invite">Надіслати запрошення</button></div>`
    : s.result && onl.seat ? `<button class="btn gold" data-act="rematch" ${s.rematch.includes(onl.seat) ? 'disabled' : ''}>${s.rematch.includes(onl.seat) ? 'Чекаємо суперника…' : s.rematch.length ? 'Суперник хоче реванш! Грати' : 'Реванш'}</button>` : '';
  $('#otools').style.display = waiting || !onl.seat ? 'none' : 'grid';
  if (s.drawOffer && onl.seat && s.drawOffer !== onl.seat && !s.result && !$('.sheet-bg')) {
    sheet(`<div class="big-emoji">🤝</div><h2>Суперник пропонує нічию</h2><div class="row"><button class="btn white" id="n">Ні</button><button class="btn" id="y">Так</button></div>`,
      (el, close) => { el.querySelector('#n').onclick = () => { socket.emit('draw', 'decline'); close(); }; el.querySelector('#y').onclick = () => { socket.emit('draw', 'accept'); close(); }; });
  }
  acts = {
    back: () => go('tab'),
    ptoggle: () => pieceToggle(() => renderOnline()),
    invite: async () => {
      const url = `${location.origin}/?code=${s.code}`, text = `Зіграємо в Блок-Шахи? Код: ${s.code}`;
      if (navigator.share) { try { await navigator.share({ title: 'Блок-Шахи', text, url }); return; } catch {} }
      try { await navigator.clipboard.writeText(`${text} ${url}`); toast('Запрошення скопійовано!'); } catch { toast('Код: ' + s.code); }
    },
    sq: d => {
      if (!myTurn) return;
      if (onl.sel && targets && targets.has(d.sq)) {
        const from = onl.sel; onl.sel = null;
        if (c.inCheck()) S.stats.escapes++; if (c.get(from) && c.get(from).type === 'n') S.stats.knight++;
        try { const mv = c.move({ from, to: d.sq, promotion: 'q' }); s.lastMove = { from: mv.from, to: mv.to }; s.turn = c.turn(); } catch {}
        renderOnline();
        socket.emit('move', { from, to: d.sq, promotion: 'q' }, r => { if (r && r.error) { toast(r.error); onl.chess = new Chess(s.fen); renderOnline(); } });
        return;
      }
      const p = c.get(d.sq);
      onl.sel = p && p.color === onl.seat && onl.sel !== d.sq ? d.sq : null;
      renderOnline();
    },
    chat: () => chatSheet({ online: true, onSend: (k, v) => {
      if (k === 'gift') {
        if (S.diamonds < v) return toast('Не вистачає діамантів 💎');
        socket.emit('gift', { amount: v }, r => { if (r && r.ok) { S.diamonds -= v; save(); toast(`🎁 Ти подарувала ${v} 💎`); } else toast(r && r.error || 'Не вийшло'); });
      } else socket.emit('chat', { kind: k, value: v });
    } }),
    draw: () => { socket.emit('draw', 'offer'); toast('Нічию запропоновано'); },
    flip: () => { onl.flipped = !onl.flipped; renderOnline(); },
    resign: () => sheet(`<div class="big-emoji">🏳️</div><h2>Здатися?</h2><div class="row"><button class="btn white" id="n">Ні</button><button class="btn red" id="y">Здатися</button></div>`,
      (el, close) => { el.querySelector('#n').onclick = () => close(); el.querySelector('#y').onclick = () => { socket.emit('resign'); close(); }; }),
    rematch: () => socket.emit('rematch'),
  };
}

// ================= Перемена: самолётик =================
let PL = null;
function startBreak(back) {
  S.breakCount = (S.breakCount || 0) + 1; save();
  if (S.breakCount % 2 === 0) return startFall(back);
  startPlane(back);
}
function startPlane(back) {
  const lv = S.planeLevel % PLANE_LEVELS.length;
  const best = planeSolve(PLANE_LEVELS[lv]);
  PL = { lv, rows: PLANE_LEVELS[lv], pieces: planeParse(PLANE_LEVELS[lv]), moves: 0, limit: best + 3, back, won: false };
  screen = 'break'; render();
}
const BLK_COLORS = ['#ffb703','#8ecae6','#90be6d','#f9844a','#b5838d','#cdb4db','#a3c4f3','#e9c46a'];
const BLK_ICONS = ['📦','🧱','🪵','🎁','🧊','🍄','⛏️','🌳'];
function renderBreak() {
  app.innerHTML = `<div class="wrap full">
    <div class="lesson-top"><b style="flex:1;font-size:20px">✈️ Перерва!</b><button class="btn small white" data-act="skip">Пропустити</button></div>
    <p style="margin:0 0 10px">Відсунь ящики, щоб літачок вилетів праворуч ➜ <b>Ходів: ${PL.moves} / ${PL.limit}</b></p>
    <div style="padding-right:22px"><div class="plane-box" id="pbox"><div class="plane-exit">➜</div></div></div>
    <p class="center muted">Тягни ящики пальцем. Кожен крок на одну клітинку — один хід.</p>
    <button class="btn white" data-act="retry">↺ Почати спочатку</button></div>`;
  acts = { skip: () => go(PL.back), retry: () => { PL.pieces = planeParse(PL.rows); PL.moves = 0; renderBreak(); } };
  drawPlane();
}
function drawPlane() {
  const box = $('#pbox'); box.querySelectorAll('.blk').forEach(e => e.remove());
  PL.pieces.forEach((p, i) => {
    const el = document.createElement('div');
    el.className = 'blk' + (p.id === 'P' ? ' P' : '');
    const w = p.dir === 'h' ? p.len : 1, h = p.dir === 'v' ? p.len : 1;
    Object.assign(el.style, { left: `calc(${p.x / 6 * 100}% + 3px)`, top: `calc(${p.y / 6 * 100}% + 3px)`, width: `calc(${w / 6 * 100}% - 6px)`, height: `calc(${h / 6 * 100}% - 6px)` });
    if (p.id !== 'P') { el.style.background = BLK_COLORS[i % BLK_COLORS.length]; el.textContent = BLK_ICONS[i % BLK_ICONS.length]; }
    else el.innerHTML = '<span style="transform:rotate(45deg);display:inline-block">✈️</span>';
    el.dataset.id = p.id;
    drag(el, p);
    box.appendChild(el);
  });
}
function drag(el, p) {
  let start = null, cell = 0;
  el.addEventListener('pointerdown', e => { if (PL.won) return; start = { x: e.clientX, y: e.clientY }; cell = $('#pbox').clientWidth / 6; el.setPointerCapture(e.pointerId); });
  el.addEventListener('pointermove', e => {
    if (!start) return;
    const d = p.dir === 'h' ? e.clientX - start.x : e.clientY - start.y;
    if (Math.abs(d) < cell * 0.55) return;
    const step = d > 0 ? 1 : -1;
    if (canStep(PL.pieces, p.id, step)) {
      if (p.dir === 'h') p.x += step; else p.y += step;
      PL.moves++; vib(6);
      el.style.left = `calc(${p.x / 6 * 100}% + 3px)`; el.style.top = `calc(${p.y / 6 * 100}% + 3px)`;
      document.querySelector('.wrap p b').textContent = `Ходів: ${PL.moves} / ${PL.limit}`;
      if (planeSolved(PL.pieces)) return planeWin(el);
      if (PL.moves >= PL.limit) { start = null; return planeLose(); }
    }
    start = { x: e.clientX, y: e.clientY };
  });
  const end = () => { start = null; };
  el.addEventListener('pointerup', end); el.addEventListener('pointercancel', end);
}
async function planeWin(el) {
  PL.won = true; const plane = $('.blk.P'); plane.classList.add('fly'); vib(50);
  await sleep(1100);
  S.planeLevel++; touchStreak(); S.diamonds += 5;
  const xpr = addXP(5); const pz = grantPieces(1); save();
  await rewardSheet({ title: 'Літачок полетів! ✈️', emoji: '🛫', diamonds: 5, xpr, pieces: pz, blocks: [] });
  await streakSheet();
  for (const pic of pz.completed) await costumeSheet(pic);
  for (const lvl of xpr.ups) await levelUpSheet(lvl);
  go(PL.back);
}
function planeLose() {
  sheet(`<div class="big-emoji">😅</div><h2>Ходи закінчилися!</h2><p class="center muted">Спробуй ще раз — у тебе вийде!</p><button class="btn" id="r">Ще раз</button>`,
    (el, close) => { el.querySelector('#r').onclick = () => { close(); PL.pieces = planeParse(PL.rows); PL.moves = 0; renderBreak(); }; });
}


// ================= Перемена: падающие блоки =================
const SHAPES = [
  [[1,1,1,1]], [[1,1],[1,1]], [[0,1,0],[1,1,1]], [[1,0,0],[1,1,1]], [[0,0,1],[1,1,1]], [[1,1,0],[0,1,1]], [[0,1,1],[1,1,0]],
];
const FALL_BLOCKS = ['gem','gold','planks','grass','brick','leaves','stone'];
const FW = 10, FH = 16, FALL_GOAL = 3;
let F = null;
function startFall(back) {
  F = { back, grid: Array.from({ length: FH }, () => Array(FW).fill(null)), lines: 0, over: false, won: false, speed: 650 };
  newPiece(); screen = 'fall'; render();
  F.timer = setInterval(fallTick, F.speed);
}
function stopFall() { if (F && F.timer) clearInterval(F.timer); if (F) F.timer = null; }
function newPiece() {
  const i = Math.floor(Math.random() * SHAPES.length);
  F.cur = { m: SHAPES[i].map(r => r.slice()), b: FALL_BLOCKS[i], x: 3, y: 0 };
  if (collide(F.cur.m, F.cur.x, F.cur.y)) { F.over = true; stopFall(); }
}
function collide(m, x, y) {
  return m.some((row, dy) => row.some((v, dx) => v && (x + dx < 0 || x + dx >= FW || y + dy >= FH || (y + dy >= 0 && F.grid[y + dy][x + dx]))));
}
function lockPiece() {
  F.cur.m.forEach((row, dy) => row.forEach((v, dx) => { if (v && F.cur.y + dy >= 0) F.grid[F.cur.y + dy][F.cur.x + dx] = F.cur.b; }));
  let cleared = 0;
  F.grid = F.grid.filter(r => { if (r.every(Boolean)) { cleared++; return false; } return true; });
  while (F.grid.length < FH) F.grid.unshift(Array(FW).fill(null));
  if (cleared) { F.lines += cleared; vib(40); }
  if (F.lines >= FALL_GOAL) { F.won = true; stopFall(); drawFall(); return fallWin(); }
  newPiece();
}
function fallTick() {
  if (!F || F.over || F.won) return;
  if (!collide(F.cur.m, F.cur.x, F.cur.y + 1)) F.cur.y++; else lockPiece();
  drawFall();
}
function fallMove(dx) { if (!F.over && !F.won && !collide(F.cur.m, F.cur.x + dx, F.cur.y)) { F.cur.x += dx; drawFall(); } }
function fallRotate() {
  if (F.over || F.won) return;
  const m = F.cur.m[0].map((_, i) => F.cur.m.map(r => r[i]).reverse());
  for (const k of [0, -1, 1, -2, 2]) if (!collide(m, F.cur.x + k, F.cur.y)) { F.cur.m = m; F.cur.x += k; break; }
  drawFall();
}
function fallDrop() { if (F.over || F.won) return; while (!collide(F.cur.m, F.cur.x, F.cur.y + 1)) F.cur.y++; lockPiece(); drawFall(); }
function renderFall() {
  app.innerHTML = `<div class="wrap full">
    <div class="lesson-top"><b style="flex:1;font-size:20px">🧱 Перерва: падаючі блоки</b><button class="btn small white" data-act="skip">Пропустити</button></div>
    <p style="margin:0 0 8px">Збери <b>${FALL_GOAL} повні лінії</b> — і отримаєш приз! <b id="flines">Ліній: 0 / ${FALL_GOAL}</b></p>
    <div id="fgrid" style="display:grid;grid-template-columns:repeat(${FW},1fr);width:min(100%,330px);margin:0 auto;background:#1d2d50;border:4px solid #3c3c3c;border-radius:10px;overflow:hidden"></div>
    <div id="fmsg"></div>
    <div class="tools" style="grid-template-columns:repeat(4,1fr);margin-top:12px">
      <button class="btn blue" data-act="fl" style="font-size:24px">◀</button>
      <button class="btn blue" data-act="fr" style="font-size:24px">⟳</button>
      <button class="btn blue" data-act="fri" style="font-size:24px">▶</button>
      <button class="btn" data-act="fd" style="font-size:24px">⬇</button>
    </div></div>`;
  acts = { skip: () => go(F.back), fl: () => fallMove(-1), fri: () => fallMove(1), fr: fallRotate, fd: fallDrop,
    again: () => { stopFall(); startFall(F.back); } };
  drawFall();
}
function drawFall() {
  const g = $('#fgrid'); if (!g || !F) return;
  const view = F.grid.map(r => r.slice());
  if (!F.over && !F.won) F.cur.m.forEach((row, dy) => row.forEach((v, dx) => { if (v && F.cur.y + dy >= 0) view[F.cur.y + dy][F.cur.x + dx] = F.cur.b; }));
  g.innerHTML = view.flat().map(b => `<div style="aspect-ratio:1;${b ? `background:url(${ART.blockURL(b)}) center/100% 100%;image-rendering:pixelated;box-shadow:inset 0 0 0 1px rgba(0,0,0,.25)` : 'box-shadow:inset 0 0 0 1px rgba(255,255,255,.04)'}"></div>`).join('');
  const l = $('#flines'); if (l) l.textContent = `Ліній: ${F.lines} / ${FALL_GOAL}`;
  if (F.over) $('#fmsg').innerHTML = `<div class="card center mt"><b style="font-size:18px">Блоки дійшли до верху! 😅</b><div class="row mt"><button class="btn white" data-act="skip">Вийти</button><button class="btn" data-act="again">Ще раз</button></div></div>`;
}
async function fallWin() {
  await sleep(500);
  touchStreak(); S.diamonds += 5;
  const blocks = grantBlocks(randomBlocks(2, 3));
  const xpr = addXP(5); const pz = grantPieces(1); save();
  await rewardSheet({ title: 'Чудове будівництво! 🧱', emoji: '🏗️', diamonds: 5, xpr, pieces: pz, blocks });
  await streakSheet();
  for (const pic of pz.completed) await costumeSheet(pic);
  for (const lvl of xpr.ups) await levelUpSheet(lvl);
  go(F.back);
}
document.addEventListener('keydown', e => {
  if (screen !== 'fall' || !F) return;
  const k = { ArrowLeft: () => fallMove(-1), ArrowRight: () => fallMove(1), ArrowUp: fallRotate, ArrowDown: fallDrop, ' ': fallDrop }[e.key];
  if (k) { e.preventDefault(); k(); }
});


// ================= Друзья =================
const FR = { code: '', list: [], loaded: false, err: '' };
async function api(path, body) {
  const r = await fetch(path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ token: S.token, ...body }) });
  return r.json();
}
async function friendsHello() {
  try {
    const r = await api('/api/hello', { name: S.name, skin: skin() });
    if (r.error) throw new Error(r.error);
    FR.code = r.code; FR.list = r.friends; FR.loaded = true; FR.err = '';
    if (r.inbox) {
      const c = await api('/api/inbox/claim', {});
      const sum = c.gifts.reduce((a, g) => a + g.amount, 0);
      if (sum) {
        S.diamonds += sum; save();
        const names = [...new Set(c.gifts.map(g => g.from))].join(', ');
        sheet(`<div class="big-emoji">🎁</div><h2>Подарунок від друзів!</h2><p class="center" style="font-size:18px">${esc(names)} ${c.gifts.length > 1 ? 'надіслали' : 'надіслав(ла)'} тобі <b>💎 ${sum}</b></p><button class="btn" id="ok">Дякую!</button>`,
          (el, close) => el.querySelector('#ok').onclick = () => { close(); if (screen === 'tab') render(); });
      }
    }
  } catch (e) { FR.err = 'Немає зв’язку із сервером'; }
  if (screen === 'friends') renderFriends();
}
function renderFriends() {
  const list = FR.list.map(f => `
    <div class="bot" style="cursor:default">
      ${avHTML(f.skin, 56)}
      <div class="info"><b>${esc(f.name)}</b><div class="muted" style="font-size:13px">${f.seen && Date.now() - f.seen < 6e5 ? '🟢 у грі' : 'код ' + f.code}</div></div>
      <div style="display:flex;flex-direction:column;gap:6px">
        <button class="btn small ${f.sentToday ? '' : 'gold'}" data-act="gift" data-c="${f.code}" ${f.sentToday ? 'disabled' : ''}>${f.sentToday ? '✓ Надіслано' : '🎁 💎 5'}</button>
        <button class="btn small white" data-act="del" data-c="${f.code}" style="color:var(--muted)">Видалити</button>
      </div></div>`).join('');
  app.innerHTML = `<div class="wrap full">
    <div class="lesson-top"><button class="x" data-act="back">✕</button><b style="flex:1;font-size:20px">👫 Друзі</b></div>
    <div class="card center"><div class="label" style="margin-top:0">Мій код друга</div>
      <div class="code-big">${FR.code || (FR.err ? '—' : '…')}</div>
      <button class="btn blue small" data-act="share" style="margin:0 auto">Надіслати другові</button>
      <p class="muted" style="font-size:13px;margin-bottom:0">Дай цей код другові — він додасть тебе, і ви станете друзями.</p></div>
    <div class="card"><div class="label" style="margin-top:0">Додати друга за кодом</div>
      <input class="inp code" id="fcode" maxlength="6" placeholder="••••••" autocomplete="off">
      <button class="btn mt" data-act="add">Додати</button></div>
    ${FR.err ? `<p class="center" style="color:var(--red)">${FR.err}</p>` : ''}
    <div class="label">Мої друзі (${FR.list.length}) · щодня можна подарувати 💎 5</div>
    <div class="bots">${list || '<p class="muted center">Поки немає друзів. Обміняйтеся кодами!</p>'}</div></div>`;
  acts = {
    back: () => go('tab'),
    share: async () => {
      const text = `Додай мене в друзі в Блок-Шахах! Мій код: ${FR.code}`;
      if (navigator.share) { try { await navigator.share({ title: 'Блок-Шахи', text, url: location.origin }); return; } catch {} }
      try { await navigator.clipboard.writeText(`${text} ${location.origin}`); toast('Скопійовано!'); } catch { toast('Код: ' + FR.code); }
    },
    add: async () => {
      const code = $('#fcode').value.trim().toUpperCase();
      if (code.length < 6) return toast('Код друга — 6 символів');
      const r = await api('/api/friend/add', { code }).catch(() => ({ error: 'Немає зв’язку' }));
      if (r.error) return toast(r.error);
      FR.list.push(r.friend); toast(`🎉 ${r.friend.name} тепер твій друг!`); vib(40); renderFriends();
    },
    gift: async d => {
      const r = await api('/api/friend/gift', { code: d.c }).catch(() => ({ error: 'Немає зв’язку' }));
      if (r.error) return toast(r.error);
      const f = FR.list.find(x => x.code === d.c); if (f) f.sentToday = true;
      toast(`🎁 Подарунок надіслано: 💎 5 для ${f ? f.name : 'друга'}!`); vib(30); renderFriends();
    },
    del: d => sheet(`<div class="big-emoji">👋</div><h2>Видалити з друзів?</h2><div class="row"><button class="btn white" id="n">Ні</button><button class="btn red" id="y">Видалити</button></div>`,
      (el, close) => { el.querySelector('#n').onclick = () => close(); el.querySelector('#y').onclick = async () => { close(); await api('/api/friend/remove', { code: d.c }).catch(() => {}); FR.list = FR.list.filter(x => x.code !== d.c); renderFriends(); }; }),
  };
  if (!FR.loaded && !FR.err) friendsHello();
}


// ================= Приключения, замок, порталы =================
const stageId = (w, i) => `adv:${w}:${i}`;
function stageIndex(wid) { const W = ADV.WORLDS.find(w => w.id === wid); const i = W.stages.findIndex((_, k) => !S.done[stageId(wid, k)]); return i === -1 ? W.stages.length : i; }
function stageOf(nodeId) { const [, w, i] = String(nodeId || '').split(':'); const W = ADV.WORLDS.find(x => x.id === w); return W && W.stages[+i]; }
// особые награды этапов (питомец)
function advHook(nodeId) {
  const st = stageOf(nodeId); if (!st) return;
  if (st.type === 'pet' && !S.pets.includes(st.pet)) {
    S.pets.push(st.pet); S.pet = st.pet;
    queued.push(() => sheet(`<div class="big-emoji">🐾</div><h2>Ти врятувала кошеня!</h2>
      <div class="center"><img class="px" src="${ART.petURL(st.pet)}" style="height:110px"></div>
      <p class="center" style="font-size:18px"><b>${esc(ART.PETS[st.pet].name)}</b> тепер твій улюбленець і завжди ходить поруч із тобою!</p>
      <button class="btn" id="ok">Ура!</button>`, (el, close) => el.querySelector('#ok').onclick = () => close()));
  }
}
function tabAdventure() {
  const WORLDS = [...ADV.WORLDS].sort((a, b) => (a.need < 0 ? 1e9 : a.need) - (b.need < 0 ? 1e9 : b.need));
  const W = WORLDS.find(w => w.id === S.advWorld && S.portals.includes(w.id)) || WORLDS[0];
  const cur = stageIndex(W.id);
  const offs = [0, 50, 70, 40, -10, -55, -70, -40, 0, 45];
  acts.world = d => { S.advWorld = d.w; save(); render(); };
  acts.lockedWorld = d => { const w = ADV.WORLDS.find(x => x.id === d.w); toast(w.need < 0 ? '☁️ Сюди можна долетіти лише на приборканому драконі із сідлом (Таємні місця)' : `🌀 Портал відкриється після ${w.need} завдань. У тебе: ${S.activities}`); };
  acts.secrets = () => go('secrets');
  acts.stage = d => {
    const i = +d.i, st = W.stages[i], id = stageId(W.id, i);
    if (i > cur) return toast('Спочатку пройди попередні випробування 🔒');
    if (st.type === 'puzzle' || st.type === 'pet') startPuzzles(st.set, id, st.name);
    else if (st.type === 'bot') openBot(st.bot, id);
    else if (st.type === 'chest') {
      if (S.done[id]) return toast('Цю скриню вже відкрито 🙂');
      S.done[id] = 1; if (st.blocks) grantBlocks(randomBlocks(2, 3));
      finish({ title: st.name + ': скриня!', emoji: '🎁', diamonds: st.diamonds, pieces: 2, back: 'tab' });
    } else if (st.type === 'castle') { S.done[id] = 1; save(); castleWorld = W.id; go('castle'); }
    else if (st.type === 'portal') {
      S.done[id] = 1; save();
      const next = ADV.WORLDS.find(w => w.need > 0 && !S.portals.includes(w.id));
      sheet(`<div class="big-emoji">🌀</div><h2>${esc(st.name)}</h2><p class="center">${esc(st.text)}</p>
        <p class="center muted">${next ? `Портал у «${esc(next.name)}» відкриється після ${next.need} завдань.` : 'Нові світи з’являться в наступних оновленнях гри! А поки — грай турніри, збирай пазли й драконів.'}</p>
        <button class="btn" id="ok">Добре!</button>`, (el, close) => el.querySelector('#ok').onclick = () => { close(); render(); });
    }
  };
  const tabs = WORLDS.map(w => S.portals.includes(w.id)
    ? `<button class="${w.id === W.id ? 'on' : ''}" data-act="world" data-w="${w.id}">${w.icon} ${esc(w.name)}</button>`
    : `<button data-act="lockedWorld" data-w="${w.id}">${w.need < 0 ? '☁️ 🔒' : `🌀 ${Math.min(S.activities, w.need)}/${w.need}`}</button>`).join('');
  const nodes = W.stages.map((st, i) => {
    const done = S.done[stageId(W.id, i)], isCur = i === cur, locked = i > cur;
    const big = st.type === 'castle' || st.type === 'portal';
    return `<div style="transform:translateX(${offs[i % offs.length]}px);display:flex;flex-direction:column;align-items:center;gap:10px;position:relative">
      ${isCur ? `<div style="position:absolute;left:-74px;top:4px">${myAvHTML(64)}</div>` : ''}
      <button class="node ${done ? 'done' : ''} ${isCur ? 'cur' : ''} ${locked ? 'locked' : ''}" style="background:${W.dark ? '#9d0208' : '#2d6a4f'};${big ? 'width:96px;height:88px;font-size:44px' : ''}" data-act="stage" data-i="${i}">
        ${isCur ? '<span class="start">УПЕРЕД!</span>' : ''}${st.type === 'bot' ? `<img class="px" src="${ART.picURL(botView(BOTS.find(b => b.id === st.bot)).face)}">` : st.icon}</button>
      <div class="node-label" style="color:${W.dark ? '#ffd6a5' : '#1b4332'};background:rgba(255,255,255,${W.dark ? .12 : .6});padding:2px 8px;border-radius:8px">${esc(st.name)}</div></div>`;
  }).join('');
  const next = ADV.WORLDS.find(w => w.need > 0 && !S.portals.includes(w.id));
  return `<div class="seg" style="overflow-x:auto">${tabs}</div>
    <div class="bot" data-act="secrets" style="border-color:#1d3557;margin-bottom:12px"><div style="font-size:40px">🗝️</div><div class="info"><b>Таємні місця</b><div class="muted" style="font-size:13px">Приборкай драконів рибкою та м’ясом · ${itemsHTML()}</div></div></div>
    <div style="background:${W.bg};border-radius:22px;padding:16px 8px 26px;margin-bottom:12px">
      <div class="center" style="color:${W.dark ? '#fff' : '#1b4332'};font-weight:900;font-size:20px">${W.icon} ${esc(W.name)}</div>
      ${cur < W.stages.length ? `<p class="center" style="color:${W.dark ? '#ffd6a5' : '#1b4332'};margin:6px 10px 0">${esc(W.stages[cur].text)}</p>` : ''}
      <div class="path" style="margin-top:56px">${nodes}</div>
      ${cur >= W.stages.length ? `<button class="btn gold" data-act="stage" data-i="${W.stages.findIndex(s => s.type === 'castle')}">🏰 До замку</button>` : ''}
    </div>
    ${next ? `<div class="card center"><b>🌀 Портал у «${esc(next.name)}»</b><div class="bar mt" style="height:12px"><i style="width:${Math.min(100, S.activities / next.need * 100)}%;background:#9d4edd"></i></div><small class="muted">Завдань виконано: ${S.activities} з ${next.need}</small></div>` : ''}`;
}
async function checkPortals() {
  for (const w of ADV.WORLDS) {
    if (!(w.need > 0) || S.portals.includes(w.id) || S.activities < w.need) continue;
    S.portals.push(w.id); S.advWorld = w.id; save();
    await sheet(`<div class="big-emoji">🌀</div><h2>Відкрився портал!</h2>
      <p class="center" style="font-size:18px">Ти виконала ${w.need} завдань — і перед тобою відкрився портал у <b>${w.icon} ${esc(w.name)}</b>!</p>
      <p class="center muted">Там нові уроки, випробування, персонажі та улюбленець, якого треба врятувати.</p>
      <button class="btn" id="ok">Увійти в портал!</button>`, (el, close, bg) => { bg.dataset.lock = '1'; el.querySelector('#ok').onclick = () => { S.tab = 'path'; S.pathMode = 'adv'; save(); close(); }; });
  }
}

// ---------- Замок ----------
let castleWorld = 'normal';
function renderCastle() {
  const W = ADV.WORLDS.find(w => w.id === castleWorld);
  const buy = (price, ok) => { if (S.diamonds < price) return toast(`Потрібно ${price} 💎`); S.diamonds -= price; ok(); save(); vib(30); renderCastle(); };
  const nextRank = RANKS[S.rank + 1];
  const shopAcc = Object.entries(ART.ACCESSORIES).filter(([, a]) => a.castle === W.id);
  const shopTools = Object.entries(ART.TOOLS).filter(([, a]) => a.castle === W.id);
  const shopPets = W.id === 'normal' ? Object.entries(ART.PETS).filter(([, p]) => p.price) : [];
  const shopItem = (kind, id, it, img) => { const own = (kind === 'pet' ? S.pets : kind === 'acc' ? S.owned.acc : S.owned.tools).includes(id); return `
    <div class="item ${own ? 'on' : ''}" data-act="shop" data-k="${kind}" data-id="${id}"><img src="${img}" style="${kind === 'tool' ? 'height:56px;margin:7px auto' : ''}">${esc(it.name)}<br>${own ? '<small>є ✓</small>' : `<span class="price">💎 ${it.price}</span>`}</div>`; };
  app.innerHTML = `<div class="wrap full" style="background:${W.dark ? '#2b0a0a' : '#fff'};min-height:100vh">
    <div class="lesson-top"><button class="x" data-act="back">✕</button><b style="flex:1;font-size:20px;color:${W.dark ? '#fff' : 'inherit'}">${W.id === 'fire' ? '🏯' : W.id === 'sky' ? '🏛️' : '🏰'} ${esc(W.castleName)}</b><span class="rw">💎 ${S.diamonds}</span></div>
    <div class="avatar-big" style="${W.dark ? 'background:linear-gradient(#9d0208,#370617)' : W.id === 'sky' ? 'background:linear-gradient(#caf0f8,#ffffff)' : ''}">${myAvHTML(170)}</div>
    <div class="card center"><div class="label" style="margin-top:0">Звання героя</div>
      <div style="font-size:22px;font-weight:900">🎖️ ${esc(rankName())}</div>
      <div class="muted" style="font-size:13px">Звання ${S.rank + 1} з ${RANKS.length}${S.rank >= 5 ? ' · навколо тебе сяйво ✨' : ''}</div>
      ${nextRank ? `<button class="btn gold mt" data-act="rank">Прокачати до «${esc(nextRank.name)}» — 💎 ${nextRank.cost}</button>` : '<p><b>Ти досягла найвищого звання! 👑</b></p>'}</div>
    <div class="label" style="color:${W.dark ? '#ffd6a5' : ''}">Тренування героя</div>
    ${ADV.UPGRADES.map(u => { const lv = S.up[u.id]; return `<div class="card" style="display:flex;gap:10px;align-items:center"><div style="font-size:34px">${u.icon}</div>
      <div style="flex:1"><b>${u.name}</b> <small class="muted">рів. ${lv}/${u.max}</small><div class="muted" style="font-size:13px">${u.text}</div>
      <div class="bar" style="height:8px;margin-top:4px"><i style="width:${lv / u.max * 100}%"></i></div></div>
      ${lv < u.max ? `<button class="btn small blue" data-act="up" data-id="${u.id}">💎 ${u.cost[lv]}</button>` : '<b>MAX</b>'}</div>`; }).join('')}
    <div class="label" style="color:${W.dark ? '#ffd6a5' : ''}">Крамниця замку</div>
    <div class="items">${shopAcc.map(([id, it]) => shopItem('acc', id, it, ART.avatarURL(S.costume, id, '', S.shirt))).join('')}
      ${shopTools.map(([id, it]) => shopItem('tool', id, it, ART.toolURL(id))).join('')}
      ${shopPets.map(([id, it]) => shopItem('pet', id, it, ART.petURL(id))).join('')}</div></div>`;
  acts = {
    back: () => { S.tab = 'path'; S.pathMode = 'adv'; go('tab'); },
    rank: () => nextRank && buy(nextRank.cost, () => { S.rank++; toast(`🎖️ Нове звання: ${rankName()}!`); }),
    up: d => { const u = ADV.UPGRADES.find(x => x.id === d.id); const lv = S.up[u.id]; if (lv < u.max) buy(u.cost[lv], () => { S.up[u.id]++; toast(`${u.icon} ${u.name}: рівень ${S.up[u.id]}!`); }); },
    shop: d => {
      const list = d.k === 'pet' ? S.pets : d.k === 'acc' ? S.owned.acc : S.owned.tools;
      const it = d.k === 'pet' ? ART.PETS[d.id] : d.k === 'acc' ? ART.ACCESSORIES[d.id] : ART.TOOLS[d.id];
      if (list.includes(d.id)) { if (d.k === 'pet') S.pet = d.id; else if (d.k === 'acc') S.acc = d.id; else S.tool = d.id; save(); return renderCastle(); }
      buy(it.price, () => { list.push(d.id); if (d.k === 'pet') S.pet = d.id; else if (d.k === 'acc') S.acc = d.id; else S.tool = d.id; toast(`Куплено: ${it.name}!`); });
    },
  };
}

// ================= Достижения =================
async function checkAchievements() {
  for (const a of ADV.ACHIEVEMENTS) {
    if (S.ach[a.id]) continue;
    const [n, need] = a.prog(S); if (n < need) continue;
    S.ach[a.id] = today(); S.diamonds += a.prize; save();
    await sheet(`<div class="big-emoji">${a.icon}</div><h2>Досягнення: ${esc(a.name)}!</h2>
      <p class="center">${esc(a.text)}</p><div class="center" style="font-size:34px;font-weight:900;color:var(--blue)">💎 +${a.prize}</div>
      <button class="btn gold mt" id="ok">Ура!</button>`, (el, close, bg) => { bg.dataset.lock = '1'; el.querySelector('#ok').onclick = () => close(); });
  }
}
function achievementsHTML() {
  return `<div class="items">${ADV.ACHIEVEMENTS.map(a => { const [n, need] = a.prog(S); const got = S.ach[a.id]; return `
    <div class="item ${got ? 'on' : ''}" style="${got ? 'border-color:var(--gold);background:#fff8dc;box-shadow:0 3px 0 var(--gold-d)' : ''}">
      <div style="font-size:34px;${got ? '' : 'filter:grayscale(1);opacity:.5'}">${a.icon}</div><b style="font-size:13px">${esc(a.name)}</b>
      <div class="muted" style="font-size:11px">${esc(a.text)}</div>
      ${got ? '<small>✓ отримано</small>' : `<div class="bar" style="height:6px;margin-top:4px"><i style="width:${n / need * 100}%"></i></div><small class="muted">${n}/${need}</small>`}</div>`; }).join('')}</div>`;
}

// ================= Турниры =================
function startTournament(id) {
  S.tour = { id, i: 0 }; save(); nextTourGame();
}
function nextTourGame() {
  const T = ADV.TOURNAMENTS.find(t => t.id === S.tour.id);
  const b = botView(BOTS.find(x => x.id === T.bots[S.tour.i]));
  sheet(`<div class="big-emoji">${T.icon}</div><h2>${esc(T.name)}</h2><p class="center">Партія ${S.tour.i + 1} з ${T.bots.length}</p>
    <div class="center"><img class="px" src="${ART.picURL(b.face)}" style="width:110px;border-radius:14px"></div>
    <p class="center" style="font-size:18px">Суперник: <b>${esc(b.name)}</b></p>
    <div class="row"><button class="btn white" id="n">Пізніше</button><button class="btn" id="y">Грати!</button></div>`,
    (el, close) => { el.querySelector('#n').onclick = () => close(); el.querySelector('#y').onclick = () => { close(); startBotGame(b, rnd(['w', 'b']), null, true); }; });
}
async function tourResult(win) {
  const T = ADV.TOURNAMENTS.find(t => t.id === S.tour.id);
  if (!win) {
    S.tour = null; save();
    return sheet(`<div class="big-emoji">😔</div><h2>Турнір завершено</h2><p class="center">Щоб стати чемпіоном, треба виграти всі ${T.bots.length} партії. Спробуй ще раз!</p><button class="btn" id="ok">Добре</button>`,
      (el, close) => el.querySelector('#ok').onclick = () => close());
  }
  S.tour.i++;
  if (S.tour.i < T.bots.length) { save(); if (screen === 'tab') nextTourGame(); return; }
  const dbl = ADV.activeEvents().some(e => e.doubleTournament);
  const prize = T.prize * (dbl ? 2 : 1);
  S.tour = null; S.diamonds += prize; S.trophies += 3; S.stats.tournaments++; save();
  await sheet(`<div class="big-emoji">🏆</div><h2>Ти чемпіонка турніру!</h2><p class="center" style="font-size:18px">«${esc(T.name)}» виграно!</p>
    <div class="center" style="font-size:36px;font-weight:900;color:var(--blue)">💎 +${prize}${dbl ? ' (×2!)' : ''}</div><p class="center">🏆 +3 кубки</p>
    <button class="btn gold" id="ok">Ура!</button>`, (el, close, bg) => { bg.dataset.lock = '1'; el.querySelector('#ok').onclick = () => close(); });
  await checkAchievements(); render();
}

// ================= Сезонные события, день рождения, торговец =================
const evKey = e => { const d = new Date(); const m = d.getMonth() + 1; const fromM = +e.from.slice(0, 2); return e.id + (m < fromM && e.from > e.to ? d.getFullYear() - 1 : d.getFullYear()); };
function evState(e) { const k = evKey(e); return S.ev[k] || (S.ev[k] = { n: 0, done: false, day: '' }); }
async function eventProgress() {
  for (const e of ADV.activeEvents()) {
    const st = evState(e); if (st.done) continue;
    if (e.eggs) { if (Math.random() < 0.4) { st.n++; queued.length; await sheet(`<div class="big-emoji">🥚</div><h2>Чарівне яйце!</h2><p class="center">Ти знайшла яйце в скрині! Зібрано: ${st.n} з ${e.goal}</p><button class="btn" id="ok">Далі</button>`, (el, close) => el.querySelector('#ok').onclick = () => close()); } }
    else st.n++;
    if (st.n >= e.goal) { st.done = true; await giveEventReward(e); }
    save();
  }
}
async function giveEventReward(e) {
  const r = e.reward, lines = [];
  if (r.costume && !S.owned.costumes.includes(r.costume)) { S.owned.costumes.push(r.costume); lines.push(`<img class="px" src="${ART.avatarURL(r.costume)}" style="height:120px"><br><b>${esc(ART.charName(r.costume))}</b>`); }
  if (r.acc && !S.owned.acc.includes(r.acc)) { S.owned.acc.push(r.acc); lines.push(`<b>${esc(ART.ACCESSORIES[r.acc].name)}</b>`); }
  if (r.tool && !S.owned.tools.includes(r.tool)) { S.owned.tools.push(r.tool); lines.push(`<b>${esc(ART.TOOLS[r.tool].name)}</b>`); }
  if (r.pet && !S.pets.includes(r.pet)) { S.pets.push(r.pet); lines.push(`<img class="px" src="${ART.petURL(r.pet)}" style="height:80px"><br>Улюбленець <b>${esc(ART.PETS[r.pet].name)}</b>`); }
  if (r.diamonds) { S.diamonds += r.diamonds; lines.push(`<b>💎 ${r.diamonds}</b>`); }
  save();
  await sheet(`<div class="big-emoji">${e.icon}</div><h2>Нагорода події «${esc(e.name)}»!</h2><div class="center">${lines.join('<br><br>')}</div>
    <button class="btn gold mt" id="ok">Ура!</button>`, (el, close, bg) => { bg.dataset.lock = '1'; el.querySelector('#ok').onclick = () => close(); });
}
function isBirthday() { if (!S.birthday) return false; const d = new Date(); return S.birthday === `${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; }
async function birthdayCheck() {
  if (!S.onboarded || !isBirthday() || S.bdayYear === new Date().getFullYear()) return;
  S.bdayYear = new Date().getFullYear(); S.diamonds += ADV.BIRTHDAY_GIFT; if (!S.owned.acc.includes('partyhat')) S.owned.acc.push('partyhat'); save();
  await sheet(`<div class="big-emoji">🎂</div><h2>З днем народження, ${esc(S.name)}!</h2>
    <p class="center" style="font-size:18px">Подарунок від гри: <b>💎 ${ADV.BIRTHDAY_GIFT}</b> і святковий ковпак!</p>
    <div class="center">${avHTML({ ...mySkin(), acc: 'partyhat' }, 140)}</div>
    <button class="btn gold" id="ok">Дякую! 🎉</button>`, (el, close) => el.querySelector('#ok').onclick = () => { S.acc = 'partyhat'; save(); close(); render(); });
}
// Секретный торговец: один день в неделю (день меняется каждую неделю)
function merchantDay(date = new Date()) {
  const week = Math.floor((date - new Date(2024, 0, 1)) / (7 * 864e5));
  return (week * 5 + 3) % 7; // 0 = воскресенье
}
function merchantHere() { return new URLSearchParams(location.search).get('merchant') === '1' || new Date().getDay() === merchantDay(); }
function merchantInDays() { const now = new Date(); for (let i = 1; i <= 13; i++) { const d = new Date(now.getTime() + i * 864e5); if (d.getDay() === merchantDay(d)) return i; } return 7; }
const weekNo = () => Math.floor((Date.now() - new Date(2024, 0, 1)) / (7 * 864e5));
function merchantOffers() {
  const ids = Object.keys(ART.SECRET), w = weekNo();
  const list = [ids[w % ids.length]];
  if (S.merchWish && S.merchWish.week === w && !list.includes(S.merchWish.id)) list.push(S.merchWish.id);
  return list;
}
function openMerchant() {
  const w = weekNo(), wishUsed = S.merchWish && S.merchWish.week === w;
  const offers = merchantOffers();
  sheet(`<div class="center" style="height:170px;position:relative">
      <img class="px" id="mimg" src="${ART.merchantURL(false)}" style="height:150px;transition:transform .4s, opacity .4s">
      <div id="poof" style="position:absolute;inset:0;display:none;font-size:80px;align-items:center;justify-content:center">✨</div></div>
    <h2 id="mtitle">Няв?</h2>
    <p class="center muted" id="mtext">Якийсь котик у капелюсі дивиться на тебе…</p>
    <div id="mshop" style="display:none">
      <div class="label">Товар цього тижня</div>
      <div class="items">${offers.map(id => { const own = S.owned.costumes.includes(id); return `
        <div class="item ${own ? 'on' : ''}" data-id="${id}"><img src="${ART.avatarURL(id)}">${esc(ART.charName(id))}<br>${own ? '<small>є ✓</small>' : `<span class="price">💎 ${ART.SECRET[id]}</span>`}</div>`; }).join('')}</div>
      ${wishUsed ? '<p class="center muted mt">Прохання на цей тиждень ти вже сказала. Приходь наступного тижня!</p>'
        : `<button class="btn blue mt" id="wish">🙏 «Таємний торговцю, будь ласка…»</button>`}
      <p class="center muted mt">У тебе 💎 ${S.diamonds}</p></div>`, (el, close) => {
    setTimeout(() => {
      const img = el.querySelector('#mimg'); if (!img) return;
      img.style.transform = 'scale(0.2) rotate(180deg)'; img.style.opacity = '0';
      el.querySelector('#poof').style.display = 'flex'; vib(40);
      setTimeout(() => {
        img.src = ART.merchantURL(true); img.style.transform = ''; img.style.opacity = '1';
        el.querySelector('#poof').style.display = 'none';
        el.querySelector('#mtitle').textContent = 'Таємний торговець!';
        el.querySelector('#mtext').textContent = 'Ой, ти мене помітила… Так, я перетворююся на котика, щоб ніхто мене не впізнав. Обирай швидше!';
        el.querySelector('#mshop').style.display = 'block';
      }, 450);
    }, 1100);
    el.addEventListener('click', e => {
      if (e.target.closest('#wish')) {
        el.querySelector('#mshop').innerHTML = `<p class="center" style="font-size:17px"><b>«Таємний торговцю, будь ласка, принеси мені…»</b></p>
          <div class="items">${Object.keys(ART.SECRET).map(id => `<div class="item" data-wish="${id}"><img src="${ART.avatarURL(id)}">${esc(ART.charName(id))}<br><span class="price">💎 ${ART.SECRET[id]}</span></div>`).join('')}</div>`;
        return;
      }
      const wi = e.target.closest('[data-wish]');
      if (wi) { S.merchWish = { week: w, id: wi.dataset.wish }; save(); close(); toast(`🧙 «Добре! Я приніс: ${ART.charName(wi.dataset.wish)}»`); return setTimeout(openMerchant, 300); }
      const it = e.target.closest('.item[data-id]'); if (!it) return;
      const id = it.dataset.id, price = ART.SECRET[id];
      if (S.owned.costumes.includes(id)) { S.costume = id; save(); close(); render(); return toast(`Тепер ти — ${ART.charName(id)}!`); }
      if (S.diamonds < price) return toast(`Потрібно ${price} 💎`);
      S.diamonds -= price; S.owned.costumes.push(id); S.costume = id; save(); vib(40); close(); render(); toast(`🧙 Таємний персонаж: ${ART.charName(id)}!`);
    });
  });
}
function eventsHTML() {
  acts.evDaily = d => {
    const e = ADV.EVENTS.find(x => x.id === d.id); const st = evState(e);
    if (st.day === today()) return toast('Подарунок дня вже отримано. Приходь завтра!');
    st.day = today(); S.diamonds += e.daily; save(); toast(`${e.icon} Подарунок дня: 💎 ${e.daily}!`); vib(30); render();
  };
  acts.merchant = () => merchantHere() ? openMerchant() : toast(`🧙 Торговець прийде через ${merchantInDays()} дн.`);
  let h = ADV.activeEvents().map(e => { const st = evState(e); return `
    <div class="card" style="background:${e.color};color:#fff;border:0">
      <div style="display:flex;gap:10px;align-items:center"><div style="font-size:40px">${e.icon}</div>
        <div style="flex:1"><b style="font-size:17px">${esc(e.name)}</b><div style="font-size:13px;opacity:.9">${esc(e.text)}</div></div></div>
      ${st.done ? '<div class="mt"><b>✓ Нагороду події отримано!</b></div>' : `<div class="bar mt" style="height:12px;background:rgba(255,255,255,.25)"><i style="width:${st.n / e.goal * 100}%"></i></div><small>${e.eggs ? 'Яєць' : 'Завдань'}: ${st.n} / ${e.goal}</small>`}
      <button class="btn small gold mt" data-act="evDaily" data-id="${e.id}" ${st.day === today() ? 'disabled' : ''}>${st.day === today() ? 'Подарунок дня отримано ✓' : `🎁 Подарунок дня: 💎 ${e.daily}`}</button></div>`; }).join('');
  if (isBirthday()) h = `<div class="card center" style="background:#ffe5ec;border-color:#ff70a6"><div class="big-emoji">🎂</div><b>З днем народження, ${esc(S.name)}!</b></div>` + h;
  h += merchantHere()
    ? `<div class="bot" data-act="merchant" style="border-color:#7b2cbf;background:linear-gradient(90deg,#f3e8ff,#fff)"><img class="px" src="${ART.merchantURL(false)}" style="width:52px;height:52px;object-fit:contain"><div class="info"><b>Таємний торговець тут!</b><div class="muted">Котик у капелюсі… чи ні? Лише сьогодні!</div></div></div>`
    : `<div class="bot" data-act="merchant" style="opacity:.75"><div style="font-size:44px;filter:grayscale(1)">🧙</div><div class="info"><b>Таємний торговець</b><div class="muted">Прийде через ${merchantInDays()} дн.</div></div></div>`;
  return h + '<div style="height:10px"></div>';
}


// ================= Тайные места: рыбка, мясо, седло, приручение, полёт =================
const itemsHTML = () => Object.entries(ADV.ITEMS).map(([id, it]) => `<span class="rw" style="font-size:15px">${it.icon} ${S.items[id] || 0}</span>`).join(' ');
function giveItems(g) { for (const [k, n] of Object.entries(g)) S.items[k] = (S.items[k] || 0) + n; }
function hasFood(f) { return Object.entries(f).every(([k, n]) => (S.items[k] || 0) >= n); }
const foodText = f => Object.entries(f).map(([k, n]) => `${ADV.ITEMS[k].icon}×${n}`).join(' ');
function secHook(nodeId) {
  const id = String(nodeId || '').startsWith('sec:') ? nodeId.slice(4) : null; if (!id) return;
  const P = ADV.SECRET_PLACES.find(x => x.id === id); if (!P) return;
  if (P.kind === 'gather') { giveItems(P.gives); queued.push(() => sheet(`<div class="big-emoji">${P.icon}</div><h2>${esc(P.name)}</h2><p class="center" style="font-size:20px">Ти отримала: <b>${foodText(P.gives)}</b></p><button class="btn" id="ok">Чудово!</button>`, (el, c) => el.querySelector('#ok').onclick = () => c())); }
  if (P.kind === 'tame') S.secPass[id] = 1;
  if (P.pet && !S.pets.includes(P.pet)) {
    S.pets.push(P.pet); S.pet = P.pet;
    queued.push(() => sheet(`<div class="big-emoji">📚</div><h2>Ти знайшла улюбленця!</h2>
      <div class="center"><img class="px" src="${ART.petURL(P.pet)}" style="height:110px"></div>
      <p class="center" style="font-size:18px">Між книжковими полицями ховався сірий котик <b>${esc(ART.PETS[P.pet].name)}</b>. Тепер він твій улюбленець!</p>
      <button class="btn" id="ok">Ура!</button>`, (el, c) => el.querySelector('#ok').onclick = () => c()));
  }
}
function renderSecrets() {
  const tamed = S.owned.costumes.filter(c => ART.DRAGON_FORMS[c] && ART.DRAGON_FORMS[c].tamed);
  app.innerHTML = `<div class="wrap full" style="background:linear-gradient(#1d3557,#457b9d);min-height:100vh">
    <div class="lesson-top"><button class="x" data-act="back" style="color:#fff">✕</button><b style="flex:1;font-size:20px;color:#fff">🗝️ Таємні місця</b></div>
    <div class="card center">${itemsHTML()}<div class="muted" style="font-size:13px;margin-top:6px">Рибку й м’ясо можна знайти в скринях, на риболовлі та на фермі</div></div>
    ${ADV.SECRET_PLACES.map(P => {
      let action = '';
      if (P.kind === 'gather') action = `<button class="btn small" data-act="enter" data-id="${P.id}">Піти</button>`;
      if (P.kind === 'craft') action = `<button class="btn small gold" data-act="craft" ${S.items.leather >= 3 ? '' : 'disabled'}>Сідло за 🟫×3</button>`;
      if (P.kind === 'tame') {
        const own = S.owned.costumes.includes(P.dragon);
        action = own ? '<b>✓ приборкано</b>' : !S.secPass[P.id] ? `<button class="btn small" data-act="enter" data-id="${P.id}">${P.bot ? 'Битися' : 'Увійти'}</button>`
          : `<button class="btn small gold" data-act="tame" data-id="${P.id}" ${hasFood(P.food) ? '' : 'disabled'}>Приборкати ${foodText(P.food)}</button>`;
      }
      if (P.kind === 'fly') action = S.portals.includes('sky') ? `<button class="btn small blue" data-act="fly">Летіти ☁️</button>`
        : `<button class="btn small blue" data-act="fly" ${S.items.saddle > 0 && tamed.length ? '' : 'disabled'}>Летіти</button>`;
      const img = P.kind === 'tame' ? `<img class="px" src="${ART.avatarURL(P.dragon)}" style="height:60px;${S.owned.costumes.includes(P.dragon) ? '' : 'filter:brightness(.35)'}">` : `<div style="font-size:40px">${P.icon}</div>`;
      return `<div class="card" style="display:flex;gap:10px;align-items:center">${img}
        <div style="flex:1"><b>${P.kind === 'tame' ? P.icon + ' ' : ''}${esc(P.name)}</b><div class="muted" style="font-size:13px">${esc(P.text)}</div></div>${action}</div>`;
    }).join('')}</div>`;
  acts = {
    back: () => { S.tab = 'path'; S.pathMode = 'adv'; go('tab'); },
    enter: d => {
      const P = ADV.SECRET_PLACES.find(x => x.id === d.id);
      if (P.bot) return openBot(P.bot, 'sec:' + P.id);
      startPuzzles(P.set, 'sec:' + P.id, P.name);
    },
    craft: () => { if (S.items.leather < 3) return; S.items.leather -= 3; giveItems({ saddle: 1 }); save(); toast('🪢 Майстер зробив сідло!'); vib(30); renderSecrets(); },
    tame: async d => {
      const P = ADV.SECRET_PLACES.find(x => x.id === d.id);
      if (!hasFood(P.food)) return toast(`Потрібно: ${foodText(P.food)}`);
      for (const [k, n] of Object.entries(P.food)) S.items[k] -= n;
      S.owned.costumes.push(P.dragon); save(); vib(60);
      await sheet(`<div class="big-emoji">💞</div><h2>Дракона приборкано!</h2><div class="center"><img class="px" src="${ART.avatarURL(P.dragon)}" style="height:150px"></div>
        <p class="center" style="font-size:18px"><b>${esc(ART.charName(P.dragon))}</b> тепер твій друг! Ти можеш стати ним у гардеробі.</p>
        <div class="row"><button class="btn white" id="n">Пізніше</button><button class="btn" id="y">Стати ним!</button></div>`,
        (el, close) => { el.querySelector('#n').onclick = () => close(); el.querySelector('#y').onclick = () => { S.costume = P.dragon; save(); close(); }; });
      await checkAchievements(); renderSecrets();
    },
    fly: async () => {
      if (!S.portals.includes('sky')) {
        if (!(S.items.saddle > 0) || !tamed.length) return toast('Потрібні сідло та приборканий дракон');
        S.portals.push('sky'); save();
        await sheet(`<div class="big-emoji">☁️</div><h2>Полетіли!</h2><div class="center">${avHTML({ ...mySkin(), costume: tamed[0] }, 140)}</div>
          <p class="center" style="font-size:18px">Ти наділа сідло на <b>${esc(ART.charName(tamed[0]))}</b> і полетіла на <b>Повітряні острови</b>!</p>
          <button class="btn blue" id="ok">Досліджувати острови</button>`, (el, close, bg) => { bg.dataset.lock = '1'; el.querySelector('#ok').onclick = () => close(); });
      }
      S.advWorld = 'sky'; S.pathMode = 'adv'; S.tab = 'path'; save(); go('tab');
    },
  };
}


// ================= Выбор игрока / выход / новый игрок =================
function loadProfile(id) { try { return JSON.parse(localStorage.getItem('blockchess_v1:' + id) || 'null'); } catch { return null; } }
function switchTo(id) { save(); PROF.active = id; saveProf(); location.href = location.pathname; }
function renderProfiles() {
  const players = PROF.list.map(p => ({ ...p, st: loadProfile(p.id) })).filter(p => p.st && p.st.onboarded);
  app.innerHTML = `<div class="wrap full">
    <div class="lesson-top">${S.onboarded ? '<button class="x" data-act="back">✕</button>' : ''}<b style="flex:1;font-size:22px">Хто грає?</b></div>
    <div class="bots">${players.map(p => `
      <div class="bot" data-act="pick" data-id="${p.id}" style="${p.id === PROF.active ? 'border-color:var(--gold)' : ''}">
        ${avHTML({ costume: p.st.costume, acc: p.st.acc, tool: p.st.tool, shirt: p.st.shirt, pet: p.st.pet }, 60)}
        <div class="info"><b>${esc(p.st.name || 'Гравець')}</b>${p.id === PROF.active ? ' <small class="muted">· зараз</small>' : ''}
          <div class="muted" style="font-size:13px">⭐ Рів. ${p.st.xpLevel || 1} · 💎 ${p.st.diamonds || 0} · 🏆 ${p.st.trophies || 0}</div></div>
        <button class="btn small white" data-act="del" data-id="${p.id}" style="color:var(--muted)" title="Видалити">✕</button></div>`).join('')}</div>
    <button class="btn mt2" data-act="new">＋ Новий гравець</button>
    <p class="center muted mt">У кожного гравця свій персонаж, діаманти, пазли та друзі. Прогрес зберігається на цьому пристрої.</p></div>`;
  acts = {
    back: () => go('tab'),
    pick: (d, el, e) => { if (e.target.closest('[data-act=del]')) return; if (d.id === PROF.active) return go('tab'); switchTo(d.id); },
    new: () => { const id = 'p' + Date.now().toString(36); PROF.list.push({ id, name: '' }); switchTo(id); },
    del: d => {
      const p = players.find(x => x.id === d.id);
      sheet(`<div class="big-emoji">🗑️</div><h2>Видалити гравця «${esc(p.st.name)}»?</h2><p class="center muted">Зникнуть його діаманти, пазли, персонажі та світ. Повернути не можна.</p>
        <div class="row"><button class="btn white" id="n">Ні</button><button class="btn red" id="y">Видалити</button></div>`, (el, close) => {
          el.querySelector('#n').onclick = () => close();
          el.querySelector('#y').onclick = () => {
            close(); try { localStorage.removeItem('blockchess_v1:' + d.id); } catch {}
            PROF.list = PROF.list.filter(x => x.id !== d.id);
            if (d.id === PROF.active) { if (!PROF.list.length) PROF.list.push({ id: 'p' + Date.now().toString(36), name: '' }); PROF.active = PROF.list[0].id; saveProf(); location.href = location.pathname; return; }
            saveProf(); renderProfiles();
          };
        });
    },
  };
}

// ================= Мой мир (строительство) =================
const WW = 10, WH = 9;
let brush = 'grass';
function renderWorld() {
  if (!Object.keys(S.world).length) { for (let x = 0; x < WW; x++) { S.world[`${x},${WH - 1}`] = 'dirt'; S.world[`${x},${WH - 2}`] = 'grass'; } save(); }
  const inv = Object.keys(ART.BLOCKS).filter(id => (S.blocks[id] || 0) > 0 || brush === id);
  let cells = '';
  for (let y = 0; y < WH; y++) for (let x = 0; x < WW; x++) {
    const b = S.world[`${x},${y}`];
    cells += `<div data-act="cell" data-k="${x},${y}" style="aspect-ratio:1;${b ? `background:url(${ART.blockURL(b)}) center/100% 100%;image-rendering:pixelated;box-shadow:inset 0 0 0 1px rgba(0,0,0,.15)` : ''}"></div>`;
  }
  app.innerHTML = `<div class="wrap full">
    <div class="lesson-top"><button class="x" data-act="back">✕</button><b style="flex:1;font-size:20px">🗺️ Мій світ</b><img class="px" src="${myAvatar()}" style="height:44px"></div>
    <div style="display:grid;grid-template-columns:repeat(${WW},1fr);background:linear-gradient(#8ecae6,#d6f0ff);border-radius:14px;overflow:hidden;border:4px solid #3c3c3c;touch-action:manipulation">${cells}</div>
    <div class="label">Кубики (натисни, потім натискай на небо)</div>
    <div class="opts">
      <div class="opt ${brush === 'erase' ? 'on' : ''}" data-act="brush" data-b="erase" style="width:74px"><div style="font-size:30px">⛏️</div>Прибрати</div>
      ${inv.map(id => `<div class="opt ${brush === id ? 'on' : ''}" data-act="brush" data-b="${id}" style="width:74px"><img class="px" src="${ART.blockURL(id)}" style="width:34px;height:34px"><br>${esc(ART.BLOCKS[id].name)}<br><b>×${S.blocks[id] || 0}</b></div>`).join('')}
    </div>
    <p class="muted center">Нові кубики випадають зі скринь за завдання та в подарунках за рівень.</p></div>`;
  acts = {
    back: () => go('tab'),
    brush: d => { brush = d.b; renderWorld(); },
    cell: d => {
      const cur = S.world[d.k];
      if (brush === 'erase') { if (cur) { delete S.world[d.k]; S.blocks[cur] = (S.blocks[cur] || 0) + 1; vib(); } }
      else if (!cur) { if (!(S.blocks[brush] > 0)) return toast('Цей кубик закінчився'); S.blocks[brush]--; S.world[d.k] = brush; vib(); }
      else return;
      save(); renderWorld();
    },
  };
}

// ================= Старт =================
if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js').catch(() => {});
const urlCode = new URLSearchParams(location.search).get('code');
if (urlCode && S.onboarded) { screen = 'online'; render(); join(urlCode, true); }
else render();
if (S.onboarded) { friendsHello(); setTimeout(birthdayCheck, 800); }
setInterval(() => { if (S.onboarded && document.visibilityState === 'visible') friendsHello(); }, 120000);
