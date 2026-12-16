# Pasar Malam Kembar — The Twin Night Market

A spot-the-difference game in the browser: two near-identical pictures sit
side by side, and seven differences hide between them. Find them all before
the timer runs out.

Three hand-drawn procedural-canvas scenes, each with its own seven
differences:

1. **Pasar Malam** — a twin night market of striped stalls, paper lanterns,
   a ferris wheel, balloons, and a cat guarding the menu board.
2. **Dapur Kue Pagi** — a morning cake kitchen with a wall clock, jam jars,
   cupcakes, and a teapot whose steam may or may not form a heart.
3. **Taman Observatorium** — an observatory garden under Saturn, a comet,
   a constellation, and an owl that may be asleep.

## How to play

- Click either picture (Gambar A or Gambar B) to mark a difference.
  Found differences get a green ring and check badge on both panels, and
  the HUD counter ("Sisa 4 dari 7") counts down what remains.
- A wrong click costs 5 seconds and shakes the panels.
- You have 3 minutes per scene and 3 hints; a hint pulses a yellow ring
  around one remaining difference (costs 50 points).
- Keyboard: arrow keys / WASD move the crosshair (it hops between the twin
  panels), Enter or Space marks, H hint, P pause, R restart, N next level,
  M mute. Sound effects are synthesised with WebAudio — no audio files.
- Finish a scene for a time bonus and up to three stars; finish all three
  for the final summary.

## Running it

The game is static files under `game/` with no build step and no network
requests. Serve that folder with any static HTTP server and open
`index.html` in a desktop browser, or open the file directly.

`main.ts` (Node 22, standard library only) hands the entry in: it copies
`game/` and `screenshots/` to `/output` (or `MAKEFUN_OUTPUT_DIR`) and writes
`dossier.json` with the vendored make.fun library in `vendor/`.

Screenshots in `screenshots/` are real renders of the game in headless
Chrome, posed deterministically with `?shot=1` … `?shot=4` (see
`shots.json`).

[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/maelaozera/spot-the-difference-twin-night-market/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/maelaozera/spot-the-difference-twin-night-market/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
