// Hotspots: the five clickable things in the attic. Each one answers a click
// (or a use of a selected inventory item) with a dialogue line, a sound and,
// where the puzzle says so, a change of state. The cat is the NPC who
// remembers what Mira has already done.

import { addItem } from './puzzle.js';

function lanternUse(state, item) {
  if (state.lanternLit) {
    return { speaker: 'Mira', line: 'Warm light spills across the attic. The moths are dancing in it already.', sound: 'chime' };
  }
  if (item === 'matchbox') {
    if (!state.lanternOiled) {
      return { speaker: 'Mira', line: 'The match flares… and dies. The dry wick will not catch. It needs oil first.', sound: 'thunk' };
    }
    state.lanternLit = true;
    state.won = true;
    spawnFireflies(state);
    return { speaker: 'Mira', line: 'The wick catches! Light blooms like a little sun — the attic glows again!', sound: 'chime', usedItem: true };
  }
  if (item === 'oil') {
    if (state.lanternOiled) {
      return { speaker: 'Mira', line: 'The wick is already oiled and waiting for a flame.' };
    }
    state.lanternOiled = true;
    return { speaker: 'Mira', line: 'You tip the moon oil onto the wick. It drinks it in, pale and sweet-smelling. Now — a match.', sound: 'chime', usedItem: true };
  }
  if (item === 'key') {
    return { speaker: 'Mira', line: 'The key does not fit the lantern. It fits the chest — I am sure of it.' };
  }
  if (!state.lanternOiled) {
    return { speaker: 'Mira', line: 'The lantern is cold and dark. The wick is dry as old paper — it needs lamp oil first.' };
  }
  return { speaker: 'Mira', line: 'The wick is oiled and ready. A match would wake it now.' };
}

function chestUse(state, item) {
  if (!state.chestOpen) {
    if (item === 'key' || state.inventory.includes('key')) {
      state.chestOpen = true;
      state.hasOil = true;
      addItem(state, 'oil');
      return { speaker: 'Mira', line: 'The brass key turns with a soft click! Inside, under Grandmother’s quilts: a bottle of moon oil. You take it.', sound: 'chime', usedItem: item === 'key' };
    }
    return { speaker: 'Mira', line: 'Locked tight. A small brass key would fit this lock — I can feel it.', sound: 'thunk' };
  }
  return { speaker: 'Mira', line: 'Inside: Grandmother’s quilts, lavender, and the empty space where the moon oil was.' };
}

function bookshelfUse(state) {
  if (!state.readJournal) {
    state.readJournal = true;
    return { speaker: 'Mira', line: 'Grandmother’s journal, open at the lantern page: “Oil first, then flame — never the other way round.”' };
  }
  return { speaker: 'Mira', line: 'Cookbooks, star charts, and the journal. “Oil first, then flame.” I remember now.' };
}

function windowUse(state) {
  if (state.lanternLit) {
    return { speaker: 'Mira', line: 'The moon peeks in through the round window, a little jealous of our small sun.' };
  }
  return { speaker: 'Mira', line: 'The moon is fat and low over the rooftops. Night is coming fast — I must light the lantern soon.' };
}

function catUse(state) {
  state.metCat = true;
  if (state.lanternLit) {
    return { speaker: 'Marnie', line: 'Mrrp! The cat curls up in the warm light, purring like a tiny engine.' };
  }
  if (state.hasOil) {
    return { speaker: 'Marnie', line: 'Mrrp? The cat sniffs the moon oil bottle, then head-butts your hand. “Oil the wick, then a match,” she seems to say.' };
  }
  if (state.chestOpen) {
    return { speaker: 'Marnie', line: 'Mrrp. The cat sits on the open chest, guarding the quilts like a small furry queen.' };
  }
  return { speaker: 'Marnie', line: 'Mrrp. Marnie the cat blinks at you slowly, then looks pointedly at the old chest.' };
}

function spawnFireflies(state) {
  state.fireflies = Array.from({ length: 14 }, (_, i) => ({
    x: 500 + Math.random() * 300,
    y: 200 + Math.random() * 220,
    r: 2 + Math.random() * 2.5,
    phase: Math.random() * Math.PI * 2,
    speed: 0.4 + Math.random() * 0.8,
  }));
}

// Hotspot shapes (ellipses) on the 1280x720 stage, with the verb the
// cursor line shows when nothing is selected.
export const HOTSPOTS = [
  { id: 'lantern', name: 'Brass Lantern', x: 640, y: 285, rx: 62, ry: 78, verb: 'Look at the brass lantern', onUse: lanternUse },
  { id: 'chest', name: 'Old Chest', x: 985, y: 445, rx: 105, ry: 62, verb: 'Open the old chest', onUse: chestUse },
  { id: 'bookshelf', name: 'Bookshelf', x: 185, y: 235, rx: 95, ry: 130, verb: 'Read the bookshelf', onUse: bookshelfUse },
  { id: 'window', name: 'Round Window', x: 1065, y: 130, rx: 78, ry: 78, verb: 'Look out the round window', onUse: windowUse },
  { id: 'cat', name: 'Marnie the Cat', x: 815, y: 490, rx: 55, ry: 40, verb: 'Talk to Marnie the cat', onUse: catUse },
];

export function hotspotAt(x, y) {
  for (const h of HOTSPOTS) {
    const dx = (x - h.x) / h.rx;
    const dy = (y - h.y) / h.ry;
    if (dx * dx + dy * dy <= 1) return h.id;
  }
  return null;
}

export function hotspotLabel(h, state) {
  if (h.id === 'lantern') return state.lanternLit ? 'lit and glowing' : state.lanternOiled ? 'oiled, waiting for a match' : 'cold and dark';
  if (h.id === 'chest') return state.chestOpen ? 'open' : 'locked';
  return '';
}
