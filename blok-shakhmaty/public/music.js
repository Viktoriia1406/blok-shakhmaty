// Спокойная фоновая музыка: сочиняется на ходу (мягкие аккорды + тихая мелодия)
let ctx = null, master = null, timer = null, playing = false, nextChordAt = 0, chordIdx = 0, melodyAt = 0;
let volume = 0.5;

// Аккорды (частоты по номерам MIDI-нот) — Cmaj7, Am7, Fmaj7, G6 и т. п.
const CHORDS = [[48, 55, 64, 71], [45, 52, 60, 67], [41, 48, 57, 64], [43, 50, 59, 64], [48, 55, 62, 67], [45, 52, 57, 64], [41, 48, 55, 64], [43, 47, 55, 62]];
const SCALE = [72, 74, 76, 79, 81, 84, 86, 88]; // пентатоника вверху — для мелодии
const CHORD_LEN = 8; // секунд на аккорд
const hz = m => 440 * Math.pow(2, (m - 69) / 12);

function reverb() {
  const len = ctx.sampleRate * 3, buf = ctx.createBuffer(2, len, ctx.sampleRate);
  for (let c = 0; c < 2; c++) { const d = buf.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.5); }
  const cv = ctx.createConvolver(); cv.buffer = buf; return cv;
}
function setup() {
  ctx = new (window.AudioContext || window.webkitAudioContext)();
  master = ctx.createGain(); master.gain.value = 0;
  const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2200;
  const wet = ctx.createGain(); wet.gain.value = 0.55;
  const rv = reverb();
  master.connect(lp); lp.connect(ctx.destination); lp.connect(rv); rv.connect(wet); wet.connect(ctx.destination);
}
function pad(chord, t) {
  chord.forEach((m, i) => {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = i === 0 ? 'sine' : 'triangle';
    o.frequency.value = hz(m); o.detune.value = (Math.random() - 0.5) * 8;
    const peak = (i === 0 ? 0.09 : 0.045);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(peak, t + 2.5);
    g.gain.setValueAtTime(peak, t + CHORD_LEN - 1);
    g.gain.linearRampToValueAtTime(0, t + CHORD_LEN + 2);
    o.connect(g); g.connect(master); o.start(t); o.stop(t + CHORD_LEN + 2.2);
  });
}
function bell(m, t, vel = 1) {
  const o = ctx.createOscillator(), o2 = ctx.createOscillator(), g = ctx.createGain();
  o.type = 'sine'; o.frequency.value = hz(m);
  o2.type = 'sine'; o2.frequency.value = hz(m) * 2; // мягкий обертон
  const g2 = ctx.createGain(); g2.gain.value = 0.25;
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(0.06 * vel, t + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0005, t + 2.6);
  o.connect(g); o2.connect(g2); g2.connect(g); g.connect(master);
  o.start(t); o2.start(t); o.stop(t + 2.8); o2.stop(t + 2.8);
}
let lastNote = 76;
function tick() {
  const now = ctx.currentTime;
  while (nextChordAt < now + 1.5) {
    pad(CHORDS[chordIdx % CHORDS.length], nextChordAt);
    chordIdx++; nextChordAt += CHORD_LEN;
  }
  while (melodyAt < now + 1.5) {
    if (Math.random() < 0.62) {
      // плавная мелодия: чаще соседние ноты
      const i = SCALE.indexOf(lastNote), step = [-2, -1, -1, 0, 1, 1, 2][Math.floor(Math.random() * 7)];
      lastNote = SCALE[Math.max(0, Math.min(SCALE.length - 1, (i < 0 ? 2 : i) + step))];
      bell(lastNote, melodyAt, 0.7 + Math.random() * 0.3);
    }
    melodyAt += [0.9, 1.2, 1.8, 2.4][Math.floor(Math.random() * 4)];
  }
}
export function startMusic() {
  try {
    if (!ctx) setup();
    if (ctx.state === 'suspended') ctx.resume();
    if (playing) return;
    playing = true;
    const now = ctx.currentTime;
    nextChordAt = Math.max(nextChordAt, now + 0.1); melodyAt = Math.max(melodyAt, now + 2);
    master.gain.cancelScheduledValues(now);
    master.gain.setValueAtTime(master.gain.value, now);
    master.gain.linearRampToValueAtTime(volume, now + 3);
    tick(); timer = setInterval(tick, 500);
  } catch {}
}
export function stopMusic() {
  if (!ctx || !playing) return;
  playing = false;
  const now = ctx.currentTime;
  master.gain.cancelScheduledValues(now);
  master.gain.setValueAtTime(master.gain.value, now);
  master.gain.linearRampToValueAtTime(0, now + 1.2);
  clearInterval(timer); timer = null;
  setTimeout(() => { if (!playing && ctx) ctx.suspend(); }, 1500);
}
export function setMusicVolume(v) {
  volume = Math.max(0, Math.min(1, v));
  if (ctx && playing) { const now = ctx.currentTime; master.gain.cancelScheduledValues(now); master.gain.linearRampToValueAtTime(volume, now + 0.3); }
}
export const isPlaying = () => playing;
