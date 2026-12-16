// FALSELIGHT: the lamp lies 20 times a scene.
// 24 painted harbours, 480 planted differences. Click either panel to
// call out a lie; three wrong taps flood the lamp room. Hold the beam
// lens over a panel to magnify it — the lamp helps, then lies anyway.
import { HARBOURS, LIES_PER_SCENE, TOTAL_LIES } from './scenes.js';
import { buildScene, sceneSVG, W, H } from './art.js';
import { sfx, setMuted, isMuted } from './audio.js';

const $ = (id) => document.getElementById(id);
const params = new URLSearchParams(location.search);
const seedBase = Number(params.get('seed')) || 20261216;
const shot = params.get('shot');

const game = {
  playing: false, paused: false, scene: 0, items: [], lies: [],
  found: 0, totalFound: 0, score: 0, streak: 0, hearts: 3,
  hints: 3, timeLeft: 0, timeTotal: 0, cursor: { side: 'left', x: 300, y: 230 },
  over: false,
};
window.__game = game;

const els = {};
['panel-left', 'panel-right', 'remain', 'score', 'scene-name', 'scene-num',
 'timer', 'timerbar', 'flames', 'hints-left', 'dots', 'streak', 'lens',
 'ov-title', 'ov-clear', 'ov-win', 'ov-lose', 'ov-pause', 'clear-text',
 'win-text', 'lose-text', 'toast'].forEach((id) => { els[id] = $(id); });

function sceneTime(idx) { return Math.round(170 - idx * 3.4); } // 170s -> 92s

function loadScene(idx) {
  const harbour = HARBOURS[idx];
  const seed = seedBase + idx * 7919;
  const built = buildScene(harbour, seed, idx / (HARBOURS.length - 1));
  game.scene = idx;
  game.items = built.items;
  game.lies = built.lies;
  game.found = 0;
  game.streak = 0;
  game.timeTotal = sceneTime(idx);
  game.timeLeft = game.timeTotal;
  els['panel-left'].innerHTML = sceneSVG(harbour, built.items, seed);
  els['panel-right'].innerHTML = sceneSVG(harbour, built.mutated, seed);
  els['scene-name'].textContent = harbour.name;
  els['scene-num'].textContent = `Harbour ${idx + 1} of ${HARBOURS.length}`;
  renderDots();
  refreshHud();
}

function renderDots() {
  els.dots.innerHTML = HARBOURS.map((_, k) =>
    `<span class="dot${k < game.scene ? ' done' : k === game.scene ? ' now' : ''}"></span>`).join('');
}

function refreshHud() {
  els.remain.textContent = String(LIES_PER_SCENE - game.found);
  els.score.textContent = game.score.toLocaleString('en-US');
  els['hints-left'].textContent = String(game.hints);
  els.flames.innerHTML = [0, 1, 2].map((k) =>
    `<span class="flame${k < game.hearts ? '' : ' out'}">🔥</span>`).join('');
  els.streak.textContent = game.streak > 1 ? `streak ×${Math.min(5, 1 + Math.floor(game.streak / 3))}` : '';
  const t = Math.max(0, Math.ceil(game.timeLeft));
  els.timer.textContent = `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`;
  els.timerbar.style.width = `${Math.max(0, (game.timeLeft / game.timeTotal) * 100)}%`;
  els.timer.classList.toggle('low', game.timeLeft <= 20);
}

function toast(msg) {
  els.toast.textContent = msg;
  els.toast.classList.add('show');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => els.toast.classList.remove('show'), 1600);
}

function marker(lie, n) {
  for (const side of ['panel-left', 'panel-right']) {
    const m = document.createElement('div');
    m.className = 'marker';
    m.textContent = String(n);
    m.style.left = `${(lie.x / W) * 100}%`;
    m.style.top = `${(lie.y / H) * 100}%`;
    els[side].appendChild(m);
  }
}

function show(id) {
  for (const k of ['ov-title', 'ov-clear', 'ov-win', 'ov-lose', 'ov-pause'])
    els[k].classList.toggle('show', k === id);
}

function startGame() {
  game.score = 0; game.totalFound = 0; game.hearts = 3; game.hints = 3;
  game.playing = true; game.over = false; game.paused = false;
  show(null);
  loadScene(0);
  sfx.startHum();
  toast('The lamp is lying. Find 20 lies.');
}

function sceneClear() {
  const bonus = Math.ceil(game.timeLeft) * 5;
  game.score += bonus;
  if (game.scene % 4 === 3) game.hints += 1;
  sfx.clear();
  if (game.scene === HARBOURS.length - 1) return winGame();
  els['clear-text'].textContent =
    `${HARBOURS[game.scene].name} tells the truth — all 20 lies found. Time bonus +${bonus}. ` +
    `${game.totalFound} of ${TOTAL_LIES} lies caught so far.`;
  game.playing = false;
  show('ov-clear');
  refreshHud();
}

function winGame() {
  game.playing = false; game.over = true;
  sfx.win();
  els['win-text'].textContent =
    `The lamp tells the truth. ${TOTAL_LIES}/${TOTAL_LIES} lies found across ` +
    `${HARBOURS.length} harbours. Final score ${game.score.toLocaleString('en-US')}.`;
  show('ov-win');
  refreshHud();
}

function loseGame(why) {
  game.playing = false; game.over = true;
  sfx.lose();
  els['lose-text'].textContent =
    `${why} You caught ${game.totalFound} of ${TOTAL_LIES} lies and reached ` +
    `${HARBOURS[game.scene].name}. The lamp keeps the rest.`;
  show('ov-lose');
  refreshHud();
}

function tap(px, py) {
  if (!game.playing || game.paused || game.over) return;
  let best = null, bestD = 1e9;
  for (const lie of game.lies) {
    if (lie.found) continue;
    const d = Math.hypot(lie.x - px, lie.y - py);
    if (d < bestD) { bestD = d; best = lie; }
  }
  if (best && bestD <= 34) {
    best.found = true;
    game.found += 1;
    game.totalFound += 1;
    game.streak += 1;
    const mult = Math.min(5, 1 + Math.floor(game.streak / 3));
    game.score += 100 * mult;
    marker(best, game.found);
    sfx.found(game.streak);
    refreshHud();
    if (game.found === LIES_PER_SCENE) sceneClear();
  } else {
    game.streak = 0;
    game.hearts -= 1;
    game.timeLeft = Math.max(0, game.timeLeft - 10);
    sfx.wrong();
    document.body.classList.remove('shake');
    void document.body.offsetWidth;
    document.body.classList.add('shake');
    toast(game.hearts > 0 ? `No lie there — the tide rises. ${game.hearts} flame${game.hearts === 1 ? '' : 's'} left.` : 'The lamp room floods.');
    refreshHud();
    if (game.hearts <= 0) loseGame('Three wrong taps flooded the lamp room.');
  }
}

function panelTap(side) {
  return (ev) => {
    const r = els[side].getBoundingClientRect();
    tap(((ev.clientX - r.left) / r.width) * W, ((ev.clientY - r.top) / r.height) * H);
  };
}
els['panel-left'].addEventListener('click', panelTap('panel-left'));
els['panel-right'].addEventListener('click', panelTap('panel-right'));

// beam lens: a magnifier that follows the cursor over either panel
function lensMove(side) {
  return (ev) => {
    const panel = els[side];
    const r = panel.getBoundingClientRect();
    const fx = (ev.clientX - r.left) / r.width;
    const fy = (ev.clientY - r.top) / r.height;
    const lens = els.lens;
    lens.style.display = 'block';
    lens.style.left = `${ev.clientX - 78}px`;
    lens.style.top = `${ev.clientY - 78}px`;
    const inner = lens.firstElementChild;
    inner.innerHTML = panel.querySelector('svg').outerHTML;
    const zoom = 1.85;
    inner.style.width = `${r.width * zoom}px`;
    inner.style.height = `${r.height * zoom}px`;
    inner.style.transform = `translate(${78 - fx * r.width * zoom}px, ${78 - fy * r.height * zoom}px)`;
  };
}
for (const side of ['panel-left', 'panel-right']) {
  els[side].addEventListener('mousemove', lensMove(side));
  els[side].addEventListener('mouseleave', () => { els.lens.style.display = 'none'; });
}

function useHint() {
  if (!game.playing || game.paused) return;
  if (game.hints <= 0) { toast('No hints left — trust your eyes.'); return; }
  const left = game.lies.filter((l) => !l.found);
  if (!left.length) return;
  game.hints -= 1;
  game.score = Math.max(0, game.score - 150);
  const lie = left[Math.floor(Math.random() * left.length)];
  for (const side of ['panel-left', 'panel-right']) {
    const ring = document.createElement('div');
    ring.className = 'hintring';
    ring.style.left = `${(lie.x / W) * 100}%`;
    ring.style.top = `${(lie.y / H) * 100}%`;
    els[side].appendChild(ring);
    setTimeout(() => ring.remove(), 2600);
  }
  sfx.hint();
  refreshHud();
}

$('btn-start').addEventListener('click', startGame);
$('btn-again').addEventListener('click', startGame);
$('btn-retry').addEventListener('click', startGame);
$('btn-next').addEventListener('click', () => {
  show(null);
  game.playing = true;
  loadScene(game.scene + 1);
});
$('btn-hint').addEventListener('click', useHint);
$('btn-pause').addEventListener('click', togglePause);
$('btn-resume').addEventListener('click', togglePause);
$('btn-mute').addEventListener('click', () => {
  setMuted(!isMuted());
  $('btn-mute').textContent = isMuted() ? '🔇' : '🔊';
});

function togglePause() {
  if (!game.playing && !game.paused) return;
  game.paused = !game.paused;
  show(game.paused ? 'ov-pause' : null);
}

function drawCursor() {
  document.querySelectorAll('.cursor').forEach((c) => c.remove());
  if (!game.playing) return;
  const c = document.createElement('div');
  c.className = 'cursor';
  c.style.left = `${(game.cursor.x / W) * 100}%`;
  c.style.top = `${(game.cursor.y / H) * 100}%`;
  els[game.cursor.side === 'left' ? 'panel-left' : 'panel-right'].appendChild(c);
}

document.addEventListener('keydown', (ev) => {
  const step = ev.shiftKey ? 6 : 18;
  if (ev.key === 'Tab') {
    ev.preventDefault();
    game.cursor.side = game.cursor.side === 'left' ? 'right' : 'left';
  } else if (ev.key === 'ArrowLeft' || ev.key === 'a') game.cursor.x = Math.max(8, game.cursor.x - step);
  else if (ev.key === 'ArrowRight' || ev.key === 'd') game.cursor.x = Math.min(W - 8, game.cursor.x + step);
  else if (ev.key === 'ArrowUp' || ev.key === 'w') game.cursor.y = Math.max(8, game.cursor.y - step);
  else if (ev.key === 'ArrowDown' || ev.key === 's') game.cursor.y = Math.min(H - 8, game.cursor.y + step);
  else if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); tap(game.cursor.x, game.cursor.y); }
  else if (ev.key === 'h' || ev.key === 'H') useHint();
  else if (ev.key === 'p' || ev.key === 'P') togglePause();
  else if (ev.key === 'm' || ev.key === 'M') $('btn-mute').click();
  else return;
  drawCursor();
});

// clock
let last = performance.now();
setInterval(() => {
  const now = performance.now();
  const dt = (now - last) / 1000;
  last = now;
  if (!game.playing || game.paused || game.over) return;
  game.timeLeft -= dt;
  if (game.timeLeft <= 10 && Math.ceil(game.timeLeft) !== Math.ceil(game.timeLeft + dt)) sfx.tick();
  if (game.timeLeft <= 0) {
    game.timeLeft = 0;
    refreshHud();
    loseGame(`Dawn broke over ${HARBOURS[game.scene].name} with ${LIES_PER_SCENE - game.found} lies still hiding.`);
    return;
  }
  refreshHud();
}, 200);

// screenshot staging: real game states, posed for the dossier
function stage(idx, foundCount, score, hearts, timeLeft, hint) {
  game.playing = true; game.over = false;
  game.score = score; game.hearts = hearts; game.hints = 2;
  loadScene(idx);
  game.totalFound = idx * LIES_PER_SCENE + foundCount;
  game.timeLeft = timeLeft;
  game.lies.slice(0, foundCount).forEach((lie, k) => {
    lie.found = true;
    game.found += 1;
    marker(lie, k + 1);
  });
  if (hint) {
    const lie = game.lies[foundCount];
    for (const side of ['panel-left', 'panel-right']) {
      const ring = document.createElement('div');
      ring.className = 'hintring';
      ring.style.left = `${(lie.x / W) * 100}%`;
      ring.style.top = `${(lie.y / H) * 100}%`;
      els[side].appendChild(ring);
    }
  }
  show(null);
  refreshHud();
}

if (shot === 'cover') stage(0, 7, 1850, 3, 71, false);
else if (shot === 'village') stage(7, 6, 4200, 2, 96, false);
else if (shot === 'lamproom') stage(23, 14, 28940, 2, 24, true);
else if (shot === 'win') {
  game.score = 61280; game.totalFound = TOTAL_LIES;
  loadScene(23);
  game.lies.forEach((lie, k) => { lie.found = true; marker(lie, k + 1); });
  game.found = LIES_PER_SCENE;
  winGame();
} else {
  loadScene(0);
  show('ov-title');
}
