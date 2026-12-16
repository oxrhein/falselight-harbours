# falselight-harbours

[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/oxrhein/falselight-harbours/rank.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/oxrhein/falselight-harbours/reward.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400)

**FALSELIGHT: the lamp lies 9 times a scene — 16 painted harbours, 144 planted differences, 3 wrong taps floods the lamp room**

A spot-the-difference game across sixteen painted harbours: Mercusuar Tanjung, Dermaga Ikan,
Galangan Kapal, Pasar Apung, Stasiun Feri, Gudang Garam, Pelabuhan Kontainer, Kampung
Nelayan, Tambak Udang, Dermaga Kayu, Pelelangan Malam, Benteng Pesisir, Stasiun Sinyal,
Kampung Panggung, Galangan Perahu and the Ruang Lampu itself. Each harbour is a pair of
near-identical SVG pictures — the harbour on the left, the falselight on the right — with
~54 objects per panel hiding exactly nine planted differences: buoys vanish, crates change
colour or shade, keepers flip, anchors shift or grow, and one sign per harbour quietly
re-spells itself. Later harbours lie more subtly. Click a difference on either picture; a
wrong tap costs 10 seconds and drowns one of three lamp flames. Fast finds chain a ×2…×5
streak multiplier, hints ring the neighbourhood (never the answer), time left converts to
bonus points, and a shareable seed replays the same 144 lies for a friend. Mouse and
keyboard (arrows/WASD + Tab + Enter, H hint, P pause, M mute), WebAudio harbour bells and
foghorn, fully offline, no external assets.

## Run it

```sh
node serve.ts        # then open http://localhost:8080
# or just open game/index.html in a desktop browser
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # build the dossier
```
