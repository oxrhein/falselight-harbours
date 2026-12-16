# FALSELIGHT: the lamp lies 20 times a scene — 24 painted harbours, 480 planted differences, 3 wrong taps floods the lamp room

[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/oxrhein/falselight-harbours/rank.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/oxrhein/falselight-harbours/reward.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400)

A spot-the-difference game about a harbour lamp that learned to lie.

- **24 painted harbours**, from Mercusuar Tanjung to the Ruang Lampu itself,
  each procedurally painted in SVG at dusk: gulls, stalls, signboards,
  fishing boats, buoys, crates and coils of rope — about 84 objects a scene.
- **480 planted differences**: exactly **20 lies per harbour**, two in every
  slice of the picture so they never cluster. Things vanish, change colour,
  shift, grow, flip, rotate, swap their paint — and twice a scene a sign
  quietly changes its words or its price.
- **The beam lens**: hover either panel and the lamp's beam magnifies the
  paintwork under your cursor. It helps. It also lies.
- **Pressure**: a dawn timer per harbour (170s shrinking to 92s), three
  flames, wrong taps cost a flame and 10 seconds, streaks multiply score
  ×2–×5, hints ring a hiding lie for 150 points.
- Keyboard play (arrows/WASD, Tab switches panel, Enter taps, H/P/M),
  synthesized WebAudio (bell, splash, lamp hum), shareable seeds via
  `?seed=`, fully offline static files under `game/`.

Run `node serve.ts` and open http://127.0.0.1:8080/ to play.
`main.ts` hands the game in: it copies `game/` and `screenshots/` to the
output directory and writes the kit dossier.

## Layout

- `game/index.html` — page, HUD, overlays
- `game/src/scenes.js` — the 24 harbours and their signboards
- `game/src/art.js` — procedural SVG painters, scene builder, lie planter
- `game/src/main.js` — game logic, beam lens, keyboard, screenshot staging
- `game/src/audio.js` — synthesized sound, no assets
- `screenshots/` — real renders of the game in a browser
- `vendor/makefun-game.ts` — the kit's dossier library, unchanged
