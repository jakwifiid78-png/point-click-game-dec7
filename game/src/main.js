// The Lantern Keeper's Attic — a point and click adventure.
// Mira, keeper of the old attic lantern, must light it before night falls:
// find the moon oil in the locked chest, oil the dry wick, strike a match.
// All art is painted in code on a canvas; no external assets, no network.
import { createState } from './puzzle.js';
import { drawScene } from './scene.js';
import { drawCharacters } from './characters.js';
import { HOTSPOTS, hotspotAt, hotspotLabel } from './hotspots.js';
import { drawInventory, inventoryAt, ITEMS } from './inventory.js';
import { drawDialogue, setDialogue, say } from './dialogue.js';
import { applyShot } from './shots.js';
import { blip, chime, thunk } from './sound.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const statusEl = document.getElementById('status');

const W = 1280;
const H = 720;

export const state = createState();

let hover = null; // hotspot id under the mouse, or 'inv:<item>'
let selectedItem = null; // inventory item id selected for use, or null
let keyboardFocus = 0; // index into HOTSPOTS for Tab cycling
let mouse = { x: 0, y: 0, inside: false };
let time = 0;

function resize() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(canvas.clientWidth * dpr);
  canvas.height = Math.round(canvas.clientHeight * dpr);
}
window.addEventListener('resize', resize);
resize();

function toGameCoords(e) {
  const r = canvas.getBoundingClientRect();
  return {
    x: ((e.clientX - r.left) / r.width) * W,
    y: ((e.clientY - r.top) / r.height) * H,
  };
}

function describeCursor() {
  if (hover && hover.startsWith('inv:')) return 'Use ' + ITEMS[hover.slice(4)].name;
  if (hover) {
    const h = HOTSPOTS.find((x) => x.id === hover);
    const verb = selectedItem
      ? `Use ${ITEMS[selectedItem].name} on ${h.name}`
      : h.verb;
    return verb;
  }
  return selectedItem ? `Use ${ITEMS[selectedItem].name} on…` : 'Look around';
}

function render(ts) {
  time = ts / 1000;
  // Scale so the 1280x720 stage fills the canvas exactly.
  ctx.setTransform(canvas.width / W, 0, 0, canvas.height / H, 0, 0);
  drawScene(ctx, state, time);
  drawCharacters(ctx, state, time);
  drawInventory(ctx, state, selectedItem, hover, time);
  drawDialogue(ctx, state, time);
  // Hover label near the cursor, the classic adventure-game verb line.
  if (mouse.inside) {
    const label = describeCursor();
    ctx.font = '600 15px Georgia, serif';
    const tw = ctx.measureText(label).width;
    const lx = Math.min(Math.max(mouse.x + 14, 8), W - tw - 24);
    const ly = Math.max(mouse.y - 14, 18);
    ctx.fillStyle = 'rgba(20,14,28,0.85)';
    ctx.beginPath();
    ctx.roundRect(lx - 8, ly - 19, tw + 16, 26, 7);
    ctx.fill();
    ctx.fillStyle = '#ffe9b0';
    ctx.fillText(label, lx, ly);
  }
  // Keyboard focus ring on the focused hotspot.
  if (document.activeElement === canvas) {
    const h = HOTSPOTS[keyboardFocus % HOTSPOTS.length];
    ctx.strokeStyle = '#ffd76a';
    ctx.lineWidth = 2;
    ctx.setLineDash([6, 5]);
    ctx.beginPath();
    ctx.ellipse(h.x, h.y, h.rx + 10, h.ry + 10, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
  }
  // Win banner: a panel high in the scene, so the glowing lantern and
  // the fireflies stay visible behind it.
  if (state.won) {
    ctx.fillStyle = 'rgba(24,14,6,0.86)';
    ctx.beginPath();
    ctx.roundRect(340, 66, 600, 148, 16);
    ctx.fill();
    ctx.strokeStyle = '#ffd76a';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = '#fff3c4';
    ctx.font = '700 42px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('The attic glows again!', W / 2, 128);
    ctx.font = 'italic 20px Georgia, serif';
    ctx.fillStyle = '#ffe9b0';
    ctx.fillText('Mira lit the lantern before night fell.', W / 2, 166);
    ctx.font = '17px Georgia, serif';
    ctx.fillText('Press R or click to play again', W / 2, 196);
    ctx.textAlign = 'left';
  }
  requestAnimationFrame(render);
}

function announce(text) {
  statusEl.textContent = text;
}

function activateHotspot(id) {
  const h = HOTSPOTS.find((x) => x.id === id);
  if (!h) return;
  if (state.won) return;
  const result = h.onUse(state, selectedItem);
  if (result.sound === 'chime') chime();
  else if (result.sound === 'thunk') thunk();
  else blip();
  setDialogue(state, result.speaker, result.line);
  announce(result.line);
  if (result.usedItem) selectedItem = null;
  if (state.won) setTimeout(() => announce('You win! The attic glows again.'), 100);
}

canvas.addEventListener('mousemove', (e) => {
  const p = toGameCoords(e);
  mouse = { x: p.x, y: p.y, inside: true };
  const inv = inventoryAt(p.x, p.y, state);
  hover = inv ? `inv:${inv}` : hotspotAt(p.x, p.y);
  canvas.style.cursor = hover ? 'pointer' : 'default';
});

canvas.addEventListener('mouseleave', () => {
  mouse.inside = false;
  hover = null;
});

canvas.addEventListener('click', (e) => {
  const p = toGameCoords(e);
  if (state.won) {
    restart();
    return;
  }
  const inv = inventoryAt(p.x, p.y, state);
  if (inv) {
    selectedItem = selectedItem === inv ? null : inv;
    blip();
    const msg = selectedItem
      ? `You hold the ${ITEMS[selectedItem].name}. Click something to use it on.`
      : 'You put that away.';
    say(state, 'Mira', msg);
    announce(msg);
    return;
  }
  const h = hotspotAt(p.x, p.y);
  if (h) activateHotspot(h);
  else if (selectedItem) {
    selectedItem = null;
    say(state, 'Mira', 'Not there. You put it away.');
  }
});

canvas.addEventListener('keydown', (e) => {
  if (e.key === 'Tab') {
    e.preventDefault();
    keyboardFocus = (keyboardFocus + 1) % HOTSPOTS.length;
    const h = HOTSPOTS[keyboardFocus];
    hover = h.id;
    announce(`${h.name}. ${hotspotLabel(h, state)}`);
  } else if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    if (state.won) { restart(); return; }
    activateHotspot(HOTSPOTS[keyboardFocus % HOTSPOTS.length].id);
  } else if (e.key === 'Escape') {
    selectedItem = null;
  } else if (e.key === 'r' || e.key === 'R') {
    if (state.won) restart();
  } else if (e.key >= '1' && e.key <= '3') {
    const ids = state.inventory;
    const id = ids[Number(e.key) - 1];
    if (id) {
      selectedItem = selectedItem === id ? null : id;
      blip();
    }
  }
});

function restart() {
  const fresh = createState();
  Object.assign(state, fresh);
  selectedItem = null;
  say(state, 'Mira', 'Another night, another dark attic. The lantern is cold — and the moon is already up.');
  announce('Game restarted.');
}

// Opening line, then the deterministic screenshot states (?shot=start|chest|lit).
say(state, 'Mira', 'Another night, another dark attic. The lantern is cold — and the moon is already up.');
applyShot(state, new URLSearchParams(location.search).get('shot'));
if (state.won) {
  // Win state reached by ?shot=lit: keep the win line as the dialogue.
  setDialogue(state, 'Mira', 'Look at it glow! The attic feels like home again.');
}

canvas.tabIndex = 0;
requestAnimationFrame(render);
