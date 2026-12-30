// Шахматы — строгая версия: аккаунт (имя + пароль), игра с ботом, с другом по ссылке, уроки, задачи
import { Chess } from '/lib/chess.js';
import { SHAPES } from '/pieces.js';
import { STR, SRV, LESSON_TEXT, LANGS } from '/i18n.js';

// ---------- Язык ----------
const LANG = window.__LANG || 'ru';
const LK = LANG.startsWith('en') ? 'en' : LANG;
const US = LANG === 'en-US';
function t(k) {
  const v = STR[k]; let s = v ? (v[LK] || v.ru) : k;
  if (US) s = s.replace(/colour/g, 'color').replace(/Colour/g, 'Color').replace(/defence/g, 'defense');
  return s;
}
const tr = o => { let s = o[LK] || o.ru; if (US) s = s.replace(/colour/g, 'color').replace(/defence/g, 'defense'); return s; };
const srv = m => (SRV[m] ? tr(SRV[m]) : m);
function setLang(v) { try { localStorage.setItem('blockchess_lang', v); } catch {} location.reload(); }

// ---------- Утилиты ----------
const $ = s => document.querySelector(s);
const app = $('#app');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ls = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
  del(k) { try { localStorage.removeItem(k); } catch {} },
};
function toast(msg) {
  const el = $('#toast'); el.textContent = msg; el.classList.add('show');
  clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove('show'), 2400);
}
async function api(path, body) {
  const r = await fetch(path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  return r.json();
}
const haptic = () => navigator.vibrate && navigator.vibrate(8);

// ---------- Иконки (линейные, в стиле iOS) ----------
const ICONS = {
  play: '<path d="M8 21h8M9 17h6l1 4H8zM10 17c0-3-2-4-2-7a4 4 0 0 1 8 0c0 3-2 4-2 7"/><circle cx="12" cy="5" r="2"/>',
  learn: '<path d="M4 5.5C4 4.7 4.7 4 5.5 4H11v16H5.5A1.5 1.5 0 0 1 4 18.5zM20 5.5c0-.8-.7-1.5-1.5-1.5H13v16h5.5c.8 0 1.5-.7 1.5-1.5z"/>',
  puzzles: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><path d="M13 16.5h7M16.5 13v7"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  dots: '<circle cx="6" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="18" cy="12" r="1.3"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',
  moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
  shop: '<path d="M5 8h14l-1.2 11.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/>',
  profile: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
  bot: '<rect x="5" y="8" width="14" height="11" rx="3"/><path d="M12 4v4M9 13h.01M15 13h.01M9.5 16.5h5"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  hash: '<path d="M5 9h14M5 15h14M10 4 8 20M16 4l-2 16"/>',
  chev: '<path d="m9 6 6 6-6 6"/>',
  back: '<path d="m15 6-6 6 6 6"/>',
  check: '<path d="m5 12 5 5 9-10"/>',
  flip: '<path d="M7 4v16M7 20l-3-3M7 20l3-3M17 20V4M17 4l-3 3M17 4l3 3"/>',
  flag: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
  undo: '<path d="M9 14 4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3"/>',
  half: '<circle cx="12" cy="12" r="8"/><path d="M12 4v16" />',
  share: '<path d="M12 3v12M8 7l4-4 4 4M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
};
const icon = (n, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICONS[n]}</svg>`;

// ---------- Фигуры ----------
const pieceCache = {};
// Наборы фигур: [светлые: верх, низ, контур], [тёмные: верх, низ, контур], блик, звёзды
const PIECE_SETS = {
  classic: { w: ['#ffffff', '#ffffff', '#1c1c1e'], b: ['#2c2c30', '#26262b', '#0b0b0d'] },
  glass: { w: ['#ffffff', '#cfe3ff', '#7d93b8'], b: ['#5c6680', '#1f2433', '#141826'], glass: true },
  wood: { w: ['#f6dfb4', '#d9b27a', '#8a5a2b'], b: ['#8a5532', '#4a2a14', '#2a170a'], gloss: .18 },
  ruby: { w: ['#f4fbff', '#bfe3f5', '#5f8fae'], b: ['#ff7a85', '#c1121f', '#6e0a12'], glass: true },
  emerald: { w: ['#fff6d6', '#e6c35c', '#8d6b12'], b: ['#5fe0a8', '#0f8a5f', '#07432e'], gloss: .3 },
  magic: { w: ['#ffffff', '#d9d4ff', '#6c63b8'], b: ['#8b6cf0', '#2b1a6b', '#150b3d'], gloss: .25, stars: true },
};
function pieceSVG(type, color, set) {
  const S = PIECE_SETS[set] || PIECE_SETS.classic, [top, bot, line] = S[color], id = set + type + color, d = SHAPES[type];
  const op = S.glass ? (color === 'w' ? .78 : .86) : 1;
  const stars = S.stars ? `<g fill="${color === 'w' ? '#8b7cf0' : '#ffe58a'}" clip-path="url(#c${id})"><path d="M44 60l1.5 3.5 3.5 1.5-3.5 1.5L44 70l-1.5-3.5L39 65l3.5-1.5zM58 48l1 2.4 2.4 1-2.4 1-1 2.4-1-2.4-2.4-1 2.4-1zM52 72l.8 1.8 1.8.8-1.8.8-.8 1.8-.8-1.8-1.8-.8 1.8-.8z"/></g>` : '';
  const shine = (S.glass || S.gloss) ? `<g clip-path="url(#c${id})"><ellipse cx="36" cy="34" rx="9" ry="26" fill="#fff" opacity="${S.glass ? .55 : S.gloss}"/><rect x="18" y="84" width="64" height="6" fill="#000" opacity=".12"/></g>` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs>
    <linearGradient id="g${id}" x1="0" y1="0" x2=".35" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bot}"/></linearGradient>
    <clipPath id="c${id}"><path d="${d}"/></clipPath></defs>
    <path d="${d}" fill="url(#g${id})" fill-opacity="${op}" stroke="${line}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>${shine}${stars}</svg>`;
}
function pieceURL(type, color, set) {
  set = set || (typeof P !== 'undefined' && P.pieces) || 'classic';
  const k = set + type + color;
  if (!pieceCache[k]) pieceCache[k] = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(pieceSVG(type, color, set));
  return pieceCache[k];
}
const THEMES = {
  sky: ['#e9f1ff', '#f2ecff', '#3b6ef5', '#7a95ff'],
  mint: ['#e4f6ef', '#eaf4ff', '#13a37b', '#4cc9a0'],
  peach: ['#fff0e7', '#fdeaf2', '#e2694f', '#f59a7c'],
  lavender: ['#f0ebff', '#e8f0ff', '#7656ea', '#a08af7'],
  sand: ['#f7f0e3', '#eef3e8', '#b0773a', '#d5a265'],
  pearl: ['#f4f5f8', '#e7ecf3', '#4f6b8f', '#7f97b5'],
};
function applyTheme() {
  document.body.classList.toggle('dark', !!P.dark);
  const [b1, b2, a, a2] = THEMES[P.theme] || THEMES.sky, st = document.documentElement.style;
  st.setProperty('--bg1', b1); st.setProperty('--bg2', b2); st.setProperty('--acc', a); st.setProperty('--acc2', a2);
  document.querySelectorAll('meta[name=theme-color]').forEach(m => m.content = P.dark ? '#111318' : b1);
}
// ---------- Звук фигур: стук дерева о доску (синтез, без файлов) ----------
let AC = null; const SND = {};
function audio() {
  if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch { return null; } }
  if (AC.state !== 'running') AC.resume();
  return AC;
}
function woodBuffer(ctx, { hard = 1, tone = 1 } = {}) {
  const sr = ctx.sampleRate, n = Math.floor(sr * 0.22), buf = ctx.createBuffer(1, n, sr), d = buf.getChannelData(0);
  const modes = [[190 * tone, 0.55, 30], [430 * tone, 0.5, 45], [980 * tone, 0.35, 70], [1850 * tone, 0.25, 110], [3300 * tone, 0.12, 160]];
  let seed = 7;
  for (let i = 0; i < n; i++) {
    const t = i / sr; let v = 0;
    for (const [f, a, dec] of modes) v += a * Math.sin(2 * Math.PI * f * t) * Math.exp(-dec * t);
    seed = (seed * 16807) % 2147483647;
    const noise = (seed / 2147483647 * 2 - 1) * Math.exp(-t * 900) * 0.9 * hard;
    d[i] = (v * 0.55 + noise) * Math.min(1, t * sr / 12);
  }
  return buf;
}
function playBuf(buf, when = 0, gain = 0.9, rate = 1) {
  const ctx = audio(); if (!ctx) return;
  const src = ctx.createBufferSource(); src.buffer = buf; src.playbackRate.value = rate;
  const g = ctx.createGain(); g.gain.value = gain;
  const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 5200;
  src.connect(lp).connect(g).connect(ctx.destination); src.start(ctx.currentTime + when);
}
function sound(kind) {
  if (P.sound === false) return;
  const ctx = audio(); if (!ctx) return;
  if (!SND.move) { SND.move = woodBuffer(ctx); SND.cap = woodBuffer(ctx, { hard: 1.4, tone: 1.12 }); SND.soft = woodBuffer(ctx, { hard: .5, tone: .9 }); }
  const r = 0.96 + Math.random() * 0.08;
  if (kind === 'capture') { playBuf(SND.soft, 0, .45, r * .95); playBuf(SND.cap, 0.06, 1, r); }
  else if (kind === 'check') { playBuf(SND.move, 0, .9, r); playBuf(SND.cap, 0.09, .55, r * 1.25); }
  else if (kind === 'end') { playBuf(SND.move, 0, .7, .9); playBuf(SND.move, .14, .7, 1.05); playBuf(SND.cap, .28, .8, 1.2); }
  else if (kind === 'wrong') playBuf(SND.soft, 0, .6, .7);
  else playBuf(SND.move, 0, .9, r);
}
function moveSound(mv, chess) {
  if (!mv) return;
  if (chess && (chess.isCheckmate() || chess.isDraw())) return sound('end');
  if (chess && chess.inCheck()) return sound('check');
  sound(mv.captured ? 'capture' : 'move');
}
try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch {}
let audioUnlocked = false;
function unlockAudio() {
  const ctx = audio(); if (!ctx) return;
  if (ctx.state !== 'running') ctx.resume();
  if (!audioUnlocked) { const b = ctx.createBuffer(1, 1, 22050), src = ctx.createBufferSource(); src.buffer = b; src.connect(ctx.destination); src.start(0); audioUnlocked = true; }
}
['touchstart', 'touchend', 'pointerdown', 'click'].forEach(ev => document.addEventListener(ev, unlockAudio, { passive: true }));
document.addEventListener('visibilitychange', () => { if (!document.hidden && AC && AC.state !== 'running') AC.resume(); });

const BOARDS = { slate: ['#e7eaf0', '#8c97aa'], green: ['#eeeed2', '#769656'], blue: ['#dee3e6', '#8ca2ad'], wood: ['#f0d9b5', '#b58863'], marble: ['#f3f1ee', '#b9b2a8'], lilac: ['#efeafc', '#a99bd6'], mint: ['#e8f5ee', '#7fb69a'], coral: ['#fdeee8', '#e3a08c'] };

// ---------- Аккаунт и прогресс ----------
let AUTH = ls.get('chess_auth', null); // { token, name }
const progKey = () => 'chess_prog:' + (AUTH ? AUTH.name.toLowerCase() : '_');
const DEF_P = { friends: [], lessons: {}, puzzles: {}, fast: {}, missions: {}, owned: {}, botWins: {}, coins: 30, stats: { w: 0, d: 0, l: 0 }, board: 'slate', theme: 'sky', sound: true, pieces: 'classic', snow: true, dance: true };
let P = { ...DEF_P };
function loadP() { const p = ls.get(progKey(), {}); P = { ...DEF_P, ...p, stats: { ...DEF_P.stats, ...(p.stats || {}) } }; for (const k of ['fast', 'missions', 'owned', 'botWins']) P[k] = { ...(p[k] || {}) }; }
function mergeP(remote) {
  if (!remote) return;
  P.lessons = { ...remote.lessons, ...P.lessons };
  P.puzzles = { ...remote.puzzles, ...P.puzzles };
  const rs = remote.stats || {};
  P.stats = { w: Math.max(P.stats.w, rs.w || 0), d: Math.max(P.stats.d, rs.d || 0), l: Math.max(P.stats.l, rs.l || 0) };
  if (remote.board && BOARDS[remote.board]) P.board = remote.board;
  if (remote.theme && THEMES[remote.theme]) P.theme = remote.theme;
  if (typeof remote.sound === 'boolean') P.sound = remote.sound;
  if (remote.pieces && PIECE_SETS[remote.pieces]) P.pieces = remote.pieces;
  if (typeof remote.snow === 'boolean') P.snow = remote.snow;
  if (!P.myLevel && remote.myLevel) P.myLevel = remote.myLevel;
  for (const k of ['fast', 'missions', 'owned', 'botWins']) P[k] = { ...(remote[k] || {}), ...(P[k] || {}) };
  if (typeof remote.coins === 'number' && remote.coins > (P.coins || 0) && !ls.get(progKey(), null)) P.coins = remote.coins;
  else if (typeof remote.coins === 'number') P.coins = Math.max(P.coins || 0, remote.coins);
  if (typeof remote.dance === 'boolean') P.dance = remote.dance;
  if (typeof remote.dark === 'boolean') P.dark = remote.dark;
  for (const k of ['snowSize', 'snowAmt']) if (remote[k]) P[k] = remote[k];
  P.friends = [...new Set([...(P.friends || []), ...(remote.friends || [])])];
}
let syncT = null;
function saveP() {
  ls.set(progKey(), P);
  clearTimeout(syncT);
  syncT = setTimeout(() => { if (AUTH) api('/api/progress', { token: AUTH.token, progress: P }).catch(() => {}); }, 800);
}
function applyBoard() {
  applyTheme(); applySnow();
  const [l, d] = BOARDS[P.board] || BOARDS.slate;
  document.documentElement.style.setProperty('--sq-l', l);
  document.documentElement.style.setProperty('--sq-d', d);
}

// ---------- Данные: уроки и задачи ----------
const LESSONS = [
  { id: 'rook', ex: [{ fen: 'r3k3/8/8/8/8/8/8/R3K3 w - - 0 1', goal: 'capture:a8' }, { fen: '4k3/8/8/3q4/8/8/8/3RK3 w - - 0 1', goal: 'capture:d5' }] },
  { id: 'bishop', ex: [{ fen: '4k3/8/2n5/8/8/5B2/8/4K3 w - - 0 1', goal: 'capture:c6' }, { fen: '4k3/8/8/1r6/8/8/8/4KB2 w - - 0 1', goal: 'capture:b5' }] },
  { id: 'knight', ex: [{ fen: '4k3/8/8/1b6/8/2N5/8/4K3 w - - 0 1', goal: 'capture:b5' }, { fen: '4k3/8/8/8/8/5q2/8/4K1N1 w - - 0 1', goal: 'capture:f3' }] },
  { id: 'queen', ex: [{ fen: '4k3/8/8/8/8/8/1r6/Q3K3 w - - 0 1', goal: 'capture:b2' }, { fen: '4k2r/8/8/8/8/8/8/Q3K3 w - - 0 1', goal: 'capture:h8' }] },
  { id: 'pawn', ex: [{ fen: '8/4P3/8/8/8/k7/8/4K3 w - - 0 1', goal: 'to:e8' }, { fen: '4k3/8/8/8/8/2n5/1P6/4K3 w - - 0 1', goal: 'capture:c3' }] },
  { id: 'mate', ex: [{ fen: '7k/8/5K2/8/8/8/8/6Q1 w - - 0 1', goal: 'mate' }, { fen: '4k3/R7/4K3/8/8/8/8/8 w - - 0 1', goal: 'mate' }] },
  { id: 'backrank', ex: [{ fen: '6k1/5ppp/8/8/8/8/5PPP/R5K1 w - - 0 1', goal: 'mate' }, { fen: '6k1/5ppp/8/8/8/1Q6/5PPP/6K1 w - - 0 1', goal: 'mate' }] },
  { id: 'opening', ex: [{ fen: 'r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4', goal: 'mate' }, { fen: 'rnbqkbnr/pppp1ppp/8/4p3/6P1/5P2/PPPPP2P/RNBQKBNR b KQkq - 0 2', goal: 'mate' }] },
  { id: 'mate2', ex: [{ fen: '3R4/8/k2K4/8/8/8/2Q5/8 w - - 0 1', goal: 'mate2' }, { fen: '8/6k1/8/8/8/7R/1K3R2/8 w - - 0 1', goal: 'mate2' }] },
  { id: 'kinghelp', ex: [{ fen: '8/8/8/8/2K5/8/6Q1/3k4 w - - 0 1', goal: 'mate2' }, { fen: '8/8/4Q3/8/1K6/8/8/1k6 w - - 0 1', goal: 'mate2' }] },
  { id: 'quiet', ex: [{ fen: '4Q3/8/3K4/5k2/8/3R4/8/8 w - - 0 1', goal: 'mate2' }, { fen: '2k5/5Q2/8/1K6/8/8/4N3/8 w - - 0 1', goal: 'mate2' }] },
];
const LID = Object.fromEntries(LESSONS.map((l, i) => [l.id, i]));
const PZ = {
  p1: ['4k3/8/8/3q4/8/8/8/3RK3 w - - 0 1', 'capture:d5'], p2: ['4k3/8/8/1b6/8/2N5/8/4K3 w - - 0 1', 'capture:b5'],
  p3: ['7k/8/5K2/8/8/8/8/6Q1 w - - 0 1', 'mate'], p4: ['6k1/5ppp/8/8/8/8/5PPP/R5K1 w - - 0 1', 'mate'],
  p5: ['k7/7R/8/8/8/8/8/6RK w - - 0 1', 'mate'], p6: ['4k3/R7/4K3/8/8/8/8/8 w - - 0 1', 'mate'],
  p7: ['3k4/8/3K4/8/8/8/8/7Q w - - 0 1', 'mate'], p8: ['r5k1/8/8/8/8/8/5PPP/6K1 b - - 0 1', 'mate'],
  p9: ['1k6/8/1K6/8/8/8/8/7R w - - 0 1', 'mate'], p10: ['7k/5Q2/6K1/8/8/8/8/8 w - - 0 1', 'mate'],
  p11: ['6rk/6pp/8/6N1/8/8/8/6K1 w - - 0 1', 'mate'], p12: ['rnbqkbnr/ppppp2p/5p2/6p1/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 3', 'mate'],
  p13: ['7k/R7/1R6/8/8/8/8/7K w - - 0 1', 'mate'], p14: ['k7/2P5/1K6/8/8/8/8/8 w - - 0 1', 'mate'],
  p15: ['3r2k1/5ppp/8/8/8/8/5PPP/6K1 b - - 0 1', 'mate'], p16: ['6k1/6pp/8/8/8/8/1B6/1K4Q1 w - - 0 1', 'mate'],
  p17: ['k7/pp6/8/8/8/8/8/K6R w - - 0 1', 'mate'], p18: ['6k1/8/8/8/8/5q2/6PP/7K b - - 0 1', 'mate'],
  p19: ['3r3k/8/8/8/8/8/PPP5/1K6 b - - 0 1', 'mate'], p20: ['r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5Q2/PPPP1PPP/RNB1K1NR w KQkq - 0 1', 'mate'],
  p21: ['5rk1/5p1p/5PpQ/8/8/8/6PP/6K1 w - - 0 1', 'mate'], p22: ['6k1/5ppp/8/8/8/1Q6/5PPP/6K1 w - - 0 1', 'mate'],
  c1: ['8/8/8/8/3B4/2rk4/1K6/8 w - - 0 1', 'capture:c3'], c2: ['7r/8/8/8/2k5/8/1B6/4K3 w - - 0 1', 'capture:h8'],
  c3: ['8/7b/5K2/2k1p3/4Q3/8/8/8 w - - 0 1', 'capture:h7'], c4: ['8/8/8/8/6K1/8/6k1/2nR4 w - - 0 1', 'capture:c1'],
  c5: ['8/k7/8/1BK5/r7/8/8/8 w - - 0 1', 'capture:a4'], c6: ['8/R1n5/8/4k1K1/8/8/8/8 w - - 0 1', 'capture:c7'],
  c7: ['4k3/8/7p/5K2/8/3Q4/8/1b6 w - - 0 1', 'capture:b1'], c8: ['3R3n/8/K7/8/8/8/2k5/8 w - - 0 1', 'capture:h8'],
  c9: ['8/5K2/3Q4/1p6/5b2/1k6/8/8 w - - 0 1', 'capture:f4'], c10: ['8/4K3/8/4n3/4R3/8/8/3k4 w - - 0 1', 'capture:e5'],
  d1: ['8/7K/8/2R5/8/1Q6/3k4/8 w - - 0 1', 'mate2'], d2: ['8/2k5/4Q3/5R2/1K6/8/8/8 w - - 0 1', 'mate2'],
  d3: ['8/6k1/8/8/6K1/2R5/1Q6/8 w - - 0 1', 'mate2'], d4: ['1Q6/6k1/8/8/8/8/1K6/5R2 w - - 0 1', 'mate2'],
  d5: ['6K1/8/8/8/6k1/8/5Q2/4R3 w - - 0 1', 'mate2'], d6: ['6k1/8/8/Q4K2/8/8/8/8 w - - 0 1', 'mate2'],
  d7: ['8/7K/6R1/8/8/4R3/1k6/8 w - - 0 1', 'mate2'], d8: ['2K5/8/1k6/8/4p3/2R5/8/4R3 w - - 0 1', 'mate2'],
  d9: ['5K2/8/8/8/2Q5/4N3/8/1k6 w - - 0 1', 'mate2'], d10: ['8/7Q/8/8/8/2Kp4/k7/6B1 w - - 0 1', 'mate2'],
  d11: ['8/8/8/4K1Q1/8/8/7k/6N1 w - - 0 1', 'mate2'],
};
const PUZZLES = Object.entries(PZ).map(([id, [fen, goal]]) => ({ id, fen, goal }));
const PBY = Object.fromEntries(PUZZLES.map(p => [p.id, p]));
// Клуб: 7 уровней, у каждого свои уроки, задачи и задания
const CLUB = {
  1: { lessons: ['rook', 'bishop', 'knight'], puzzles: ['p1', 'p2', 'c1', 'c2', 'c3', 'c4'] },
  2: { lessons: ['queen', 'pawn'], puzzles: ['c5', 'c6', 'c7', 'c8', 'c9', 'c10'] },
  3: { lessons: ['mate'], puzzles: ['p3', 'p5', 'p6', 'p7', 'p9', 'p10'] },
  4: { lessons: ['backrank', 'opening'], puzzles: ['p4', 'p8', 'p13', 'p14', 'p16', 'p17'] },
  5: { lessons: ['mate2'], puzzles: ['p11', 'p12', 'p15', 'd1', 'd2', 'd3'] },
  6: { lessons: ['kinghelp'], puzzles: ['p18', 'p19', 'p20', 'd4', 'd5', 'd6'] },
  7: { lessons: ['quiet'], puzzles: ['p21', 'p22', 'd7', 'd8', 'd9', 'd10', 'd11'] },
};
const PZ_LEVEL = {}; for (const [n, c] of Object.entries(CLUB)) c.puzzles.forEach(id => PZ_LEVEL[id] = +n);
const BOT_FOR = { 1: 1, 2: 1, 3: 2, 4: 3, 5: 3, 6: 4, 7: 5 };
function missionsFor(n) {
  return [
    { id: `L${n}a`, kind: 'lessons', reward: 15 + 5 * n },
    { id: `L${n}b`, kind: 'puzzles', reward: 20 + 5 * n },
    { id: `L${n}c`, kind: 'fast', need: 3, reward: 15 + 5 * n },
    n === 1 ? { id: 'L1d', kind: 'play', reward: 10 } : { id: `L${n}d`, kind: 'win', bot: BOT_FOR[n], reward: 10 * n },
  ];
}
function missionProgress(n, m) {
  const C = CLUB[n];
  if (m.kind === 'lessons') return [C.lessons.filter(id => P.lessons[id]).length, C.lessons.length];
  if (m.kind === 'puzzles') return [C.puzzles.filter(id => P.puzzles[id]).length, C.puzzles.length];
  if (m.kind === 'fast') return [Math.min(m.need, C.puzzles.filter(id => P.fast[id]).length), m.need];
  if (m.kind === 'play') return [Math.min(1, P.stats.w + P.stats.d + P.stats.l), 1];
  if (m.kind === 'win') return [Math.min(1, P.botWins[m.bot] || 0) || Object.keys(P.botWins).some(l => +l >= m.bot && P.botWins[l]) ? 1 : 0, 1];
  return [0, 1];
}
function missionText(m) {
  if (m.kind === 'win') return t('ms_win').replace('{n}', m.bot);
  if (m.kind === 'fast') return t('ms_fast').replace('{n}', m.need);
  return t('ms_' + m.kind);
}
// Начисляем монеты за выполненные задания
function checkMissions() {
  for (let n = 1; n <= 7; n++) for (const m of missionsFor(n)) {
    if (P.missions[m.id]) continue;
    const [a, b] = missionProgress(n, m);
    if (a >= b) { P.missions[m.id] = true; addCoins(m.reward, t('mission_done')); }
  }
  saveP();
}
function addCoins(n, label) {
  if (!n) return;
  P.coins = (P.coins || 0) + n; saveP();
  coinToast(`${label ? label + ' ' : ''}+${n}`);
  document.querySelectorAll('.coins b').forEach(el => el.textContent = P.coins);
}
const coinSVG = '<svg class="coin" viewBox="0 0 24 24"><defs><linearGradient id="cg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe27a"/><stop offset="1" stop-color="#e8a317"/></linearGradient></defs><circle cx="12" cy="12" r="10" fill="url(#cg)" stroke="#c98a0c" stroke-width="1.2"/><circle cx="12" cy="12" r="6.5" fill="none" stroke="#fff5c7" stroke-width="1.2" opacity=".8"/><path d="M12 8.5v7M10 10h3.2a1.3 1.3 0 0 1 0 2.6H10.8a1.3 1.3 0 0 0 0 2.6H14" stroke="#b4780a" stroke-width="1.3" fill="none" stroke-linecap="round"/></svg>';
function coinToast(txt) {
  const el = document.createElement('div'); el.className = 'cointoast'; el.innerHTML = `${coinSVG}<span>${esc(txt)}</span>`;
  document.body.appendChild(el); requestAnimationFrame(() => el.classList.add('show'));
  setTimeout(() => { el.classList.remove('show'); setTimeout(() => el.remove(), 400); }, 2200);
}
const coinPill = () => `<button class="coins" data-tab="shop">${coinSVG}<b>${P.coins || 0}</b></button>`;
const PRICES = { pieces: { classic: 0, wood: 40, glass: 60, ruby: 80, emerald: 100, magic: 150 }, boards: { slate: 0, green: 0, blue: 20, wood: 30, marble: 40, lilac: 40, mint: 40, coral: 50 } };
const owns = (kind, id) => !PRICES[kind][id] || (P.owned && P.owned[kind + ':' + id]);

function goalMet(goal, mv, chess) {
  if (goal === 'mate') return chess.isCheckmate();
  const [kind, sq] = goal.split(':');
  if (kind === 'capture') return mv.to === sq && !!mv.captured;
  if (kind === 'to') return mv.to === sq;
  return false;
}

// ---------- Доска ----------
// opts: { fen, orient, mine ('w'|'b'|'none'|'both'), last, onMove(from,to,promo) }
function boardHTML(o) {
  const c = new Chess(o.fen);
  const files = 'abcdefgh';
  const rows = o.orient === 'b' ? [1, 2, 3, 4, 5, 6, 7, 8] : [8, 7, 6, 5, 4, 3, 2, 1];
  const cols = o.orient === 'b' ? [7, 6, 5, 4, 3, 2, 1, 0] : [0, 1, 2, 3, 4, 5, 6, 7];
  const sel = o.sel, targets = new Set((o.targets || []).map(m => m.to));
  const checkSq = c.inCheck() ? (c.board().flat().find(p => p && p.type === 'k' && p.color === c.turn()) || {}).square : null;
  let h = '';
  rows.forEach((r, ri) => cols.forEach((f, ci) => {
    const sq = files[f] + r, p = c.get(sq);
    const light = (f + r) % 2 === 1;
    const cls = ['sq', light ? 'l' : 'd'];
    if (o.last && (o.last.from === sq || o.last.to === sq)) cls.push('last');
    if (sel === sq) cls.push('sel');
    if (checkSq === sq) cls.push('chk');
    const coord = (ci === 0 ? `<i class="rk">${r}</i>` : '') + (ri === 7 ? `<i class="fl">${files[f]}</i>` : '');
    const dot = targets.has(sq) ? `<b class="${p ? 'ring' : 'dot'}"></b>` : '';
    h += `<div class="${cls.join(' ')}" data-sq="${sq}">${coord}${p ? `<img class="pc ${p.color}" style="--i:${(ri * 3 + ci) % 8}" src="${pieceURL(p.type, p.color)}" alt="">` : ''}${dot}</div>`;
  }));
  return `<div class="board">${h}</div>`;
}
class Board {
  constructor(el, o) { this.el = el; this.o = o; this.sel = null; el.onclick = e => this.click(e); this.draw(); }
  set(o) { Object.assign(this.o, o); this.sel = null; this.draw(); }
  draw() {
    const targets = this.sel ? new Chess(this.o.fen).moves({ square: this.sel, verbose: true }) : [];
    this.el.innerHTML = boardHTML({ ...this.o, sel: this.sel, targets });
  }
  dance(color) { if (P.dance === false) return; const bd = this.el.querySelector('.board'); if (!bd) return; bd.classList.add('dance-' + color); setTimeout(() => bd.classList.remove('dance-' + color), 3200); }
  canMove(color) { const m = this.o.mine; return m === 'both' || m === color; }
  click(e) {
    const sqEl = e.target.closest('.sq'); if (!sqEl) return;
    const sq = sqEl.dataset.sq, c = new Chess(this.o.fen), p = c.get(sq);
    if (this.sel) {
      const mv = c.moves({ square: this.sel, verbose: true }).find(m => m.to === sq);
      if (mv) { const from = this.sel; this.sel = null; haptic(); this.o.onMove(from, sq, mv.promotion ? 'q' : undefined); return; }
    }
    if (p && p.color === c.turn() && this.canMove(p.color)) { this.sel = this.sel === sq ? null : sq; this.draw(); return; }
    if (this.sel) { this.sel = null; this.draw(); }
  }
}

// ---------- Листы (bottom sheets) ----------
function sheet(html, onBind) {
  const root = $('#sheets');
  const wrap = document.createElement('div'); wrap.className = 'sheet-wrap';
  wrap.innerHTML = `<div class="sheet-bg"></div><div class="sheet"><div class="grab"></div>${html}</div>`;
  root.appendChild(wrap);
  requestAnimationFrame(() => wrap.classList.add('open'));
  const close = () => { wrap.classList.remove('open'); setTimeout(() => wrap.remove(), 250); };
  wrap.querySelector('.sheet-bg').onclick = close;
  onBind && onBind(wrap, close);
  return close;
}
function confirmSheet(title, okText, danger) {
  return new Promise(res => sheet(`<h3>${esc(title)}</h3><button class="btn ${danger ? 'danger' : ''}" data-ok>${esc(okText)}</button><button class="btn ghost" data-no>${t('cancel')}</button>`,
    (w, close) => { w.querySelector('[data-ok]').onclick = () => { close(); res(true); }; w.querySelector('[data-no]').onclick = () => { close(); res(false); }; w.querySelector('.sheet-bg').onclick = () => { close(); res(false); }; }));
}
function seg(name, opts, val) {
  return `<div class="seg" data-seg="${name}">${opts.map(([v, l]) => `<button class="${v === val ? 'on' : ''}" data-v="${v}">${esc(l)}</button>`).join('')}</div>`;
}
function bindSegs(root, state) {
  root.querySelectorAll('.seg').forEach(s => s.onclick = e => {
    const b = e.target.closest('button'); if (!b) return;
    s.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
    state[s.dataset.seg] = b.dataset.v;
  });
}

// ---------- Навигация ----------
let view = { name: 'tabs', tab: 'play' };
let cleanup = null;
function go(v) { if (cleanup) { cleanup(); cleanup = null; } view = v; render(); window.scrollTo(0, 0); }
function render() {
  if (!AUTH) return renderAuth();
  if (view.name === 'tabs') return renderTabs();
  if (view.name === 'bot') return renderBotGame();
  if (view.name === 'online') return renderOnline();
  if (view.name === 'lesson') return renderLesson();
  if (view.name === 'puzzle') return renderPuzzle();
  if (view.name === 'level') return renderLevel();
}

// ---------- Вход ----------
let authMode = 'login';
function renderAuth(err = '', canCreate = false) {
  document.body.classList.add('steel');
  app.innerHTML = `<div class="auth">
    <div class="logo"><img src="${pieceURL('n', 'w')}" alt=""></div>
    <h1>${t('app')}</h1>
    <p class="sub">${t('tagline')}</p>
    ${seg('mode', [['login', t('login')], ['register', t('register')]], authMode)}
    <form class="group" id="af" autocomplete="on">
      <label class="field"><input id="an" name="username" autocomplete="username" maxlength="24" autocapitalize="words" placeholder="${t('name')}" aria-label="${t('name')}" value="${esc(ls.get('chess_last_name', ''))}"></label>
      <label class="field"><input id="ap" name="password" type="password" autocomplete="${authMode === 'register' ? 'new-password' : 'current-password'}" maxlength="100" placeholder="${t('password')}" aria-label="${t('password')}"></label>
    </form>
    ${authMode === 'register' ? `<div class="hint">${t('pw_hint')}</div>` : ''}
    ${err ? `<div class="err">${esc(err)}</div>` : ''}
    <button class="btn" id="ago">${authMode === 'register' ? t('create_acc') : t('cont')}</button>
    ${canCreate ? `<button class="btn ghost" id="acr">${t('create_with')}</button>` : ''}
    <div class="langs">${LANGS.map(([id, n]) => `<button class="${LANG === id ? 'on' : ''}" data-lang="${id}">${n}</button>`).join('')}</div>
  </div>`;
  app.querySelector('.seg').onclick = e => { const b = e.target.closest('button'); if (b) { authMode = b.dataset.v; renderAuth(); } };
  app.querySelectorAll('[data-lang]').forEach(b => b.onclick = () => setLang(b.dataset.lang));
  const submit = async mode => {
    const name = $('#an').value.trim(), password = $('#ap').value;
    const btn = $('#ago'); btn.disabled = true;
    try {
      const local = ls.get('chess_prog:' + name.toLowerCase(), null);
      const r = await api('/api/auth', { name, password, mode, progress: local || undefined });
      if (r.error) { const pw = $('#ap').value; renderAuth(t('e_' + r.error), r.error === 'no_user'); $('#ap').value = pw; return; }
      AUTH = { token: r.token, name: r.name }; ls.set('chess_auth', AUTH); ls.set('chess_last_name', r.name);
      loadP(); mergeP(r.progress); saveP(); applyBoard();
      afterLogin();
    } catch { renderAuth(t('e_net')); } finally { btn.disabled = false; }
  };
  $('#ago').onclick = () => submit(authMode);
  $('#af').onsubmit = e => { e.preventDefault(); submit(authMode); };
  const cr = $('#acr'); if (cr) cr.onclick = () => submit('register');
}
function afterLogin() {
  sock(); if (socket.connected) socket.emit('iam', { token: AUTH.token });
  const code = pendingJoin; pendingJoin = null;
  if (code) return joinOnline(code);
  if (!P.myLevel) return go({ name: 'level', first: true });
  go({ name: 'tabs', tab: 'play' });
}

// ---------- Мой уровень (7 ступеней) ----------
function renderLevel() {
  document.body.classList.remove('steel');
  const first = view.first;
  app.innerHTML = `<div class="page lvpage">
    ${first ? '' : `<header class="nav"><button class="navbtn" data-back>${icon('back')}</button><b></b><span class="navbtn"></span></header>`}
    <header class="large"><h1>${t('my_level_q')}</h1><small class="lvsub">${t('my_level_sub')}</small></header>
    <div class="lvlist">${[1, 2, 3, 4, 5, 6, 7].map(n => `<button class="lvcard ${P.myLevel === n ? 'on' : ''}" data-lv="${n}">
      <span class="lvnum">${n}</span><span class="row-t"><b>${t('ml' + n)}</b><small>${t('ml' + n + 'd')}</small></span>${P.myLevel === n ? icon('check', 'acc') : ''}</button>`).join('')}</div>
  </div>`;
  const b = app.querySelector('[data-back]'); if (b) b.onclick = () => go({ name: 'tabs', tab: 'profile' });
  app.querySelectorAll('[data-lv]').forEach(el => el.onclick = () => {
    P.myLevel = +el.dataset.lv; ls.set('chess_bot_level', BOT_FOR[P.myLevel]); saveP(); sound('move');
    go({ name: 'tabs', tab: first ? 'play' : 'profile' });
  });
}

function updateBadge() {
  const b = document.querySelector('.tabbar [data-tab=play]'); if (!b) return;
  let el = b.querySelector('.badge');
  if (!INV.length) { if (el) el.remove(); return; }
  if (!el) { el = document.createElement('i'); el.className = 'badge'; b.appendChild(el); }
  el.textContent = INV.length;
}

// ---------- Вкладки ----------
function renderTabs() {
  const tab = view.tab;
  document.body.classList.remove('steel');
  const body = tab === 'play' ? tabPlay() : tab === 'learn' ? tabLearn() : tab === 'shop' ? tabShop() : tabProfile();
  app.innerHTML = `<div class="page"><div class="topbar"><button class="modebtn" data-act="darkmode" aria-label="theme">${icon(P.dark ? 'moon' : 'sun')}</button></div>${body}</div>
  <nav class="tabbar">${['play', 'learn', 'shop', 'profile'].map(k => `<button class="${k === tab ? 'on' : ''}" data-tab="${k}">${icon(k)}<span>${t('tab_' + k)}</span></button>`).join('')}</nav>`;
  app.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => go({ name: 'tabs', tab: b.dataset.tab }));
  updateBadge();
  bindTab(tab);
}
const row = (ic, title, sub, act, right = icon('chev', 'muted')) =>
  `<button class="row" data-act="${act}"><span class="row-ic">${icon(ic)}</span><span class="row-t"><b>${esc(title)}</b>${sub ? `<small>${esc(sub)}</small>` : ''}</span>${right}</button>`;

function tabPlay() {
  const saved = ls.get(progKey() + ':bot', null);
  const s = P.stats, total = s.w + s.d + s.l;
  return `<header class="large hasc"><div><small>${t('hello')}, ${esc(AUTH.name)}</small><h1>${t('tab_play')}</h1></div>${coinPill()}</header>
    ${P.myLevel ? `<button class="card tap lvbadge" data-act="mylevel"><span class="lvnum">${P.myLevel}</span><span class="row-t"><b>${t('my_level')}: ${t('ml' + P.myLevel)}</b><small>${t('ml' + P.myLevel + 'd')}</small></span>${icon('chev', 'muted')}</button>` : ''}
    ${saved && !saved.over ? `<div class="group">${row('bot', t('resume'), `${t('computer')} · ${t('lv' + saved.level)}`, 'resume')}</div>` : ''}
    <div class="group">
      ${row('bot', t('vs_bot'), t('vs_bot_sub'), 'bot')}
      ${row('link', t('vs_friend'), t('vs_friend_sub'), 'friend')}
      ${row('hash', t('by_code'), t('by_code_sub'), 'code')}
    </div>
    ${INV.length ? `<h2 class="sec">${t('invites')}</h2><div class="group">${INV.map(i => `<div class="row static inv"><span class="avatar sm">${esc(i.from.slice(0, 1).toUpperCase())}</span><span class="row-t"><b>${esc(i.from)}</b><small>${t('inv_wants')}</small></span><button class="pill ok" data-inv-yes="${i.id}">${t('play_btn')}</button><button class="pill" data-inv-no="${i.id}">${icon('x')}</button></div>`).join('')}</div>` : ''}
    <h2 class="sec">${t('friends')}</h2>
    <div class="group">${(P.friends || []).map(n => `<div class="row static"><span class="avatar sm">${esc(n.slice(0, 1).toUpperCase())}<i class="odot ${FST[n] ? 'on' : ''}" data-odot="${esc(n)}"></i></span><span class="row-t"><b>${esc(n)}</b><small data-ost="${esc(n)}">${FST[n] ? t('online') : t('offline')}</small></span><button class="pill ok" data-invite="${esc(n)}">${t('invite_btn')}</button><button class="pill" data-fmenu="${esc(n)}">${icon('dots')}</button></div>`).join('')}
      <button class="row" data-act="addfriend"><span class="row-ic">${icon('plus')}</span><span class="row-t"><b>${t('add_friend')}</b><small>${t('add_friend_sub')}</small></span>${icon('chev', 'muted')}</button></div>
    <h2 class="sec">${t('stats')}</h2>
    <div class="stats">
      <div><b>${total}</b><small>${t('games')}</small></div>
      <div><b>${s.w}</b><small>${t('wins')}</small></div>
      <div><b>${s.d}</b><small>${t('draws')}</small></div>
      <div><b>${s.l}</b><small>${t('losses')}</small></div>
    </div>`;
}
function levelStats(n) {
  const C = CLUB[n], ms = missionsFor(n);
  const done = C.lessons.filter(id => P.lessons[id]).length + C.puzzles.filter(id => P.puzzles[id]).length + ms.filter(m => P.missions[m.id]).length;
  return [done, C.lessons.length + C.puzzles.length + ms.length];
}
function tabLearn() {
  const n = view.lv || P.myLevel || 1, C = CLUB[n];
  const [d, tot] = levelStats(n);
  const nextPz = C.puzzles.find(id => !P.puzzles[id]);
  return `<header class="large hasc"><div><small>${t('club')}</small><h1>${t('tab_learn')}</h1></div>${coinPill()}</header>
    <div class="chips">${[1, 2, 3, 4, 5, 6, 7].map(k => { const [a, b] = levelStats(k); return `<button class="chip ${k === n ? 'on' : ''} ${a === b ? 'full' : ''}" data-lvl="${k}">${a === b ? icon('check') : k}</button>`; }).join('')}</div>
    <div class="card lvhead"><span class="lvnum">${n}</span><div class="row-t"><b>${t('ml' + n)}${n === P.myLevel ? ` · <span class="acc">${t('for_level')}</span>` : ''}</b><small>${t('ml' + n + 'd')}</small></div></div>
    <div class="card prog"><div class="prog-top"><span>${t('progress')}</span><b>${d} ${t('of')} ${tot}</b></div><div class="bar"><i style="width:${d / tot * 100}%"></i></div></div>
    <h2 class="sec">${t('tab_learn_lessons')}</h2>
    <div class="group">${C.lessons.map(id => {
      const ok = P.lessons[id], L = LESSONS[LID[id]];
      return `<button class="row" data-lesson="${LID[id]}"><span class="num ${ok ? 'ok' : ''}">${ok ? icon('check') : icon('learn')}</span><span class="row-t"><b>${esc(tr(LESSON_TEXT[id].t))}</b><small>${t('ex_count')}</small></span>${ok ? '' : `<span class="reward">${coinSVG}10</span>`}</button>`;
    }).join('')}</div>
    <h2 class="sec">${t('tab_puzzles')}</h2>
    <div class="tiles">${C.puzzles.map((id, i) => `<button class="tile ${P.puzzles[id] ? 'ok' : ''} ${P.fast[id] ? 'fast' : ''}" data-pz="${id}">${P.puzzles[id] ? icon('check') : i + 1}</button>`).join('')}</div>
    ${nextPz ? `<button class="btn" data-pz="${nextPz}">${t('next_puzzle')}</button>` : ''}
    <h2 class="sec">${t('missions')}</h2>
    <div class="group">${missionsFor(n).map(m => {
      const [a, b] = missionProgress(n, m), ok = P.missions[m.id];
      return `<div class="row static"><span class="num ${ok ? 'ok' : ''}">${ok ? icon('check') : icon('flag')}</span><span class="row-t"><b>${missionText(m)}</b><small>${ok ? t('done') : `${a} / ${b}`}</small>${ok ? '' : `<span class="mbar"><i style="width:${a / b * 100}%"></i></span>`}</span><span class="reward ${ok ? 'got' : ''}">${coinSVG}${m.reward}</span></div>`;
    }).join('')}</div>
    <p class="foot">${t('fast_note')}</p>`;
}
function tabShop() {
  const item = (kind, id, inner, label) => {
    const price = PRICES[kind][id], have = owns(kind, id), cur = kind === 'pieces' ? P.pieces === id : P.board === id;
    return `<button class="pset ${cur ? 'on' : ''}" data-buy="${kind}:${id}">${inner}<span class="pname">${label}</span><span class="price ${have ? 'have' : ''}">${cur ? t('selected') : have ? t('choose') : `${coinSVG}${price}`}</span></button>`;
  };
  return `<header class="large hasc"><div><h1>${t('tab_shop')}</h1></div>${coinPill()}</header>
    <p class="foot top">${t('shop_note')}</p>
    <h2 class="sec">${t('pieces')}</h2>
    <div class="psets">${Object.keys(PIECE_SETS).map(id => item('pieces', id, `<span class="pv">${['k', 'q', 'n'].map(tp => `<img src="${pieceURL(tp, 'w', id)}">`).join('')}${['k', 'n'].map(tp => `<img src="${pieceURL(tp, 'b', id)}">`).join('')}</span>`, t('ps_' + id))).join('')}</div>
    <h2 class="sec">${t('board')}</h2>
    <div class="psets b4">${Object.entries(BOARDS).map(([id, [l, d]]) => item('boards', id, `<span class="mini" style="--l:${l};--d:${d}"></span>`, t('b_' + id))).join('')}</div>`;
}
function tabProfile() {
  const s = P.stats;
  const lessons = LESSONS.filter(l => P.lessons[l.id]).length, pz = PUZZLES.filter(p => P.puzzles[p.id]).length;
  return `<header class="large hasc"><div><h1>${t('tab_profile')}</h1></div>${coinPill()}</header>
    <div class="card me"><div class="avatar">${esc(AUTH.name.slice(0, 1).toUpperCase())}</div><div><b>${esc(AUTH.name)}</b><small>${t('account')}</small></div></div>
    <div class="group"><button class="row" data-act="mylevel"><span class="lvnum sm">${P.myLevel || '?'}</span><span class="row-t"><b>${t('my_level')}</b><small>${P.myLevel ? t('ml' + P.myLevel) + ' — ' + t('ml' + P.myLevel + 'd') : ''}</small></span>${icon('chev', 'muted')}</button></div>
    <h2 class="sec">${t('progress')}</h2>
    <div class="group">
      <div class="row static"><span class="row-t"><b>${t('games')}</b></span><span class="val">${s.w + s.d + s.l} · ${s.w}/${s.d}/${s.l}</span></div>
      <div class="row static"><span class="row-t"><b>${t('tab_learn_lessons')}</b></span><span class="val">${lessons} ${t('of')} ${LESSONS.length}</span></div>
      <div class="row static"><span class="row-t"><b>${t('tab_puzzles')}</b></span><span class="val">${pz} ${t('of')} ${PUZZLES.length}</span></div>
      <div class="row static"><span class="row-t"><b>${t('coins')}</b></span><span class="val coinval">${coinSVG}${P.coins || 0}</span></div>
    </div>
    <p class="foot">${t('sync_note')}</p>
    <h2 class="sec">${t('background')}</h2>
    <div class="themes">${Object.entries(THEMES).map(([id, [b1, b2, a]]) => `<button class="bopt ${P.theme === id ? 'on' : ''}" data-theme="${id}"><span class="mini th" style="--l:${b1};--d:${b2};--a:${a}"></span>${t('th_' + id)}</button>`).join('')}</div>
    <div class="group"><div class="row static"><span class="row-t"><b>${t('sounds')}</b><small>${t('sounds_sub')}</small></span><button class="tog ${P.sound !== false ? 'on' : ''}" data-act="sound"></button></div>
      <div class="row static"><span class="row-t"><b>${t('dance')}</b><small>${t('dance_sub')}</small></span><button class="tog ${P.dance !== false ? 'on' : ''}" data-act="dance"></button></div>
      <div class="row static"><span class="row-t"><b>${t('snow')}</b><small>${t('snow_sub')}</small></span><button class="tog ${P.snow !== false ? 'on' : ''}" data-act="snow"></button></div>
      ${P.snow !== false ? `<div class="row static sl"><span class="row-t"><b>${t('snow_size')}</b></span><input type="range" min="1" max="5" step="1" value="${P.snowSize || 2}" data-snow="snowSize"></div>
      <div class="row static sl"><span class="row-t"><b>${t('snow_amt')}</b></span><input type="range" min="1" max="5" step="1" value="${P.snowAmt || 2}" data-snow="snowAmt"></div>` : ''}</div>
    <h2 class="sec">${t('language')}</h2>
    <div class="group">${LANGS.map(([id, n]) => `<button class="row" data-lang="${id}"><span class="row-t"><b>${n}</b></span>${LANG === id ? icon('check', 'acc') : ''}</button>`).join('')}</div>
    <div class="group"><button class="row danger" data-act="logout"><span class="row-t"><b>${t('logout')}</b></span></button></div>`;
}
function bindTab(tab) {
  const on = (sel, fn) => app.querySelectorAll(sel).forEach(b => b.onclick = () => fn(b));
  if (tab === 'play') {
    on('[data-act=bot]', () => botSheet());
    on('[data-act=mylevel]', () => go({ name: 'level' }));
    on('[data-act=friend]', () => friendSheet());
    on('[data-act=code]', () => codeSheet());
    on('[data-act=addfriend]', () => addFriendSheet());
    on('[data-invite]', b => inviteFriend(b.dataset.invite));
    on('[data-fmenu]', b => friendMenu(b.dataset.fmenu));
    on('[data-inv-yes]', b => answerInvite(b.dataset.invYes, true));
    on('[data-inv-no]', b => answerInvite(b.dataset.invNo, false));
    refreshFriends();
    on('[data-act=resume]', () => { const s = ls.get(progKey() + ':bot'); go({ name: 'bot', ...s }); });
  }
  on('.coins', () => go({ name: 'tabs', tab: 'shop' }));
  on('[data-act=darkmode]', () => { P.dark = !P.dark; saveP(); applyTheme(); sound('move'); render(); });
  if (tab === 'learn') {
    on('[data-lesson]', b => go({ name: 'lesson', i: +b.dataset.lesson, step: 0, lv: view.lv }));
    on('[data-pz]', b => go({ name: 'puzzle', id: b.dataset.pz }));
    on('[data-lvl]', b => go({ name: 'tabs', tab: 'learn', lv: +b.dataset.lvl }));
  }
  if (tab === 'shop') on('[data-buy]', async b => {
    const [kind, id] = b.dataset.buy.split(':');
    if (!owns(kind, id)) {
      const price = PRICES[kind][id];
      if ((P.coins || 0) < price) { sound('wrong'); return toast(t('not_enough').replace('{n}', price - (P.coins || 0))); }
      if (!(await confirmSheet(`${t(kind === 'pieces' ? 'ps_' + id : 'b_' + id)} — ${price} ${t('coins_short')}`, t('buy')))) return;
      P.coins -= price; P.owned[kind + ':' + id] = true; coinToast(`-${price}`);
    }
    if (kind === 'pieces') P.pieces = id; else { P.board = id; applyBoard(); }
    saveP(); sound('move'); render();
  });
  if (tab === 'profile') {
    on('[data-lang]', b => setLang(b.dataset.lang));
    on('[data-act=mylevel]', () => go({ name: 'level' }));
    on('[data-theme]', b => { P.theme = b.dataset.theme; saveP(); applyTheme(); render(); });
    on('[data-act=dance]', () => { P.dance = P.dance === false; saveP(); render(); });
    app.querySelectorAll('[data-snow]').forEach(r => r.oninput = () => { P[r.dataset.snow] = +r.value; saveP(); applySnow(); });
    on('[data-act=snow]', () => { P.snow = P.snow === false; saveP(); applySnow(); render(); });
    on('[data-act=sound]', () => { P.sound = P.sound === false; saveP(); if (P.sound) sound('move'); render(); });
    on('[data-act=logout]', async () => {
      if (!(await confirmSheet(t('logout_q'), t('logout'), true))) return;
      api('/api/logout', { token: AUTH.token }).catch(() => {});
      AUTH = null; ls.del('chess_auth'); authMode = 'login'; render();
    });
  }
}

// ---------- Игра с ботом ----------
function botSheet() {
  const st = { level: String(ls.get('chess_bot_level', BOT_FOR[P.myLevel] || 2)), color: 'w' };
  sheet(`<h3>${t('vs_bot')}</h3>
    <div class="label">${t('level')}</div>
    <div class="levels">${[1, 2, 3, 4, 5].map(l => `<button class="${String(l) === st.level ? 'on' : ''}" data-l="${l}"><b>${l}</b><small>${t('lv' + l)}</small></button>`).join('')}</div>
    <div class="label">${t('color')}</div>
    ${seg('color', [['w', t('white')], ['r', t('random')], ['b', t('black')]], st.color)}
    <button class="btn" data-go>${t('start')}</button>`, (w, close) => {
    bindSegs(w, st);
    w.querySelector('.levels').onclick = e => { const b = e.target.closest('button'); if (!b) return; st.level = b.dataset.l; w.querySelectorAll('.levels button').forEach(x => x.classList.toggle('on', x === b)); };
    w.querySelector('[data-go]').onclick = () => {
      close(); ls.set('chess_bot_level', +st.level);
      const color = st.color === 'r' ? (Math.random() < .5 ? 'w' : 'b') : st.color;
      const g = { level: +st.level, color, pgn: '', over: null };
      ls.set(progKey() + ':bot', g);
      go({ name: 'bot', ...g });
    };
  });
}
let worker = null, reqId = 0;
function botMove(fen, level) {
  if (!worker) worker = new Worker('/bot-worker.js', { type: 'module' });
  const id = ++reqId;
  return new Promise(res => { const h = e => { if (e.data.id === id) { worker.removeEventListener('message', h); res(e.data.move); } }; worker.addEventListener('message', h); worker.postMessage({ fen, level, id }); });
}
function resultOf(c) {
  if (c.isCheckmate()) return { type: 'checkmate', winner: c.turn() === 'w' ? 'b' : 'w' };
  if (c.isStalemate()) return { type: 'stalemate' };
  if (c.isThreefoldRepetition()) return { type: 'repetition' };
  if (c.isInsufficientMaterial()) return { type: 'material' };
  if (c.isDraw()) return { type: 'fifty' };
  return null;
}
function recordResult(res, myColor) {
  if (!res) return;
  if (!res.winner) P.stats.d++; else if (res.winner === myColor) P.stats.w++; else P.stats.l++;
  saveP();
}
function resultTitle(res, myColor) {
  if (!res.winner) return t('r_draw');
  if (!myColor) return res.winner === 'w' ? t('r_wwin') : t('r_bwin');
  return res.winner === myColor ? t('r_win') : t('r_loss');
}
function movesHTML(c) {
  const h = c.history(); let s = '';
  for (let i = 0; i < h.length; i += 2) s += `<span><i>${i / 2 + 1}.</i> ${esc(h[i])} ${h[i + 1] ? esc(h[i + 1]) : ''}</span>`;
  return s || '<span class="muted">—</span>';
}
function playerBar(name, sub, color, active) {
  return `<div class="pbar ${active ? 'act' : ''}"><span class="pdot ${color}"></span><b>${esc(name)}</b><small>${esc(sub || '')}</small></div>`;
}
function gameShell(title, top, bottom, tools) {
  return `<div class="game">
    <header class="nav"><button class="navbtn" data-back>${icon('back')}</button><b>${esc(title)}</b><span class="navbtn"></span></header>
    ${top}<div class="board-wrap" id="bd"></div>${bottom}
    <div class="moves" id="mv"></div>
    <div class="tools">${tools}</div>
  </div>`;
}
function renderBotGame() {
  document.body.classList.remove('steel');
  const g = view;
  const c = new Chess(); if (g.pgn) c.loadPgn(g.pgn);
  let orient = g.color, busy = false;
  const save = () => { g.pgn = c.pgn(); ls.set(progKey() + ':bot', { level: g.level, color: g.color, pgn: g.pgn, over: g.over }); };
  app.innerHTML = gameShell(`${t('computer')} · ${t('lv' + g.level)}`, '<div id="top"></div>', '<div id="bot"></div>',
    `<button class="tool" data-undo>${icon('undo')}<span>${t('undo')}</span></button>
     <button class="tool" data-flip>${icon('flip')}<span>${t('flip')}</span></button>
     <button class="tool" data-resign>${icon('flag')}<span>${t('resign')}</span></button>`);
  const last = () => { const h = c.history({ verbose: true }); const m = h[h.length - 1]; return m ? { from: m.from, to: m.to } : null; };
  const board = new Board($('#bd'), { fen: c.fen(), orient, mine: g.color, last: last(), onMove: (f, to, pr) => userMove(f, to, pr) });
  const bars = () => {
    const turn = c.turn();
    const opp = g.color === 'w' ? 'b' : 'w';
    const botBar = playerBar(t('computer'), busy ? t('thinking') : t('lv' + g.level), opp, turn === opp && !g.over);
    const meBar = playerBar(AUTH.name, g.over ? '' : turn === g.color ? (c.inCheck() ? t('check') : t('your_move')) : '', g.color, turn === g.color && !g.over);
    $('#top').innerHTML = orient === g.color ? botBar : meBar;
    $('#bot').innerHTML = orient === g.color ? meBar : botBar;
    $('#mv').innerHTML = movesHTML(c); $('#mv').scrollLeft = 1e6;
  };
  const sync = () => { board.set({ fen: c.fen(), orient, last: last(), mine: g.over || busy ? 'none' : g.color }); bars(); };
  const finish = res => {
    g.over = res; save(); recordResult(res, g.color); sync();
    if (res.winner === g.color) { board.dance(g.color); P.botWins[g.level] = (P.botWins[g.level] || 0) + 1; addCoins(3 * g.level, t('r_win')); }
    else if (!res.winner) addCoins(1);
    checkMissions();
    sheet(`<h3>${resultTitle(res, g.color)}</h3><p class="center muted">${t('why_' + res.type)}</p>
      <button class="btn" data-new>${t('new_game')}</button><button class="btn ghost" data-home>${t('home')}</button>`, (w, close) => {
      w.querySelector('[data-new]').onclick = () => { close(); const ng = { level: g.level, color: g.color, pgn: '', over: null }; ls.set(progKey() + ':bot', ng); go({ name: 'bot', ...ng }); };
      w.querySelector('[data-home]').onclick = () => { close(); go({ name: 'tabs', tab: 'play' }); };
    });
  };
  async function botTurn() {
    if (g.over || c.turn() === g.color) return;
    busy = true; sync();
    const mv = await botMove(c.fen(), g.level);
    if (view !== g) return;
    busy = false;
    let made = null; if (mv) made = c.move(mv);
    moveSound(made, c);
    save(); sync();
    const r = resultOf(c); if (r) finish(r);
  }
  function userMove(from, to, promotion) {
    if (busy || g.over) return;
    let made; try { made = c.move({ from, to, promotion }); } catch { return; }
    moveSound(made, c);
    save(); sync();
    const r = resultOf(c); if (r) return finish(r);
    botTurn();
  }
  app.querySelector('[data-back]').onclick = () => go({ name: 'tabs', tab: 'play' });
  app.querySelector('[data-flip]').onclick = () => { orient = orient === 'w' ? 'b' : 'w'; sync(); };
  app.querySelector('[data-undo]').onclick = () => {
    if (busy || g.over) return;
    if (c.history().length === 0) return;
    c.undo(); if (c.turn() !== g.color && c.history().length) c.undo();
    save(); sync(); if (c.turn() !== g.color) botTurn();
  };
  app.querySelector('[data-resign]').onclick = async () => {
    if (g.over) return;
    if (await confirmSheet(t('resign_q'), t('resign'), true)) finish({ type: 'resign', winner: g.color === 'w' ? 'b' : 'w' });
  };
  sync();
  if (g.over) bars(); else botTurn();
}

// ---------- Игра с другом ----------
let socket = null, onl = null, pendingJoin = null, INV = [], FST = {};
const PID = ls.get('chess_pid', null) || (() => { const v = Array.from(crypto.getRandomValues(new Uint8Array(16)), b => b.toString(16).padStart(2, '0')).join(''); ls.set('chess_pid', v); return v; })();
function sock() {
  if (socket) return socket;
  socket = io();
  socket.on('state', s => { if (!onl || s.code !== onl.code) return;
    if (onl.s && s.moves.length === onl.s.moves.length + 1 && s.lastMove) { const c0 = new Chess(onl.s.fen); try { const mv = c0.move({ from: s.lastMove.from, to: s.lastMove.to, promotion: 'q' }); if (!onl.localMove || onl.localMove !== s.lastMove.from + s.lastMove.to) moveSound(mv, new Chess(s.fen)); } catch {} }
    onl.localMove = null; onl.s = s; if (view.name === 'online') onlineUpdate(); });
  socket.on('swapped', () => { if (onl) { onl.seat = onl.seat === 'w' ? 'b' : onl.seat === 'b' ? 'w' : null; onl.recorded = false; onl.orient = onl.seat || 'w'; } });
  socket.on('connect', () => { if (AUTH) socket.emit('iam', { token: AUTH.token }); if (onl) socket.emit('join', { code: onl.code, name: AUTH.name, token: PID }, () => {}); $('#net') && ($('#net').hidden = true); });
  socket.on('disconnect', () => { const n = $('#net'); if (n) n.hidden = false; });
  socket.on('invites', list => {
    const fresh = list.filter(i => !INV.some(j => j.id === i.id));
    INV = list; updateBadge();
    if (fresh.length) { sound('check'); toast(t('inv_from').replace('{n}', fresh[0].from)); }
    if (view.name === 'tabs' && view.tab === 'play') render();
  });
  socket.on('inviteStart', ({ code, name }) => { toast(t('inv_accepted').replace('{n}', name)); if (onl) return; joinOnline(code); });
  socket.on('inviteDeclined', ({ name }) => toast(t('inv_declined').replace('{n}', name)));
  return socket;
}
function refreshFriends() {
  if (!P.friends || !P.friends.length) return;
  sock().emit('friendsStatus', { names: P.friends }, st => {
    FST = st || {};
    document.querySelectorAll('[data-odot]').forEach(el => el.classList.toggle('on', !!FST[el.dataset.odot]));
    document.querySelectorAll('[data-ost]').forEach(el => el.textContent = FST[el.dataset.ost] ? t('online') : t('offline'));
  });
}
function addFriendSheet() {
  sheet(`<h3>${t('add_friend')}</h3><p class="muted center">${t('add_friend_sub')}</p>
    <div class="group"><label class="field"><input id="fn" maxlength="24" placeholder="${t('friend_name')}" aria-label="${t('friend_name')}" autocapitalize="words"></label></div>
    <div class="err" id="fe"></div><button class="btn" data-go>${t('add')}</button>`, (w, close) => {
    const inp = w.querySelector('#fn'); setTimeout(() => inp.focus(), 250);
    w.querySelector('[data-go]').onclick = () => {
      const name = inp.value.trim(); if (!name) return;
      sock().emit('friendCheck', { name }, r => {
        if (r.error) { w.querySelector('#fe').textContent = r.error === 'self' ? t('f_self') : t('f_nouser'); sound('wrong'); return; }
        if (!P.friends.includes(r.name)) P.friends.push(r.name);
        saveP(); close(); sound('move'); toast(t('f_added').replace('{n}', r.name)); render();
      });
    };
  });
}
function inviteFriend(name) {
  sock().emit('invite', { to: name, pid: PID }, r => {
    if (r.error) { sound('wrong'); return toast(r.error === 'offline' ? t('f_offline').replace('{n}', name) : t('f_nouser')); }
    sound('move'); toast(t('inv_sent').replace('{n}', name));
  });
}
function friendMenu(name) {
  sheet(`<h3>${esc(name)}</h3><button class="btn" data-i>${t('invite_btn')}</button><button class="btn danger" data-r>${t('f_remove')}</button><button class="btn ghost" data-c>${t('cancel')}</button>`, (w, close) => {
    w.querySelector('[data-i]').onclick = () => { close(); inviteFriend(name); };
    w.querySelector('[data-r]').onclick = () => { close(); P.friends = P.friends.filter(n => n !== name); saveP(); render(); };
    w.querySelector('[data-c]').onclick = close;
  });
}
function answerInvite(id, accept) {
  const inv = INV.find(i => i.id === id);
  sock().emit('inviteAnswer', { id, accept, pid: PID }, r => {
    if (r.error) return toast(t('inv_gone'));
    if (accept) { if (inv && !P.friends.includes(inv.from)) { P.friends.push(inv.from); saveP(); } joinOnline(r.code); }
  });
}
function friendSheet() {
  const st = { color: 'r' };
  sheet(`<h3>${t('vs_friend')}</h3><p class="muted center">${t('vs_friend_sub')}</p>
    <div class="label">${t('color')}</div>${seg('color', [['w', t('white')], ['r', t('random')], ['b', t('black')]], st.color)}
    <button class="btn" data-go>${t('create_link')}</button>`, (w, close) => {
    bindSegs(w, st);
    w.querySelector('[data-go]').onclick = () => {
      close();
      sock().emit('create', { name: AUTH.name, token: PID, color: st.color === 'r' ? 'random' : st.color }, r => {
        if (r.error) return toast(srv(r.error));
        startOnline(r.code, r.seat);
      });
    };
  });
}
function codeSheet() {
  sheet(`<h3>${t('by_code')}</h3><div class="group"><label class="field"><input id="cc" maxlength="5" autocapitalize="characters" autocomplete="off" placeholder="${t('code')}" aria-label="${t('code')}"></label></div>
    <button class="btn" data-go>${t('join')}</button>`, (w, close) => {
    const inp = w.querySelector('#cc'); setTimeout(() => inp.focus(), 250);
    w.querySelector('[data-go]').onclick = () => { const v = inp.value.trim().toUpperCase(); if (v.length !== 5) return; close(); joinOnline(v); };
  });
}
function joinOnline(code) {
  sock().emit('join', { code, name: AUTH.name, token: PID }, r => {
    if (r.error) { toast(srv(r.error)); return go({ name: 'tabs', tab: 'play' }); }
    startOnline(r.code, r.seat);
  });
}
function startOnline(code, seat) {
  onl = { code, seat, s: null, orient: seat || 'w', recorded: false };
  try { sessionStorage.setItem('chess_room', code); } catch {}
  go({ name: 'online' });
}
const linkFor = code => `${location.origin}/?g=${code}`;
function renderOnline() {
  document.body.classList.remove('steel');
  app.innerHTML = gameShell(t('online_game'), '<div id="top"></div>', '<div id="bot"></div>',
    `<button class="tool" data-draw>${icon('half')}<span>${t('offer_draw')}</span></button>
     <button class="tool" data-flip>${icon('flip')}<span>${t('flip')}</span></button>
     <button class="tool" data-resign>${icon('flag')}<span>${t('resign')}</span></button>`) + `<div id="net" class="net" hidden>${t('reconnect')}</div><div id="ov"></div>`;
  onl.board = new Board($('#bd'), { fen: new Chess().fen(), orient: onl.orient, mine: 'none', last: null, onMove: (f, to, pr) => {
    const c = new Chess(onl.s.fen); try { c.move({ from: f, to, promotion: pr }); } catch { return; }
    onl.board.set({ fen: c.fen(), mine: 'none', last: { from: f, to } });
    moveSound(c.history({ verbose: true }).pop(), c); onl.localMove = f + to;
    socket.emit('move', { from: f, to, promotion: pr }, r => { if (r && r.error) { toast(srv(r.error)); onlineUpdate(); } });
  } });
  app.querySelector('[data-back]').onclick = () => { onl = null; try { sessionStorage.removeItem('chess_room'); } catch {} go({ name: 'tabs', tab: 'play' }); };
  app.querySelector('[data-flip]').onclick = () => { onl.orient = onl.orient === 'w' ? 'b' : 'w'; onlineUpdate(); };
  app.querySelector('[data-draw]').onclick = () => { if (onl.seat && onl.s && !onl.s.result) { socket.emit('draw', 'offer'); toast(t('draw_sent')); } };
  app.querySelector('[data-resign]').onclick = async () => { if (!onl.seat || !onl.s || onl.s.result) return; if (await confirmSheet(t('resign_q'), t('resign'), true)) socket.emit('resign'); };
  if (onl.s) onlineUpdate();
}
let resultShownFor = null;
function onlineUpdate() {
  const s = onl.s; if (!s) return;
  const c = new Chess(s.fen);
  const me = onl.seat, opp = me === 'w' ? 'b' : 'w';
  const both = s.players.w && s.players.b;
  const mine = !me || s.result || !both || s.turn !== me ? 'none' : me;
  onl.board.set({ fen: s.fen, orient: onl.orient, mine, last: s.lastMove });
  const pb = col => {
    const p = s.players[col]; const isMe = col === me;
    const name = p ? p.name + (isMe ? ` (${t('you')})` : '') : '…';
    const sub = !p ? t('waiting') : s.result ? '' : s.turn === col ? (s.inCheck ? t('check') : isMe ? t('your_move') : t('their_move')) : (isMe ? '' : p.online ? t('online') : t('offline'));
    return playerBar(name, sub, col, s.turn === col && !s.result && both);
  };
  const topCol = onl.orient === 'w' ? 'b' : 'w';
  $('#top').innerHTML = pb(topCol); $('#bot').innerHTML = pb(topCol === 'w' ? 'b' : 'w');
  $('#mv').innerHTML = s.moves.length ? s.moves.reduce((a, m, i) => a + (i % 2 ? ` ${esc(m)}</span>` : `<span><i>${i / 2 + 1}.</i> ${esc(m)}`), '') + (s.moves.length % 2 ? '</span>' : '') : '<span class="muted">—</span>';
  $('#mv').scrollLeft = 1e6;
  // ожидание друга
  const ov = $('#ov');
  if (!both && me) {
    ov.innerHTML = `<div class="wait card"><div class="spin"></div><h3>${t('waiting')}</h3><p class="muted">${t('waiting_sub')}</p>
      <div class="linkbox">${esc(linkFor(s.code).replace(/^https?:\/\//, ''))}</div>
      <div class="two"><button class="btn" data-share>${icon('share')} ${t('share')}</button><button class="btn ghost" data-copy>${icon('copy')} ${t('copy')}</button></div>
      <p class="muted small">${t('code')}: <b class="mono">${s.code}</b></p></div>`;
    ov.querySelector('[data-share]').onclick = async () => {
      const url = linkFor(s.code);
      if (navigator.share) { try { await navigator.share({ title: t('app'), text: t('invite_text'), url }); } catch {} }
      else copyText(url);
    };
    ov.querySelector('[data-copy]').onclick = () => copyText(linkFor(s.code));
  } else ov.innerHTML = '';
  if (!me && both) ov.innerHTML = `<div class="note">${t('spectator')}</div>`;
  // предложение ничьей
  if (s.drawOffer && me && s.drawOffer !== me && !s.result && !onl.drawSheet) {
    onl.drawSheet = sheet(`<h3>${t('draw_offered')}</h3><button class="btn" data-a>${t('accept')}</button><button class="btn ghost" data-d>${t('decline')}</button>`, (w, close) => {
      w.querySelector('[data-a]').onclick = () => { socket.emit('draw', 'accept'); close(); onl.drawSheet = null; };
      w.querySelector('[data-d]').onclick = () => { socket.emit('draw', 'decline'); close(); onl.drawSheet = null; };
    });
  }
  if (!s.drawOffer && onl.drawSheet) { onl.drawSheet(); onl.drawSheet = null; }
  // итог
  const key = s.code + ':' + s.game;
  if (s.result && resultShownFor !== key) {
    resultShownFor = key;
    if (me && !onl.recorded) { onl.recorded = true; recordResult(s.result, me); if (s.result.winner === me) { onl.board.dance(me); addCoins(5, t('r_win')); } checkMissions(); }
    onl.resSheet = sheet(`<h3>${resultTitle(s.result, me)}</h3><p class="center muted">${t('why_' + s.result.type)}</p>
      <div id="rmx"></div>${me ? `<button class="btn" data-rm>${t('rematch')}</button>` : ''}<button class="btn ghost" data-home>${t('home')}</button>`, (w, close) => {
      const rm = w.querySelector('[data-rm]'); if (rm) rm.onclick = () => { socket.emit('rematch'); rm.disabled = true; rm.textContent = t('rematch_wait'); };
      w.querySelector('[data-home]').onclick = () => { close(); onl = null; go({ name: 'tabs', tab: 'play' }); };
    });
  }
  if (s.result && me && s.rematch.length === 1 && !s.rematch.includes(me)) { const r = document.querySelector('#rmx'); if (r) r.innerHTML = `<p class="center acc">${t('rematch_req')}</p>`; }
  if (!s.result && onl.resSheet) { onl.resSheet(); onl.resSheet = null; }
}
function copyText(txt) {
  (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(() => toast(t('copied'))).catch(() => {
    const ta = document.createElement('textarea'); ta.value = txt; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); toast(t('copied')); } catch {} ta.remove();
  });
}

// ---------- Уроки ----------
function renderLesson() {
  document.body.classList.remove('steel');
  const L = LESSONS[view.i], step = view.step, ex = L.ex[step];
  const txt = LESSON_TEXT[L.id];
  const c = new Chess(ex.fen);
  app.innerHTML = `<div class="game">
    <header class="nav"><button class="navbtn" data-back>${icon('back')}</button><b>${t('lesson')}</b><span class="navbtn"></span></header>
    <div class="steps">${L.ex.map((_, i) => `<i class="${i < step ? 'done' : i === step ? 'cur' : ''}"></i>`).join('')}</div>
    <div class="card lesson"><h2>${esc(tr(txt.t))}</h2><p>${esc(tr(txt.d))}</p></div>
    <div class="task">${t('exercise')} ${step + 1}: ${puzzlePrompt(ex.goal, c.turn())}</div>
    <div class="board-wrap" id="bd"></div><div id="fb" class="fb"></div></div>`;
  app.querySelector('[data-back]').onclick = () => go({ name: 'tabs', tab: 'learn', lv: view.lv });
  const bd = solveOn($('#bd'), ex, () => {
    const lastStep = step === L.ex.length - 1;
    if (lastStep) { const first = !P.lessons[L.id]; P.lessons[L.id] = true; saveP(); if (first) addCoins(10, t('lesson_done')); checkMissions(); bd.dance(new Chess(ex.fen).turn()); }
    $('#fb').innerHTML = `<div class="ok">${icon('check')} ${lastStep ? t('lesson_done') : t('correct')}</div><button class="btn" data-next>${lastStep ? t('done') : t('next')}</button>`;
    $('#fb').querySelector('[data-next]').onclick = () => lastStep ? go({ name: 'tabs', tab: 'learn', lv: view.lv }) : go({ name: 'lesson', i: view.i, step: step + 1, lv: view.lv });
  });
}
function puzzlePrompt(goal, turn) {
  if (goal === 'mate') return turn === 'w' ? t('p_mate_w') : t('p_mate_b');
  if (goal === 'mate2') return turn === 'w' ? t('p_mate2_w') : t('p_mate2_b');
  if (goal.startsWith('to:')) return t('p_promote');
  return turn === 'w' ? t('p_cap_w') : t('p_cap_b');
}
function mateMoves(c) { return c.moves({ verbose: true }).filter(m => { c.move(m); const ok = c.isCheckmate(); c.undo(); return ok; }); }
// После хода решающего: ведёт ли позиция к мату следующим ходом при любом ответе? Возвращает лучший ответ защиты или null
function mate2Defence(c) {
  const reps = c.moves({ verbose: true }); if (!reps.length) return null;
  let best = null, bestN = 1e9;
  for (const r of reps) { c.move(r); const n = mateMoves(c).length; c.undo(); if (n === 0) return false; if (n < bestN || (n === bestN && Math.random() < .5)) { bestN = n; best = r; } }
  return best;
}
function solveOn(el, ex, onOk) {
  const start = new Chess(ex.fen), side = start.turn();
  let fen = ex.fen, stage = 0; // для mate2: stage 0 — первый ход, 1 — мат
  const fail = () => {
    setTimeout(() => sound('wrong'), 250);
    $('#fb').innerHTML = `<div class="bad">${t('wrong')}</div>`;
    el.classList.add('shake');
    setTimeout(() => { el.classList.remove('shake'); fen = ex.fen; stage = 0; b.set({ fen, last: null, mine: side }); }, 700);
  };
  const b = new Board(el, { fen, orient: side, mine: side, last: null, onMove: (from, to, promotion) => {
    const g = new Chess(fen); const mv = g.move({ from, to, promotion }); moveSound(mv, g);
    b.set({ fen: g.fen(), last: { from, to }, mine: 'none' });
    if (ex.goal !== 'mate2') {
      if (goalMet(ex.goal, mv, g) || (ex.alt && goalMet(ex.alt, mv, g))) { haptic(); onOk(); } else fail();
      return;
    }
    if (g.isCheckmate()) { haptic(); return onOk(); }
    if (stage === 1) return fail();
    const reply = mate2Defence(g);
    if (!reply) return fail();
    $('#fb').innerHTML = `<div class="ok">${icon('check')} ${t('good_move')}</div>`;
    setTimeout(() => {
      const r = g.move(reply); moveSound(r, g); fen = g.fen(); stage = 1;
      b.set({ fen, last: { from: r.from, to: r.to }, mine: side });
      $('#fb').innerHTML = `<div class="hintline">${t('now_mate')}</div>`;
    }, 550);
  } });
  return b;
}

// ---------- Задачи ----------
function renderPuzzle() {
  document.body.classList.remove('steel');
  const pz = PBY[view.id], lv = PZ_LEVEL[pz.id] || 1, list = CLUB[lv].puzzles, idx = list.indexOf(pz.id);
  const c = new Chess(pz.fen), t0 = Date.now();
  app.innerHTML = `<div class="game">
    <header class="nav"><button class="navbtn" data-back>${icon('back')}</button><b>${t('level')} ${lv} · ${t('puzzle')} ${idx + 1}</b>${coinPill()}</header>
    <div class="task big"><span class="pdot ${c.turn()}"></span>${puzzlePrompt(pz.goal, c.turn())}</div>
    <div class="board-wrap" id="bd"></div><div id="fb" class="fb"></div></div>`;
  app.querySelector('[data-back]').onclick = () => go({ name: 'tabs', tab: 'learn', lv });
  app.querySelector('.coins').onclick = () => go({ name: 'tabs', tab: 'shop' });
  const bd = solveOn($('#bd'), pz, () => {
    const first = !P.puzzles[pz.id], secs = (Date.now() - t0) / 1000, fast = secs <= 30;
    P.puzzles[pz.id] = true;
    let bonus = 0;
    if (fast && !P.fast[pz.id]) { P.fast[pz.id] = true; bonus = 5; }
    saveP();
    if (first || bonus) addCoins((first ? 5 : 0) + bonus, fast ? t('fast') : t('correct'));
    checkMissions(); bd.dance(c.turn());
    const nxt = list.slice(idx + 1).find(id => !P.puzzles[id]) || list.find(id => !P.puzzles[id]);
    $('#fb').innerHTML = `<div class="ok">${icon('check')} ${t('correct')} · ${Math.round(secs)} ${t('sec')}</div>${nxt ? `<button class="btn" data-next>${t('next_puzzle')}</button>` : `<button class="btn" data-home>${t('level_done')}</button>`}`;
    const n = $('#fb').querySelector('[data-next]'); if (n) n.onclick = () => go({ name: 'puzzle', id: nxt });
    const h = $('#fb').querySelector('[data-home]'); if (h) h.onclick = () => go({ name: 'tabs', tab: 'learn', lv });
  });
}

// ---------- Снежинки: мелкие, редкие, медленные ----------
let snow = null;
function applySnow() {
  const on = P.snow !== false;
  const key = (P.snowSize || 2) + ':' + (P.snowAmt || 2);
  if (snow && (!on || snow.key !== key)) { cancelAnimationFrame(snow.raf); snow.cv.remove(); snow = null; }
  if (!on || snow) return;
  const SZ = [0, .6, 1, 1.6, 2.3, 3.2][P.snowSize || 2], AM = [0, .5, 1, 1.8, 2.8, 4][P.snowAmt || 2];
  const cv = document.createElement('canvas'); cv.className = 'snow'; document.body.appendChild(cv);
  const ctx = cv.getContext('2d'); const dpr = Math.min(2, window.devicePixelRatio || 1);
  let W = 0, H = 0;
  const size = () => { W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
  size(); addEventListener('resize', size);
  const N = Math.round(Math.min(45, Math.max(22, innerWidth * innerHeight / 22000)) * AM);
  const flakes = Array.from({ length: N }, () => ({ x: Math.random() * W, y: Math.random() * H, r: (.8 + Math.random() * 1.5) * SZ, v: (10 + Math.random() * 16) * (.8 + SZ * .25), ph: Math.random() * 6.28, sw: 6 + Math.random() * 12, a: .55 + Math.random() * .4 }));
  let last = performance.now();
  const tick = now => {
    const dt = Math.min(.05, (now - last) / 1000); last = now;
    ctx.clearRect(0, 0, W, H);
    for (const f of flakes) {
      f.y += f.v * dt; f.ph += dt * .6;
      if (f.y > H + 4) { f.y = -4; f.x = Math.random() * W; }
      const x = f.x + Math.sin(f.ph) * f.sw;
      ctx.globalAlpha = f.a; ctx.fillStyle = '#fff';
      ctx.shadowColor = 'rgba(120,140,190,.45)'; ctx.shadowBlur = 2;
      ctx.beginPath(); ctx.arc(x, f.y, f.r, 0, 6.283); ctx.fill();
    }
    snow.raf = requestAnimationFrame(tick);
  };
  snow = { cv, key, raf: requestAnimationFrame(tick) };
}

// ---------- Старт ----------
(async function init() {
  document.title = t('app');
  const params = new URLSearchParams(location.search);
  const g = (params.get('g') || '').toUpperCase();
  if (/^[A-Z0-9]{5}$/.test(g)) pendingJoin = g;
  else { try { const r = sessionStorage.getItem('chess_room'); if (r) pendingJoin = r; } catch {} }
  if (params.has('g')) history.replaceState(null, '', '/');
  if (AUTH) {
    loadP(); applyBoard();
    try {
      const r = await api('/api/me', { token: AUTH.token });
      if (r.error) { AUTH = null; ls.del('chess_auth'); } else { mergeP(r.progress); saveP(); }
    } catch {}
  }
  applyBoard();
  if (AUTH) afterLogin(); else render();
})();
