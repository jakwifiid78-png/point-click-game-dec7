// Inventory strip: the row of carried objects along the very bottom.
// Two objects from the start (matchbox, brass key); the moon oil joins later.
// Click an object to select it, then click a hotspot to use it there.
// Keys 1-3 select objects, Esc puts the selected one away.

// The objects Mira can carry, by id.
export const ITEMS = {
  matchbox: { name: 'Matchbox', blurb: 'A box of long kitchen matches. Still dry, luckily.' },
  key: { name: 'Brass Key', blurb: 'Small, warm brass. It fits the old chest — it must.' },
  oil: { name: 'Moon Oil', blurb: 'Pale oil that smells of lavender and night air.' },
};

export const STRIP = { x: 40, y: 636, w: 1200, h: 68 };
const SLOT = 56;

export function drawInventory(ctx, state, selectedItem, hover, time) {
  ctx.fillStyle = 'rgba(24,16,32,0.92)';
  ctx.beginPath();
  ctx.roundRect(STRIP.x, STRIP.y, STRIP.w, STRIP.h, 12);
  ctx.fill();
  ctx.strokeStyle = '#8a6d3b';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = '#c9b48a';
  ctx.font = '700 13px Georgia, serif';
  ctx.fillText('INVENTORY', STRIP.x + 16, STRIP.y + 24);
  ctx.font = '13px Georgia, serif';
  ctx.fillStyle = '#9c8a6a';
  ctx.fillText('1–3 select · Esc puts away', STRIP.x + STRIP.w - 210, STRIP.y + 24);

  state.inventory.forEach((id, i) => {
    const x = STRIP.x + 230 + i * (SLOT + 14);
    const y = STRIP.y + 8;
    const isSel = selectedItem === id;
    const isHover = hover === `inv:${id}`;
    // Slot.
    ctx.fillStyle = isSel ? '#4a3416' : '#2e2138';
    ctx.beginPath();
    ctx.roundRect(x, y, SLOT, SLOT - 4, 8);
    ctx.fill();
    ctx.strokeStyle = isSel ? '#ffd76a' : isHover ? '#ffe9b0' : '#6b5636';
    ctx.lineWidth = isSel ? 3 : 1.5;
    ctx.stroke();
    // The object itself, drawn in miniature.
    drawItemIcon(ctx, id, x + SLOT / 2, y + SLOT / 2 - 4, time, i);
    // Name under the icon.
    ctx.fillStyle = '#f5ead2';
    ctx.font = '11px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(ITEMS[id].name, x + SLOT / 2, y + SLOT - 8);
    ctx.textAlign = 'left';
  });
}

export function inventoryAt(x, y, state) {
  if (y < STRIP.y || y > STRIP.y + STRIP.h) return null;
  for (let i = 0; i < state.inventory.length; i++) {
    const sx = STRIP.x + 230 + i * (SLOT + 14);
    if (x >= sx && x <= sx + SLOT) return state.inventory[i];
  }
  return null;
}

// Tiny canvas portraits of each carried object.
export function drawItemIcon(ctx, id, cx, cy, time, seed = 0) {
  ctx.save();
  ctx.translate(cx, cy);
  if (id === 'matchbox') {
    ctx.fillStyle = '#a33327';
    ctx.beginPath();
    ctx.roundRect(-13, -8, 26, 16, 3);
    ctx.fill();
    ctx.fillStyle = '#f2d8a0';
    ctx.fillRect(-13, -8, 26, 4);
    ctx.fillStyle = '#fff';
    ctx.font = '700 8px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('MATCH', 0, 6);
    ctx.textAlign = 'left';
  } else if (id === 'key') {
    ctx.strokeStyle = '#e8c15a';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(-6, 0, 6, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(13, 0);
    ctx.moveTo(9, 0);
    ctx.lineTo(9, 5);
    ctx.moveTo(13, 0);
    ctx.lineTo(13, 5);
    ctx.stroke();
  } else if (id === 'oil') {
    const bob = Math.sin(time * 2 + seed) * 1.5;
    ctx.translate(0, bob);
    ctx.fillStyle = '#3f7d6b';
    ctx.beginPath();
    ctx.roundRect(-8, -6, 16, 18, 5);
    ctx.fill();
    ctx.fillStyle = '#bfe8d8';
    ctx.fillRect(-8, -2, 16, 3);
    ctx.fillStyle = '#c9a86a';
    ctx.fillRect(-4, -12, 8, 7);
    // Glow of the moon oil.
    ctx.fillStyle = 'rgba(255,240,170,0.85)';
    ctx.beginPath();
    ctx.arc(0, 3, 3, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}
