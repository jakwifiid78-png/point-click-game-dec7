// Screenshot states: ?shot=start|chest|lit drives the game into a fixed,
// fully-rendered state so screenshots are deterministic renders of the
// game's own code (the same states a player reaches by playing).
//   start — the opening: lantern dark, chest locked, two items carried.
//   chest — the chest unlocked with the key, moon oil just taken.
//   lit   — the win: lantern lit, fireflies out, attic glowing.

import { addItem } from './puzzle.js';
import { setDialogue } from './dialogue.js';

export function applyShot(state, shot) {
  if (!shot || shot === 'start') {
    setDialogue(state, 'Mira', 'Another night, another dark attic. The lantern is cold — and the moon is already up.');
    return;
  }
  if (shot === 'chest') {
    state.chestOpen = true;
    state.hasOil = true;
    addItem(state, 'oil');
    setDialogue(state, 'Mira', 'The brass key turns with a soft click! Inside, under Grandmother’s quilts: a bottle of moon oil. You take it.');
    return;
  }
  if (shot === 'lit') {
    state.chestOpen = true;
    state.hasOil = true;
    state.lanternOiled = true;
    state.lanternLit = true;
    state.won = true;
    addItem(state, 'oil');
    // Fixed firefly positions so the render is stable shot to shot.
    state.fireflies = Array.from({ length: 14 }, (_, i) => ({
      x: 520 + ((i * 53) % 280),
      y: 210 + ((i * 37) % 200),
      r: 2 + (i % 3),
      phase: i * 0.9,
      speed: 0.5 + (i % 4) * 0.2,
    }));
    setDialogue(state, 'Mira', 'The wick catches! Light blooms like a little sun — the attic glows again!');
  }
}
