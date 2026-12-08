// Головоломка «Самолётик»: поле 6×6, самолётик (P) должен вылететь вправо из 3-й строки.
// Ящики двигаются только вдоль своей длины. Один шаг на одну клетку = один ход.
export const PLANE_LEVELS = [
  ['A..BBB','A.C...','APPC..','DDD.E.','....E.','.FFFE.'],
  ['......','......','PP.A..','...A..','......','......'],
  ['......','...B..','PP.B..','.CC...','......','......'],
  ['.AABB.','C..D..','CPPD..','C.EEF.','.G..F.','.GHHH.'],
  ['..B...','..B...','PPB.C.','....C.','.DDD..','......'],
  ['..ABBB','..A..C','PPA..C','.DDE.C','...E..','.FFE..'],
  ['AA...B','C..D.B','CPPD.B','C..D..','E...FF','E.GGG.'],
];

export function parse(rows) {
  const pieces = {};
  rows.forEach((r, y) => r.split('').forEach((ch, x) => {
    if (ch === '.') return;
    (pieces[ch] ||= []).push([x, y]);
  }));
  return Object.entries(pieces).map(([id, cells]) => {
    const xs = cells.map(c => c[0]), ys = cells.map(c => c[1]);
    const dir = new Set(ys).size === 1 ? 'h' : 'v';
    return { id, x: Math.min(...xs), y: Math.min(...ys), len: cells.length, dir };
  });
}

export function occupied(pieces, skip) {
  const g = Array.from({ length: 6 }, () => Array(6).fill(null));
  for (const p of pieces) {
    if (p.id === skip) continue;
    for (let i = 0; i < p.len; i++) {
      const x = p.x + (p.dir === 'h' ? i : 0), y = p.y + (p.dir === 'v' ? i : 0);
      g[y][x] = p.id;
    }
  }
  return g;
}

export function canStep(pieces, id, d) {
  const p = pieces.find(q => q.id === id);
  const g = occupied(pieces, id);
  const nx = p.x + (p.dir === 'h' ? d : 0), ny = p.y + (p.dir === 'v' ? d : 0);
  for (let i = 0; i < p.len; i++) {
    const x = nx + (p.dir === 'h' ? i : 0), y = ny + (p.dir === 'v' ? i : 0);
    if (x < 0 || x > 5 || y < 0 || y > 5 || g[y][x]) return false;
  }
  return true;
}

export const solved = pieces => { const p = pieces.find(q => q.id === 'P'); return p.x === 4; };

// Минимальное число ходов (поиск в ширину)
export function solve(rows) {
  const start = parse(rows);
  const key = ps => ps.map(p => p.id + p.x + p.y).join('|');
  const seen = new Set([key(start)]);
  let frontier = [start], depth = 0;
  while (frontier.length) {
    const next = [];
    for (const ps of frontier) {
      if (solved(ps)) return depth;
      for (const p of ps) for (const d of [-1, 1]) {
        if (!canStep(ps, p.id, d)) continue;
        const np = ps.map(q => q.id === p.id ? { ...q, x: q.x + (q.dir === 'h' ? d : 0), y: q.y + (q.dir === 'v' ? d : 0) } : q);
        const k = key(np);
        if (!seen.has(k)) { seen.add(k); next.push(np); }
      }
    }
    frontier = next; depth++;
    if (depth > 60) return -1;
  }
  return -1;
}
