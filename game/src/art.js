// Flat SVG illustration for every harbour object and backdrop.
// Each object is drawn centred on (0,0) inside a <g> the renderer places,
// so a lie (shift / grow / flip / recolour) is just a transform or a fill.

const ink = 'rgba(12,18,34,.38)';

function shade(hex, f) {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.min(255, Math.max(0, Math.round(((n >> 16) & 255) * f)));
  const g = Math.min(255, Math.max(0, Math.round(((n >> 8) & 255) * f)));
  const b = Math.min(255, Math.max(0, Math.round((n & 255) * f)));
  return `rgb(${r},${g},${b})`;
}

function waves(y, n, color) {
  return Array.from({ length: n }, (_, i) =>
    `<path d="M${i * 54 - 6} ${y + (i % 3) * 9} q13 -7 26 0 q13 7 26 0" stroke="${color}" stroke-width="3" fill="none" opacity=".55"/>`).join('');
}

function boat(x, y, s, hull, sail) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-34 0 L34 0 L24 14 L-24 14Z" fill="${hull}"/>
    <line x1="0" y1="0" x2="0" y2="-46" stroke="rgba(10,14,28,.8)" stroke-width="3.4"/>
    <path d="M2 -44 L2 -4 L26 -4Z" fill="${sail}" opacity=".92"/>
    <path d="M-2 -38 L-2 -4 L-20 -4Z" fill="${sail}" opacity=".65"/>
    <circle cx="0" cy="-50" r="3.6" fill="#ffd166"/></g>`;
}

export function drawBackdrop(scene) {
  const [skyA, skyB] = scene.sky;
  const sil = 'rgba(8,12,28,.52)';
  let mid = '';
  switch (scene.backdrop) {
    case 'lighthouse':
      mid = `<path d="M452 268 L478 120 L510 120 L536 268Z" fill="${sil}"/>
        <path d="M464 210 L524 210 L518 178 L470 178Z" fill="#e8eef7" opacity=".75"/>
        <path d="M472 152 L516 152 L512 132 L476 132Z" fill="#e8eef7" opacity=".75"/>
        <rect x="470" y="96" width="48" height="26" rx="4" fill="${sil}"/>
        <circle cx="494" cy="109" r="10" fill="#ffeeb8"/>
        <path d="M484 104 L120 60 L120 150 L484 118Z" fill="#ffeeb8" opacity=".16"/>
        <path d="M504 104 L600 78 L600 150 L504 118Z" fill="#ffeeb8" opacity=".12"/>
        <path d="M0 268 Q120 238 260 262 T600 256 V300 H0Z" fill="rgba(10,20,38,.6)"/>
        ${boat(120, 252, 0.9, sil, '#dfe9f5')}${boat(300, 262, 0.65, sil, '#c9d8ea')}`;
      break;
    case 'cranes':
      mid = [90, 300, 500].map((x, i) => `<g stroke="${sil}" stroke-width="9" fill="none">
          <line x1="${x}" y1="272" x2="${x}" y2="110"/><line x1="${x - 70}" y1="110" x2="${x + 96}" y2="110"/>
          <line x1="${x}" y1="110" x2="${x + 70}" y2="160"/><line x1="${x + 70}" y1="110" x2="${x + 70}" y2="${168 + i * 22}"/></g>
        <rect x="${x + 48}" y="${168 + i * 22}" width="44" height="26" fill="${['#b3543f', '#3f6d8e', '#8e7a3f'][i]}" opacity=".9"/>`).join('')
        + `<path d="M30 272 L150 272 L132 292 L48 292Z" fill="${sil}"/><rect x="66" y="248" width="52" height="24" fill="${sil}"/>`;
      break;
    case 'ferry':
      mid = `<path d="M52 262 L548 262 L516 292 L92 292Z" fill="${sil}"/>
        <rect x="110" y="214" width="380" height="48" rx="8" fill="rgba(16,26,48,.72)"/>
        ${Array.from({ length: 11 }, (_, i) => `<rect x="${132 + i * 33}" y="226" width="21" height="22" rx="4" fill="#ffe9b0" opacity="${i % 3 ? .9 : .35}"/>`).join('')}
        <rect x="52" y="254" width="496" height="8" fill="${scene.accent}" opacity=".85"/>
        <rect x="438" y="176" width="26" height="40" fill="${sil}"/><rect x="434" y="168" width="34" height="10" fill="#b3543f"/>
        <line x1="150" y1="214" x2="150" y2="168" stroke="${sil}" stroke-width="5"/>
        <path d="M150 168 l34 8 l-34 9Z" fill="${scene.accent}"/>`;
      break;
    case 'masts':
      mid = [70, 170, 280, 400, 510].map((x, i) => `<g stroke="${sil}" stroke-width="4.4">
          <line x1="${x}" y1="272" x2="${x}" y2="${128 + (i % 3) * 22}"/>
          <line x1="${x}" y1="${150 + (i % 3) * 22}" x2="${x - 42}" y2="272"/>
          <line x1="${x}" y1="${150 + (i % 3) * 22}" x2="${x + 46}" y2="272"/></g>
        <path d="M${x - 46} 272 L${x + 50} 272 L${x + 34} 290 L${x - 30} 290Z" fill="${sil}"/>
        <circle cx="${x}" cy="${122 + (i % 3) * 22}" r="4" fill="#ffd166"/>`).join('');
      break;
    case 'marketboats':
      mid = [110, 300, 490].map((x, i) => `<path d="M${x - 86} 268 L${x + 86} 268 L${x + 58} 292 L${x - 58} 292Z" fill="${sil}"/>
        <path d="M${x - 62} 238 L${x} 206 L${x + 62} 238Z" fill="${['#ef476f', '#ffb703', '#06d6a0'][i]}" opacity=".8"/>
        <rect x="${x - 56}" y="238" width="112" height="30" fill="rgba(16,20,44,.66)"/>
        ${[-36, -12, 12, 36].map((dx) => `<circle cx="${x + dx}" cy="252" r="6" fill="#ffe9b0" opacity=".9"/>`).join('')}`).join('');
      break;
    case 'saltpiles':
      mid = [110, 300, 490].map((x, i) => `<path d="M${x - 92} 276 L${x} ${196 + i * 12} L${x + 92} 276Z" fill="#e9edf2" opacity="${.82 - i * .1}"/>
        <path d="M${x} ${196 + i * 12} L${x + 92} 276 L${x + 30} 276Z" fill="#c7d2de" opacity=".8"/>`).join('')
        + [40, 215, 400, 560].map((x) => `<rect x="${x}" y="238" width="52" height="38" fill="${sil}"/><path d="M${x - 5} 238 L${x + 26} 218 L${x + 57} 238Z" fill="${sil}"/>`).join('');
      break;
    case 'containers':
      mid = Array.from({ length: 12 }, (_, i) => {
        const col = i % 4, row = Math.floor(i / 4);
        const cols = ['#b3543f', '#3f6d8e', '#4a7a4f', '#8e6d3f', '#5d4a72', '#3f8e84'];
        return `<rect x="${36 + col * 140}" y="${268 - row * 40}" width="128" height="36" rx="3" fill="${cols[(i * 2 + row) % 6]}" opacity=".92"/>
          ${Array.from({ length: 6 }, (_, j) => `<line x1="${52 + col * 140 + j * 19}" y1="${272 - row * 40}" x2="${52 + col * 140 + j * 19}" y2="${300 - row * 40}" stroke="rgba(0,0,0,.28)" stroke-width="3"/>`).join('')}`;
      }).join('');
      break;
    case 'stilthouses':
      mid = [86, 226, 366, 506].map((x, i) => `<g>
          ${[-34, 0, 34].map((dx) => `<line x1="${x + dx}" y1="292" x2="${x + dx}" y2="244" stroke="${sil}" stroke-width="6"/>`).join('')}
          <rect x="${x - 56}" y="196" width="112" height="50" fill="rgba(20,26,48,.78)"/>
          <path d="M${x - 68} 198 L${x} ${158 + (i % 2) * 10} L${x + 68} 198Z" fill="${['#8a5a33', '#6d4a3a', '#7a3b3b', '#5d5a3a'][i]}"/>
          <rect x="${x - 34}" y="210" width="24" height="26" fill="#ffe9b0" opacity=".92"/>
          <rect x="${x + 12}" y="210" width="24" height="26" fill="#ffe9b0" opacity="${i % 2 ? .9 : .3}"/></g>`).join('');
      break;
    case 'ponds':
      mid = `<path d="M0 292 L600 292 L600 216 L0 240Z" fill="rgba(14,60,66,.55)"/>
        ${[70, 230, 390, 540].map((x) => `<path d="M${x - 70} 262 L${x + 70} 254 L${x + 52} 282 L${x - 52} 288Z" fill="rgba(120,200,210,.28)" stroke="rgba(10,40,44,.6)" stroke-width="4"/>`).join('')}
        ${[150, 320, 470].map((x) => `<rect x="${x}" y="216" width="8" height="44" fill="${sil}"/><circle cx="${x + 4}" cy="210" r="7" fill="#ffd93d"/>`).join('')}`;
      break;
    case 'timber':
      mid = `${[0, 1, 2].map((r) => Array.from({ length: 7 }, (_, i) =>
          `<circle cx="${70 + i * 34}" cy="${262 - r * 26}" r="15" fill="#8a5a33"/><circle cx="${70 + i * 34}" cy="${262 - r * 26}" r="8" fill="#c99a63"/>`).join('')).join('')}
        ${[0, 1].map((r) => Array.from({ length: 5 }, (_, i) =>
          `<circle cx="${380 + i * 34}" cy="${266 - r * 26}" r="15" fill="#7a4e2c"/><circle cx="${380 + i * 34}" cy="${266 - r * 26}" r="8" fill="#b8895a"/>`).join('')).join('')}
        <path d="M330 292 L560 292 L540 272 L350 272Z" fill="${sil}"/>`;
      break;
    case 'fort':
      mid = `<rect x="30" y="196" width="540" height="86" fill="rgba(24,22,44,.8)"/>
        ${Array.from({ length: 10 }, (_, i) => `<rect x="${44 + i * 55}" y="176" width="34" height="24" fill="rgba(24,22,44,.8)"/>`).join('')}
        ${[130, 300, 470].map((x) => `<path d="M${x} 196 l44 -26 l7 12 l-40 24Z" fill="#14182c"/><circle cx="${x + 8}" cy="204" r="11" fill="#14182c"/>`).join('')}
        <rect x="268" y="232" width="64" height="50" rx="26" fill="rgba(6,8,20,.85)"/>
        ${[90, 210, 390, 510].map((x) => `<rect x="${x}" y="222" width="16" height="24" rx="7" fill="#ffe9b0" opacity=".8"/>`).join('')}`;
      break;
    case 'signaltower':
      mid = `<path d="M468 282 L486 130 L522 130 L540 282Z" fill="${sil}"/>
        <rect x="462" y="104" width="84" height="30" rx="5" fill="rgba(16,26,48,.85)"/>
        ${[0, 1, 2, 3].map((i) => `<rect x="${472 + i * 19}" y="112" width="13" height="14" fill="#ffe9b0" opacity="${i % 2 ? .9 : .35}"/>`).join('')}
        <line x1="504" y1="104" x2="504" y2="52" stroke="${sil}" stroke-width="5"/>
        <path d="M504 54 l40 9 l-40 10Z" fill="#ef476f"/><path d="M504 78 l32 7 l-32 8Z" fill="#ffd166"/>
        ${boat(120, 258, 1.0, sil, '#dfe9f5')}${boat(290, 268, 0.7, sil, '#c9d8ea')}
        <path d="M0 282 Q160 258 340 278 T600 274 V300 H0Z" fill="rgba(10,20,38,.55)"/>`;
      break;
    case 'boatyard':
      mid = [120, 310, 495].map((x, i) => `<path d="M${x - 84} 238 L${x + 84} 238 L${x + 52} 272 L${x - 52} 272Z" fill="${['#7a3b3b', '#3f6d8e', '#4a7a4f'][i]}"/>
          <rect x="${x - 84}" y="230" width="168" height="9" fill="rgba(0,0,0,.4)"/>
          <line x1="${x - 40}" y1="272" x2="${x - 58}" y2="294" stroke="${sil}" stroke-width="7"/>
          <line x1="${x + 40}" y1="272" x2="${x + 58}" y2="294" stroke="${sil}" stroke-width="7"/>
          <line x1="${x}" y1="238" x2="${x}" y2="${168 + i * 14}" stroke="${sil}" stroke-width="4.4"/>`).join('');
      break;
    case 'lamproom':
      mid = `<circle cx="300" cy="196" r="104" fill="rgba(255,238,184,.13)"/>
        <circle cx="300" cy="196" r="74" fill="rgba(255,238,184,.16)"/>
        ${Array.from({ length: 8 }, (_, i) => {
          const a = (i / 8) * Math.PI * 2;
          return `<line x1="${300 + 40 * Math.cos(a)}" y1="${196 + 40 * Math.sin(a)}" x2="${300 + 108 * Math.cos(a)}" y2="${196 + 108 * Math.sin(a)}" stroke="rgba(255,238,184,.35)" stroke-width="5"/>`;
        }).join('')}
        <circle cx="300" cy="196" r="42" fill="#ffeeb8"/>
        <circle cx="300" cy="196" r="42" fill="none" stroke="#8a6d2f" stroke-width="6"/>
        ${[-26, 0, 26].map((dx) => `<line x1="${300 + dx}" y1="156" x2="${300 + dx}" y2="236" stroke="#8a6d2f" stroke-width="4"/>`).join('')}
        <path d="M258 196 h84 M300 154 v84" stroke="#8a6d2f" stroke-width="4"/>
        <rect x="252" y="238" width="96" height="16" rx="5" fill="${sil}"/>
        ${[60, 140, 460, 540].map((x) => `<rect x="${x - 26}" y="150" width="52" height="132" rx="8" fill="rgba(90,140,190,.16)" stroke="rgba(160,200,240,.3)" stroke-width="3"/>`).join('')}`;
      break;
    default:
      mid = `${boat(140, 256, 1.0, sil, '#dfe9f5')}${boat(360, 266, 0.75, sil, '#c9d8ea')}${boat(510, 252, 0.55, sil, '#e8eef7')}`;
  }
  return `
  <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="${skyA}"/><stop offset="1" stop-color="${skyB}"/>
  </linearGradient></defs>
  <rect width="600" height="460" fill="url(#sky)"/>
  <rect y="252" width="600" height="52" fill="${scene.sea}"/>
  ${waves(264, 12, '#bfe8ff')}
  <path d="M522 256 l24 0 l-5 44 l-14 0Z" fill="#ffeeb8" opacity=".22"/>
  ${mid}
  <rect y="304" width="600" height="156" fill="${scene.ground}"/>
  <rect y="304" width="600" height="6" fill="${scene.accent}" opacity=".5"/>
  ${[368, 420].map((y) => `<line x1="0" y1="${y}" x2="600" y2="${y}" stroke="rgba(0,0,0,.3)" stroke-width="3"/>`).join('')}
  <path d="M0 82 Q300 132 600 82" stroke="rgba(0,0,0,.5)" stroke-width="3" fill="none"/>
  ${[240, 290, 338].map((y) => `<rect x="14" y="${y + 24}" width="572" height="8" rx="4" fill="rgba(0,0,0,.36)"/><rect x="14" y="${y + 24}" width="572" height="3" rx="2" fill="${scene.accent}" opacity=".45"/>`).join('')}`;
}

export function drawItem(it) {
  const c = it.c, d = shade(c.startsWith('#') ? c : '#888888', 0.72), l = shade(c.startsWith('#') ? c : '#888888', 1.22);
  switch (it.kind) {
    case 'star': return `<path d="M0 -9 L2.6 -2.6 L9 -2.6 L4 1.6 L5.8 8 L0 4.4 L-5.8 8 L-4 1.6 L-9 -2.6 L-2.6 -2.6Z" fill="${c}"/>`;
    case 'gull': return `<path d="M-16 2 Q-8 -8 0 0 Q8 -8 16 2" stroke="#e8eef7" stroke-width="3.2" fill="none" stroke-linecap="round"/>`;
    case 'moon': return `<path d="M14 -20 A23 23 0 1 0 14 20 A18 18 0 1 1 14 -20Z" fill="${c}"/><circle cx="-8" cy="-6" r="3" fill="rgba(0,0,0,.12)"/>`;
    case 'lantern': return `<line x1="0" y1="-26" x2="0" y2="-15" stroke="${ink}" stroke-width="3"/><ellipse rx="16" ry="19" fill="${c}"/><ellipse rx="8" ry="19" fill="${l}" opacity=".65"/><rect x="-7" y="-21" width="14" height="6" rx="2" fill="#2c2118"/><rect x="-7" y="15" width="14" height="6" rx="2" fill="#2c2118"/><circle r="5" fill="#fff6d8" opacity=".9"/>`;
    case 'bulb': return `<line x1="0" y1="-24" x2="0" y2="-12" stroke="${ink}" stroke-width="3"/><circle cy="2" r="14" fill="${c}"/><circle cx="-5" cy="-3" r="5" fill="#fff" opacity=".75"/><rect x="-5" y="-16" width="10" height="7" rx="2" fill="#2c2118"/>`;
    case 'lamp': return `<line x1="0" y1="-26" x2="0" y2="-14" stroke="${ink}" stroke-width="3"/><path d="M-18 4 L0 -16 L18 4Z" fill="${d}"/><circle cy="9" r="9" fill="${c}"/><circle cy="9" r="15" fill="${c}" opacity=".25"/>`;
    case 'flag': return `<line x1="-14" y1="-24" x2="-14" y2="24" stroke="#e8e0cc" stroke-width="3"/><path d="M-14 -24 Q4 -30 20 -20 Q4 -12 -14 -16Z" fill="${c}"/><circle cx="2" cy="-20" r="3.4" fill="#fff" opacity=".85"/>`;
    case 'sign': {
      const w = Math.max(96, it.text.length * 12.4);
      return `<rect x="${-w / 2}" y="-21" width="${w}" height="42" rx="9" fill="${c}" stroke="${ink}" stroke-width="2.4"/><rect x="${-w / 2 + 5}" y="-16" width="${w - 10}" height="32" rx="6" fill="none" stroke="rgba(18,24,44,.35)" stroke-width="1.6"/><text text-anchor="middle" dy="6" font-family="Georgia,serif" font-weight="bold" font-size="${it.text.length > 15 ? 13.5 : 16.5}" fill="#16203a">${it.text}</text>`;
    }
    case 'crate': return `<rect x="-23" y="-16" width="46" height="36" rx="3" fill="#9a6a3f"/><rect x="-23" y="-16" width="46" height="36" rx="3" fill="none" stroke="${ink}" stroke-width="2.2"/><line x1="-23" y1="-4" x2="23" y2="-4" stroke="${ink}" stroke-width="2.4"/><line x1="-23" y1="8" x2="23" y2="8" stroke="${ink}" stroke-width="2.4"/><circle cx="0" cy="2" r="6" fill="${c}"/>`;
    case 'barrel': return `<path d="M-16 -20 h32 q5 20 0 40 h-32 q-5 -20 0 -40Z" fill="${c}"/><path d="M-17 -8 h34 M-17 8 h34" stroke="${d}" stroke-width="4.4"/><ellipse cy="-20" rx="16" ry="4.6" fill="${l}"/>`;
    case 'sack': return `<path d="M-7 -22 q7 -6 14 0 l4 8 q10 16 4 28 q-15 8 -30 0 q-6 -12 4 -28Z" fill="${c}"/><path d="M-11 -12 h22" stroke="${d}" stroke-width="4"/><circle cy="6" r="6" fill="#fff8e7" opacity=".85"/>`;
    case 'fish': return `<path d="M-26 0 Q-6 -17 16 -4 Q24 0 16 4 Q-6 17 -26 0Z" fill="${c}"/><path d="M16 -4 L30 -14 L27 0 L30 14 L16 4Z" fill="${d}"/><circle cx="-15" cy="-3" r="3.4" fill="#101c2c"/><path d="M-4 -11 q6 11 0 22" stroke="${ink}" stroke-width="2.2" fill="none"/>`;
    case 'crab': return `<ellipse rx="17" ry="12" fill="${c}"/><circle cx="-6" cy="-13" r="3.4" fill="${d}"/><circle cx="6" cy="-13" r="3.4" fill="${d}"/><path d="M-16 -4 q-14 -12 -8 -20 q10 2 12 12 M16 -4 q14 -12 8 -20 q-10 2 -12 12" fill="${c}"/>${[-1, 1].map((s) => `<path d="M${s * 15} 4 l${s * 13} 6 M${s * 14} 10 l${s * 12} 9" stroke="${d}" stroke-width="4" stroke-linecap="round"/>`).join('')}`;
    case 'shell': return `<path d="M0 16 L-20 -8 A23 23 0 0 1 20 -8Z" fill="${c}"/>${[-14, -7, 0, 7, 14].map((x) => `<line x1="0" y1="16" x2="${x}" y2="-13" stroke="${d}" stroke-width="2.6"/>`).join('')}<circle cy="16" r="4.4" fill="${d}"/>`;
    case 'anchor': return `<circle cy="-18" r="6.4" fill="none" stroke="${c}" stroke-width="4.6"/><line x1="0" y1="-12" x2="0" y2="20" stroke="${c}" stroke-width="5.4"/><line x1="-14" y1="-4" x2="14" y2="-4" stroke="${c}" stroke-width="4.6"/><path d="M-20 8 q2 16 20 14 q18 2 20 -14 l-8 3 M20 8 l-3 -9 M-20 8 l3 -9" stroke="${c}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
    case 'lifering': return `<circle r="20" fill="#f4f1de"/><circle r="20" fill="none" stroke="${ink}" stroke-width="2"/>${[45, 135, 225, 315].map((a) => `<path d="M${14 * Math.cos(a * Math.PI / 180)} ${14 * Math.sin(a * Math.PI / 180)} L${20 * Math.cos((a - 24) * Math.PI / 180)} ${20 * Math.sin((a - 24) * Math.PI / 180)} A20 20 0 0 1 ${20 * Math.cos((a + 24) * Math.PI / 180)} ${20 * Math.sin((a + 24) * Math.PI / 180)}Z" fill="${c}"/>`).join('')}<circle r="10.5" fill="rgba(18,40,66,.9)"/>`;
    case 'buoy': return `<path d="M-15 14 L0 -22 L15 14Z" fill="${c}"/><path d="M-9 0 h18 l4 10 h-26Z" fill="#f4f1de"/><rect x="-17" y="14" width="34" height="7" rx="3" fill="${d}"/><circle cy="-26" r="4.4" fill="#ffd166"/>`;
    case 'rope': return `<circle r="19" fill="none" stroke="${c}" stroke-width="7"/><circle r="10" fill="none" stroke="${d}" stroke-width="6"/><path d="M14 14 q14 8 20 2" stroke="${c}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
    case 'net': return `<path d="M-24 -18 h48 l-8 38 h-32Z" fill="rgba(210,225,235,.16)"/>${[-16, -8, 0, 8, 16].map((x) => `<line x1="${x}" y1="-18" x2="${x * 0.7}" y2="20" stroke="${c}" stroke-width="2.2"/>`).join('')}${[-8, 2, 12].map((y) => `<line x1="-22" y1="${y}" x2="22" y2="${y}" stroke="${c}" stroke-width="2.2"/>`).join('')}<circle cx="-14" cy="6" r="5" fill="${it.c2}"/>`;
    case 'bucket': return `<path d="M-17 -12 h34 l-5 34 h-24Z" fill="${c}"/><path d="M-15 -12 a15 13 0 0 1 30 0" stroke="${d}" stroke-width="4" fill="none"/><rect x="-16" y="-1" width="32" height="6" fill="${it.c2}"/>`;
    case 'basket': return `<path d="M-23 -4 h46 l-7 26 h-32Z" fill="#a9743f"/><path d="M-23 -4 h46 M-19 8 h38" stroke="${ink}" stroke-width="2.6"/><path d="M-14 -4 a14 15 0 0 1 28 0" stroke="#8a5a33" stroke-width="4.4" fill="none"/>${[[-11, -9], [2, -13], [13, -8]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8" fill="${c}"/>`).join('')}`;
    case 'fruit': return `<path d="M-24 6 Q0 30 24 6 L19 22 Q0 30 -19 22Z" fill="#8a5a33"/>${[[-13, -2], [0, -9], [13, -2], [-6, 5], [7, 5]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9.5" fill="${c}"/><circle cx="${x - 3}" cy="${y - 3}" r="3" fill="#fff" opacity=".5"/>`).join('')}<path d="M0 -18 q6 -8 13 -6 q-3 8 -13 6" fill="#2e9e5b"/>`;
    case 'jar': return `<rect x="-14" y="-18" width="28" height="40" rx="7" fill="${c}"/><rect x="-14" y="-4" width="28" height="13" fill="#fff8e7" opacity=".9"/><circle cx="0" cy="2" r="4.4" fill="${d}"/><rect x="-11" y="-25" width="22" height="8" rx="3" fill="${d}"/>`;
    case 'bottle': return `<path d="M-6 -26 h12 v10 q9 5 9 16 v16 q0 7 -7 7 h-16 q-7 0 -7 -7 v-16 q0 -11 9 -16Z" fill="${c}"/><rect x="-15" y="-2" width="30" height="15" fill="#fff8e7" opacity=".92"/><circle cx="0" cy="5" r="4.6" fill="${d}"/><rect x="-7" y="-31" width="14" height="6" rx="2" fill="${d}"/>`;
    case 'kettle': return `<path d="M-17 20 q-4 -30 17 -30 q21 0 17 30Z" fill="${c}"/><path d="M15 -4 l17 -12 l3 7 l-15 11Z" fill="${d}"/><path d="M-14 -8 q-14 4 -10 18" stroke="${d}" stroke-width="5" fill="none"/><rect x="-8" y="-19" width="16" height="7" rx="3" fill="${d}"/>`;
    case 'cup': return `<path d="M-13 -14 h26 l-4 34 h-18Z" fill="${c}"/><path d="M-13 -14 h26 l-1.4 11 h-23Z" fill="#fff8e7"/><line x1="6" y1="-26" x2="11" y2="-12" stroke="${it.c2}" stroke-width="4" stroke-linecap="round"/><circle cx="0" cy="6" r="5" fill="#fff" opacity=".8"/>`;
    case 'book': return `<rect x="-15" y="-22" width="30" height="44" rx="3" fill="${c}"/><rect x="-15" y="-22" width="7" height="44" fill="${d}"/><rect x="-3" y="-14" width="13" height="4" fill="#fff8e7"/><rect x="-3" y="-6" width="13" height="4" fill="#fff8e7" opacity=".7"/><circle cx="4" cy="9" r="5.4" fill="#fff8e7"/>`;
    case 'bag': return `<path d="M-17 -8 h34 l4 30 h-42Z" fill="${c}"/><path d="M-9 -8 a9 12 0 0 1 18 0" stroke="${d}" stroke-width="4.6" fill="none"/><rect x="-17" y="4" width="34" height="6" fill="${it.c2}"/>`;
    case 'clock': return `<circle r="21" fill="#fff8e7" stroke="${c}" stroke-width="6"/><line x1="0" y1="0" x2="0" y2="-13" stroke="#16203a" stroke-width="3.4" stroke-linecap="round"/><line x1="0" y1="0" x2="10" y2="5" stroke="#16203a" stroke-width="3.4" stroke-linecap="round"/><circle r="3" fill="#d90429"/>`;
    case 'plant': return `<path d="M-14 8 h28 l-5 18 h-18Z" fill="#b5651d"/><path d="M0 8 q-16 -22 -24 -20 q4 18 20 22 M0 8 q0 -28 8 -34 q8 16 -4 34 M0 8 q16 -20 24 -18 q-4 16 -20 20" fill="${c}"/>`;
    case 'tool': return `<path d="M-6 -24 a11 11 0 1 0 12 15 L24 10 a6 6 0 0 1 -9 9 L-3 1 a11 11 0 0 1 -3 -25Z" fill="${c}"/><circle cx="17" cy="12" r="3" fill="${ink}"/>`;
    case 'oar': return `<line x1="-18" y1="20" x2="12" y2="-14" stroke="#8a5a33" stroke-width="5.4" stroke-linecap="round"/><path d="M10 -12 q16 -12 20 -4 q-6 12 -20 10Z" fill="${c}"/><circle cx="-19" cy="21" r="4.6" fill="${d}"/>`;
    case 'telescope': return `<path d="M-24 10 L14 -16 l7 10 L-16 18Z" fill="${c}"/><rect x="12" y="-19" width="12" height="13" rx="3" transform="rotate(34 18 -12)" fill="${d}"/><path d="M-6 8 l-10 20 M2 4 l4 24" stroke="#5b4636" stroke-width="4.4" stroke-linecap="round"/>`;
    case 'map': return `<rect x="-24" y="-17" width="48" height="36" rx="3" fill="#f0e3c0"/><path d="M-24 2 q12 -14 24 -4 q12 9 24 -2" stroke="#4cc9f0" stroke-width="4" fill="none"/><path d="M-16 12 l7 -7 M-9 12 l-7 -7" stroke="#d90429" stroke-width="3.4"/><circle cx="14" cy="-9" r="5" fill="none" stroke="${c}" stroke-width="3"/>`;
    case 'cat': return `<ellipse cy="12" rx="19" ry="13" fill="${c}"/><circle cx="-13" cy="-4" r="12" fill="${c}"/><path d="M-22 -13 l-2 -10 l10 6 M-6 -15 l3 -10 l7 9" fill="${c}"/><circle cx="-17" cy="-5" r="2.2" fill="#101c2c"/><circle cx="-9" cy="-5" r="2.2" fill="#101c2c"/><path d="M17 14 q17 -3 13 -20" stroke="${c}" stroke-width="6" fill="none" stroke-linecap="round"/><rect x="-20" y="4" width="15" height="5" rx="2.4" fill="${it.c2}"/>`;
    case 'keeper': return `<circle cy="-30" r="11" fill="#f2c29b"/><path d="M-13 -36 h26 l-4 -9 h-18Z" fill="#16203a"/><rect x="-13" y="-37" width="26" height="4" fill="#ffd166"/><path d="M-13 -18 q13 -7 26 0 l4 30 h-34Z" fill="${c}"/><rect x="-13" y="-2" width="30" height="5" fill="#ffd166"/><rect x="-13" y="12" width="10" height="24" rx="4" fill="#22304d"/><rect x="3" y="12" width="10" height="24" rx="4" fill="#22304d"/><path d="M-15 -14 q-12 12 -8 26 M15 -14 q12 10 10 22" stroke="${d}" stroke-width="7" fill="none" stroke-linecap="round"/><g transform="translate(26 14) scale(.62)"><ellipse rx="13" ry="16" fill="#ffd166"/><rect x="-6" y="-19" width="12" height="5" rx="2" fill="#2c2118"/><circle r="4.4" fill="#fff6d8"/></g>`;
    case 'person': return `<circle cy="-30" r="11" fill="#f2c29b"/><path d="M-11 -33 a11 11 0 0 1 22 0 l0 -3 a11 8 0 0 0 -22 0Z" fill="#2b2118"/><path d="M-13 -18 q13 -7 26 0 l4 30 h-34Z" fill="${c}"/><rect x="-13" y="12" width="10" height="24" rx="4" fill="#31456b"/><rect x="3" y="12" width="10" height="24" rx="4" fill="#31456b"/><path d="M-15 -14 q-12 12 -8 26 M15 -14 q12 12 8 26" stroke="${d}" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="19" cy="14" r="6" fill="${it.c2}"/>`;
    default: return `<circle r="16" fill="${c}"/>`;
  }
}
