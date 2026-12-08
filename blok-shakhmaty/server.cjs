// Шахматы онлайн — сервер
const express = require('express');
const http = require('http');
const path = require('path');
const crypto = require('crypto');
const { Server } = require('socket.io');
const { Chess } = require('chess.js');

const app = express();
const server = http.createServer(app);
const io = new Server(server);
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'public')));
app.get('/lib/chess.js', (req, res) =>
  res.sendFile(path.join(__dirname, 'node_modules/chess.js/dist/esm/chess.js')));
app.get('/health', (req, res) => res.send('ok'));

// ---------- Комнаты ----------
const rooms = new Map(); // code -> room
const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // без похожих символов (O/0, I/1)

function newCode() {
  let code;
  do {
    code = Array.from({ length: 5 }, () => ALPHABET[crypto.randomInt(ALPHABET.length)]).join('');
  } while (rooms.has(code));
  return code;
}

function cleanSkin(k) {
  k = k || {};
  const ok = v => typeof v === 'string' && /^[a-z]{0,12}$/.test(v) ? v : '';
  return { costume: ok(k.costume) || 'cat', acc: ok(k.acc), tool: ok(k.tool), shirt: ok(k.shirt), pet: ok(k.pet) };
}

function cleanName(n) {
  n = String(n || '').trim().slice(0, 20);
  return n || 'Игрок';
}

function statusOf(chess, room) {
  if (room.result) return room.result;
  if (chess.isCheckmate()) {
    const winner = chess.turn() === 'w' ? 'b' : 'w';
    return { type: 'checkmate', winner };
  }
  if (chess.isStalemate()) return { type: 'stalemate' };
  if (chess.isThreefoldRepetition()) return { type: 'repetition' };
  if (chess.isInsufficientMaterial()) return { type: 'material' };
  if (chess.isDraw()) return { type: 'fifty' };
  return null;
}

function publicState(room) {
  const c = room.chess;
  const hist = c.history({ verbose: true });
  const last = hist[hist.length - 1];
  return {
    code: room.code,
    fen: c.fen(),
    turn: c.turn(),
    inCheck: c.inCheck(),
    moves: hist.map(m => m.san),
    lastMove: last ? { from: last.from, to: last.to } : null,
    players: {
      w: room.players.w ? { name: room.players.w.name, skin: room.players.w.skin, online: room.players.w.sockets.size > 0 } : null,
      b: room.players.b ? { name: room.players.b.name, skin: room.players.b.skin, online: room.players.b.sockets.size > 0 } : null,
    },
    result: statusOf(c, room),
    drawOffer: room.drawOffer || null,
    rematch: room.rematch ? [...room.rematch] : [],
    game: room.gameNo,
  };
}

function broadcast(room) {
  room.touched = Date.now();
  io.to(room.code).emit('state', publicState(room));
}

function seatOf(room, token) {
  if (room.players.w && room.players.w.token === token) return 'w';
  if (room.players.b && room.players.b.token === token) return 'b';
  return null;
}

function attach(socket, room, seat) {
  socket.join(room.code);
  socket.data.code = room.code;
  socket.data.seat = seat;
  if (seat) room.players[seat].sockets.add(socket.id);
}


// ---------- Друзья и ежедневные подарки (хранится в файле data/friends.json) ----------
const fs = require('fs');
const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, 'data');
const DATA_FILE = path.join(DATA_DIR, 'friends.json');
let DB = { users: {}, codes: {} };
try { DB = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8')); } catch {}
let saveTimer = null;
function persist() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    try { fs.mkdirSync(DATA_DIR, { recursive: true }); fs.writeFileSync(DATA_FILE + '.tmp', JSON.stringify(DB)); fs.renameSync(DATA_FILE + '.tmp', DATA_FILE); }
    catch (e) { console.error('Не удалось сохранить друзей:', e.message); }
  }, 500);
}
const dayNow = () => new Date().toLocaleDateString('sv', { timeZone: 'Europe/Madrid' });
const GIFT = 5, MAX_FRIENDS = 50;
function friendCode() {
  let c; do { c = Array.from({ length: 6 }, () => ALPHABET[crypto.randomInt(ALPHABET.length)]).join(''); } while (DB.codes[c]);
  return c;
}
function userBy(token) { return typeof token === 'string' && token.length >= 8 && token.length <= 80 ? DB.users[token] : null; }
function friendView(me, ftoken) {
  const f = DB.users[ftoken]; if (!f) return null;
  return { code: f.code, name: f.name, skin: f.skin, seen: f.seen, sentToday: (me.sent || {})[ftoken] === dayNow() };
}
app.use(express.json({ limit: '10kb' }));
app.post('/api/hello', (req, res) => {
  const { token, name, skin } = req.body || {};
  if (typeof token !== 'string' || token.length < 8 || token.length > 80) return res.status(400).json({ error: 'bad token' });
  let u = DB.users[token];
  if (!u) { u = DB.users[token] = { code: friendCode(), friends: [], sent: {}, inbox: [] }; DB.codes[u.code] = token; }
  u.name = cleanName(name); u.skin = cleanSkin(skin); u.seen = Date.now();
  persist();
  res.json({ code: u.code, friends: u.friends.map(t => friendView(u, t)).filter(Boolean), inbox: u.inbox.length });
});
app.post('/api/friend/add', (req, res) => {
  const me = userBy(req.body && req.body.token); if (!me) return res.status(400).json({ error: 'Сначала открой игру ещё раз' });
  const code = String(req.body.code || '').trim().toUpperCase();
  const ft = DB.codes[code];
  if (!ft) return res.json({ error: 'Игрок с таким кодом не найден' });
  const myToken = req.body.token;
  if (ft === myToken) return res.json({ error: 'Это твой собственный код 🙂' });
  if (me.friends.includes(ft)) return res.json({ error: 'Вы уже друзья!' });
  const f = DB.users[ft];
  if (me.friends.length >= MAX_FRIENDS || f.friends.length >= MAX_FRIENDS) return res.json({ error: 'Слишком много друзей' });
  me.friends.push(ft); if (!f.friends.includes(myToken)) f.friends.push(myToken);
  persist();
  res.json({ ok: true, friend: friendView(me, ft) });
});
app.post('/api/friend/remove', (req, res) => {
  const me = userBy(req.body && req.body.token); if (!me) return res.status(400).json({ error: 'нет' });
  const ft = DB.codes[String(req.body.code || '').toUpperCase()];
  if (ft) { me.friends = me.friends.filter(t => t !== ft); const f = DB.users[ft]; if (f) f.friends = f.friends.filter(t => t !== req.body.token); persist(); }
  res.json({ ok: true });
});
app.post('/api/friend/gift', (req, res) => {
  const me = userBy(req.body && req.body.token); if (!me) return res.status(400).json({ error: 'нет' });
  const ft = DB.codes[String(req.body.code || '').toUpperCase()];
  if (!ft || !me.friends.includes(ft)) return res.json({ error: 'Это не твой друг' });
  me.sent = me.sent || {};
  if (me.sent[ft] === dayNow()) return res.json({ error: 'Сегодня ты уже отправляла подарок этому другу. Завтра можно снова!' });
  me.sent[ft] = dayNow();
  const f = DB.users[ft];
  f.inbox.push({ from: me.name, amount: GIFT, at: Date.now() });
  if (f.inbox.length > 100) f.inbox = f.inbox.slice(-100);
  persist();
  res.json({ ok: true });
});
app.post('/api/inbox/claim', (req, res) => {
  const me = userBy(req.body && req.body.token); if (!me) return res.json({ gifts: [] });
  const gifts = me.inbox; me.inbox = []; persist();
  res.json({ gifts });
});

io.on('connection', socket => {
  // Создать новую партию
  socket.on('create', ({ name, token, color, skin }, cb) => {
    if (!token) return cb && cb({ error: 'Нет токена' });
    const code = newCode();
    let seat = color === 'b' ? 'b' : color === 'w' ? 'w' : (Math.random() < 0.5 ? 'w' : 'b');
    const room = {
      code, chess: new Chess(), players: { w: null, b: null },
      result: null, drawOffer: null, rematch: new Set(), gameNo: 1, touched: Date.now(),
    };
    room.players[seat] = { token, name: cleanName(name), skin: cleanSkin(skin), sockets: new Set() };
    rooms.set(code, room);
    attach(socket, room, seat);
    cb && cb({ ok: true, code, seat });
    broadcast(room);
  });

  // Войти по коду (или вернуться в свою партию)
  socket.on('join', ({ code, name, token, skin }, cb) => {
    code = String(code || '').trim().toUpperCase();
    const room = rooms.get(code);
    if (!room) return cb && cb({ error: 'Партия с таким кодом не найдена' });
    let seat = seatOf(room, token);
    if (seat) { room.players[seat].skin = cleanSkin(skin); room.players[seat].name = cleanName(name); }
    if (!seat) {
      const free = !room.players.w ? 'w' : !room.players.b ? 'b' : null;
      if (free) {
        room.players[free] = { token, name: cleanName(name), skin: cleanSkin(skin), sockets: new Set() };
        seat = free;
      }
    }
    attach(socket, room, seat); // seat === null → зритель
    cb && cb({ ok: true, code, seat });
    broadcast(room);
  });

  socket.on('move', ({ from, to, promotion }, cb) => {
    const room = rooms.get(socket.data.code);
    const seat = socket.data.seat;
    if (!room || !seat) return cb && cb({ error: 'Вы не игрок' });
    if (!room.players.w || !room.players.b) return cb && cb({ error: 'Ждём соперника' });
    if (statusOf(room.chess, room)) return cb && cb({ error: 'Партия окончена' });
    if (room.chess.turn() !== seat) return cb && cb({ error: 'Сейчас не ваш ход' });
    try {
      room.chess.move({ from, to, promotion: promotion || 'q' });
    } catch {
      return cb && cb({ error: 'Невозможный ход' });
    }
    room.drawOffer = null;
    const res = statusOf(room.chess, room);
    if (res && !room.result) room.result = res;
    cb && cb({ ok: true });
    broadcast(room);
  });

  socket.on('resign', () => {
    const room = rooms.get(socket.data.code);
    const seat = socket.data.seat;
    if (!room || !seat || statusOf(room.chess, room)) return;
    room.result = { type: 'resign', winner: seat === 'w' ? 'b' : 'w' };
    broadcast(room);
  });

  socket.on('draw', action => {
    const room = rooms.get(socket.data.code);
    const seat = socket.data.seat;
    if (!room || !seat || statusOf(room.chess, room)) return;
    if (action === 'offer') room.drawOffer = seat;
    else if (action === 'accept' && room.drawOffer && room.drawOffer !== seat) {
      room.result = { type: 'agreed' };
      room.drawOffer = null;
    } else if (action === 'decline') room.drawOffer = null;
    broadcast(room);
  });

  socket.on('rematch', () => {
    const room = rooms.get(socket.data.code);
    const seat = socket.data.seat;
    if (!room || !seat || !statusOf(room.chess, room)) return;
    room.rematch.add(seat);
    if (room.rematch.size === 2) {
      // меняемся цветами
      const { w, b } = room.players;
      room.players = { w: b, b: w };
      for (const s of io.sockets.adapter.rooms.get(room.code) || []) {
        const sock = io.sockets.sockets.get(s);
        if (sock && sock.data.seat) sock.data.seat = sock.data.seat === 'w' ? 'b' : 'w';
      }
      room.chess = new Chess();
      room.result = null;
      room.drawOffer = null;
      room.rematch = new Set();
      room.gameNo += 1;
      io.to(room.code).emit('swapped');
    }
    broadcast(room);
  });

  // Смайлики, стикеры, готовые фразы (только из списка — без свободного текста)
  const EMOJIS = ['👍','😂','😮','🔥','😎','🤝','💎','❤️','😭','🎉'];
  const STICKERS = ['cat','wolf','bunny','chicken','pig','skeleton','zombie','dragon','ghost','fox','golem','panda','owl','frog','penguin','hedgehog','tent','tophat','balloons','drice','drfire','drwater','drgreen','dryellow','drgold','drsilver','drgem','driron','dramethyst'];
  const PHRASES = 10;
  let lastChat = 0;
  socket.on('chat', ({ kind, value } = {}) => {
    const room = rooms.get(socket.data.code);
    const seat = socket.data.seat;
    if (!room || !seat) return;
    if (Date.now() - lastChat < 700) return; // не чаще раза в 0.7 с
    const ok = (kind === 'emoji' && EMOJIS.includes(value)) ||
               (kind === 'sticker' && STICKERS.includes(value)) ||
               (kind === 'phrase' && Number.isInteger(value) && value >= 0 && value < PHRASES);
    if (!ok) return;
    lastChat = Date.now();
    io.to(room.code).emit('chat', { seat, kind, value });
  });

  // Подарок алмазов сопернику
  socket.on('gift', ({ amount } = {}, cb) => {
    const room = rooms.get(socket.data.code);
    const seat = socket.data.seat;
    if (!room || !seat || ![5, 10, 20].includes(amount)) return cb && cb({ error: 'Нельзя' });
    const other = seat === 'w' ? 'b' : 'w';
    if (!room.players[other]) return cb && cb({ error: 'Соперника ещё нет' });
    io.to(room.code).emit('gift', { from: seat, to: other, amount, name: room.players[seat].name });
    cb && cb({ ok: true });
  });

  socket.on('disconnect', () => {
    const room = rooms.get(socket.data.code);
    if (!room) return;
    const seat = socket.data.seat;
    if (seat && room.players[seat]) room.players[seat].sockets.delete(socket.id);
    broadcast(room);
  });
});

// Удаляем партии, к которым никто не заходил 24 часа
setInterval(() => {
  const limit = Date.now() - 24 * 3600 * 1000;
  for (const [code, room] of rooms) if (room.touched < limit) rooms.delete(code);
}, 3600 * 1000);

server.listen(PORT, () => console.log(`Шахматы запущены: http://localhost:${PORT}`));
