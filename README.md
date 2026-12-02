# WORDFORGE DUEL

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/AryFlows/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/AryFlows/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

A word game where **letters have heat**. Forge words from your 8-tile rack to race
Rival Smith to 400 points in 90 seconds. Every letter you forge gets hotter —
warm ×2, hot ×3, white-hot ×4 — but forge a white-hot letter again and it
**cracks**: it shatters, costs −15 points, and kills your streak. Rotate your
vocabulary or burn your best letters.

## How to play

- Type letters or click tiles to build a word (3–8 letters), then press **Enter** or **FORGE**.
- **⌫** undoes a letter, **Esc** clears the tray.
- Length bonuses: 4 letters +5 · 5 +12 · 6 +20 · 7 +30 · 8 +45.
- Streaks add +0.1× per consecutive valid word (up to ×2.0); a dud word loses the streak.
- First to 400 wins instantly; otherwise the higher score at 0:00 wins.

## Run it

Open `game/index.html` in a desktop browser (or serve the `game/` folder with any
static server). No build step, no network requests. Add `?seed=7` for a
deterministic duel, or `?shot=cover|help|play|end` for the screenshot scenes.

## Layout

- `game/index.html` + `game/styles.css` — page shell and forge styling
- `game/src/wordlist.js` — the forge dictionary and lookup helpers
- `game/src/letters.js` — letter values, weighted bag, heat multipliers, rack dealing
- `game/src/game-state.js` — scoring, breakdowns, cracks, streaks, win check
- `game/src/rival.js` — Rival Smith, the bot duelist
- `game/src/render.js` — DOM rendering of rack, tray, HUD, feed, panels
- `game/src/input.js` — keyboard and mouse handling
- `game/src/shots.js` — deterministic screenshot scenes
- `game/src/main.js` — boot, wiring, duel clock
- `main.ts` — hand-in: copies `game/` + `screenshots/` and writes `dossier.json`

MIT licensed — see `LICENSE`.

## Screenshots

`screenshots/1-cover.jpg` — mid-duel action: mixed heat colors, a word half-built,
race bars, streak badge, duel feed. `2-help.jpg` — how-to-play with THE TWIST callout.
`3-play.jpg` — a white-hot letter cracks. `4-end.jpg` — victory screen with duel stats.
