// Sixteen painted harbours, one lying lamp. Each scene is data — a palette,
// a backdrop, two signs and the harbour clutter that fills its quay. The
// layout engine turns that data into ~54 placed objects per panel; nine of
// them carry a planted lie in the right-hand picture (144 lies in all).

export const SCENES = [
  { name: 'Mercusuar Tanjung', place: 'the lighthouse point, first watch', sky: ['#0d1b3e', '#274b73'], sea: '#123a5c', ground: '#233246', accent: '#ffd166', backdrop: 'lighthouse', sign: 'MERCUSUAR TANJUNG', signAlt: 'MERCUSUAR TANJUNC', sign2: 'JAGA MALAM · 1', sign2Alt: 'JAGA MALAM · 7', hang: 'lantern', props: ['crate', 'rope', 'bucket', 'lantern', 'barrel', 'lifering'], figure: 'keeper' },
  { name: 'Dermaga Ikan', place: 'fish quay before the auction bell', sky: ['#123a4d', '#c96f4a'], sea: '#17506b', ground: '#274b52', accent: '#ffe8b6', backdrop: 'masts', sign: 'PELELANGAN IKAN', signAlt: 'PELELANGAN IKAN!', sign2: 'TONGKOL 40RB', sign2Alt: 'TONGKOL 48RB', hang: 'flag', props: ['crate', 'fish', 'bucket', 'rope', 'basket', 'barrel'], figure: 'person' },
  { name: 'Galangan Kapal', place: 'the shipyard cranes at dusk', sky: ['#1c2340', '#5d4a72'], sea: '#1a3a55', ground: '#2b2f3a', accent: '#ffb703', backdrop: 'cranes', sign: 'GALANGAN KAPAL', signAlt: 'GALANGAN KAPAL.', sign2: 'DOK 3 · AWAS', sign2Alt: 'DOK 8 · AWAS', hang: 'bulb', props: ['barrel', 'rope', 'crate', 'anchor', 'bucket', 'tool'], figure: 'person' },
  { name: 'Pasar Apung', place: 'the floating market, lanterns lit', sky: ['#241a4d', '#7a3b5e'], sea: '#1d4460', ground: '#2e2a4a', accent: '#ffcf87', backdrop: 'marketboats', sign: 'PASAR APUNG', signAlt: 'PASAR APUNC', sign2: 'SOTO BANJAR', sign2Alt: 'SOTO BANJAR!', hang: 'lantern', props: ['basket', 'fruit', 'jar', 'kettle', 'cup', 'fish'], figure: 'person' },
  { name: 'Stasiun Feri', place: 'last ferry to the islands', sky: ['#16283f', '#2e4a63'], sea: '#14425e', ground: '#24313d', accent: '#ffd166', backdrop: 'ferry', sign: 'STASIUN FERI', signAlt: 'STASIUN FERRI', sign2: 'BERANGKAT 21.30', sign2Alt: 'BERANGKAT 21.38', hang: 'lamp', props: ['bag', 'crate', 'clock', 'bottle', 'book', 'lifering'], figure: 'person' },
  { name: 'Gudang Garam', place: 'salt warehouses by the flats', sky: ['#2a2a55', '#8a5a6d'], sea: '#1c4a63', ground: '#3a3a4a', accent: '#f4f1de', backdrop: 'saltpiles', sign: 'GUDANG GARAM', signAlt: 'GUDANG GARAMM', sign2: 'GARAM KROSOK', sign2Alt: 'GARAM KROSOK?', hang: 'flag', props: ['sack', 'barrel', 'crate', 'bucket', 'rope', 'jar'], figure: 'cat' },
  { name: 'Pelabuhan Kontainer', place: 'container stacks, sodium light', sky: ['#101c33', '#37415c'], sea: '#123a55', ground: '#232936', accent: '#ffd166', backdrop: 'containers', sign: 'TERMINAL PETI KEMAS', signAlt: 'TERMINAL PETI KEMAS!', sign2: 'BLOK C · 12', sign2Alt: 'BLOK C · 17', hang: 'bulb', props: ['crate', 'barrel', 'tool', 'rope', 'bucket', 'anchor'], figure: 'person' },
  { name: 'Kampung Nelayan', place: 'the fishing village, nets drying', sky: ['#173a5e', '#e07a5f'], sea: '#17506b', ground: '#4a3b2c', accent: '#ffe8b6', backdrop: 'stilthouses', sign: 'KAMPUNG NELAYAN', signAlt: 'KAMPUNG NELAYAM', sign2: 'IKAN ASIN 25RB', sign2Alt: 'IKAN ASIN 28RB', hang: 'flag', props: ['fish', 'net', 'basket', 'bucket', 'rope', 'crab'], figure: 'cat' },
  { name: 'Tambak Udang', place: 'shrimp ponds under a low moon', sky: ['#1d3a5f', '#7a4a7e'], sea: '#1a4a5e', ground: '#1f4034', accent: '#ffd93d', backdrop: 'ponds', sign: 'TAMBAK UDANG', signAlt: 'TAMBAK UDANC', sign2: 'PANEN · KOLAM 4', sign2Alt: 'PANEN · KOLAM 9', hang: 'lantern', props: ['bucket', 'net', 'basket', 'jar', 'plant', 'crab'], figure: 'person' },
  { name: 'Dermaga Kayu', place: 'the timber pier, log rafts moored', sky: ['#20242e', '#4a4238'], sea: '#1a3d52', ground: '#33291f', accent: '#f4d35e', backdrop: 'timber', sign: 'DERMAGA KAYU', signAlt: 'DERMAGA KAYU!', sign2: 'JATI · KELAS A', sign2Alt: 'JATI · KELAS B', hang: 'bulb', props: ['crate', 'rope', 'barrel', 'tool', 'sack', 'anchor'], figure: 'person' },
  { name: 'Pelelangan Malam', place: 'the night auction, torches up', sky: ['#141c33', '#59331f'], sea: '#14425e', ground: '#33241a', accent: '#ffcf87', backdrop: 'masts', sign: 'LELANG MALAM INI', signAlt: 'LELANG MALAM INII', sign2: 'UDANG WINDU', sign2Alt: 'UDANG WINDU?', hang: 'lantern', props: ['fish', 'crate', 'basket', 'bucket', 'crab', 'shell'], figure: 'person' },
  { name: 'Benteng Pesisir', place: 'the old coastal fort, guns asleep', sky: ['#1b2350', '#4a2a6d'], sea: '#123a5c', ground: '#2e2a3d', accent: '#ffb703', backdrop: 'fort', sign: 'BENTENG PESISIR', signAlt: 'BENTENG PESISIRR', sign2: 'SEJAK 1745', sign2Alt: 'SEJAK 1754', hang: 'flag', props: ['barrel', 'crate', 'anchor', 'rope', 'lantern', 'bottle'], figure: 'keeper' },
  { name: 'Stasiun Sinyal', place: 'the signal station, flags folded', sky: ['#16283f', '#3d5a73'], sea: '#17506b', ground: '#24313d', accent: '#ffe8b6', backdrop: 'signaltower', sign: 'STASIUN SINYAL', signAlt: 'STASIUN SINYALL', sign2: 'KODE · BENDERA', sign2Alt: 'KODE · BENDERA!', hang: 'flag', props: ['book', 'clock', 'telescope', 'map', 'cup', 'lantern'], figure: 'keeper' },
  { name: 'Kampung Panggung', place: 'stilt village over black water', sky: ['#101736', '#3d2b63'], sea: '#10283f', ground: '#1d2138', accent: '#ffcf87', backdrop: 'stilthouses', sign: 'KAMPUNG PANGGUNG', signAlt: 'KAMPUNG PANGGUNC', sign2: 'JEMBATAN KAYU', sign2Alt: 'JEMBATAN KAYU.', hang: 'lantern', props: ['basket', 'jar', 'plant', 'bucket', 'fish', 'cat'], figure: 'cat' },
  { name: 'Galangan Perahu', place: 'boat yard, hulls on trestles', sky: ['#241a3f', '#6d4a3a'], sea: '#1a3a55', ground: '#2b241e', accent: '#ffd166', backdrop: 'boatyard', sign: 'GALANGAN PERAHU', signAlt: 'GALANGAN PERAHUU', sign2: 'CAT · ANTIFOULING', sign2Alt: 'CAT · ANTIFOULINC', hang: 'bulb', props: ['tool', 'bucket', 'rope', 'oar', 'crate', 'barrel'], figure: 'person' },
  { name: 'Ruang Lampu', place: 'inside the lamp room — the last watch', sky: ['#0a1230', '#1d3461'], sea: '#0d2c47', ground: '#1a2440', accent: '#ffeeb8', backdrop: 'lamproom', sign: 'RUANG LAMPU', signAlt: 'RUANG LAMPU!', sign2: 'PUTARAN · 4 DETIK', sign2Alt: 'PUTARAN · 9 DETIK', hang: 'lamp', props: ['book', 'clock', 'telescope', 'map', 'kettle', 'lantern'], figure: 'keeper' },
];

const PALETTE = ['#ef476f', '#ffd166', '#06d6a0', '#4cc9f0', '#f78c6b', '#b388eb', '#90e0a8', '#ff9e6d'];
const CLOSE = { '#ef476f': '#e75480', '#ffd166': '#f4c95d', '#06d6a0': '#2ec4a6', '#4cc9f0': '#63b3ed', '#f78c6b': '#e8836b', '#b388eb': '#a78bfa', '#90e0a8': '#7fd08c', '#ff9e6d': '#f59e6c' };

export function mulberry(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Lay out one harbour's objects. Positions are fixed per scene (so the two
// panels match exactly); the seed only chooses colours and which nine
// objects lie. Every object knows how it can lie: vanish, change colour or
// shade, shift, grow, flip, or — for signs — change its words.
export function buildItems(scene, sceneIndex, seed) {
  const rng = mulberry(seed * 7919 + sceneIndex * 104729 + 13);
  const items = [];
  let id = 0;
  const add = (kind, x, y, s, opts = {}) => {
    const c = opts.c || PALETTE[Math.floor(rng() * PALETTE.length)];
    items.push({ id: id++, kind, x, y, s, c, c2: PALETTE[Math.floor(rng() * PALETTE.length)], text: opts.text || '', altText: opts.altText || '', flip: !!opts.flip, diffable: opts.diffable !== false });
  };

  // sky filler: stars and gulls, never a lie (too small to be fair)
  for (let i = 0; i < 10; i++) add(i % 3 === 2 ? 'gull' : 'star', 26 + rng() * 548, 16 + rng() * 64, 0.5 + rng() * 0.7, { c: '#fff3c4', diffable: false });
  add('moon', 534, 50, 1.1, { c: '#ffeeb8' });

  // harbour string-lights on a sagging wire: eight hanging objects
  for (let i = 0; i < 8; i++) {
    const x = 44 + i * 73;
    const y = 92 + Math.sin((i / 7) * Math.PI) * 24;
    add(scene.hang, x, y, 0.95, {});
  }

  // the two signs — word lies live here
  add('sign', 300, 158, 1.22, { c: scene.accent, text: scene.sign, altText: scene.signAlt });
  add('sign', 108, 208, 0.64, { c: '#f4f1de', text: scene.sign2, altText: scene.sign2Alt });

  // three quay rows of harbour clutter (the meat of the hunt)
  const rows = [240, 290, 338];
  rows.forEach((y, r) => {
    for (let i = 0; i < 7; i++) {
      const kind = scene.props[(i + r * 2 + sceneIndex) % scene.props.length];
      add(kind, 50 + i * 84 + (r % 2 ? 20 : 0), y, 0.88, {});
    }
  });

  // figures standing watch on the quay
  const figX = [72, 196, 318, 440, 536];
  figX.forEach((x, i) => {
    const kind = i % 2 ? 'person' : scene.figure;
    add(kind, x, 398, kind === 'cat' ? 0.78 : 1.0, { flip: i % 2 === 1 });
  });

  // foreground clutter along the water's edge
  const fg = ['crate', 'buoy', 'bucket', 'rope', 'barrel', 'plant', 'crate'];
  fg.forEach((kind, i) => add(kind, 42 + i * 86, 440, 0.82, {}));

  return items;
}

// Choose nine lies, spread across the panel so they never cluster, with
// subtler mutations as the night watch goes on.
export function plantLies(items, sceneIndex, seed) {
  const rng = mulberry(seed * 31 + sceneIndex * 997 + 7);
  const pool = items.filter((it) => it.diffable);
  const buckets = [[], [], [], [], [], [], [], [], []];
  pool.forEach((it) => buckets[Math.min(8, Math.floor(it.x / 67))].push(it));
  const chosen = [];
  for (const bucket of buckets) {
    const shuffled = bucket.sort(() => rng() - 0.5);
    // prefer a mix of heights: take the first, but skip a second sign
    let pick = shuffled.find((it) => !(it.kind === 'sign' && chosen.some((c) => c.kind === 'sign')));
    if (!pick) pick = shuffled[0];
    if (pick) chosen.push(pick);
  }
  // top up if a bucket was empty
  const rest = pool.filter((it) => !chosen.includes(it)).sort(() => rng() - 0.5);
  while (chosen.length < 9 && rest.length) chosen.push(rest.pop());
  // every harbour lies in words once: swap a pick for a sign if none chosen
  if (!chosen.some((it) => it.kind === 'sign')) {
    const signs = pool.filter((it) => it.kind === 'sign');
    if (signs.length) chosen[chosen.length - 1] = signs[Math.floor(rng() * signs.length)];
  }

  const subtle = sceneIndex >= 11;
  const mid = sceneIndex >= 5;
  const kinds = subtle
    ? ['shift', 'grow', 'shade', 'flip', 'text', 'shift', 'shade', 'grow', 'flip']
    : mid
      ? ['recolor', 'shift', 'vanish', 'grow', 'text', 'flip', 'recolor', 'shift', 'shade']
      : ['vanish', 'recolor', 'grow', 'text', 'shift', 'recolor', 'vanish', 'flip', 'grow'];

  return chosen.slice(0, 9).map((item, i) => {
    let lie = kinds[i % kinds.length];
    if (item.kind === 'sign') lie = 'text';
    else if (lie === 'text') lie = 'recolor';
    if (lie === 'flip' && !['person', 'keeper', 'cat', 'flag', 'fish', 'crab', 'oar', 'telescope'].includes(item.kind)) lie = 'shift';
    const mag = subtle ? 0.55 : mid ? 0.8 : 1.15;
    return {
      itemId: item.id,
      lie,
      dx: Math.round(20 * mag) * (rng() > 0.5 ? 1 : -1),
      dy: Math.round(13 * mag) * (rng() > 0.5 ? 1 : -1),
      scale: 1 + 0.34 * mag * (rng() > 0.45 ? 1 : -0.55),
      altColor: subtle ? (CLOSE[item.c] || '#e75480') : PALETTE[(PALETTE.indexOf(item.c) + 3) % PALETTE.length],
      found: false,
    };
  });
}

export const TOTAL_SCENES = SCENES.length;
export const LIES_PER_SCENE = 9;
export const TOTAL_LIES = TOTAL_SCENES * LIES_PER_SCENE;
