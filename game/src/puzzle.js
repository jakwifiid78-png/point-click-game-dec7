// Puzzle state: the flags and inventory that drive the whole adventure.
// Goal chain: unlock the chest with the brass key -> take the moon oil ->
// oil the dry wick -> strike a match on the lantern -> the attic glows.

export function createState() {
  return {
    // Mira starts carrying two objects, so the inventory strip is full from the start.
    inventory: ['matchbox', 'key'],
    chestOpen: false,
    hasOil: false,
    lanternOiled: false,
    lanternLit: false,
    readJournal: false,
    metCat: false,
    won: false,
    // Dialogue box content.
    speaker: 'Mira',
    line: '',
    // Fireflies appear once the lantern is lit.
    fireflies: [],
  };
}

export function addItem(state, id) {
  if (!state.inventory.includes(id)) state.inventory.push(id);
}

export function removeItem(state, id) {
  state.inventory = state.inventory.filter((x) => x !== id);
}
