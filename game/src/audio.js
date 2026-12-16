// Tiny WebAudio synth: harbour bells, a foghorn, gull-ish chirps.
// No audio files — everything is oscillators.
let ctx = null;
let muted = false;

export function setMuted(m) { muted = m; }
export function isMuted() { return muted; }

function ac() {
  if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, dur = 0.16, type = 'sine', gain = 0.16, delay = 0) {
  if (muted) return;
  try {
    const a = ac();
    const o = a.createOscillator();
    const g = a.createGain();
    o.type = type;
    o.frequency.value = freq;
    const t = a.currentTime + delay;
    g.gain.setValueAtTime(gain, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(a.destination);
    o.start(t);
    o.stop(t + dur + 0.02);
  } catch (e) { /* audio is a garnish, never a blocker */ }
}

export const sfx = {
  // harbour bell, climbing with the streak
  find(streak) {
    const base = 659 * Math.pow(2, Math.min(streak, 8) / 12);
    tone(base, 0.22, 'sine', 0.2);
    tone(base * 2, 0.14, 'sine', 0.08, 0.02);
    tone(base * 1.5, 0.26, 'triangle', 0.14, 0.08);
  },
  // low foghorn blast: the lamp room takes on water
  wrong() { tone(110, 0.42, 'sawtooth', 0.11); tone(82, 0.5, 'sawtooth', 0.09, 0.06); },
  hint() { [1046, 1318, 1568].forEach((f, i) => tone(f, 0.2, 'triangle', 0.1, i * 0.08)); },
  tick() { tone(1174, 0.06, 'square', 0.045); },
  clear() { [659, 784, 987, 1318].forEach((f, i) => tone(f, 0.32, 'triangle', 0.16, i * 0.11)); },
  over() { [330, 262, 196, 147].forEach((f, i) => tone(f, 0.46, 'sawtooth', 0.09, i * 0.18)); },
  click() { tone(740, 0.06, 'triangle', 0.07); },
};
