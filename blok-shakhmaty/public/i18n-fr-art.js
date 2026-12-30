// Пиксельная графика: картинки-пазлы, фигуры, костюмы. Всё нарисовано вручную, строками.
// '.' — прозрачный пиксель, остальные буквы берут цвет из палитры.

// ---------- Картинки для пазлов (16×16) ----------
// inner — 12 колонок, центрируются на фоне 16×16
export const PICS = [
  { id:'cat', name:'Chat', costume:'cat', bg:'#8ecae6',
    pal:{o:'#f4a261',d:'#d9822b',p:'#f48fb1',g:'#7cc242',k:'#1d1d1d',w:'#fff7ec'},
    inner:[
      'obbbbbbbbbbo','oobbbbbbbboo','opobbbbbbopo','oppoooooopp o'.replace(' ',''),
      'oooooooooooo','odoooddooodo','oooooooooooo','ogkooooookgo',
      'oooooooooooo','oowwwppwwwoo','owwwwkkwwwwo','oowwwwwwwwoo','boooooooooob'] },
  { id:'wolf', name:'Loup', costume:'wolf', bg:'#264653',
    pal:{g:'#9aa5b1',d:'#5f6b77',l:'#e9eef2',y:'#ffd166',k:'#111'},
    inner:[
      'gbbbbbbbbbbg','ggbbbbbbbbgg','gdgbbbbbbgdg','gddggggggddg','gggggggggggg',
      'gggggggggggg','ggykggggkygg','gggggggggggg','ggllllllllgg','gllllkkllllg',
      'bgllllllllgb','bbgllllllgbb','bbbggggggbbb'] },
  { id:'bunny', name:'Lapinou', costume:'bunny', bg:'#90be6d',
    pal:{w:'#fafafa',p:'#f4a6c0',k:'#222'},
    inner:[
      'bbbwwbbwwbbb','bbbwpbbpwbbb','bbbwpbbpwbbb','bbbwpbbpwbbb','bbbwwbbwwbbb',
      'bbwwwwwwwwbb','bwwwwwwwwwwb','bwwkwwwwkwwb','bwwwwwwwwwwb','bpwwwppwwwpb',
      'bwwwwkkwwwwb','bbwwwwwwwwbb','bbbwwwwwwbbb'] },
  { id:'chicken', name:'Poulette', costume:'chicken', bg:'#ffd6a5',
    pal:{w:'#ffffff',r:'#e63946',y:'#f9a826',k:'#222'},
    inner:[
      'bbbbrrrrbbbb','bbbbbrrbbbbb','bbbwwwwwwbbb','bbwwwwwwwwbb','bbwkwwwwkwbb',
      'bbwwwyywwwbb','bbwwyyyywwbb','bbwwwrrwwwbb','bbwwwrrwwwbb','bwwwwwwwwwwb',
      'bwwwwwwwwwwb','bbwwwwwwwwbb','bbbbybbybbbb','bbbyybbyybbb'] },
  { id:'pig', name:'Cochon', costume:'pig', bg:'#a8dadc',
    pal:{p:'#f7a1b5',n:'#f27e9b',d:'#b3466a',w:'#fff',k:'#222'},
    inner:[
      'pbbbbbbbbbbp','ppbbbbbbbbpp','pppppppppppp','pppppppppppp','pwkppppppkwp',
      'pppppppppppp','pppnnnnnnppp','pppndnndnppp','pppnnnnnnppp','pppppppppppp',
      'bppppppppppb','bbppppppppbb'] },
  { id:'skeleton', name:'Squelette', costume:'skeleton', bg:'#3d2c5e',
    pal:{w:'#ececec',k:'#1b1b1b'},
    inner:[
      'bbbwwwwwwbbb','bbwwwwwwwwbb','bwwwwwwwwwwb','bwwwwwwwwwwb','bwkkkwwkkkwb',
      'bwkkkwwkkkwb','bwwwwwwwwwwb','bwwwwkkwwwwb','bbwwwwwwwwbb','bbwkwkkwkwbb',
      'bbwwwwwwwwbb','bbbwwwwwwbbb'] },
  { id:'zombie', name:'Zombie', costume:'zombie', bg:'#f4845f',
    pal:{z:'#7fb352',h:'#3b2a20',k:'#1b1b1b',d:'#4e7a2e',w:'#f1f1d4'},
    inner:[
      'bbhhhhhhhhbb','bhhhhhhhhhhb','bhzzhzzhzzhb','bzzzzzzzzzzb','bzkkzzzzkkzb',
      'bzzkzzzzkkzb','bzzzzddzzzzb','bzzzzzzzzdzb','bzzkkkkkkzzb','bzzkwkkwkzzb',
      'bbzzzzzzzzbb','bbbzzzzzzbbb'] },
  { id:'dragon', name:'Dragon', costume:'dragon', bg:'#1d2d50',
    pal:{h:'#f1e3c3',r:'#d62828',o:'#f77f00',y:'#fcbf49',k:'#111',w:'#fff'},
    inner:[
      'hbbbbbbbbbbh','hhbbbbbbbbhh','bhrrrrrrrrhb','brrrrrrrrrrb','rrykrrrrkyrr',
      'rrrrrrrrrrrr','brrrrrrrrrrb','broooooooorb','brokooookorb','broooooooorb',
      'bbrwrrrrwrbb','bbbrrrrrrbbb'] },
  { id:'ghost', name:'Fantôme', costume:'ghost', bg:'#22223b',
    pal:{w:'#edf2fb',k:'#22223b'},
    inner:[
      'bbbbwwwwbbbb','bbwwwwwwwwbb','bwwwwwwwwwwb','bwwkkwwkkwwb','bwwkkwwkkwwb',
      'bwwwwwwwwwwb','bwwwwkkwwwwb','bwwwwkkwwwwb','bwwwwwwwwwwb','bwwwwwwwwwwb',
      'bwbwwbwwbwwb','bbbwbbbbwbbb'] },
  { id:'fox', name:'Renard', costume:'fox', bg:'#2a9d8f',
    pal:{o:'#f37021',d:'#b84a0e',w:'#fff4e6',k:'#1b1b1b'},
    inner:[
      'obbbbbbbbbbo','oobbbbbbbboo','odobbbbbbodo','oddooooooddo','oooooooooooo',
      'ookooooookoo','oooooooooooo','wwoooooooooww'.slice(0,12),'wwwoooooowww','bwwwwkkwwwwb',
      'bbwwwwwwwwbb','bbbwwwwwwbbb'] },
  { id:'golem', name:'Golem', costume:'golem', bg:'#90e0ef',
    pal:{s:'#8d99ae',d:'#4a5568',m:'#52b788',e:'#00b4d8'},
    inner:[
      'bbssssssssbb','bssmssssmssb','bssssssssssb','bsddssssddsb','bseesssseesb',
      'bssssddssssb','bssssddssssb','bmssssssssmb','bsddddddddsb','bssssssssssb',
      'bbmssssssmbb','bbbssssssbbb'] },
  { id:'panda', name:'Panda', costume:'panda', bg:'#95d5b2', animal:true,
    pal:{w:'#fafafa',k:'#1b1b1b',p:'#f4a6c0'},
    inner:['kkbbbbbbbbkk','kkwwwwwwwwkk','bwwwwwwwwwwb','wkkkwwwwkkkw','wkwkwwwwkwkw','wkkkwwwwkkkw',
           'wwwwwkkwwwww','wwwwkwwkwwww','bwwwwwwwwwwb','bbwwwwwwwwbb','bbbwwwwwwbbb'] },
  { id:'owl', name:'Hibou', costume:'owl', bg:'#14213d', animal:true,
    pal:{o:'#8d6e63',l:'#d7ccc8',y:'#ffd166',k:'#1b1b1b',n:'#f77f00'},
    inner:['obbbbbbbbbbo','oobbbbbbbboo','oooooooooooo','oyyyooooyyyo','oykyooooykyo','oyyyonnoyyyo',
           'ooooonnooooo','ollllllllllo','ollllllllllo','bollllllllob','bboooooooobb','bbbnnbbnnbbb'] },
  { id:'frog', name:'Grenouille', costume:'frog', bg:'#48cae4', animal:true,
    pal:{g:'#70e000',d:'#38b000',w:'#ffffff',k:'#1b1b1b'},
    inner:['bwwwbbbbwwwb','bwkwbbbbwkwb','bggggggggggb','gggggggggggg','ggdggggggdgg','gggggggggggg',
           'gkggggggggkg','ggkkkkkkkkgg','gggggggggggg','bggggggggggb','bbggggggggbb'] },
  { id:'penguin', name:'Pingouin', costume:'penguin', bg:'#caf0f8', animal:true,
    pal:{k:'#22223b',w:'#ffffff',o:'#f77f00'},
    inner:['bbbkkkkkkbbb','bbkkkkkkkkbb','bkkwwkkwwkkb','bkwwwwwwwwkb','bkwkwwwwkwkb','bkwwwoowwwkb',
           'bkwwoooowwkb','bkwwwwwwwwkb','kkwwwwwwwwkk','kbwwwwwwwwbk','bbkwwwwwwkbb','bbboobboobbb'] },
  { id:'hedgehog', name:'Hérisson', costume:'hedgehog', bg:'#ffcb69', animal:true,
    pal:{s:'#6f4e37',f:'#e9c46a',k:'#1b1b1b',p:'#f4a6c0'},
    inner:['bsbsbsbsbsbb','ssssssssssss','ssssssssssss','ssffffffffss','sffffffffffs','sfkffffffkfs',
           'sffffffffffs','sffffkkffffs','sfpffffffpfs','bsffffffffsb','bbsffffffsbb','bbbssssssbbb'] },
  { id:'tent', name:'Chapiteau', acc:'bowtie', bg:'#8ecae6', circus:true,
    pal:{r:'#e63946',w:'#ffffff',f:'#ffd60a',p:'#6b4a2b',g:'#52b788',d:'#3c096c'},
    inner:['bbbbbbpffbbb','bbbbbbpbbbbb','bbbbbrwbbbbb','bbbbrwrwbbbb','bbbrwrwrwbbb','bbrwrwrwrwbb',
           'brwrwrwrwrwb','rrrrrrrrrrrr','wrwrwddwrwrw','wrwrwddwrwrw','wrwrwddwrwrw','gggggggggggg'] },
  { id:'tophat', name:'Chapeau de magicien', acc:'tophat', bg:'#3c096c', circus:true,
    pal:{k:'#1b1b1b',r:'#e63946',w:'#ffffff',y:'#ffd60a'},
    inner:['bybbwbbwbbby','bbbbwbbwbbbb','bbbbwwwwbbbb','bbbwkwwkwbbb','bkkkkkkkkkkb','bbkkkkkkkkbb',
           'bbkkkkkkkkbb','bbrrrrrrrrbb','bbkkkkkkkkbb','bbkkkkkkkkbb','bkkkkkkkkkkb','ybbbbbbbbbyb'] },
  { id:'balloons', name:'Ballons', tool:'balloon', bg:'#a2d2ff', circus:true,
    pal:{r:'#e63946',y:'#ffd60a',g:'#52b788',w:'#ffffff',l:'#6c757d'},
    inner:['bbrrbbbbyybb','brrrrbbyyyyb','brwrrbbywyyb','brrrrbbyyyyb','bbrrbggbyybb','bbblggggblbb',
           'bbblgwggblbb','bbbblgglblbb','bbbbblllbbbb','bbbbbblbbbbb','bbbbbblbbbbb','bbbbbblbbbbb'] },
  { id:'phoenix', name:'Phénix', costume:'phoenix', bg:'#370617', world:'fire',
    pal:{r:'#e63946',o:'#f77f00',y:'#ffd60a',k:'#1b1b1b',n:'#ffd60a'},
    inner:['bbbybbbbybbb','bbbyybbyybbb','bbbbyyyybbbb','bbbrrrrrrbbb','bbrrrrrrrrbb','brrkrrrrkrrb',
           'brrrrnnrrrrb','brrrrnnrrrrb','oorrrrrrrroo','ooorrrrrrooo','yooorrrroooy','yyoobbbbooyy'] },
  { id:'salamander', name:'Salamandre', costume:'salamander', bg:'#6a040f', world:'fire',
    pal:{g:'#ff7b00',s:'#1b1b1b',y:'#ffd60a',k:'#1b1b1b'},
    inner:['bbbbbbbbbbbb','bbggggggggbb','bggsggggsggb','gykggggggkyg','gggggggggggg','ggsgggggsggg',
           'gggggggggggg','ggkkkkkkkkgg','bggggggggggb','bbggsgggggbb','bbbggggggbbb'] },
];

{ const fx = PICS.find(p => p.id === 'fox');
  PICS.push({ id:'firefox', name:'Renarde de feu', costume:'firefox', bg:'#370617', world:'fire', pal:{ ...fx.pal, o:'#d00000', d:'#ffba08', w:'#ffd166' }, inner: fx.inner }); }

{ const sk = PICS.find(p => p.id === 'skeleton');
  PICS.push({ id:'pirateskel', name:'Squelette des mers', hidden:true, bg:'#1d3557', pal:{ ...sk.pal, r:'#e63946', y:'#ffd60a' },
    inner:['bbrrrrrrrrbb','brrrryrrrrrb', ...sk.inner.slice(2)] }); }

// В режиме «Только животные» эти картинки заменяются животными
export const MONSTERS = ['skeleton','zombie','ghost','golem','dragon'];
export function activePics(animalsOnly, worlds = []) {
  return PICS.filter(p => !p.hidden && (!p.world || worlds.includes(p.world)) && (animalsOnly ? !MONSTERS.includes(p.id) && !p.dragonKind : !p.animal));
}

// ---------- Фигуры (12×12) ----------
export const PIECES = {
  p: { pal:{y:'#ffd23f',Y:'#e0a800',o:'#f77f00',k:'#1b1b1b'}, px:[
    '............','............','....yyyy....','...yyyyyy...','...ykyyky...','...yyooyy...',
    '..yyyyyyyy..','..YyyyyyyY..','..YyyyyyyY..','...yyyyyy...','....o..o....','...oo..oo...'] },
  n: { pal:{w:'#f7f7f7',p:'#f4a6c0',k:'#1b1b1b'}, px:[
    '...ww..ww...','...wp..pw...','...wp..pw...','...ww..ww...','..wwwwwwww..','..wkwwwwkw..',
    '..wwwppwww..','..wwwwwwww..','...wwwwww...','..wwwwwwww..','..wwwwwwww..','...ww..ww...'] },
  r: { pal:{b:'#eeeeee',g:'#b5b5b5',k:'#1b1b1b'}, px:[
    '...bbbbbb...','..bbbbbbbb..','..bkkbbkkb..','..bkkbbkkb..','..bbbkkbbb..','...bkbkbk...',
    '....bbbb....','..gbbbbbbg..','..gbkbbkbg..','...bbbbbb...','...bb..bb...','...bb..bb...'] },
  b: { pal:{h:'#3b2a20',z:'#7fb352',k:'#1b1b1b',u:'#7b2cbf',g:'#6c757d'}, px:[
    '...hhhhhh...','..hhhhhhhh..','..zzzzzzzz..','..zkkzzkkz..','..zzzzzzzz..','..zzkkkkzz..',
    '...zzzzzz...','zzuuuuuuuuzz','..uuzuuuuu..','..uuuuuuuu..','...gg..gg...','...gg..gg...'] },
  q: { pal:{c:'#ffc300',o:'#f4a261',g:'#2ec4b6',p:'#f48fb1',w:'#fff7ec'}, px:[
    '....c..c....','..o.cccc.o..','..oooooooo..','..ogoooogo..','..oooppooo..','..owwwwwwo..',
    '...oooooo...','..oooooooo..','..ooowwooo.o','..oooooooooo','..oo....oo..','..oo....oo..'] },
  k: { pal:{c:'#ffc300',h:'#f2cc8f',s:'#f1c27d',k:'#1b1b1b',m:'#c0392b',r:'#d62828',a:'#cfd8dc',y:'#ffc300',b:'#3a5a99'}, px:[
    '...c.cc.c...','...cccccc...','..hhhhhhhh..','..hssssssh..','..skssssks..','..ssssssss..',
    '...ssmmss...','.raaaaaaaar.','.raaayyaaar.','.raaaaaaaar.','.r.bb..bb.r.','...bb..bb...'] },
};

// ---------- Отрисовка ----------
function mix(a, b, t) {
  const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16);
  const ch = (n, sh) => (n >> sh) & 255;
  const m = [16, 8, 0].map(sh => Math.round(ch(pa, sh) * (1 - t) + ch(pb, sh) * t));
  return '#' + m.map(v => v.toString(16).padStart(2, '0')).join('');
}
function shade(hex, f) {
  const n = parseInt(hex.slice(1), 16);
  const c = [n >> 16, (n >> 8) & 255, n & 255].map(v => Math.max(0, Math.min(255, Math.round(v * f))));
  return '#' + c.map(v => v.toString(16).padStart(2, '0')).join('');
}

// grid: массив строк, pal: буква → цвет. Возвращает dataURL с обводкой.
function toURL(grid, pal, { scale = 8, outline = '#1b1b1b', darken = 1, pad = 1 } = {}) {
  const h = grid.length, w = grid[0].length;
  const W = w + pad * 2, H = h + pad * 2;
  const cv = document.createElement('canvas');
  cv.width = W * scale; cv.height = H * scale;
  const ctx = cv.getContext('2d');
  const filled = (x, y) => y >= 0 && y < h && x >= 0 && x < w && grid[y][x] !== '.' && pal[grid[y][x]];
  if (outline) {
    ctx.fillStyle = outline;
    for (let y = -1; y <= h; y++) for (let x = -1; x <= w; x++) {
      if (filled(x, y)) continue;
      if (filled(x+1,y) || filled(x-1,y) || filled(x,y+1) || filled(x,y-1))
        ctx.fillRect((x + pad) * scale, (y + pad) * scale, scale, scale);
    }
  }
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const c = pal[grid[y][x]];
    if (!c || grid[y][x] === '.') continue;
    ctx.fillStyle = darken === 1 ? c : mix(shade(c, darken), '#3c1f6e', 0.25);
    ctx.fillRect((x + pad) * scale, (y + pad) * scale, scale, scale);
  }
  return cv.toDataURL();
}

export function picGrid(pic) {
  const rows = pic.inner.map(r => 'bb' + r.padEnd(12, 'b').slice(0, 12) + 'bb');
  const top = Math.floor((16 - rows.length) / 2);
  const out = [];
  for (let i = 0; i < 16; i++) out.push(rows[i - top] || 'b'.repeat(16));
  return out;
}

const cache = new Map();
export function picURL(id) {
  const key = 'pic:' + id;
  if (!cache.has(key)) {
    const pic = PICS.find(p => p.id === id);
    cache.set(key, toURL(picGrid(pic), { ...pic.pal, b: pic.bg }, { outline: null, pad: 0, scale: 16 }));
  }
  return cache.get(key);
}

export function pieceURL(type, color) {
  const key = 'pc:' + type + color;
  if (!cache.has(key)) {
    const p = PIECES[type];
    cache.set(key, toURL(p.px, p.pal, { darken: color === 'b' ? 0.62 : 1, outline: color === 'b' ? '#f1f1f1' : '#1b1b1b', scale: 8 }));
  }
  return cache.get(key);
}

// ---------- Драконы разных видов (из одного рисунка, разные цвета) ----------
export const DRAGON_KINDS = [
  { id:'drice',      name:'Dragon de glace',     r:'#90e0ef', o:'#caf0f8', h:'#ffffff', y:'#0077b6', bg:'#023e8a' },
  { id:'drfire',     name:'Dragon de feu',    r:'#f77f00', o:'#ffba08', h:'#370617', y:'#d00000', bg:'#6a040f' },
  { id:'drwater',    name:'Dragon d’eau',      r:'#0096c7', o:'#48cae4', h:'#ade8f4', y:'#ffd60a', bg:'#03045e' },
  { id:'drgreen',    name:'Dragon vert',     r:'#2d6a4f', o:'#95d5b2', h:'#d8f3dc', y:'#ffd60a', bg:'#b7e4c7' },
  { id:'dryellow',   name:'Dragon jaune',      r:'#ffd60a', o:'#fff3b0', h:'#9c6644', y:'#d00000', bg:'#6a4c93' },
  { id:'drgold',     name:'Dragon d’or',     r:'#e9b200', o:'#ffe066', h:'#fff3b0', y:'#7b2cbf', bg:'#5a189a' },
  { id:'drsilver',   name:'Dragon d’argent',  r:'#adb5bd', o:'#dee2e6', h:'#ffffff', y:'#0077b6', bg:'#343a40' },
  { id:'drgem',      name:'Dragon de diamant',    r:'#4cc9f0', o:'#bde0fe', h:'#ffffff', y:'#ff006e', bg:'#3a0ca3' },
  { id:'driron',     name:'Dragon de fer',    r:'#6c757d', o:'#adb5bd', h:'#343a40', y:'#ff7b00', bg:'#212529' },
  { id:'dramethyst', name:'Dragon d’améthyste', r:'#9d4edd', o:'#e0aaff', h:'#ffffff', y:'#ffd60a', bg:'#240046' },
];
{
  const base = PICS.find(p => p.id === 'dragon');
  for (const d of DRAGON_KINDS) PICS.push({ id: d.id, name: d.name, costume: 'f' + d.id, bg: d.bg, dragonKind: true,
    pal: { ...base.pal, r: d.r, o: d.o, h: d.h, y: d.y }, inner: base.inner });
}

// ---------- Персонаж: всегда животное (18×18) ----------
const CHIBI = [
  '..................','..................','....rrrrrrrrrr....','...rrrrrrrrrrrr...','...rrrrrrrrrrrr...',
  '...rrwkrrrrwkrr...','...rrkkrrrrkkrr...','...rcrrrnnrrrcr...','...rrrrrmmrrrrr...','....rrrrrrrrrr....',
  '.....rrrrrrrr.....','....rrroooorrr....','...rrroooooorrr...','...ff.oooooo.ff...','......oooooo......',
  '.....rrrrrrrr.....','.....rrr..rrr.....','.....fff..fff.....'];
const R = (n, s) => [n, s];
const EYES = { w:'#ffffff', k:'#1b1b1b' };
export const CHARACTERS = {
  cat:      { name:'Chaton', pal:{ r:'#f4a261', o:'#fff1e0', c:'#f8a5c2', n:'#f06292', m:'#7a3e12', f:'#fff1e0', p:'#f8a5c2', d:'#d9822b' },
              front:[R(0,'....rr......rr....'),R(1,'....rpr....rpr....'),R(3,'......d.dd.d......')],
              back:[R(11,'...............r..'),R(12,'................r.'),R(13,'...............rr.'),R(14,'..............rr..')] },
  blackcat: { name:'Chaton noir', pal:{ r:'#2b2b2b', o:'#454545', k:'#c9f24b', c:'#7a3e5a', n:'#f06292', m:'#111111', f:'#454545', p:'#f8a5c2', d:'#1b1b1b' },
              front:[R(0,'....rr......rr....'),R(1,'....rpr....rpr....')],
              back:[R(11,'...............r..'),R(12,'................r.'),R(13,'...............rr.'),R(14,'..............rr..')] },
  wolf:     { name:'Loup', pal:{ r:'#9aa5b1', o:'#e9eef2', w:'#ffd166', c:'#9aa5b1', n:'#1b1b1b', m:'#5f6b77', f:'#e9eef2', D:'#5f6b77' },
              front:[R(0,'....r........r....'),R(1,'....rD......Dr....'),R(7,'......oonnoo......'),R(8,'.......ommo.......')],
              back:[R(11,'...............rr.'),R(12,'...............rrr'),R(13,'...............rro'),R(14,'..............rr..')] },
  bunny:    { name:'Lapinou', pal:{ r:'#fafafa', o:'#ffffff', c:'#f8a5c2', n:'#f06292', m:'#888888', f:'#fafafa', p:'#f8a5c2' },
              front:[R(0,'.....rp....pr.....'),R(1,'.....rp....pr.....')], back:[R(14,'..............rr..')] },
  chicken:  { name:'Poulette', pal:{ r:'#ffffff', o:'#ffffff', c:'#ffb3c1', n:'#f9a826', m:'#f9a826', f:'#f9a826', R:'#e63946', Y:'#f9a826' },
              front:[R(0,'........RR........'),R(1,'.......RRR........'),R(7,'........YY........'),R(8,'........YY........'),R(9,'.........R........')], back:[] },
  pig:      { name:'Cochon', pal:{ r:'#f7a1b5', o:'#fbc4d0', c:'#f27e9b', n:'#f27e9b', m:'#b3466a', f:'#b3466a', D:'#f27e9b', N:'#f27e9b', d:'#b3466a' },
              front:[R(1,'....DD......DD....'),R(7,'.......NddN.......'),R(8,'.......NNNN.......')], back:[R(13,'...............d..')] },
  skeleton: { name:'Squelette', pal:{ r:'#eeeeee', o:'#1b1b1b', k:'#1b1b1b', w:'#1b1b1b', c:'#eeeeee', n:'#1b1b1b', m:'#1b1b1b', f:'#eeeeee', B:'#eeeeee' },
              front:[R(5,'...rkkkrrrkkkrr...'),R(6,'...rkkkrrrkkkrr...'),R(8,'.....rkrkrkrr.....'),R(11,'.......BBBB.......'),R(12,'......B.BB.B......'),R(13,'......B.BB.B......'),R(14,'.......BBBB.......')], back:[] },
  zombie:   { name:'Zombie', pal:{ r:'#7fb352', o:'#7b2cbf', w:'#1b1b1b', c:'#4e7a2e', n:'#4e7a2e', m:'#1b1b1b', f:'#7fb352', H:'#3b2a20' },
              front:[R(2,'....HHHHHHHHHH....'),R(3,'...HHrHHHrHHrHH...'),R(14,'......o.o..o......')], back:[] },
  ghost:    { name:'Fantôme', pal:{ r:'#edf2fb', o:'#edf2fb', k:'#22223b', w:'#22223b', c:'#c8d3f0', n:'#edf2fb', m:'#22223b', f:'#edf2fb' },
              front:[R(16,'.....rrrrrrrr.....'),R(17,'.....r.rr.rr.r....')], back:[] },
  fox:      { name:'Petite renarde', pal:{ r:'#f37021', o:'#fff4e6', c:'#fff4e6', n:'#1b1b1b', m:'#b84a0e', f:'#1b1b1b', D:'#1b1b1b' },
              front:[R(0,'....r........r....'),R(1,'....rD......Dr....'),R(7,'...oo........oo...'),R(8,'....oo......oo....')],
              back:[R(11,'...............r..'),R(12,'...............rr.'),R(13,'..............rrr.'),R(14,'..............rro.')] },
  golem:    { name:'Golem', pal:{ r:'#8d99ae', o:'#6c7a89', k:'#00b4d8', w:'#90e0ef', c:'#8d99ae', n:'#5c677d', m:'#4a5568', f:'#5c677d', M:'#52b788' },
              front:[R(2,'.....MM.....M.....'),R(9,'....M.........M...'),R(12,'...M..............')], back:[] },
  panda:    { name:'Panda', pal:{ r:'#fafafa', o:'#fafafa', c:'#f8a5c2', n:'#1b1b1b', m:'#555555', f:'#1b1b1b', K:'#1b1b1b' },
              front:[R(1,'....KK......KK....'),R(4,'....KKK....KKK....'),R(5,'....KwK....KwK....'),R(6,'....KKK....KKK....'),
                     R(12,'...KKK......KKK...'),R(15,'.....KKKKKKKK.....'),R(16,'.....KKK..KKK.....')], back:[] },
  owl:      { name:'Hibou', pal:{ r:'#8d6e63', o:'#d7ccc8', c:'#8d6e63', n:'#f77f00', m:'#8d6e63', f:'#f77f00', Y:'#ffd166', N:'#f77f00' },
              front:[R(0,'...r..........r...'),R(1,'...rr........rr...'),R(4,'....YYY....YYY....'),R(5,'....YkY....YkY....'),R(6,'....YYY....YYY....'),R(7,'........NN........'),R(8,'........N.........')], back:[] },
  frog:     { name:'Grenouille', pal:{ r:'#70e000', o:'#ccff33', c:'#ff8fab', n:'#70e000', m:'#38b000', f:'#38b000', W:'#ffffff', K:'#1b1b1b' },
              front:[R(0,'....WW......WW....'),R(1,'....WK......KW....'),R(8,'.....mmmmmmmm.....')], back:[] },
  penguin:  { name:'Pingouin', pal:{ r:'#22223b', o:'#ffffff', c:'#ffb3c1', n:'#f77f00', m:'#22223b', f:'#f77f00', N:'#f77f00' },
              front:[R(4,'....oooooooooo....'),R(5,'....o..oooo..o....'),R(6,'....o..oooo..o....'),R(7,'....ooooNNoooo....'),R(8,'.....ooooooo......')], back:[] },
  hedgehog: { name:'Hérisson', pal:{ r:'#e9c46a', o:'#f4e1c1', c:'#f4a6c0', n:'#1b1b1b', m:'#6f4e37', f:'#6f4e37', S:'#6f4e37' },
              front:[R(0,'....S.S.S.S.S.....'),R(1,'...SSSSSSSSSSSS...'),R(2,'..SS..........SS..'),R(3,'..S............S..'),R(4,'..S............S..'),R(9,'...S..........S...'),R(10,'....S........S....')], back:[] },
  phoenix:  { name:'Phénix', pal:{ r:'#e63946', o:'#ffba08', c:'#f77f00', n:'#ffd60a', m:'#ffd60a', f:'#ffd60a', Y:'#ffd60a', O:'#f77f00', N:'#ffd60a' },
              front:[R(0,'.......Y.Y........'),R(1,'......YOYOY.......'),R(7,'........NN........'),R(8,'........N.........')],
              back:[R(12,'...............OO.'),R(13,'..............OYO.'),R(14,'..............YO..')] },
  salamander:{ name:'Salamandre', pal:{ r:'#ff7b00', o:'#ffd166', c:'#d00000', n:'#ff7b00', m:'#9d0208', f:'#ff7b00', S:'#1b1b1b' },
              front:[R(3,'.....S....S.......'),R(9,'.......S....S.....'),R(15,'......S...S.......')],
              back:[R(13,'...............rr.'),R(14,'...............rrr'),R(15,'..............r...')] },
  firefox:  { name:'Renarde de feu', pal:{ r:'#d00000', o:'#ffd166', c:'#ffd166', n:'#1b1b1b', m:'#6a040f', f:'#1b1b1b', D:'#ffba08', Y:'#ffd60a' },
              front:[R(0,'....r........r....'),R(1,'....rD......Dr....'),R(7,'...oo........oo...'),R(8,'....oo......oo....')],
              back:[R(11,'...............r..'),R(12,'...............rr.'),R(13,'..............rrr.'),R(14,'..............rrY.')] },
  merchcat: { name:'Chat marchand', secret:true, hidden:true, pal:{ r:'#adb5bd', o:'#e9ecef', c:'#f8a5c2', n:'#f06292', m:'#495057', f:'#e9ecef', p:'#f8a5c2', d:'#6c757d', k:'#7b2cbf' },
              front:[R(0,'....rr......rr....'),R(1,'....rpr....rpr....'),R(3,'......d.dd.d......')],
              back:[R(11,'...............r..'),R(12,'................r.'),R(13,'...............rr.'),R(14,'..............rr..')] },
  cakecat:  { name:'Chaton au gâteau', secret:true, pal:{ r:'#f4a261', o:'#fff1e0', c:'#f8a5c2', n:'#f06292', m:'#7a3e12', f:'#fff1e0', p:'#f8a5c2', d:'#d9822b',
              Q:'#ffe5ec', K:'#ff70a6', C:'#e63946', Y:'#ffd60a' },
              front:[R(0,'....rr......rr....'),R(1,'....rpr....rpr....'),R(3,'......d.dd.d......'),
                     R(9,'........Y.........'),R(10,'.......C.C........'),R(11,'.....KKKKKKKK.....'),R(12,'....QQQQQQQQQQ....'),R(13,'...fQQKKQQKKQQf...'),R(14,'.....QQQQQQQQ.....')],
              back:[R(11,'...............r..'),R(12,'................r.'),R(13,'...............rr.'),R(14,'..............rr..')] },
  dressedwolf:{ name:'Loup habillé', secret:true, pal:{ r:'#9aa5b1', o:'#3a86ff', w:'#ffd166', c:'#9aa5b1', n:'#1b1b1b', m:'#5f6b77', f:'#e9eef2', D:'#5f6b77', S:'#e63946', W:'#ffffff', J:'#2b2d42' },
              front:[R(0,'....r........r....'),R(1,'....rD......Dr....'),R(7,'......WWnnWW......'),R(8,'.......WmmW.......'),
                     R(10,'.....SSSSSSSS.....'),R(11,'....rooSooooor....'),R(12,'...oooooWWoooooo..'.slice(0,18)),R(13,'...ff.ooWWoo.ff...'),R(14,'......oooooo......'),R(15,'.....JJJJJJJJ.....'),R(16,'.....JJJ..JJJ.....')],
              back:[R(11,'...............rr.'),R(12,'...............rrr'),R(13,'...............rrW'),R(14,'..............rr..')] },
};
// Цены персонажей (остальные — только из пазлов)
export const COSTUME_PRICES = { cat:5, wolf:25, bunny:30, chicken:1, pig:5, skeleton:20, zombie:25, dragon:201, ghost:29, fox:45 };
export const STARTERS = ['cat', 'blackcat'];
export const MERCHANT_HUMAN = ['.......PP.........','......PPPP........','.....PPYPPP.......','....PPPPPPPP......','...PPPPPPPPPPP....',
  '.....ssssss.......','.....skssks.......','.....ssssss.......','.....bbbbbb.......','....CCbbbbCC......','...CCCCbbCCCC.....',
  '...CCCCCCCCCCBB...','...sCCCCCCCCsBB...','....CCCYYCCC.BB...','....CCCCCCCC......','....CCCCCCCC......','.....LL..LL.......','.....LL..LL.......'];
export function merchantURL(human) {
  const key = 'merch:' + human;
  if (!cache.has(key)) {
    if (human) cache.set(key, cellsURL(MERCHANT_HUMAN.map(r => r.split('')), { P:'#5a189a', Y:'#ffd60a', s:'#f1c27d', k:'#1b1b1b', b:'#ced4da', C:'#7b2cbf', B:'#8b5a2b', L:'#3b2a20' }, 8));
    else cache.set(key, avatarURL('merchcat', 'tophat'));
  }
  return cache.get(key);
}
export const SECRET = { dressedwolf:115, cakecat:11, fcrown:100, ffrost:45 };
export const charName = id => (CHARACTERS[id] || DRAGON_FORMS[id] || CHARACTERS.cat).name;
export const isChar = id => !!(CHARACTERS[id] || DRAGON_FORMS[id]);
export const COSTUMES = new Proxy({}, { get: (_, id) => ({ name: charName(id) }) }); // совместимость

// ---------- Кофты: блочные пиксельные узоры ----------
const ZZ = (n, s) => [n, s];
export const SHIRTS = {
  '':       { name:'Sans pull', price:0 },
  black:    { name:'Noir', price:5, color:'#1b1b1b', pc:'#3a3a3a', pattern:[ZZ(12,'.......z..z.......')] },
  grass:    { name:'Herbe', price:10, color:'#8b5a2b', pc:'#5cb338', pattern:[ZZ(11,'....zzzzzzzzzz....'),ZZ(12,'...zzz.z.zz.zzz...')] },
  stone:    { name:'Pierre', price:10, color:'#8a8a8a', pc:'#6b6b6b', pattern:[ZZ(12,'.......z...z......'),ZZ(13,'.........z........'),ZZ(14,'........z..z......')] },
  planks:   { name:'Bois', price:10, color:'#c19a5b', pc:'#8b6a3b', pattern:[ZZ(12,'......zzzzzz......'),ZZ(14,'......zzzzzz......')] },
  crystal:  { name:'Cristal', price:20, color:'#4cc9f0', pc:'#ffffff', pattern:[ZZ(12,'.......z...z......'),ZZ(13,'........z.........'),ZZ(14,'...........z......')] },
  gold:     { name:'Or', price:25, color:'#ffd23f', pc:'#fff3b0', pattern:[ZZ(12,'.......z..........'),ZZ(13,'........z.........')] },
  lava:     { name:'Lave', price:25, color:'#f77f00', pc:'#d00000', pattern:[ZZ(12,'......z.zz.z......'),ZZ(13,'.......z..z.......'),ZZ(14,'......zz..zz......')] },
  stripes:  { name:'Rayé', price:15, color:'#ffffff', pc:'#2b6cb0', pattern:[ZZ(11,'....zzzzzzzzzz....'),ZZ(13,'...zz.zzzzzz.zz...')] },
  heart:    { name:'Avec un cœur', price:20, color:'#ffffff', pc:'#e63946', pattern:[ZZ(12,'.......z..z.......'),ZZ(13,'.......zzzz.......'),ZZ(14,'........zz........')] },
  star:     { name:'Avec une étoile', price:20, color:'#3a0ca3', pc:'#ffd60a', pattern:[ZZ(12,'........zz........'),ZZ(13,'.......zzzz.......'),ZZ(14,'.......z..z.......')] },
};

// ---------- Украшения (на голову) ----------
export const ACCESSORIES = {
  cape:      { name:'Cape de héros', price:40, castle:'normal', back:true, pal:{R:'#d62828'}, rows:[ZZ(9,'..RR..........RR..'),ZZ(10,'..RR..........RR..'),ZZ(11,'..RR..........RR..'),ZZ(12,'.RRR..........RRR.'),ZZ(13,'.RRR..........RRR.'),ZZ(14,'.RRR..........RRR.'),ZZ(15,'.RRRR........RRRR.')] },
  aura:      { name:'Aura magique', price:60, castle:'normal', back:true, pal:{Y:'#ffd60a',W:'#ffffff'}, rows:[ZZ(1,'.Y..............Y.'),ZZ(4,'W................W'),ZZ(8,'.Y..............Y.'),ZZ(12,'W................W'),ZZ(16,'.Y..............Y.')] },
  fireaura:  { name:'Aura de feu', price:80, castle:'fire', back:true, pal:{O:'#f77f00',R:'#d00000',Y:'#ffd60a'}, rows:[ZZ(2,'.O..............O.'),ZZ(5,'RY..............YR'),ZZ(9,'.O..............O.'),ZZ(13,'RY..............YR'),ZZ(16,'.OR............RO.')] },
  partyhat:  { name:'Chapeau de fête', gift:'birthday', pal:{P:'#ff70a6',Y:'#ffd60a',B:'#4cc9f0'}, rows:[ZZ(0,'........Y.........'),ZZ(1,'.......PBP........'),ZZ(2,'......BPYPB.......')] },
  sunglasses:{ name:'Lunettes de plage', gift:'summer', pal:{k:'#1b1b1b',o:'#f77f00'}, rows:[ZZ(5,'....kkkoookkk.....'.slice(0,18)),ZZ(6,'....kkk....kkk....')] },
  piratehat: { name:'Chapeau de pirate', gift:'pirates', pal:{L:'#1b1b1b',W:'#ffffff'}, rows:[ZZ(0,'......LLLLLL......'),ZZ(1,'.....LLLWLLLL.....'),ZZ(2,'...LLLLLLLLLLLL...')] },
  catband:   { name:'Serre-tête à oreilles', price:10, pal:{k:'#1b1b1b',p:'#ff70a6'}, rows:[ZZ(0,'...kk........kk...'),ZZ(1,'...kpk......kpk...'),ZZ(2,'....kkkkkkkkkk....')] },
  bow:       { name:'Nœud', price:10, pal:{p:'#ff4d8d',P:'#c9184a'}, rows:[ZZ(1,'............pPp...'),ZZ(2,'.............p....')] },
  flower:    { name:'Petite fleur', price:10, pal:{f:'#ffbe0b',y:'#fb5607'}, rows:[ZZ(1,'..f...............'),ZZ(2,'.fyf..............'),ZZ(3,'..f...............')] },
  glasses:   { name:'Lunettes', price:15, pal:{k:'#1b1b1b',g:'#8ecae6'}, rows:[ZZ(5,'....kggkkkkggk....')] },
  headphones:{ name:'Casque', price:30, pal:{k:'#3a3a3a',r:'#e63946'}, rows:[ZZ(1,'.....kkkkkkkk.....'),ZZ(5,'..rr..........rr..'),ZZ(6,'..rr..........rr..')] },
  crown:     { name:'Couronne', price:60, pal:{c:'#ffc300',r:'#e63946'}, rows:[ZZ(0,'......c.cc.c......'),ZZ(1,'......cccrcc......')] },
  bowtie:    { name:'Nœud papillon de cirque', puzzle:'tent', pal:{r:'#e63946',y:'#ffd60a'}, rows:[ZZ(10,'.......rryrr......')] },
  tophat:    { name:'Haut-de-forme de magicien', puzzle:'tophat', pal:{L:'#1b1b1b',R:'#d62828'}, rows:[ZZ(0,'.....LLLLLLLL.....'),ZZ(1,'.....LRRRRRRL.....'),ZZ(2,'...LLLLLLLLLLLL...')] },
  santahat:  { name:'Bonnet du père Noël', price:50, ny:true, pal:{R:'#d62828',W:'#ffffff'}, rows:[ZZ(0,'.........RRW......'),ZZ(1,'.......RRRR.......'),ZZ(2,'....WWWWWWWWWW....')] },
  antlers:   { name:'Bois de renne', price:50, ny:true, pal:{A:'#a47148',N:'#e63946'}, rows:[ZZ(0,'..A.A........A.A..'),ZZ(1,'...AA........AA...'),ZZ(7,'........NN........')] },
  scarf:     { name:'Écharpe du Nouvel An', price:40, ny:true, pal:{S:'#e63946',W:'#ffffff'}, rows:[ZZ(10,'....SWSWSWSWSW....'),ZZ(11,'....SW............')] },
  treestar:  { name:'Étoile du sapin', price:40, ny:true, pal:{Y:'#ffd60a',O:'#f77f00'}, rows:[ZZ(0,'........YY........'),ZZ(1,'.......YOOY.......')] },
};
export const NEWYEAR = {};

// ---------- В лапах: вкусняшки, игрушки, инструменты ----------
export const TOOLS = {
  staff:    { name:'Bâton magique', price:50, castle:'normal', pal:{P:'#9d4edd',W:'#ffffff',h:'#7a4a24'}, rows:[ZZ(1,'.PP...'),ZZ(2,'PWPP..'),ZZ(3,'.PP...'),ZZ(4,'..h...'),ZZ(5,'..h...'),ZZ(6,'..h...'),ZZ(7,'..h...'),ZZ(8,'..h...'),ZZ(9,'..h...'),ZZ(10,'..h...'),ZZ(11,'..h...'),ZZ(12,'..h...'),ZZ(13,'..h...')] },
  firesword:{ name:'Épée de feu', price:70, castle:'fire', pal:{S:'#ff7b00',Y:'#ffd60a',g:'#6a040f',h:'#3b2a20'}, rows:[ZZ(2,'..Y...'),ZZ(3,'..S...'),ZZ(4,'.YS...'),ZZ(5,'..S...'),ZZ(6,'..SY..'),ZZ(7,'..S...'),ZZ(8,'.YS...'),ZZ(9,'..S...'),ZZ(10,'..S...'),ZZ(11,'.ggg..'),ZZ(12,'..h...'),ZZ(13,'..h...')] },
  watermelon:{ name:'Pastèque', gift:'summer', pal:{g:'#2d6a4f',r:'#e63946',k:'#1b1b1b',w:'#ffffff'}, rows:[ZZ(8,'rrrrr.'),ZZ(9,'rkrkr.'),ZZ(10,'.rrr..'),ZZ(11,'.wgw..'),ZZ(12,'..g...')] },
  lollipop: { name:'Sucette', price:5, pal:{P:'#ff70a6',W:'#ffffff',h:'#f1f1f1'}, rows:[ZZ(6,'.PWP..'),ZZ(7,'PWPWP.'),ZZ(8,'.PWP..'),ZZ(9,'..h...'),ZZ(10,'..h...'),ZZ(11,'..h...'),ZZ(12,'..h...')] },
  icecream: { name:'Glace', price:8, pal:{p:'#ffafcc',c:'#6b4a2b',w:'#d4a373',r:'#e63946'}, rows:[ZZ(6,'..r...'),ZZ(7,'.ppp..'),ZZ(8,'pcppp.'),ZZ(9,'.www..'),ZZ(10,'.ww...'),ZZ(11,'..w...')] },
  juice:    { name:'Jus', price:5, pal:{b:'#f77f00',w:'#ffffff',s:'#e63946',g:'#52b788'}, rows:[ZZ(6,'...s..'),ZZ(7,'..s...'),ZZ(8,'.bbb..'),ZZ(9,'.bwb..'),ZZ(10,'.bgb..'),ZZ(11,'.bbb..')] },
  cookie:   { name:'Biscuit', price:5, pal:{c:'#d4a373',k:'#6b4a2b'}, rows:[ZZ(9,'.ccc..'),ZZ(10,'ckcck.'),ZZ(11,'cccc..'),ZZ(12,'.ckc..')] },
  plushcat: { name:'Peluche chaton', price:15, pal:{o:'#c9a7ff',p:'#ff70a6',k:'#1b1b1b'}, rows:[ZZ(7,'o...o.'),ZZ(8,'ooooo.'),ZZ(9,'okook.'),ZZ(10,'oopoo.'),ZZ(11,'ooooo.'),ZZ(12,'.o.o..')] },
  balloon:  { name:'Ballon', puzzle:'balloons', pal:{R:'#e63946',W:'#ffffff',l:'#6c757d'}, rows:[ZZ(1,'.RR...'),ZZ(2,'RWRR..'),ZZ(3,'RRRR..'),ZZ(4,'.RR...'),ZZ(5,'..l...'),ZZ(6,'..l...'),ZZ(7,'..l...'),ZZ(8,'..l...'),ZZ(9,'..l...'),ZZ(10,'..l...'),ZZ(11,'..l...'),ZZ(12,'..l...')] },
  sword:    { name:'Épée', price:40, pal:{S:'#dfe7ee',g:'#ffc300',h:'#7a4a24'}, rows:[ZZ(2,'..S...'),ZZ(3,'..S...'),ZZ(4,'..S...'),ZZ(5,'..S...'),ZZ(6,'..S...'),ZZ(7,'..S...'),ZZ(8,'..S...'),ZZ(9,'..S...'),ZZ(10,'..S...'),ZZ(11,'.ggg..'),ZZ(12,'..h...'),ZZ(13,'..h...')] },
  pickaxe:  { name:'Pioche', price:25, pal:{P:'#9aa5b1',h:'#7a4a24'}, rows:[ZZ(4,'PPPPP.'),ZZ(5,'P.h.P.'),ZZ(6,'..h...'),ZZ(7,'..h...'),ZZ(8,'..h...'),ZZ(9,'..h...'),ZZ(10,'..h...'),ZZ(11,'..h...'),ZZ(12,'..h...'),ZZ(13,'..h...')] },
  axe:      { name:'Hache', price:25, pal:{A:'#9aa5b1',h:'#7a4a24'}, rows:[ZZ(4,'..hAA.'),ZZ(5,'..hAAA'),ZZ(6,'..hAA.'),ZZ(7,'..h...'),ZZ(8,'..h...'),ZZ(9,'..h...'),ZZ(10,'..h...'),ZZ(11,'..h...'),ZZ(12,'..h...'),ZZ(13,'..h...')] },
  shovel:   { name:'Pelle', price:15, pal:{S:'#9aa5b1',h:'#7a4a24'}, rows:[ZZ(3,'.SSS..'),ZZ(4,'.SSS..'),ZZ(5,'..S...'),ZZ(6,'..h...'),ZZ(7,'..h...'),ZZ(8,'..h...'),ZZ(9,'..h...'),ZZ(10,'..h...'),ZZ(11,'..h...'),ZZ(12,'..h...'),ZZ(13,'..h...')] },
  hoe:      { name:'Houe', price:15, pal:{H:'#9aa5b1',h:'#7a4a24'}, rows:[ZZ(4,'HHh...'),ZZ(5,'H.h...'),ZZ(6,'..h...'),ZZ(7,'..h...'),ZZ(8,'..h...'),ZZ(9,'..h...'),ZZ(10,'..h...'),ZZ(11,'..h...'),ZZ(12,'..h...'),ZZ(13,'..h...')] },
  bow:      { name:'Arc', price:50, pal:{b:'#8b5a2b',s:'#eeeeee'}, rows:[ZZ(5,'..sb..'),ZZ(6,'..s.b.'),ZZ(7,'..s..b'),ZZ(8,'..s..b'),ZZ(9,'..s..b'),ZZ(10,'..s..b'),ZZ(11,'..s..b'),ZZ(12,'..s.b.'),ZZ(13,'..sb..')] },
  trident:  { name:'Trident', price:80, pal:{T:'#2ec4b6',h:'#3a7d77'}, rows:[ZZ(1,'T.T.T.'),ZZ(2,'T.T.T.'),ZZ(3,'TTTTT.'),ZZ(4,'..h...'),ZZ(5,'..h...'),ZZ(6,'..h...'),ZZ(7,'..h...'),ZZ(8,'..h...'),ZZ(9,'..h...'),ZZ(10,'..h...'),ZZ(11,'..h...'),ZZ(12,'..h...'),ZZ(13,'..h...'),ZZ(14,'..h...')] },
};

function baseGrid(id) {
  if (DRAGON_FORMS[id]) return dragonBodyGrid(id);
  const C = CHARACTERS[id] || CHARACTERS.cat;
  const g = CHIBI.map(r => r.split(''));
  C.back.forEach(([n, s]) => s.split('').forEach((ch, x) => { if (ch !== '.' && g[n][x] === '.') g[n][x] = ch; }));
  C.front.forEach(([n, s]) => s.split('').forEach((ch, x) => { if (ch !== '.') g[n][x] = ch; }));
  return { grid: g, pal: { ...EYES, ...C.pal } };
}
export function avatarGrid(id, acc, tool, shirt) {
  const { grid: g, pal } = baseGrid(id);
  const dragon = !!DRAGON_FORMS[id];
  const dy = dragon ? 1 : 0;
  const put = (n, s, x0, prefix) => s.split('').forEach((ch, i) => { const x = x0 + i; if (ch === '.' || !g[n] || x < 0 || x > 17) return; g[n][x] = prefix + ch; });
  const SH = SHIRTS[shirt];
  if (SH && SH.color && !dragon) {
    for (let y = 11; y <= 14; y++) for (let x = 0; x < 18; x++) if (g[y][x] === 'o') g[y][x] = 'zO';
    pal.zO = SH.color; pal.zz = SH.pc;
    (SH.pattern || []).forEach(([n, s]) => s.split('').forEach((ch, x) => { if (ch === 'z' && g[n][x] === 'zO') g[n][x] = 'zz'; }));
  }
  const A = ACCESSORIES[acc]; if (A) { A.rows.forEach(([n, s]) => A.back ? s.split('').forEach((ch, x) => { if (ch !== '.' && g[n + dy] && g[n + dy][x] === '.') g[n + dy][x] = 'a' + ch; }) : put(n + dy, s, 0, 'a')); for (const k in A.pal) pal['a' + k] = A.pal[k]; }
  const T = TOOLS[tool]; if (T) { T.rows.forEach(([n, s]) => put(n, s, 12, 't')); for (const k in T.pal) pal['t' + k] = T.pal[k]; }
  return { grid: g, pal };
}
export function avatarURL(id, acc = '', tool = '', shirt = '') {
  if (!isChar(id)) id = 'cat';
  const key = `av:${id}:${acc}:${tool}:${shirt}`;
  if (!cache.has(key)) { const { grid, pal } = avatarGrid(id, acc, tool, shirt); cache.set(key, cellsURL(grid, pal, 8)); }
  return cache.get(key);
}
export function toolURL(id) {
  const key = 'tool:' + id;
  if (!cache.has(key)) {
    const T = TOOLS[id]; const g = Array.from({ length: 16 }, () => Array(6).fill('.'));
    T.rows.forEach(([n, s]) => s.split('').forEach((ch, i) => { if (ch !== '.') g[n][i] = ch; }));
    const rows = g.filter(r => r.some(c => c !== '.'));
    cache.set(key, cellsURL(rows, T.pal, 8));
  }
  return cache.get(key);
}



// ---------- Питомцы (8×7) ----------
export const PETS = {
  firekitty: { name:'Étincelle', desc:'Chaton rouge du Monde de feu', world:'fire', pal:{r:'#e63946',k:'#1b1b1b',p:'#ffb3c1',y:'#ffd60a'},
    px:['r...r...','rrrrr...','rkrkr...','rrprr..y','.rrrr.r.','.rrrrrr.','.r.r.r..'] },
  knizhka:   { name:'Bouquin', desc:'Chaton gris de la Bibliothèque secrète', pal:{g:'#adb5bd',d:'#6c757d',k:'#1b1b1b',p:'#ffb3c1',w:'#ffffff'},
    px:['g...g...','gggggd..','gkgkgg..','gggpgg.g','.gwwg.g.','.gggggg.','.g.g.g..'] },
  babydragon:{ name:'Bébé dragon', desc:'Éclos d’œufs magiques', pal:{g:'#52b788',y:'#ffd60a',k:'#1b1b1b',w:'#ffffff'},
    px:['.y...y..','gggggg..','gkggkg..','ggwwgg.g','.gggg.g.','.gggggg.','.g.g.g..'] },
  parrot:    { name:'Perroquet', desc:'Cadeau pirate des créateurs', pal:{r:'#e63946',y:'#ffd60a',b:'#4361ee',k:'#1b1b1b',o:'#f77f00'},
    px:['..rrr...','.rkrro..','.rrrro..','.rbbr...','.rbbr...','..yy....','..o.o...'] },
  puppy:     { name:'Chiot', desc:'Chiot joyeux du château', price:60, pal:{b:'#c08552',e:'#8b5a2b',k:'#1b1b1b',n:'#1b1b1b',t:'#c08552'},
    px:['.bbbbb..','ebkbkbe.','ebbnbbe.','.bbbbb.t','.bbbbbbt','.bbbbbb.','.b.b.b..'] },
  chick:     { name:'Poussin', desc:'Petit poussin du château', price:30, pal:{y:'#ffd23f',k:'#1b1b1b',o:'#f77f00'},
    px:['..yyy...','.yykyo..','.yyyyy..','yyyyyy..','.yyyyy..','..o.o...','........'] },
};
export function petURL(id) {
  const key = 'pet:' + id; const P = PETS[id]; if (!P) return '';
  if (!cache.has(key)) cache.set(key, cellsURL(P.px.map(r => r.split('')), P.pal, 8));
  return cache.get(key);
}

// сетка из ячеек (каждая ячейка — ключ палитры, возможно из нескольких символов)
function cellsURL(cells, pal, scale) {
  const h = cells.length, w = cells[0].length, pad = 1;
  const cv = document.createElement('canvas');
  cv.width = (w + 2) * scale; cv.height = (h + 2) * scale;
  const ctx = cv.getContext('2d');
  const filled = (x, y) => y >= 0 && y < h && x >= 0 && x < w && cells[y][x] !== '.' && pal[cells[y][x]];
  ctx.fillStyle = '#1b1b1b';
  for (let y = -1; y <= h; y++) for (let x = -1; x <= w; x++) {
    if (filled(x, y)) continue;
    if (filled(x+1,y) || filled(x-1,y) || filled(x,y+1) || filled(x,y-1)) ctx.fillRect((x+pad)*scale, (y+pad)*scale, scale, scale);
  }
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const c = pal[cells[y][x]]; if (!c || cells[y][x] === '.') continue;
    ctx.fillStyle = c; ctx.fillRect((x+pad)*scale, (y+pad)*scale, scale, scale);
  }
  return cv.toDataURL();
}

// Текстуры клеток доски (8×8, «блочные»)
export const BOARDS = {
  grass:   { name:'Herbe et sable', light:'#e3d3a0', dark:'#6aa84f', noise:0.08 },
  stone:   { name:'Pierre',        light:'#c4c4c4', dark:'#7d7d7d', noise:0.10 },
  wood:    { name:'Bois',        light:'#deb887', dark:'#8b5a2b', noise:0.07, planks:true },
  snow:    { name:'Neige et glace',    light:'#f4f9ff', dark:'#8ecae6', noise:0.05 },
  lava:    { name:'Lave et pierre', light:'#ff9f1c', dark:'#3a2e39', noise:0.12, world:'fire' },
  classic: { name:'Classique',      light:'#eeeed2', dark:'#769656', noise:0 },
};
export function tileURL(color, noise, planks, seed) {
  const key = `tile:${color}:${noise}:${planks}:${seed}`;
  if (cache.has(key)) return cache.get(key);
  const cv = document.createElement('canvas'); cv.width = cv.height = 8;
  const ctx = cv.getContext('2d');
  let s = seed * 9301 + 49297;
  const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) {
    let f = 1 + (rnd() - 0.5) * 2 * noise;
    if (planks && (y % 4 === 3)) f *= 0.8;
    if (planks && (y % 4 !== 3) && x === ((y < 4 ? 2 : 6))) f *= 0.85;
    ctx.fillStyle = shade(color, f);
    ctx.fillRect(x, y, 1, 1);
  }
  const url = cv.toDataURL();
  cache.set(key, url);
  return url;
}


// ---------- Наборы фигур ----------
const HATS = {
  k: ['.....yy.....','...y.yy.y...','...yyyyyy...','...yryyry...'],
  q: ['...y.yy.y...','...yyyyyy...','...yyPPyy...','............'],
  r: ['...g.gg.g...','...gggggg...','...gdggdg...','...gggggg...'],
  b: ['.....uu.....','....uuuu....','...uuwwuu...','...uuuuuu...'],
  n: ['......rrr...','...ssssrr...','...ssssss...','............'],
  p: ['............','............','............','............'],
};
const HAT_PAL = { y:'#ffc300', r:'#e63946', P:'#ff70a6', g:'#9aa5b1', d:'#5c677d', u:'#7b2cbf', w:'#ffffff', s:'#cfd8dc' };
const CAT_FACE = ['............','............','..o......o..','..oo....oo..','..oooooooo..','.oooooooooo.',
  '.ogkoooogko.','.oooooooooo.','.oowwppwwoo.','.oooooooooo.','..oooooooo..','...oooooo...'];
const DOG_FACE = ['............','............','...WWWWWW...','..WWWWWWWW..','eeWWWWWWWWee','eeWkWWWWkWee',
  'eeWWWWWWWWee','e.WWWkkWWW.e','..WWkWWkWW..','...WWppWW...','.....pp.....','............'];
function withHat(face, t, ov = {}) { const H = ov[t] || HATS[t]; return face.map((r, i) => i < 4 ? r.split('').map((ch, x) => H[i][x] !== '.' ? H[i][x] : ch).join('') : r); }
const SNOW_FACE = ['............','............','....wwww....','...wwwwww...','..wwwwwwww..','..wkwwwwkw..',
  '..wwwwoooo..','..wwwwwwww..','...wkwkwkw..','...wwwwww...','..RRRRRRRR..','...wwwwww...'];
const PUMPKIN = ['............','............','.....gg.....','..oooooooo..','.oooooooooo.','.oyyooooyyo.',
  '.ooooyyoooo.','.oyyyyyyyyo.','.ooyoyyoyoo.','.oooooooooo.','..oooooooo..','............'];
const MASK = ['............','............','............','...ssssss...','..ssssssss..','.MMMMMMMMMM.',
  '.MkMMMMMMkM.','..MMssssMM..','..ssssssss..','..sssRRsss..','...ssssss...','...CYCYCY...'];
function faceSet(face, pal, ov = {}) {
  const out = {};
  for (const t of 'pnbrqk') out[t] = { px: withHat(face, t, ov), pal: { ...HAT_PAL, ...pal } };
  return out;
}
export const PIECE_SETS = {
  blocky:  { name:'Créatures pixel', sprites: PIECES, desc:'Poussins, lapinou, zombie, squelette, chatte, chevalier' },
  cats:    { name:'Chatons', sprites: faceSet(CAT_FACE, { o:'#f4a261', g:'#7cc242', k:'#1b1b1b', w:'#fff7ec', p:'#f48fb1' }), desc:'Chatons à chapeaux' },
  dogs:    { name:'Toutous', sprites: faceSet(DOG_FACE, { W:'#f2e3c6', e:'#8b5a2b', k:'#1b1b1b', p:'#ff8fab' }), desc:'Toutous à chapeaux' },
  newyear: { name:'Nouvel An', sprites: faceSet(SNOW_FACE, { w:'#ffffff', k:'#1b1b1b', o:'#f77f00', R:'#e63946', W:'#ffffff' },
              { p:['............','......W.....','.....RR.....','....RRRR....'], b:['.....W......','....RRR.....','...RRRRR....','..WWWWWWWW..'] }), desc:'Bonshommes de neige à chapeaux' },
  halloween:{ name:'Halloween', sprites: faceSet(PUMPKIN, { o:'#f77f00', y:'#ffd60a', g:'#38b000', k:'#1b1b1b', v:'#7b2cbf' },
              { b:['.....kk.....','....kkkk....','...kvvvvk...','.kkkkkkkkkk.'] }), desc:'Citrouilles-lanternes' },
  carnival:{ name:'Carnaval', sprites: faceSet(MASK, { s:'#f1c27d', M:'#9b5de5', k:'#1b1b1b', R:'#e63946', C:'#00bbf9', Y:'#fee440', J:'#f15bb5' },
              { n:['..J......J..','..JJ....JJ..','...JJJJJJ...','...JJJJJJ...'] }), desc:'Masques de carnaval' },
  classic: { name:'Classique', sprites: null, desc:'Pièces d’échecs classiques' },
};
export function setPieceURL(set, type, color) {
  const S = PIECE_SETS[set] && PIECE_SETS[set].sprites;
  if (!S) return null;
  const key = `ps:${set}:${type}${color}`;
  if (!cache.has(key)) {
    const p = S[type];
    cache.set(key, toURL(p.px, p.pal, { darken: color === 'b' ? 0.62 : 1, outline: color === 'b' ? '#f1f1f1' : '#1b1b1b', scale: 8 }));
  }
  return cache.get(key);
}

// ---------- Настоящий дракон вместо человечка (5 💎) ----------
const DRAGON_BODY = [
  '..................','....hh......hh....','.....h......h.....','....rrrrrrrrrr....','...rrrrrrrrrrrr...',
  '...rrykrrrrkyrr...','...rrrrrrrrrrrr...','...rroooooooorr...','...rrokooookorr...','....rwrrrrrrwr....',
  'RR...rrrrrrrr...RR','RRR.rroooooorr.RRR','RRRRrroooooorrRRRR','.RR.rroooooorr.RR.','....rroooooorr....',
  '....rrrrrrrrrr.rr.','....rr....rrrrr...','....ww....ww......'];
export const DRAGON_FORMS = { fdragon: { name:'Dragon rouge', r:'#d62828', o:'#f77f00', h:'#f1e3c3', y:'#fcbf49' },
  dragon: { name:'Dragon roi', r:'#9d0208', o:'#f77f00', h:'#ffd60a', y:'#fcbf49', crown:true } };
for (const d of DRAGON_KINDS) DRAGON_FORMS['f' + d.id] = d;
DRAGON_FORMS.fdrsnow = { name:'Dragon des neiges', r:'#e0fbfc', o:'#ffffff', h:'#98c1d9', y:'#3d5a80', event:'newyear' };
DRAGON_FORMS.fdrghost = { name:'Dragon fantôme', r:'#d8e2dc', o:'#ffffff', h:'#9d8189', y:'#2a9d8f', event:'halloween' };
DRAGON_FORMS.fcrown = { name:'Dragon couronné', r:'#7b2cbf', o:'#ffd60a', h:'#ffd60a', y:'#ffd60a', crown:true, secret:true };
DRAGON_FORMS.ffrost = { name:'Dragon de glace secret', r:'#48cae4', o:'#caf0f8', h:'#ffffff', y:'#03045e', secret:true, frost:true };
DRAGON_FORMS.fbook = { name:'Dragon des livres', r:'#a47148', o:'#fefae0', h:'#ffd60a', y:'#3a0ca3', tamed:true };
DRAGON_FORMS.fsea = { name:'Dragon des mers', r:'#2a9d8f', o:'#a8dadc', h:'#e9c46a', y:'#ffd60a', tamed:true };
DRAGON_FORMS.fpotion = { name:'Dragon des potions', r:'#80b918', o:'#d0f4de', h:'#9d4edd', y:'#ff006e', tamed:true };
DRAGON_FORMS.fcave = { name:'Dragon de cristal de la grotte', r:'#ff8fab', o:'#ffe5ec', h:'#cdb4db', y:'#3a0ca3', tamed:true };
DRAGON_FORMS.fpirate = { name:'Dragon pirate', r:'#1d3557', o:'#a8dadc', h:'#e63946', y:'#ffd60a', tamed:true };
DRAGON_FORMS.frainbow = { name:'Bête noire', rainbow:true, r:'#e63946', o:'#ffffff', h:'#ffd60a', y:'#ffd60a' };
export const LEGEND_DRAGON = 'frainbow', LEGEND_NEED = 5;
export const DRAGON_FORM_PRICES = { fdragon:5, fdrice:10, fdrfire:15, fdrwater:20, fdrgreen:25, fdryellow:30,
  fdrgold:45, fdrsilver:15, fdrgem:115, fdriron:29, fdramethyst:40, frainbow:215, dragon:201 };
const RAINBOW = ['#e63946','#f77f00','#ffd60a','#52b788','#00b4d8','#4361ee','#9d4edd'];
function dragonBodyGrid(id) {
  const d = DRAGON_FORMS[id];
  if (d.rainbow) {
    const grid = DRAGON_BODY.map((r, y) => r.split('').map(ch => ch === 'r' ? String(Math.floor(y / 18 * 7)) : ch === 'R' ? 'R' + Math.floor(y / 18 * 7) : ch));
    const pal = { o:'#ffffff', h:'#ffd60a', y:'#ffd60a', k:'#111111', w:'#ffffff' };
    RAINBOW.forEach((c, i) => { pal[String(i)] = c; pal['R' + i] = shade(c, 0.7); });
    return { grid, pal };
  }
  const grid = DRAGON_BODY.map(r => r.split(''));
  if (d.frost) { [[10,1],[11,16],[13,2],[12,15],[4,3],[6,14]].forEach(([y, x]) => { if (grid[y][x] === 'R' || grid[y][x] === '.') grid[y][x] = 'S'; }); }
  if (d.crown) { ['......c.cc.c......', '......cccccc......'].forEach((s, n) => s.split('').forEach((ch, x) => { if (ch !== '.') grid[n][x] = 'C'; })); }
  return { grid, pal: { r: d.r, o: d.o, h: d.h, y: d.y, k:'#111111', w:'#ffffff', R: shade(d.r, 0.68), C:'#ffc300', S:'#ffffff' } };
}

// ---------- Набор фигур «Драконы» ----------
const DRAGON_FACE = ['............','............','..h......h..','..hrrrrrrh..','.rrrrrrrrrr.','.rykrrrrkyr.',
  '.rrrrrrrrrr.','.roooooooor.','.rokooookor.','.roooooooor.','..rwrrrrwr..','...rrrrrr...'];
{
  const kind = { p:'drgreen', n:'drwater', b:'drice', r:'driron', q:'dramethyst', k:'drgold' };
  const sprites = {};
  for (const t of 'pnbrqk') {
    const d = DRAGON_KINDS.find(x => x.id === kind[t]);
    sprites[t] = { px: withHat(DRAGON_FACE, t), pal: { ...HAT_PAL, r: d.r, o: d.o, h: d.h, y: d.y, k:'#111111', w:'#ffffff' } };
  }
  PIECE_SETS.dragons = { name:'Dragons', sprites, desc:'Dragons de toutes sortes' };
  const classic = PIECE_SETS.classic; delete PIECE_SETS.classic; PIECE_SETS.classic = classic;
}

export const BOT_FACE = id => picURL(id);

// ---------- Кубики для строительства (процедурные текстуры 8×8) ----------
export const BLOCKS = {
  dirt:   { name:'Terre',   base:'#8b5a2b', n:.14 },
  grass:  { name:'Herbe',   base:'#8b5a2b', n:.12, top:'#5cb338' },
  stone:  { name:'Pierre',  base:'#8a8a8a', n:.16 },
  planks: { name:'Planches',   base:'#c19a5b', n:.06, planks:true },
  log:    { name:'Bûche',  base:'#6b4a2b', n:.10, bark:true },
  leaves: { name:'Feuillage',  base:'#3f9b3a', n:.28, holes:true },
  glass:  { name:'Verre',  base:'#cdeffd', n:.02, glass:true },
  sand:   { name:'Sable',   base:'#e8d79a', n:.07 },
  brick:  { name:'Brique',  base:'#b5523b', n:.06, brick:true },
  gold:   { name:'Or',  base:'#ffd23f', n:.10, shine:true, rare:true },
  gem:    { name:'Cristal',base:'#4cc9f0', n:.12, shine:true, rare:true },
};
export function blockURL(id) {
  const key = 'blk:' + id;
  if (cache.has(key)) return cache.get(key);
  const B = BLOCKS[id];
  const cv = document.createElement('canvas'); cv.width = cv.height = 8;
  const ctx = cv.getContext('2d');
  let s = id.split('').reduce((a, c) => a * 31 + c.charCodeAt(0), 7) % 233280;
  const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) {
    let c = B.base, f = 1 + (rnd() - .5) * 2 * B.n;
    if (B.top && (y < 2 || (y === 2 && rnd() < .5))) c = B.top;
    if (B.planks && (y % 4 === 3)) f *= .75;
    if (B.planks && y % 4 !== 3 && x === (y < 4 ? 1 : 5)) f *= .82;
    if (B.bark && (x === 1 || x === 4 || x === 6)) f *= .78;
    if (B.brick && (y % 3 === 2 || (x === ((Math.floor(y / 3) % 2) ? 1 : 5)))) c = '#d9d0c1';
    if (B.glass) { c = (x === 0 || y === 0 || x === 7 || y === 7) ? '#ffffff' : (x === y + 1 || x === y + 2 ? '#ffffff' : B.base); }
    if (B.holes && rnd() < .12) f *= .55;
    if (B.shine && (x + y === 3 || x + y === 4) && x < 4) c = '#ffffff';
    ctx.fillStyle = shade(c, f); ctx.fillRect(x, y, 1, 1);
  }
  const url = cv.toDataURL(); cache.set(key, url); return url;
}

// ---------- Классический стиль: деревянные фигуры (SVG) и доска ----------
const WOOD = {
  w: { a:'#f8e7c2', b:'#d9b27a', c:'#b98a4e', line:'#7a5226', grain:'rgba(150,100,45,.35)' },
  b: { a:'#7a4a28', b:'#4a2a14', c:'#2b170a', line:'#150a03', grain:'rgba(0,0,0,.35)' },
};
const SHAPES_SVG = {
  p: 'M50 14a12 12 0 1 1 0 24a12 12 0 1 1 0-24zM38 40h24l-3 6H41zM42 46h16c0 14 4 22 10 30H32c6-8 10-16 10-30zM26 78h48c3 0 5 3 5 6v4H21v-4c0-3 2-6 5-6z',
  r: 'M28 14h9v7h6v-7h14v7h6v-7h9v16l-6 5H34l-6-5zM36 37h28c0 15 2 27 6 39H30c4-12 6-24 6-39zM26 78h48c3 0 5 3 5 6v4H21v-4c0-3 2-6 5-6z',
  n: 'M30 76c2-14 10-20 18-26c-6 0-12 2-16 6c-4-2-6-6-4-10l14-22c2-5 7-9 12-10l2-6l6 8c10 6 16 18 16 34c0 10-2 18-6 26zM46 28a3 3 0 1 1 0 6a3 3 0 1 1 0-6zM26 78h48c3 0 5 3 5 6v4H21v-4c0-3 2-6 5-6z',
  b: 'M50 6a5 5 0 1 1 0 10a5 5 0 1 1 0-10zM50 16c10 6 15 14 15 22c0 6-4 10-8 12H43c-4-2-8-6-8-12c0-8 5-16 15-22zM52 24l-6 10M40 52h20l-2 5H42zM43 57h14c0 9 3 15 9 21H34c6-6 9-12 9-21zM26 78h48c3 0 5 3 5 6v4H21v-4c0-3 2-6 5-6z',
  q: 'M50 4a5 5 0 1 1 0 10a5 5 0 1 1 0-10zM24 14a4 4 0 1 1 0 8a4 4 0 1 1 0-8zM76 14a4 4 0 1 1 0 8a4 4 0 1 1 0-8zM36 10a4 4 0 1 1 0 8a4 4 0 1 1 0-8zM64 10a4 4 0 1 1 0 8a4 4 0 1 1 0-8zM24 22l8 24h36l8-24l-11 14l-3-18l-12 16l-12-16l-3 18zM33 48h34l-3 6H36zM38 54h24c0 10 3 17 8 24H30c5-7 8-14 8-24zM26 78h48c3 0 5 3 5 6v4H21v-4c0-3 2-6 5-6z',
  k: 'M46 2h8v8h8v8h-8v8h-8v-8h-8v-8h8zM30 28c6-4 14-4 20 2c6-6 14-6 20-2c6 6 4 14-4 20H34c-8-6-10-14-4-20zM33 50h34l-3 6H36zM38 56h24c0 9 3 16 8 22H30c5-6 8-13 8-22zM26 78h48c3 0 5 3 5 6v4H21v-4c0-3 2-6 5-6z',
};
function woodPieceSVG(type, color) {
  const W = WOOD[color], id = 'g' + type + color;
  const grain = [22, 34, 47, 60, 73].map((y, i) => `<path d="M18 ${y} q 16 ${i % 2 ? 3 : -3} 32 0 t 32 0" stroke="${W.grain}" stroke-width="1.2" fill="none"/>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
    <defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${W.a}"/><stop offset=".55" stop-color="${W.b}"/><stop offset="1" stop-color="${W.c}"/></linearGradient>
    <clipPath id="c${id}"><path d="${SHAPES_SVG[type]}"/></clipPath>
    <filter id="s${id}" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="2.5" stdDeviation="2" flood-color="#000" flood-opacity=".45"/></filter></defs>
    <g filter="url(#s${id})"><path d="${SHAPES_SVG[type]}" fill="url(#${id})" stroke="${W.line}" stroke-width="2" stroke-linejoin="round"/>
    <g clip-path="url(#c${id})">${grain}<ellipse cx="38" cy="30" rx="10" ry="22" fill="#fff" opacity=".18"/></g></g></svg>`;
}
PIECE_SETS.wood = { name:'Bois (classique)', sprites:null, svg:true, desc:'Pièces classiques en bois' };
{ const cl = PIECE_SETS.classic; delete PIECE_SETS.classic; PIECE_SETS.classic = cl; }
export function woodPieceURL(type, color) {
  const key = 'wood:' + type + color;
  if (!cache.has(key)) cache.set(key, 'data:image/svg+xml;base64,' + btoa(woodPieceSVG(type, color)));
  return cache.get(key);
}
// Текстура дерева для доски (большая, гладкая)
BOARDS.walnut = { name:'Bois : noyer et érable', light:'#e8c99a', dark:'#7b4a2a', wood:true };
{ const cl = BOARDS.classic; delete BOARDS.classic; BOARDS.classic = cl; }
export function woodTileURL(color, seed) {
  const key = `wtile:${color}:${seed}`;
  if (cache.has(key)) return cache.get(key);
  const cv = document.createElement('canvas'); cv.width = cv.height = 96;
  const ctx = cv.getContext('2d');
  ctx.fillStyle = color; ctx.fillRect(0, 0, 96, 96);
  let s = (seed + 1) * 7919;
  const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  const vertical = seed % 2 === 0;
  for (let i = 0; i < 26; i++) {
    const pos = rnd() * 96, amp = 1 + rnd() * 3, freq = 0.03 + rnd() * 0.05, ph = rnd() * 6;
    ctx.strokeStyle = rnd() < .5 ? 'rgba(60,30,10,' + (0.06 + rnd() * 0.12) + ')' : 'rgba(255,240,210,' + (0.05 + rnd() * 0.08) + ')';
    ctx.lineWidth = 0.6 + rnd() * 1.6;
    ctx.beginPath();
    for (let t = 0; t <= 96; t += 3) { const o = pos + Math.sin(t * freq + ph) * amp; vertical ? ctx.lineTo(o, t) : ctx.lineTo(t, o); }
    ctx.stroke();
  }
  const g = ctx.createLinearGradient(0, 0, 96, 96); g.addColorStop(0, 'rgba(255,255,255,.10)'); g.addColorStop(1, 'rgba(0,0,0,.12)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 96, 96);
  const url = cv.toDataURL(); cache.set(key, url); return url;
}

// ---------- Наборы с персонажами: «Королевство фэнтези» и «Космос» (SVG) ----------
const BASE_SVG = '<ellipse cx="50" cy="89" rx="27" ry="6" fill="{D}"/><path d="M25 84h50l3 5H22z" fill="url(#F)" stroke="{S}" stroke-width="1.5"/>';
const CHAR_SVG = {
  fantasy: {
    p: BASE_SVG + `<path d="M40 50h20l6 34H34z" fill="url(#F)" stroke="{S}" stroke-width="2"/>
       <circle cx="50" cy="38" r="10" fill="url(#F)" stroke="{S}" stroke-width="2"/><path d="M39 37a11 11 0 0 1 22 0z" fill="{A}" stroke="{S}" stroke-width="1.5"/><rect x="48.5" y="36" width="3" height="9" fill="{A}"/>
       <line x1="70" y1="16" x2="70" y2="84" stroke="{D}" stroke-width="3"/><path d="M70 8l5 10h-10z" fill="{A}" stroke="{S}" stroke-width="1"/>
       <circle cx="34" cy="62" r="11" fill="{A}" stroke="{S}" stroke-width="2"/><path d="M34 55v14M27 62h14" stroke="url(#F)" stroke-width="3"/>`,
    n: BASE_SVG + `<path d="M30 84c0-16 6-24 16-30c-8 2-14 0-17-4l12-20c3-8 10-14 18-15l4-8l5 9c9 6 14 18 14 34c0 13-3 24-7 34z" fill="url(#F)" stroke="{S}" stroke-width="2" stroke-linejoin="round"/>
       <path d="M53 22l8-2l10 8l-4 16l-14 4z" fill="{A}" stroke="{S}" stroke-width="1.5" opacity=".9"/><circle cx="48" cy="31" r="2.6" fill="{D}"/>
       <path d="M62 7c8-4 16 0 18 8c-6-3-12-2-16 2z" fill="{R}" stroke="{S}" stroke-width="1"/><path d="M64 12c9-2 15 4 15 11c-5-4-10-5-14-3z" fill="{R}" stroke="{S}" stroke-width="1"/>
       <path d="M36 44l10 4" stroke="{A}" stroke-width="3" stroke-linecap="round"/>`,
    b: BASE_SVG + `<path d="M36 84l6-34h16l6 34z" fill="url(#F)" stroke="{S}" stroke-width="2"/><path d="M42 50h16l-2 8H44z" fill="{A}"/>
       <circle cx="50" cy="40" r="8" fill="url(#F)" stroke="{S}" stroke-width="2"/><path d="M43 42l7 14l7-14z" fill="{L}" stroke="{S}" stroke-width="1.2"/>
       <path d="M50 6l13 26H37z" fill="{A}" stroke="{S}" stroke-width="2" stroke-linejoin="round"/><ellipse cx="50" cy="32" rx="17" ry="3.5" fill="{A}" stroke="{S}" stroke-width="1.5"/>
       <circle cx="52" cy="18" r="1.8" fill="{L}"/><line x1="70" y1="20" x2="68" y2="84" stroke="{D}" stroke-width="3"/><circle cx="70" cy="17" r="5.5" fill="{R}" stroke="{S}" stroke-width="1.5"/>`,
    r: BASE_SVG + `<path d="M32 30h36l-3 54H35z" fill="url(#F)" stroke="{S}" stroke-width="2"/><path d="M29 18h8v6h6v-6h14v6h6v-6h8v14H29z" fill="url(#F)" stroke="{S}" stroke-width="2"/>
       <path d="M44 84V66a6 6 0 0 1 12 0v18z" fill="{D}"/><path d="M45 44a5 5 0 0 1 10 0v8H45z" fill="{D}"/><path d="M34 60h32M35 72h30" stroke="{S}" stroke-width="1" opacity=".5"/>
       <line x1="50" y1="4" x2="50" y2="18" stroke="{D}" stroke-width="2"/><path d="M51 4h14l-4 4l4 4H51z" fill="{R}" stroke="{S}" stroke-width="1"/>`,
    q: BASE_SVG + `<path d="M28 84c4-14 10-26 14-36h16c4 10 10 22 14 36z" fill="url(#F)" stroke="{S}" stroke-width="2"/><path d="M40 52h20M36 66h28" stroke="{A}" stroke-width="2.5"/>
       <path d="M38 34c0-12 24-12 24 0c0 10-4 16-12 18c-8-2-12-8-12-18z" fill="{D}"/><circle cx="50" cy="35" r="8" fill="url(#F)" stroke="{S}" stroke-width="2"/>
       <path d="M40 24l4-10l6 7l6-7l4 10z" fill="{A}" stroke="{S}" stroke-width="1.5" stroke-linejoin="round"/><circle cx="50" cy="19" r="2" fill="{R}"/>
       <circle cx="70" cy="56" r="6" fill="{R}" stroke="{S}" stroke-width="1.5"/><path d="M58 52l9 3" stroke="url(#F)" stroke-width="4" stroke-linecap="round"/>`,
    k: BASE_SVG + `<path d="M24 84c3-16 8-28 14-36h24c6 8 11 20 14 36z" fill="{R}" stroke="{S}" stroke-width="2"/><path d="M40 48h20l3 36H37z" fill="url(#F)" stroke="{S}" stroke-width="2"/>
       <circle cx="50" cy="36" r="9" fill="url(#F)" stroke="{S}" stroke-width="2"/><path d="M41 38c2 10 16 10 18 0l-3 12h-12z" fill="{L}" stroke="{S}" stroke-width="1.2"/>
       <path d="M39 27l2-13l5 7l4-9l4 9l5-7l2 13z" fill="{A}" stroke="{S}" stroke-width="1.5" stroke-linejoin="round"/>
       <line x1="50" y1="54" x2="50" y2="82" stroke="{L}" stroke-width="3"/><path d="M43 56h14" stroke="{A}" stroke-width="3.5" stroke-linecap="round"/><circle cx="50" cy="52" r="2.5" fill="{A}"/>`,
  },
  space: {
    p: BASE_SVG + `<rect x="38" y="52" width="24" height="24" rx="4" fill="url(#F)" stroke="{S}" stroke-width="2"/><rect x="40" y="76" width="7" height="8" fill="{D}"/><rect x="53" y="76" width="7" height="8" fill="{D}"/>
       <rect x="36" y="28" width="28" height="22" rx="7" fill="url(#F)" stroke="{S}" stroke-width="2"/><rect x="40" y="34" width="20" height="9" rx="4.5" fill="{D}"/><circle cx="45" cy="38.5" r="2.4" fill="{A}"/><circle cx="55" cy="38.5" r="2.4" fill="{A}"/>
       <line x1="50" y1="28" x2="50" y2="18" stroke="{S}" stroke-width="2"/><circle cx="50" cy="16" r="3.5" fill="{R}"/><circle cx="50" cy="63" r="4" fill="{A}" opacity=".8"/>`,
    n: BASE_SVG + `<path d="M50 6c12 10 16 26 14 46H36c-2-20 2-36 14-46z" fill="url(#F)" stroke="{S}" stroke-width="2"/><circle cx="50" cy="32" r="7" fill="{D}" stroke="{A}" stroke-width="2"/>
       <path d="M36 44l-10 18l10-2zM64 44l10 18l-10-2z" fill="{R}" stroke="{S}" stroke-width="1.5"/><rect x="40" y="52" width="20" height="6" fill="{D}"/>
       <path d="M42 58c2 12 6 18 8 24c2-6 6-12 8-24z" fill="{A}" opacity=".9"/><path d="M46 58c1 8 3 12 4 16c1-4 3-8 4-16z" fill="{L}"/>`,
    b: BASE_SVG + `<path d="M44 52h12l6 32H38z" fill="url(#F)" stroke="{S}" stroke-width="2"/><ellipse cx="50" cy="32" rx="16" ry="20" fill="url(#F)" stroke="{S}" stroke-width="2"/>
       <ellipse cx="42" cy="34" rx="6" ry="8" fill="{D}" transform="rotate(-20 42 34)"/><ellipse cx="58" cy="34" rx="6" ry="8" fill="{D}" transform="rotate(20 58 34)"/>
       <circle cx="43" cy="32" r="2" fill="{A}"/><circle cx="57" cy="32" r="2" fill="{A}"/><path d="M45 46q5 3 10 0" stroke="{S}" stroke-width="1.5" fill="none"/>
       <line x1="40" y1="14" x2="34" y2="4" stroke="{S}" stroke-width="2"/><line x1="60" y1="14" x2="66" y2="4" stroke="{S}" stroke-width="2"/><circle cx="34" cy="4" r="3" fill="{R}"/><circle cx="66" cy="4" r="3" fill="{R}"/>`,
    r: BASE_SVG + `<rect x="38" y="22" width="24" height="62" rx="4" fill="url(#F)" stroke="{S}" stroke-width="2"/><ellipse cx="50" cy="40" rx="22" ry="5" fill="none" stroke="{A}" stroke-width="3"/><ellipse cx="50" cy="62" rx="22" ry="5" fill="none" stroke="{A}" stroke-width="3"/>
       <rect x="44" y="28" width="12" height="6" rx="2" fill="{D}"/><rect x="44" y="70" width="12" height="6" rx="2" fill="{D}"/><path d="M50 22v-8" stroke="{S}" stroke-width="2"/><path d="M42 10a8 6 0 0 0 16 0z" fill="{R}" stroke="{S}" stroke-width="1.5"/>`,
    q: BASE_SVG + `<path d="M42 62h16l4 22H38z" fill="url(#F)" stroke="{S}" stroke-width="2"/><ellipse cx="50" cy="52" rx="32" ry="11" fill="url(#F)" stroke="{S}" stroke-width="2"/>
       <path d="M34 48c0-14 32-14 32 0z" fill="{D}" stroke="{S}" stroke-width="1.5" opacity=".9"/><path d="M38 46c2-8 10-10 14-9" stroke="{L}" stroke-width="2" fill="none" opacity=".6"/>
       <circle cx="30" cy="54" r="2.5" fill="{A}"/><circle cx="42" cy="57" r="2.5" fill="{A}"/><circle cx="58" cy="57" r="2.5" fill="{A}"/><circle cx="70" cy="54" r="2.5" fill="{A}"/>
       <path d="M44 30l3-8l3 5l3-5l3 8z" fill="{R}" stroke="{S}" stroke-width="1"/>`,
    k: BASE_SVG + `<path d="M34 50h32l4 34H30z" fill="url(#F)" stroke="{S}" stroke-width="2"/><rect x="40" y="56" width="20" height="14" rx="3" fill="{D}"/><circle cx="45" cy="63" r="2.5" fill="{A}"/><circle cx="52" cy="63" r="2.5" fill="{R}"/><rect x="56" y="60" width="2" height="6" fill="{A}"/>
       <rect x="33" y="22" width="34" height="26" rx="8" fill="url(#F)" stroke="{S}" stroke-width="2"/><rect x="38" y="29" width="24" height="10" rx="5" fill="{D}"/><rect x="41" y="32" width="18" height="4" rx="2" fill="{A}"/>
       <path d="M36 22l2-12l6 6l6-9l6 9l6-6l2 12z" fill="{R}" stroke="{S}" stroke-width="1.5" stroke-linejoin="round"/><rect x="24" y="52" width="8" height="22" rx="4" fill="url(#F)" stroke="{S}" stroke-width="1.5"/><rect x="68" y="52" width="8" height="22" rx="4" fill="url(#F)" stroke="{S}" stroke-width="1.5"/>`,
  },
};
const CHAR_MATS = {
  fantasy: { w:{ a:'#fffaf0', b:'#efe2c4', c:'#cbb38a', S:'#6b5530', A:'#d4a64a', D:'#8a6a3a', L:'#ffffff', R:'#b3263a' },
             b:{ a:'#8a6a4a', b:'#4a3426', c:'#24170f', S:'#0f0905', A:'#c9973f', D:'#1a110a', L:'#c9b79c', R:'#5e1a8a' } },
  space:   { w:{ a:'#ffffff', b:'#dfe7ef', c:'#a9b8c8', S:'#3d4b5c', A:'#22d3ee', D:'#334155', L:'#ffffff', R:'#f97316' },
             b:{ a:'#4c3a7a', b:'#24184a', c:'#0d0a22', S:'#05030f', A:'#f0abfc', D:'#0b0820', L:'#a78bfa', R:'#22d3ee' } },
};
function charPieceSVG(set, type, color) {
  const M = CHAR_MATS[set][color], id = `${set}${type}${color}`;
  const body = CHAR_SVG[set][type].replace(/url\(#F\)/g, `url(#F${id})`).replace(/\{(\w)\}/g, (_, k) => M[k] || '#000');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs>
    <linearGradient id="F${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${M.a}"/><stop offset=".5" stop-color="${M.b}"/><stop offset="1" stop-color="${M.c}"/></linearGradient>
    <filter id="sh${id}" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="2" stdDeviation="1.8" flood-color="#000" flood-opacity=".45"/></filter></defs>
    <g filter="url(#sh${id})">${body}</g></svg>`;
}
PIECE_SETS.fantasy = { name:'Royaume fantastique', sprites:null, svg:'fantasy', desc:'Soldats, magicien, cheval de chevalier, roi et magicienne' };
PIECE_SETS.space = { name:'Espace', sprites:null, svg:'space', desc:'Robots, fusée, extraterrestre, station, vaisseau' };
PIECE_SETS.wood.svg = 'wood';
{ const cl = PIECE_SETS.classic; delete PIECE_SETS.classic; PIECE_SETS.classic = cl; }
export function svgPieceURL(set, type, color) {
  if (set === 'wood') return woodPieceURL(type, color);
  const key = `svg:${set}:${type}${color}`;
  if (!cache.has(key)) cache.set(key, 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(charPieceSVG(set, type, color)))));
  return cache.get(key);
}

// ---------- «Пиратское море» и «Академия магии» (свои персонажи, SVG) ----------
CHAR_SVG.pirates = {
  p: BASE_SVG + `<path d="M38 52h24l5 32H33z" fill="url(#F)" stroke="{S}" stroke-width="2"/><path d="M37 60h26M36 68h28M35 76h30" stroke="{R}" stroke-width="3"/>
     <circle cx="50" cy="40" r="10" fill="url(#F)" stroke="{S}" stroke-width="2"/><path d="M39 38c0-9 22-9 22 0z" fill="{R}" stroke="{S}" stroke-width="1.5"/><path d="M60 36l7 3l-6 3z" fill="{R}"/>
     <circle cx="46" cy="41" r="1.6" fill="{D}"/><circle cx="54" cy="41" r="1.6" fill="{D}"/>`,
  n: BASE_SVG + `<path d="M46 84c-8-4-10-12-4-18c6-6 14-8 14-18c0-6-4-10-10-10l-8 2c-3-6 2-12 10-14c12-2 22 8 20 22c-1 10-8 16-12 22c-3 5-2 10 2 12c-4 2-8 3-12 2z" fill="url(#F)" stroke="{S}" stroke-width="2" stroke-linejoin="round"/>
     <path d="M62 20l6-6M66 26l8-3M67 33l8 1" stroke="{A}" stroke-width="2.5" stroke-linecap="round"/><circle cx="54" cy="25" r="2.4" fill="{D}"/><path d="M38 30l-8 3l8 2" fill="url(#F)" stroke="{S}" stroke-width="1.5"/>`,
  b: BASE_SVG + `<path d="M38 50h24l5 34H33z" fill="url(#F)" stroke="{S}" stroke-width="2"/><path d="M50 50v34" stroke="{A}" stroke-width="2"/>
     <circle cx="50" cy="38" r="9" fill="url(#F)" stroke="{S}" stroke-width="2"/><path d="M36 30h28l-4-8H40z" fill="{D}" stroke="{S}" stroke-width="1.5"/>
     <rect x="54" y="34" width="22" height="6" rx="2" fill="{A}" stroke="{S}" stroke-width="1.5" transform="rotate(-20 54 37)"/><circle cx="47" cy="38" r="1.6" fill="{D}"/>`,
  r: BASE_SVG + `<path d="M38 84l4-58h16l4 58z" fill="url(#F)" stroke="{S}" stroke-width="2"/><path d="M40 70h20M41 56h18M42 42h16" stroke="{R}" stroke-width="5"/>
     <rect x="40" y="16" width="20" height="10" fill="{D}" stroke="{S}" stroke-width="1.5"/><rect x="44" y="18" width="12" height="6" fill="{L}"/><path d="M38 16l12-9l12 9z" fill="{R}" stroke="{S}" stroke-width="1.5"/>
     <path d="M56 21l22-6v12z" fill="{L}" opacity=".45"/>`,
  q: BASE_SVG + `<path d="M30 84c3-14 8-26 12-34h16c4 8 9 20 12 34z" fill="url(#F)" stroke="{S}" stroke-width="2"/><path d="M50 52v32" stroke="{A}" stroke-width="2"/>
     <path d="M40 34c0 10 4 16 10 18c6-2 10-8 10-18z" fill="{D}"/><circle cx="50" cy="38" r="8" fill="url(#F)" stroke="{S}" stroke-width="2"/>
     <path d="M32 30c6-6 30-6 36 0l-6-10c-8-4-16-4-24 0z" fill="{D}" stroke="{S}" stroke-width="1.5"/><path d="M58 20c8-8 18-6 20 0c-6-2-12 0-16 4z" fill="{R}" stroke="{S}" stroke-width="1"/>
     <path d="M66 48l12-20" stroke="{L}" stroke-width="3" stroke-linecap="round"/><path d="M62 52h8" stroke="{A}" stroke-width="3" stroke-linecap="round"/>`,
  k: BASE_SVG + `<path d="M28 84c3-16 8-28 14-36h16c6 8 11 20 14 36z" fill="url(#F)" stroke="{S}" stroke-width="2"/><path d="M44 52h12M42 62h16M41 72h18" stroke="{A}" stroke-width="2" stroke-dasharray="2 3"/>
     <circle cx="50" cy="36" r="9" fill="url(#F)" stroke="{S}" stroke-width="2"/><path d="M41 38c2 12 16 12 18 0l-2 10c-4 4-10 4-14 0z" fill="{D}" stroke="{S}" stroke-width="1"/>
     <path d="M26 30c8-8 40-8 48 0l-8-14c-10-5-22-5-32 0z" fill="{D}" stroke="{S}" stroke-width="1.5"/>
     <path d="M50 14v10M46 18h8M45 24c2 3 8 3 10 0" stroke="{A}" stroke-width="2" fill="none" stroke-linecap="round"/>`,
};
CHAR_SVG.magic = {
  p: BASE_SVG + `<path d="M38 52h24l5 32H33z" fill="url(#F)" stroke="{S}" stroke-width="2"/><rect x="42" y="62" width="16" height="12" rx="1.5" fill="{R}" stroke="{S}" stroke-width="1.2"/><path d="M50 62v12" stroke="{A}" stroke-width="1"/>
     <circle cx="50" cy="42" r="9" fill="url(#F)" stroke="{S}" stroke-width="2"/><path d="M50 14l11 24H39z" fill="{D}" stroke="{S}" stroke-width="1.5" stroke-linejoin="round"/>
     <ellipse cx="50" cy="38" rx="14" ry="3" fill="{D}" stroke="{S}" stroke-width="1.2"/><path d="M50 22l1.2 2.6l2.8.3l-2.1 1.9l.6 2.8l-2.5-1.4l-2.5 1.4l.6-2.8l-2.1-1.9l2.8-.3z" fill="{A}"/>`,
  n: BASE_SVG + `<path d="M30 84c0-16 6-24 16-30c-8 2-14 0-17-4l12-20c3-8 10-14 18-15l4-8l5 9c9 6 14 18 14 34c0 13-3 24-7 34z" fill="url(#F)" stroke="{S}" stroke-width="2" stroke-linejoin="round"/>
     <path d="M47 18l-9-16l15 13z" fill="{A}" stroke="{S}" stroke-width="1.2"/><path d="M42 8l6 4M44 13l5 2" stroke="{S}" stroke-width="1"/>
     <path d="M66 14c6 6 8 16 6 28c4-6 6-16 2-24z" fill="{R}" opacity=".9"/><path d="M70 24c4 6 4 14 2 22" stroke="{L}" stroke-width="2" fill="none"/><circle cx="48" cy="31" r="2.6" fill="{D}"/>`,
  b: BASE_SVG + `<path d="M34 84l7-34h18l7 34z" fill="url(#F)" stroke="{S}" stroke-width="2"/><path d="M50 50v34" stroke="{A}" stroke-width="1.5"/>
     <circle cx="50" cy="42" r="8" fill="url(#F)" stroke="{S}" stroke-width="2"/><path d="M42 44c1 12 15 12 16 0l-3 16h-10z" fill="{L}" stroke="{S}" stroke-width="1"/>
     <path d="M50 4c4 10 12 22 16 32H34c4-10 12-22 16-32z" fill="{D}" stroke="{S}" stroke-width="1.5" stroke-linejoin="round"/><ellipse cx="50" cy="36" rx="18" ry="3.5" fill="{D}" stroke="{S}" stroke-width="1.2"/>
     <circle cx="47" cy="22" r="1.8" fill="{A}"/><circle cx="54" cy="28" r="1.4" fill="{A}"/><path d="M52 14a3 3 0 1 0 2 5a4 4 0 0 1-2-5z" fill="{A}"/>
     <line x1="72" y1="22" x2="70" y2="84" stroke="{D}" stroke-width="3"/><path d="M72 22l-5-8h10z" fill="{R}" stroke="{S}" stroke-width="1"/>`,
  r: BASE_SVG + `<path d="M36 84l4-50h20l4 50z" fill="url(#F)" stroke="{S}" stroke-width="2"/><path d="M34 34h32l-16-20z" fill="{D}" stroke="{S}" stroke-width="1.5" stroke-linejoin="round"/>
     <path d="M50 4l5 8l-5 6l-5-6z" fill="{R}" stroke="{S}" stroke-width="1"/><path d="M45 50a5 5 0 0 1 10 0v8H45z" fill="{D}"/><circle cx="50" cy="68" r="3" fill="{A}"/>
     <path d="M38 76l24-30" stroke="{A}" stroke-width="1" stroke-dasharray="2 4" opacity=".8"/>`,
  q: BASE_SVG + `<path d="M28 84c4-14 10-26 14-36h16c4 10 10 22 14 36z" fill="url(#F)" stroke="{S}" stroke-width="2"/><path d="M38 64c8 4 16 4 24 0" stroke="{A}" stroke-width="2" fill="none"/>
     <path d="M38 34c0-12 24-12 24 0c0 10-4 16-12 18c-8-2-12-8-12-18z" fill="{D}"/><circle cx="50" cy="35" r="8" fill="url(#F)" stroke="{S}" stroke-width="2"/>
     <path d="M42 26l3-8l5 5l5-5l3 8z" fill="{A}" stroke="{S}" stroke-width="1.2"/><line x1="72" y1="20" x2="70" y2="84" stroke="{D}" stroke-width="3"/>
     <path d="M78 14a10 10 0 1 1-12 12a8 8 0 1 0 12-12z" fill="{A}" stroke="{S}" stroke-width="1"/>`,
  k: BASE_SVG + `<path d="M24 84c3-16 8-28 14-36h24c6 8 11 20 14 36z" fill="{D}" stroke="{S}" stroke-width="2"/><path d="M40 48h20l3 36H37z" fill="url(#F)" stroke="{S}" stroke-width="2"/>
     <circle cx="50" cy="38" r="8.5" fill="url(#F)" stroke="{S}" stroke-width="2"/><path d="M42 40c1 14 15 14 16 0l-2 18h-12z" fill="{L}" stroke="{S}" stroke-width="1"/>
     <path d="M38 30l3-14l5 6l4-10l4 10l5-6l3 14z" fill="{A}" stroke="{S}" stroke-width="1.5" stroke-linejoin="round"/><circle cx="50" cy="20" r="2" fill="{R}"/>
     <circle cx="70" cy="58" r="7" fill="{R}" stroke="{S}" stroke-width="1.5"/><circle cx="68" cy="56" r="2" fill="{L}" opacity=".8"/>`,
};
CHAR_MATS.pirates = { w:{ a:'#fff8ea', b:'#ead9b6', c:'#c8ab7a', S:'#5a4020', A:'#d4a64a', D:'#3a2a1c', L:'#ffffff', R:'#b3263a' },
                      b:{ a:'#3c5a78', b:'#1f3348', c:'#0d1824', S:'#05090f', A:'#d4a64a', D:'#0a0f16', L:'#d9e6f2', R:'#8a1c2a' } };
CHAR_MATS.magic   = { w:{ a:'#ffffff', b:'#e6ecff', c:'#b6c3ea', S:'#3a4470', A:'#f2c14e', D:'#3d4f9a', L:'#ffffff', R:'#7dd3fc' },
                      b:{ a:'#6d4ca8', b:'#3b2470', c:'#1b0f38', S:'#0b0518', A:'#f2c14e', D:'#140a2a', L:'#d9c8ff', R:'#e879f9' } };
PIECE_SETS.pirates = { name:'Mer des pirates', sprites:null, svg:'pirates', desc:'Matelots, hippocampe, phare, capitaines' };
PIECE_SETS.magic = { name:'Académie de magie', sprites:null, svg:'magic', desc:'Apprentis, licorne, mages, tour magique' };
{ const cl = PIECE_SETS.classic; delete PIECE_SETS.classic; PIECE_SETS.classic = cl; }
