// FALSELIGHT art: procedural SVG harbours. Every scene is built from
// ~84 painted objects in four bands (sky, town, water, quay); the
// falselight panel replays the same objects with exactly 20 lies
// planted: vanish, recolor, shade, shift, grow, flip, rotate, swap,
// and two sign-word lies per harbour. Later harbours lie more subtly.
import { LIES_PER_SCENE } from './scenes.js';

export const W = 600;
export const H = 460;

export function rng(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const PAINT = ['#e63946', '#f4a259', '#e9c46a', '#2a9d8f', '#457b9d', '#e76f51',
  '#f1fa8c', '#bc6c25', '#606c38', '#9d4edd', '#ff8fab', '#4cc9f0'];
const WOOD = ['#8a5a3b', '#a9714b', '#6f4a2f', '#96613c'];
const ROOF = ['#b23a48', '#8c3b2e', '#5e503f', '#38618c', '#7f5539'];

function shade(hex, f) {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.min(255, Math.max(0, Math.round(((n >> 16) & 255) * f)));
  const g = Math.min(255, Math.max(0, Math.round(((n >> 8) & 255) * f)));
  const b = Math.min(255, Math.max(0, Math.round((n & 255) * f)));
  return '#' + ((r << 16) | (g << 8) | b).toString(16).padStart(6, '0');
}

let nextId = 1;
function item(kind, x, y, s, c, c2, extra) {
  return Object.assign({ id: nextId++, kind, x, y, s, c, c2, flip: 1, rot: 0, label: '' }, extra || {});
}

// ---- object painters: each returns SVG in local coords around (0,0) ----
const PAINTERS = {
  gull: (i) => `<path d="M-11 2 Q-5 -6 0 0 Q5 -6 11 2" fill="none" stroke="${i.c}" stroke-width="2.4" stroke-linecap="round"/>`,
  cloud: (i) => `<g fill="${i.c}" opacity="0.85"><ellipse cx="0" cy="0" rx="26" ry="9"/><ellipse cx="-14" cy="3" rx="16" ry="7"/><ellipse cx="15" cy="3" rx="18" ry="7"/></g>`,
  star: (i) => `<path d="M0 -5 L1.4 -1.4 L5 -1.4 L2.2 1 L3.2 5 L0 2.6 L-3.2 5 L-2.2 1 L-5 -1.4 L-1.4 -1.4 Z" fill="${i.c}"/>`,
  flag: (i) => `<g><rect x="-1" y="-26" width="2.4" height="34" fill="#3a2e28"/><path d="M1 -26 L20 -21 L1 -15 Z" fill="${i.c}"/><circle cx="0" cy="-27" r="2.4" fill="${i.c2}"/></g>`,
  house: (i) => `<g><rect x="-24" y="-26" width="48" height="34" fill="${i.c}"/><path d="M-29 -26 L0 -44 L29 -26 Z" fill="${i.c2}"/><rect x="-5" y="-12" width="10" height="20" fill="#3a2e28"/><rect x="-19" y="-19" width="9" height="9" fill="#ffd98a"/><rect x="10" y="-19" width="9" height="9" fill="#ffd98a"/></g>`,
  stall: (i) => `<g><rect x="-26" y="-8" width="52" height="16" fill="${i.c2}"/><path d="M-30 -8 L-24 -24 L24 -24 L30 -8 Z" fill="${i.c}"/><path d="M-18 -24 L-14 -8 M-6 -24 L-4 -8 M6 -24 L4 -8 M18 -24 L14 -8" stroke="#fff3" stroke-width="4"/><circle cx="-14" cy="-2" r="4" fill="#e9c46a"/><circle cx="0" cy="-2" r="4" fill="#e63946"/><circle cx="14" cy="-2" r="4" fill="#2a9d8f"/></g>`,
  sign: (i) => `<g><rect x="-1.6" y="-6" width="3.2" height="22" fill="#3a2e28"/><rect x="-34" y="-24" width="68" height="19" rx="2" fill="${i.c}" stroke="#2b211c" stroke-width="1.6"/><text x="0" y="-10.5" text-anchor="middle" font-family="Georgia,serif" font-size="10.5" font-weight="bold" fill="${i.c2}">${i.label}</text></g>`,
  lamp: (i) => `<g><rect x="-1.8" y="-34" width="3.6" height="42" fill="#2b211c"/><circle cx="0" cy="-39" r="9" fill="${i.c}" opacity="0.35"/><circle cx="0" cy="-39" r="4.6" fill="${i.c}"/><path d="M-7 -46 L7 -46 L4 -52 L-4 -52 Z" fill="#2b211c"/></g>`,
  tree: (i) => `<g><rect x="-2.4" y="-14" width="4.8" height="22" fill="#4a3428"/><circle cx="0" cy="-26" r="15" fill="${i.c}"/><circle cx="-11" cy="-17" r="10" fill="${i.c2}"/><circle cx="11" cy="-17" r="10" fill="${i.c}"/></g>`,
  boat: (i) => `<g><path d="M-30 0 L30 0 L21 13 L-21 13 Z" fill="${i.c}"/><rect x="-2" y="-30" width="3" height="30" fill="#3a2e28"/><path d="M2 -29 L2 -4 L20 -4 Z" fill="${i.c2}"/><path d="M-3 -26 L-3 -4 L-16 -4 Z" fill="#f4ead5"/><rect x="-26" y="-5" width="52" height="4" fill="#2b211c" opacity="0.35"/></g>`,
  buoy: (i) => `<g><path d="M-8 6 L8 6 L5 -8 L-5 -8 Z" fill="${i.c}"/><rect x="-6" y="-3" width="12" height="4" fill="${i.c2}"/><circle cx="0" cy="-12" r="3" fill="${i.c2}"/><ellipse cx="0" cy="9" rx="13" ry="2.6" fill="#ffffff" opacity="0.25"/></g>`,
  crate: (i) => `<g><rect x="-13" y="-20" width="26" height="20" fill="${i.c}"/><path d="M-13 -20 L13 0 M13 -20 L-13 0" stroke="#00000033" stroke-width="2.4"/><rect x="-13" y="-20" width="26" height="20" fill="none" stroke="#00000044" stroke-width="1.6"/></g>`,
  barrel: (i) => `<g><path d="M-9 -22 Q-12 -11 -9 0 L9 0 Q12 -11 9 -22 Z" fill="${i.c}"/><path d="M-10.4 -16 L10.4 -16 M-10.8 -7 L10.8 -7" stroke="${i.c2}" stroke-width="2.6"/></g>`,
  sack: (i) => `<g><path d="M-10 0 Q-13 -14 -5 -19 L5 -19 Q13 -14 10 0 Z" fill="${i.c}"/><path d="M-5 -19 Q0 -24 5 -19" fill="none" stroke="${i.c2}" stroke-width="2.4"/></g>`,
  bollard: (i) => `<g><rect x="-5" y="-16" width="10" height="16" rx="3" fill="${i.c}"/><rect x="-7" y="-19" width="14" height="5" rx="2.4" fill="${i.c2}"/></g>`,
  coil: (i) => `<g fill="none" stroke="${i.c}" stroke-width="3"><ellipse cx="0" cy="-3" rx="13" ry="4.6"/><ellipse cx="0" cy="-6" rx="9" ry="3.4"/><ellipse cx="0" cy="-8.6" rx="5" ry="2.2"/></g>`,
  bucket: (i) => `<g><path d="M-9 -14 L9 -14 L7 0 L-7 0 Z" fill="${i.c}"/><path d="M-9 -14 Q0 -24 9 -14" fill="none" stroke="${i.c2}" stroke-width="2"/></g>`,
  rack: (i) => `<g><path d="M-22 0 L-22 -26 M22 0 L22 -26 M-26 -24 L26 -24" stroke="#4a3428" stroke-width="3" fill="none"/>${[-16, -6, 4, 14].map((dx) => `<path d="M${dx} -24 q3 7 0 13 q-3 -6 0 -13" fill="${i.c}"/>`).join('')}</g>`,
  container: (i) => `<g><rect x="-34" y="-24" width="68" height="24" fill="${i.c}"/><path d="${[-24, -12, 0, 12, 24].map((dx) => `M${dx} -24 L${dx} 0`).join(' ')}" stroke="#00000030" stroke-width="3"/><rect x="-34" y="-24" width="68" height="24" fill="none" stroke="#00000055" stroke-width="1.6"/></g>`,
  mast: (i) => `<g><rect x="-1.6" y="-64" width="3.2" height="64" fill="#3a2e28"/><path d="M0 -64 L-24 0 M0 -64 L24 0" stroke="#00000055" stroke-width="1.2"/><path d="M2 -60 L26 -52 L2 -45 Z" fill="${i.c}"/></g>`,
  palm: (i) => `<g><path d="M0 0 Q3 -22 8 -36" fill="none" stroke="#5d4037" stroke-width="4.4"/>${[-50, -25, 0, 25, 50].map((a) => `<path d="M8 -36 Q${8 + a * 0.55} ${-50 + Math.abs(a) * 0.16} ${8 + a} ${-38 + Math.abs(a) * 0.3}" fill="none" stroke="${i.c}" stroke-width="3.4" stroke-linecap="round"/>`).join('')}<circle cx="5" cy="-34" r="3.4" fill="${i.c2}"/><circle cx="11" cy="-33" r="3" fill="${i.c2}"/></g>`,
};

const FEATURES = {
  lighthouse: (h) => `<g><path d="M-26 0 L-15 -128 L15 -128 L26 0 Z" fill="#f4ead5"/><path d="M-22 -34 L22 -34 L19 -62 L-19 -62 Z M-17 -90 L17 -90 L15 -112 L-15 -112 Z" fill="#c0392b"/><rect x="-13" y="-146" width="26" height="19" fill="#2b211c"/><circle cx="0" cy="-136" r="7" fill="#ffe9a3"/><path d="M-16 -146 L16 -146 L0 -160 Z" fill="#2b211c"/><rect x="-6" y="-24" width="12" height="24" fill="#3a2e28"/></g>`,
  crane: () => `<g stroke="#2f3542" stroke-width="6" fill="none"><path d="M0 0 L0 -118 M0 -118 L118 -104 M0 -118 L-40 -96 M-40 -96 L0 -60 M118 -104 L0 -60"/><path d="M96 -106 L96 -58" stroke-width="2.6"/></g><rect x="78" y="-58" width="36" height="20" fill="#e76f51"/><rect x="-16" y="-14" width="32" height="14" fill="#2f3542"/>`,
  market: () => `<g><rect x="-70" y="-34" width="140" height="34" fill="#6d4c41"/><path d="M-80 -34 L0 -66 L80 -34 Z" fill="#8c3b2e"/><path d="M-80 -34 L80 -34" stroke="#ffd98a" stroke-width="3"/>${[-52, -26, 0, 26, 52].map((dx) => `<circle cx="${dx}" cy="-16" r="6" fill="#ffd98a" opacity="0.9"/>`).join('')}</g>`,
  ferry: () => `<g><path d="M-84 0 L84 0 L66 22 L-66 22 Z" fill="#38618c"/><rect x="-62" y="-30" width="124" height="30" fill="#f4ead5"/>${[-48, -30, -12, 6, 24, 42].map((dx) => `<rect x="${dx}" y="-22" width="11" height="11" fill="#ffd98a"/>`).join('')}<rect x="38" y="-52" width="14" height="24" fill="#c0392b"/><rect x="-58" y="-44" width="44" height="15" fill="#e8dcc3"/></g>`,
  warehouse: () => `<g><rect x="-76" y="-52" width="152" height="52" fill="#7a6a5f"/><path d="M-84 -52 L0 -80 L84 -52 Z" fill="#4e4238"/><rect x="-20" y="-38" width="40" height="38" fill="#3a2e28"/><path d="M-20 -38 L20 0 M20 -38 L-20 0" stroke="#5d4a3a" stroke-width="3"/>${[-58, 44].map((dx) => `<rect x="${dx}" y="-42" width="14" height="14" fill="#ffd98a"/>`).join('')}</g>`,
  village: () => `<g>${[-56, 0, 56].map((dx, k) => `<g transform="translate(${dx} 0)"><rect x="-24" y="-30" width="48" height="30" fill="${['#e8b4b8', '#f2cc8f', '#a8dadc'][k]}"/><path d="M-29 -30 L0 -50 L29 -30 Z" fill="#8c3b2e"/><rect x="-5" y="-16" width="10" height="16" fill="#3a2e28"/></g>`).join('')}</g>`,
  pond: () => `<g><rect x="-80" y="-8" width="160" height="10" fill="#57603c"/>${[-52, 0, 52].map((dx) => `<g transform="translate(${dx} -8)"><rect x="-2" y="-26" width="4" height="26" fill="#3a2e28"/>${[0, 90, 180, 270].map((a) => `<rect x="-3" y="-30" width="6" height="17" rx="3" fill="#dfe6e9" transform="rotate(${a} 0 -26)"/>`).join('')}</g>`).join('')}</g>`,
  pier: () => `<g>${[-70, -42, -14, 14, 42, 70].map((dx) => `<rect x="${dx - 3}" y="-4" width="6" height="34" fill="#4a3428"/>`).join('')}<rect x="-84" y="-12" width="168" height="9" fill="#8a5a3b"/><path d="M-84 -8 L84 -8" stroke="#6f4a2f" stroke-width="2"/></g>`,
  fort: () => `<g><rect x="-78" y="-46" width="156" height="46" fill="#8d8577"/>${[-78, -46, -14, 18, 50].map((dx) => `<rect x="${dx}" y="-58" width="18" height="13" fill="#8d8577"/>`).join('')}<rect x="-13" y="-30" width="26" height="30" rx="12" fill="#2b211c"/><circle cx="-48" cy="-24" r="6" fill="#2b211c"/><circle cx="48" cy="-24" r="6" fill="#2b211c"/></g>`,
  signal: () => `<g><rect x="-4" y="-118" width="8" height="118" fill="#5d4a3a"/>${[-104, -82, -60].map((dy, k) => `<g transform="translate(0 ${dy})"><rect x="-30" y="-3" width="60" height="5" fill="#3a2e28"/><path d="M-30 0 L-12 -9 L-12 7 Z" fill="${['#e63946', '#e9c46a', '#2a9d8f'][k]}"/><path d="M30 0 L12 -9 L12 7 Z" fill="${['#457b9d', '#f4a259', '#e76f51'][k]}"/></g>`).join('')}<circle cx="0" cy="-124" r="6" fill="#ffe9a3"/></g>`,
};

export function buildScene(harbour, seed, difficulty) {
  nextId = 1;
  const R = rng(seed);
  const pick = (arr) => arr[Math.floor(R() * arr.length)];
  const items = [];
  const add = (kind, x, y, s, c, c2, extra) => { const it = item(kind, x, y, s, c, c2, extra); items.push(it); return it; };

  // sky band
  for (let k = 0; k < 9; k++) add('star', 24 + R() * 552, 18 + R() * 80, 0.7 + R() * 0.8, '#ffe9a3', '#fff');
  for (let k = 0; k < 5; k++) add('cloud', 50 + R() * 500, 34 + R() * 66, 0.8 + R() * 0.9, shade(harbour.sky[1], 0.92), '#fff');
  for (let k = 0; k < 7; k++) add('gull', 36 + R() * 528, 44 + R() * 104, 0.8 + R() * 0.7, '#f4ead5', '#fff');
  // town band: houses / stalls / trees behind the quay
  const town = Math.round(9 * harbour.crowd);
  for (let k = 0; k < town; k++) {
    const x = 44 + (k + 0.15 + R() * 0.7) * (512 / town);
    const kind = pick(['house', 'house', 'stall', 'tree', 'palm']);
    add(kind, x, 296 + R() * 8, 0.85 + R() * 0.45,
      kind === 'tree' || kind === 'palm' ? pick(['#386641', '#2a9d8f', '#606c38']) : pick(PAINT),
      pick(ROOF));
  }
  for (let k = 0; k < 5; k++) add('lamp', 40 + k * 130 + R() * 40, 306, 0.95, '#ffd98a', '#fff');
  for (let k = 0; k < 4; k++) add('flag', 60 + R() * 480, 262 + R() * 30, 0.9 + R() * 0.4, pick(PAINT), '#e9c46a');
  // signs: exactly the words this harbour can say, six boards
  harbour.signs.forEach((word, k) => {
    add('sign', 58 + k * 97 + R() * 22, 318 + (k % 2) * 26, 0.92, pick(['#f4ead5', '#e9c46a', '#a8dadc', '#f2cc8f']), '#2b211c', { label: word });
  });
  // water band
  for (let k = 0; k < 6; k++) add('boat', 52 + R() * 496, 352 + R() * 30, 0.75 + R() * 0.6, pick(PAINT), pick(PAINT));
  for (let k = 0; k < 5; k++) add('buoy', 40 + R() * 520, 362 + R() * 34, 0.8 + R() * 0.5, pick(['#e63946', '#f4a259', '#e9c46a']), '#f4ead5');
  for (let k = 0; k < 3; k++) add('mast', 70 + R() * 460, 384, 0.8 + R() * 0.4, pick(PAINT), '#fff');
  // quay band: the clutter the lamp loves to rearrange
  const quayKinds = ['crate', 'barrel', 'sack', 'bollard', 'coil', 'bucket', 'rack', 'container'];
  const quay = Math.round(17 * harbour.crowd);
  for (let k = 0; k < quay; k++) {
    const kind = pick(quayKinds);
    add(kind, 34 + R() * 532, 424 + R() * 26, (kind === 'container' ? 0.8 : 0.95) + R() * 0.4,
      kind === 'crate' || kind === 'rack' ? pick(WOOD) : pick(PAINT), pick(PAINT));
  }
  for (let k = 0; k < 6; k++) add('bollard', 46 + k * 102 + R() * 26, 408, 0.9, '#3d4451', '#e9c46a');

  // ---- plant exactly 20 lies, two per x-bucket so they never cluster ----
  const subtle = difficulty; // 0 gentle .. 1 cruel
  const mutated = items.map((i) => ({ ...i }));
  const byId = new Map(mutated.map((i) => [i.id, i]));
  const lies = [];
  const used = new Set();
  const signItems = items.filter((i) => i.kind === 'sign');
  const lieKinds = ['vanish', 'recolor', 'shade', 'shift', 'grow', 'flip', 'rotate', 'swap'];

  function plant(it, lie) {
    const m = byId.get(it.id);
    if (lie === 'vanish') m.gone = true;
    else if (lie === 'recolor') { let c = pick(PAINT); if (c === m.c) c = PAINT[(PAINT.indexOf(c) + 5) % PAINT.length]; m.c = c; }
    else if (lie === 'shade') m.c = shade(m.c, subtle > 0.6 ? 0.72 : 0.58);
    else if (lie === 'shift') m.x += (R() < 0.5 ? -1 : 1) * (subtle > 0.6 ? 13 : 19);
    else if (lie === 'grow') m.s *= subtle > 0.6 ? 1.32 : 1.45;
    else if (lie === 'flip') m.flip = -1;
    else if (lie === 'rotate') m.rot = (R() < 0.5 ? -1 : 1) * (subtle > 0.6 ? 14 : 22);
    else if (lie === 'swap') { const t = m.c; m.c = m.c2; m.c2 = t; }
    else if (lie === 'text') {
      m.label = m.label.replace(/\d+/, (d) => String(Number(d) + (R() < 0.5 ? 3 : 10)));
      if (m.label === it.label) m.label = it.label + '!';
    }
    lies.push({ itemId: it.id, lie, x: it.x, y: it.y - 14 * it.s, found: false });
    used.add(it.id);
  }

  // two sign-word lies first, in different halves
  const shuffledSigns = [...signItems].sort(() => R() - 0.5);
  plant(shuffledSigns[0], 'text');
  plant(shuffledSigns[1], 'text');
  // remaining 18 across ten buckets
  const pool = items.filter((i) => !used.has(i.id) && i.kind !== 'star');
  let guard = 0;
  while (lies.length < LIES_PER_SCENE && guard++ < 4000) {
    const bucket = lies.length % 10;
    const inBucket = pool.filter((i) => !used.has(i.id) &&
      Math.floor(i.x / 60) === bucket);
    const cand = inBucket.length ? pick(inBucket) : pick(pool.filter((i) => !used.has(i.id)));
    if (!cand) break;
    let lie = pick(lieKinds);
    if (lie === 'flip' && ['cloud', 'star', 'coil', 'bollard'].includes(cand.kind)) lie = 'recolor';
    if (lie === 'swap' && cand.c === cand.c2) lie = 'shade';
    plant(cand, lie);
  }
  return { items, mutated, lies };
}

export function sceneSVG(harbour, list, seed) {
  const R = rng(seed ^ 0x9e3779b9);
  const waves = [];
  for (let k = 0; k < 26; k++) {
    const x = 14 + R() * 560, y = 338 + R() * 58, w = 16 + R() * 30;
    waves.push(`<path d="M${x} ${y} q${w / 2} -4 ${w} 0" fill="none" stroke="#ffffff" stroke-opacity="0.28" stroke-width="2"/>`);
  }
  const planks = [];
  for (let x = 0; x <= W; x += 42) planks.push(`<path d="M${x} 404 L${x - 8} 460" stroke="#00000033" stroke-width="2"/>`);
  const sorted = [...list].filter((i) => !i.gone).sort((a, b) => a.y - b.y);
  const body = sorted.map((i) =>
    `<g transform="translate(${i.x} ${i.y}) rotate(${i.rot || 0}) scale(${(i.flip || 1) * i.s} ${i.s})">${PAINTERS[i.kind](i)}</g>`).join('');
  const featureX = 300 + ((seed >> 3) % 5 - 2) * 62;
  return `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${harbour.name}">
  <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="${harbour.sky[0]}"/><stop offset="1" stop-color="${harbour.sky[1]}"/>
  </linearGradient></defs>
  <rect width="${W}" height="318" fill="url(#sky)"/>
  <circle cx="516" cy="64" r="27" fill="#ffe9a3" opacity="0.9"/>
  <circle cx="516" cy="64" r="40" fill="#ffe9a3" opacity="0.22"/>
  <path d="M0 318 L120 282 L260 306 L420 278 L600 310 L600 318 Z" fill="#00000030"/>
  <g transform="translate(${featureX} 318)">${FEATURES[harbour.feature](harbour)}</g>
  <rect y="318" width="${W}" height="86" fill="${harbour.sea}"/>
  ${waves.join('')}
  <rect y="404" width="${W}" height="56" fill="${harbour.quay}"/>
  ${planks.join('')}
  ${body}
</svg>`;
}
