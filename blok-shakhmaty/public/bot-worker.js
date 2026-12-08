// Шахматный бот (работает в фоне, чтобы экран не зависал)
import { Chess } from '/lib/chess.js';

const VAL = { p: 100, n: 320, b: 330, r: 500, q: 900, k: 0 };
// небольшие бонусы за хорошие клетки (с точки зрения белых, a8..h1)
const PST = {
  p: [0,0,0,0,0,0,0,0, 50,50,50,50,50,50,50,50, 10,10,20,30,30,20,10,10, 5,5,10,25,25,10,5,5,
      0,0,0,20,20,0,0,0, 5,-5,-10,0,0,-10,-5,5, 5,10,10,-20,-20,10,10,5, 0,0,0,0,0,0,0,0],
  n: [-50,-40,-30,-30,-30,-30,-40,-50, -40,-20,0,0,0,0,-20,-40, -30,0,10,15,15,10,0,-30, -30,5,15,20,20,15,5,-30,
      -30,0,15,20,20,15,0,-30, -30,5,10,15,15,10,5,-30, -40,-20,0,5,5,0,-20,-40, -50,-40,-30,-30,-30,-30,-40,-50],
  b: [-20,-10,-10,-10,-10,-10,-10,-20, -10,0,0,0,0,0,0,-10, -10,0,5,10,10,5,0,-10, -10,5,5,10,10,5,5,-10,
      -10,0,10,10,10,10,0,-10, -10,10,10,10,10,10,10,-10, -10,5,0,0,0,0,5,-10, -20,-10,-10,-10,-10,-10,-10,-20],
  r: [0,0,0,0,0,0,0,0, 5,10,10,10,10,10,10,5, -5,0,0,0,0,0,0,-5, -5,0,0,0,0,0,0,-5,
      -5,0,0,0,0,0,0,-5, -5,0,0,0,0,0,0,-5, -5,0,0,0,0,0,0,-5, 0,0,0,5,5,0,0,0],
  q: [-20,-10,-10,-5,-5,-10,-10,-20, -10,0,0,0,0,0,0,-10, -10,0,5,5,5,5,0,-10, -5,0,5,5,5,5,0,-5,
      0,0,5,5,5,5,0,-5, -10,5,5,5,5,5,0,-10, -10,0,5,0,0,0,0,-10, -20,-10,-10,-5,-5,-10,-10,-20],
  k: [-30,-40,-40,-50,-50,-40,-40,-30, -30,-40,-40,-50,-50,-40,-40,-30, -30,-40,-40,-50,-50,-40,-40,-30, -30,-40,-40,-50,-50,-40,-40,-30,
      -20,-30,-30,-40,-40,-30,-30,-20, -10,-20,-20,-20,-20,-20,-20,-10, 20,20,0,0,0,0,20,20, 20,30,10,0,0,10,30,20],
};

function evaluate(c) {
  // оценка с точки зрения того, чей ход
  if (c.isCheckmate()) return -100000;
  if (c.isDraw()) return 0;
  let s = 0;
  const b = c.board();
  for (let r = 0; r < 8; r++) for (let f = 0; f < 8; f++) {
    const p = b[r][f]; if (!p) continue;
    const idx = p.color === 'w' ? r * 8 + f : (7 - r) * 8 + f;
    const v = VAL[p.type] + PST[p.type][idx];
    s += p.color === 'w' ? v : -v;
  }
  return c.turn() === 'w' ? s : -s;
}

function ordered(c, capturesOnly) {
  const ms = c.moves({ verbose: true });
  const list = capturesOnly ? ms.filter(m => m.captured || m.promotion) : ms;
  return list.sort((a, b) => score(b) - score(a));
  function score(m) { return (m.captured ? VAL[m.captured] * 10 - VAL[m.piece] : 0) + (m.promotion ? 800 : 0) + (m.san.includes('+') ? 50 : 0); }
}

let nodes = 0, deadline = 0;
function quiesce(c, alpha, beta, depth) {
  nodes++;
  const stand = evaluate(c);
  if (depth <= 0 || c.isGameOver()) return stand;
  if (stand >= beta) return beta;
  if (stand > alpha) alpha = stand;
  for (const m of ordered(c, true)) {
    c.move(m); const v = -quiesce(c, -beta, -alpha, depth - 1); c.undo();
    if (v >= beta) return beta;
    if (v > alpha) alpha = v;
  }
  return alpha;
}

function search(c, depth, alpha, beta, q, ply) {
  nodes++;
  if (c.isGameOver()) { const e = evaluate(c); return e === -100000 ? e + ply : e; }
  if (depth === 0) return q ? quiesce(c, alpha, beta, q) : evaluate(c);
  if (Date.now() > deadline) return evaluate(c);
  for (const m of ordered(c, false)) {
    c.move(m); const v = -search(c, depth - 1, -beta, -alpha, q, ply + 1); c.undo();
    if (v >= beta) return beta;
    if (v > alpha) alpha = v;
  }
  return alpha;
}

function pick(fen, level) {
  const c = new Chess(fen);
  const moves = c.moves({ verbose: true });
  if (!moves.length) return null;
  const rnd = a => a[Math.floor(Math.random() * a.length)];
  if (level === 1) {
    // почти случайно, но любит брать фигуры и иногда видит мат
    const mates = moves.filter(m => m.san.includes('#'));
    if (mates.length && Math.random() < 0.5) return rnd(mates);
    const caps = moves.filter(m => m.captured);
    if (caps.length && Math.random() < 0.6) return rnd(caps);
    return rnd(moves);
  }
  const cfg = { 2: [1, 0, 60], 3: [2, 0, 25], 4: [2, 4, 8], 5: [3, 4, 0] }[level];
  const [depth, q, noise] = cfg;
  deadline = Date.now() + 3500;
  let scored = [];
  for (const m of ordered(c, false)) {
    c.move(m);
    const v = -search(c, depth - 1, -Infinity, Infinity, q, 1);
    c.undo();
    scored.push({ m, v: v + (Math.random() - 0.5) * 2 * noise });
  }
  scored.sort((a, b) => b.v - a.v);
  return scored[0].m;
}

self.onmessage = e => {
  const { fen, level, id } = e.data;
  const t = Date.now();
  const m = pick(fen, level);
  const wait = Math.max(0, 500 - (Date.now() - t)); // бот «думает» минимум полсекунды
  setTimeout(() => self.postMessage({ id, move: m && { from: m.from, to: m.to, promotion: m.promotion } }), wait);
};
