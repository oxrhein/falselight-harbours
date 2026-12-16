// FALSELIGHT sound: tiny WebAudio harbour noises, no assets.
// A found lie rings the brass bell; a wrong tap splashes; the lamp
// hums a low fifth while you play. Everything is synthesized.
let ctx = null;
let muted = false;
let humNodes = null;

export function setMuted(m) {
  muted = m;
  if (humNodes) humNodes.gain.gain.value = m ? 0 : 0.012;
}
export function isMuted() { return muted; }

function ensure() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, dur, type, vol, slideTo) {
  if (muted) return;
  const ac = ensure();
  if (!ac) return;
  const t = ac.currentTime;
  const osc = ac.createOscillator();
  const g = ac.createGain();
  osc.type = type || 'sine';
  osc.frequency.setValueAtTime(freq, t);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
  g.gain.setValueAtTime(vol || 0.08, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(g).connect(ac.destination);
  osc.start(t);
  osc.stop(t + dur + 0.02);
}

function noise(dur, vol, filterFreq) {
  if (muted) return;
  const ac = ensure();
  if (!ac) return;
  const t = ac.currentTime;
  const len = Math.floor(ac.sampleRate * dur);
  const buf = ac.createBuffer(1, len, ac.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = ac.createBufferSource();
  src.buffer = buf;
  const f = ac.createBiquadFilter();
  f.type = 'lowpass';
  f.frequency.value = filterFreq || 900;
  const g = ac.createGain();
  g.gain.setValueAtTime(vol || 0.12, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(f).connect(g).connect(ac.destination);
  src.start(t);
}

export const sfx = {
  found(streak) {
    const base = 660 + Math.min(streak, 8) * 55;
    tone(base, 0.35, 'triangle', 0.1);
    tone(base * 2, 0.22, 'sine', 0.05);
  },
  wrong() {
    noise(0.35, 0.16, 700);
    tone(140, 0.3, 'sine', 0.09, 70);
  },
  hint() { tone(880, 0.18, 'sine', 0.06, 1320); },
  clear() {
    [523, 659, 784, 1046].forEach((f, i) =>
      setTimeout(() => tone(f, 0.4, 'triangle', 0.09), i * 110));
  },
  lose() {
    noise(0.9, 0.2, 500);
    tone(196, 0.9, 'sine', 0.1, 65);
  },
  win() {
    [392, 523, 659, 784, 1046, 1318].forEach((f, i) =>
      setTimeout(() => tone(f, 0.55, 'triangle', 0.09), i * 140));
  },
  tick() { tone(1180, 0.05, 'square', 0.025); },
  startHum() {
    const ac = ensure();
    if (!ac || humNodes) return;
    const gain = ac.createGain();
    gain.gain.value = muted ? 0 : 0.012;
    const o1 = ac.createOscillator();
    const o2 = ac.createOscillator();
    o1.type = 'sine'; o1.frequency.value = 98;
    o2.type = 'sine'; o2.frequency.value = 147;
    o1.connect(gain); o2.connect(gain);
    gain.connect(ac.destination);
    o1.start(); o2.start();
    humNodes = { gain, o1, o2 };
  },
};
