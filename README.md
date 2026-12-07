# The Lantern Keeper's Attic

[![make.fun](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000) [![Rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/jakwifiid78-png/point-click-game-dec7/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000) [![Reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/jakwifiid78-png/point-click-game-dec7/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)

An original point and click adventure for the [make.fun](https://make.fun/bounty/best-point-and-click-game-20261206-2000) best-point-and-click-game bounty. All art is painted in code on a canvas — no image files, no network requests, no build step.

## The game

Mira, keeper of the old attic lantern, must light it before night falls. The wick is dry, the chest is locked, and the moon is already up.

- **Painted scene:** a dusk attic with a round moon window, a bookshelf of grandmother's journals, a braided rug, and Marnie the ginger cat.
- **Five hotspots:** the brass lantern, the old chest, the bookshelf, the round window, and Marnie — each with its own dialogue, and Marnie remembers what you have already done.
- **Inventory:** Mira starts with a matchbox and a brass key; the moon oil joins later. Click an object, then click where to use it.
- **The puzzle:** unlock the chest with the brass key → take the moon oil → oil the dry wick → strike a match on the lantern. Light it the wrong way round and the match just dies — grandmother's journal says "oil first, then flame".
- **Win state:** the lantern blooms, fireflies drift in the warm light, and the attic glows again. Press R or click to play again.
- **Controls:** mouse to click hotspots and inventory; Tab cycles hotspots, Enter activates, keys 1–3 select inventory objects, Esc puts one away, R restarts after winning.

## Play it

Serve `game/` with any static server and open `game/index.html` in desktop Chrome. For example:

```sh
node serve.ts   # serves game/ on http://localhost:8080
```

## Layout

- `main.ts` — the hand-in program (Node 22): copies `game/` and `screenshots/` to `/output` and writes `/output/dossier.json` with `vendor/makefun-game.ts`.
- `game/` — the playable game: `index.html` plus `src/` modules (`main.js`, `scene.js`, `characters.js`, `hotspots.js`, `inventory.js`, `dialogue.js`, `puzzle.js`, `shots.js`, `sound.js`).
- `screenshots/` — three real renders of the game's own code, taken in headless Chromium: the opening, the chest unlocked, and the lantern lit.
- `vendor/makefun-game.ts` — the kit's dossier library, unchanged.

## Verify the hand-in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see `LICENSE`.
