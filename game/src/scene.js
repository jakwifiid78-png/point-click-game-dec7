// The painted attic: every wall, beam, book and floorboard is drawn in code
// on the canvas — no image files. The scene is the 1280x540 stage above the
// dialogue bar; the lantern's glow washes over it once it is lit.

import { HOTSPOTS } from './hotspots.js';

const FLOOR_Y = 468;

function woodPlank(ctx, x, y, w, h, base, dark) {
  ctx.fillStyle = base;
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = dark;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);
  ctx.strokeStyle = 'rgba(0,0,0,0.15)';
  ctx.beginPath();
  ctx.moveTo(x + 8, y + h * 0.4);
  ctx.bezierCurveTo(x + w * 0.3, y + h * 0.3, x + w * 0.6, y + h * 0.55, x + w - 8, y + h * 0.45);
  ctx.stroke();
}

export function drawScene(ctx, state, time) {
  // --- Walls: warm dusk plaster, darker toward the eaves. ---
  const wall = ctx.createLinearGradient(0, 0, 0, FLOOR_Y);
  wall.addColorStop(0, '#3a2b4d');
  wall.addColorStop(0.55, '#5a3f4a');
  wall.addColorStop(1, '#6e4f3d');
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, 1280, FLOOR_Y);

  // --- Roof beams. ---
  ctx.fillStyle = '#2c1e16';
  ctx.beginPath();
  ctx.moveTo(0, 0); ctx.lineTo(300, 0); ctx.lineTo(0, 150); ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(1280, 0); ctx.lineTo(980, 0); ctx.lineTo(1280, 150); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#3d2a1c';
  ctx.fillRect(0, 140, 1280, 14);
  ctx.fillStyle = '#4a3320';
  ctx.fillRect(0, 0, 14, FLOOR_Y);
  ctx.fillRect(1266, 0, 14, FLOOR_Y);

  drawWindow(ctx, time);
  drawPicture(ctx);
  drawBookshelf(ctx, state, time);
  drawHerbs(ctx, time);

  // --- Floor: honeyed boards (before the furniture that stands on it). ---
  const floor = ctx.createLinearGradient(0, FLOOR_Y, 0, 540);
  floor.addColorStop(0, '#8a5f36');
  floor.addColorStop(1, '#6b4526');
  ctx.fillStyle = floor;
  ctx.fillRect(0, FLOOR_Y, 1280, 72);
  ctx.strokeStyle = 'rgba(40,22,10,0.55)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 9; i++) {
    const y = FLOOR_Y + 8 + i * 8;
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(1280, y); ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(40,22,10,0.35)';
  for (const x of [180, 420, 700, 960, 1180]) {
    ctx.beginPath(); ctx.moveTo(x, FLOOR_Y); ctx.lineTo(x + 30, 540); ctx.stroke();
  }

  drawTableAndLantern(ctx, state, time);
  drawChest(ctx, state, time);
  drawRug(ctx, time);

  // --- Lantern glow, once lit: warm light over the whole room. ---
  if (state.lanternLit) {
    const glow = ctx.createRadialGradient(640, 285, 20, 640, 285, 560);
    glow.addColorStop(0, 'rgba(255,214,110,0.55)');
    glow.addColorStop(0.5, 'rgba(255,180,80,0.22)');
    glow.addColorStop(1, 'rgba(255,180,80,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, 1280, 540);
    // Fireflies drift in the light.
    for (const f of state.fireflies) {
      const fx = f.x + Math.sin(time * f.speed + f.phase) * 26;
      const fy = f.y + Math.cos(time * f.speed * 0.8 + f.phase) * 16;
      const tw = 0.5 + 0.5 * Math.sin(time * 3 + f.phase * 5);
      ctx.fillStyle = `rgba(255,240,150,${0.35 + 0.6 * tw})`;
      ctx.beginPath();
      ctx.arc(fx, fy, f.r, 0, Math.PI * 2);
      ctx.fill();
    }
  } else {
    // Cold moonlight from the window while the lantern is dark.
    const moon = ctx.createLinearGradient(900, 0, 1280, 300);
    moon.addColorStop(0, 'rgba(150,180,255,0.10)');
    moon.addColorStop(1, 'rgba(150,180,255,0)');
    ctx.fillStyle = moon;
    ctx.fillRect(0, 0, 1280, 540);
  }

  drawHotspotMarkers(ctx, state, time);
}

function drawWindow(ctx, time) {
  // Round window, top right: night sky, fat moon, stars.
  ctx.save();
  ctx.beginPath();
  ctx.arc(1065, 130, 76, 0, Math.PI * 2);
  ctx.clip();
  const sky = ctx.createLinearGradient(0, 54, 0, 206);
  sky.addColorStop(0, '#0e1a3a');
  sky.addColorStop(1, '#27406e');
  ctx.fillStyle = sky;
  ctx.fillRect(989, 54, 152, 152);
  // Stars, gently twinkling.
  const stars = [[1010, 80], [1040, 66], [1100, 72], [1130, 100], [1020, 120], [1090, 108], [1120, 150], [1005, 160]];
  stars.forEach(([x, y], i) => {
    const tw = 0.5 + 0.5 * Math.sin(time * 1.6 + i * 2.1);
    ctx.fillStyle = `rgba(255,255,220,${0.4 + 0.5 * tw})`;
    ctx.beginPath(); ctx.arc(x, y, 1.8, 0, Math.PI * 2); ctx.fill();
  });
  // The fat low moon.
  ctx.fillStyle = '#f4e8c0';
  ctx.beginPath(); ctx.arc(1095, 118, 26, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(200,180,140,0.6)';
  ctx.beginPath(); ctx.arc(1087, 110, 5, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(1103, 126, 4, 0, Math.PI * 2); ctx.fill();
  // Rooftops below the moon.
  ctx.fillStyle = '#101c33';
  ctx.beginPath();
  ctx.moveTo(989, 206); ctx.lineTo(1030, 168); ctx.lineTo(1075, 206);
  ctx.lineTo(1105, 180); ctx.lineTo(1141, 206); ctx.closePath(); ctx.fill();
  ctx.restore();
  // Window frame and crossbars.
  ctx.strokeStyle = '#2c1e16';
  ctx.lineWidth = 10;
  ctx.beginPath(); ctx.arc(1065, 130, 76, 0, Math.PI * 2); ctx.stroke();
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(989, 130); ctx.lineTo(1141, 130);
  ctx.moveTo(1065, 54); ctx.lineTo(1065, 206);
  ctx.stroke();
  // Sill.
  ctx.fillStyle = '#3d2a1c';
  ctx.fillRect(985, 206, 160, 12);
}

function drawPicture(ctx) {
  // A small framed painting of a lighthouse, left of the window.
  ctx.fillStyle = '#c9a86a';
  ctx.fillRect(820, 84, 96, 72);
  ctx.fillStyle = '#27406e';
  ctx.fillRect(828, 92, 80, 56);
  ctx.fillStyle = '#f4e8c0';
  ctx.fillRect(862, 100, 12, 40);
  ctx.fillStyle = '#e8c15a';
  ctx.beginPath(); ctx.arc(868, 98, 6, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#101c33';
  ctx.beginPath(); ctx.moveTo(828, 148); ctx.lineTo(908, 148); ctx.lineTo(908, 132); ctx.lineTo(868, 118); ctx.lineTo(828, 132); ctx.closePath(); ctx.fill();
}

function drawBookshelf(ctx, state, time) {
  // Tall shelf on the left wall, three shelves of books.
  ctx.fillStyle = '#4a2f1c';
  ctx.fillRect(92, 96, 190, 320);
  ctx.fillStyle = '#3a2413';
  ctx.fillRect(100, 104, 174, 304);
  const bookCols = ['#a33327', '#2e6b5e', '#c9a86a', '#5b4a8a', '#7a4a2e', '#3f7d6b', '#b07a3a', '#8a3a5a'];
  for (let shelf = 0; shelf < 3; shelf++) {
    const y = 118 + shelf * 96;
    let x = 108;
    let i = 0;
    while (x < 262) {
      const w = 12 + ((shelf * 7 + i * 13) % 10);
      const h = 62 + ((i * 11 + shelf * 5) % 14);
      ctx.fillStyle = bookCols[(i + shelf * 3) % bookCols.length];
      ctx.fillRect(x, y + 78 - h, w, h);
      ctx.fillStyle = 'rgba(255,240,200,0.5)';
      ctx.fillRect(x, y + 78 - h + 8, w, 3);
      x += w + 3;
      i++;
    }
    ctx.fillStyle = '#4a2f1c';
    ctx.fillRect(100, y + 78, 174, 8);
  }
  // Grandmother's journal, leaning out on the middle shelf, glowing faintly.
  const pulse = 0.5 + 0.5 * Math.sin(time * 1.8);
  ctx.fillStyle = `rgba(255,220,120,${0.25 + 0.25 * pulse})`;
  ctx.beginPath(); ctx.arc(140, 240, 16, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#e8d8a0';
  ctx.save();
  ctx.translate(140, 240);
  ctx.rotate(-0.25);
  ctx.fillRect(-11, -15, 22, 30);
  ctx.strokeStyle = '#8a6d3b';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(-11, -15, 22, 30);
  ctx.restore();
}

function drawHerbs(ctx, time) {
  // Dried herbs hanging from the beam, swaying almost imperceptibly.
  const sway = Math.sin(time * 0.7) * 2;
  ctx.strokeStyle = '#6b5636';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(420, 154); ctx.lineTo(420 + sway, 190); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(455, 154); ctx.lineTo(455 - sway, 186); ctx.stroke();
  ctx.fillStyle = '#5e7d4a';
  ctx.beginPath(); ctx.ellipse(420 + sway, 202, 9, 18, 0.1, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#7d9b5e';
  ctx.beginPath(); ctx.ellipse(455 - sway, 198, 8, 16, -0.1, 0, Math.PI * 2); ctx.fill();
}

function drawTableAndLantern(ctx, state, time) {
  // Round wooden table, centre stage.
  ctx.fillStyle = '#5a3a22';
  ctx.beginPath(); ctx.ellipse(640, 372, 150, 26, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#6b4526';
  ctx.beginPath(); ctx.ellipse(640, 366, 150, 26, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#4a2f1c';
  ctx.fillRect(628, 372, 24, 96);
  ctx.fillStyle = '#3a2413';
  ctx.beginPath(); ctx.ellipse(640, 468, 60, 10, 0, 0, Math.PI * 2); ctx.fill();
  // A teacup, for scale and cosiness.
  ctx.fillStyle = '#d8c8a8';
  ctx.beginPath(); ctx.ellipse(540, 356, 16, 9, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillRect(524, 344, 32, 12);
  ctx.strokeStyle = '#d8c8a8';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(560, 350, 7, -Math.PI / 2, Math.PI / 2); ctx.stroke();

  // --- The brass lantern, the heart of the game. ---
  const lx = 640;
  const ly = 285;
  const flicker = state.lanternLit ? Math.sin(time * 9) * 2 + Math.sin(time * 23) * 1.2 : 0;
  if (state.lanternLit) {
    const halo = ctx.createRadialGradient(lx, ly, 10, lx, ly, 150);
    halo.addColorStop(0, 'rgba(255,220,130,0.85)');
    halo.addColorStop(1, 'rgba(255,200,100,0)');
    ctx.fillStyle = halo;
    ctx.beginPath(); ctx.arc(lx, ly, 150, 0, Math.PI * 2); ctx.fill();
  }
  // Glass.
  ctx.fillStyle = state.lanternLit ? `rgba(255,${214 + Math.round(flicker * 3)},120,0.95)` : 'rgba(190,200,210,0.35)';
  ctx.beginPath();
  ctx.moveTo(lx - 26, ly + 34);
  ctx.lineTo(lx - 20, ly - 18);
  ctx.lineTo(lx + 20, ly - 18);
  ctx.lineTo(lx + 26, ly + 34);
  ctx.closePath();
  ctx.fill();
  // Flame.
  if (state.lanternLit) {
    ctx.fillStyle = '#ff9d2e';
    ctx.beginPath();
    ctx.ellipse(lx, ly + 8 + flicker * 0.4, 8, 16 + flicker, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffe9a0';
    ctx.beginPath();
    ctx.ellipse(lx, ly + 12, 4, 8 + flicker * 0.5, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  // Brass frame: base, cap, handle, ribs.
  ctx.strokeStyle = '#c9a13b';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(lx - 28, ly - 18); ctx.lineTo(lx + 28, ly - 18);
  ctx.moveTo(lx - 30, ly + 34); ctx.lineTo(lx + 30, ly + 34);
  ctx.stroke();
  ctx.fillStyle = '#a8842c';
  ctx.fillRect(lx - 30, ly + 34, 60, 8);
  ctx.fillRect(lx - 14, ly - 30, 28, 12);
  ctx.strokeStyle = '#c9a13b';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(lx, ly - 38, 14, Math.PI, 0);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(lx - 26, ly + 34); ctx.lineTo(lx - 20, ly - 18);
  ctx.moveTo(lx + 26, ly + 34); ctx.lineTo(lx + 20, ly - 18);
  ctx.stroke();
  // Oiled wick sheen.
  if (state.lanternOiled && !state.lanternLit) {
    ctx.fillStyle = 'rgba(190,230,210,0.5)';
    ctx.beginPath(); ctx.arc(lx, ly + 28, 5, 0, Math.PI * 2); ctx.fill();
  }
}

function drawChest(ctx, state, time) {
  const cx = 985;
  const cy = 445;
  // Lid swung back, standing upright behind the chest when open.
  if (state.chestOpen) {
    ctx.fillStyle = '#6b4526';
    ctx.beginPath();
    ctx.moveTo(cx - 96, cy - 26);
    ctx.lineTo(cx - 96, cy - 92);
    ctx.quadraticCurveTo(cx, cy - 124, cx + 96, cy - 92);
    ctx.lineTo(cx + 96, cy - 26);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#3a2413';
    ctx.lineWidth = 3;
    ctx.stroke();
  }
  // Body.
  ctx.fillStyle = '#5a3a22';
  ctx.beginPath();
  ctx.roundRect(cx - 100, cy - 26, 200, 70, 8);
  ctx.fill();
  ctx.strokeStyle = '#3a2413';
  ctx.lineWidth = 3;
  ctx.stroke();
  // Planks and iron bands.
  ctx.strokeStyle = 'rgba(40,22,10,0.5)';
  ctx.lineWidth = 2;
  for (const x of [cx - 60, cx, cx + 60]) {
    ctx.beginPath(); ctx.moveTo(x, cy - 26); ctx.lineTo(x, cy + 44); ctx.stroke();
  }
  ctx.strokeStyle = '#2e2e34';
  ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(cx - 78, cy - 26); ctx.lineTo(cx - 78, cy + 44); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(cx + 78, cy - 26); ctx.lineTo(cx + 78, cy + 44); ctx.stroke();
  // Lid: closed, or swung open.
  if (state.chestOpen) {
    // Quilts and lavender inside.
    ctx.fillStyle = '#8a5a7a';
    ctx.beginPath(); ctx.ellipse(cx - 30, cy - 22, 34, 12, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#5e7d4a';
    ctx.beginPath(); ctx.ellipse(cx + 34, cy - 22, 30, 11, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#b08ac9';
    for (const [x, y] of [[cx - 44, cy - 30], [cx - 16, cy - 34], [cx + 20, cy - 32], [cx + 48, cy - 28]]) {
      ctx.beginPath(); ctx.arc(x, y, 4, 0, Math.PI * 2); ctx.fill();
    }
    // The moon oil bottle, glowing where it waits (taken on open, so only
    // shown in the instant before the pickup line — kept for the shot state).
    if (!state.hasOil) {
      const glow = 0.5 + 0.5 * Math.sin(time * 2);
      ctx.fillStyle = `rgba(255,240,170,${0.4 + 0.4 * glow})`;
      ctx.beginPath(); ctx.arc(cx + 60, cy - 30, 12, 0, Math.PI * 2); ctx.fill();
    }
  } else {
    // Closed domed lid.
    ctx.fillStyle = '#6b4526';
    ctx.beginPath();
    ctx.moveTo(cx - 100, cy - 26);
    ctx.lineTo(cx - 100, cy - 44);
    ctx.quadraticCurveTo(cx, cy - 78, cx + 100, cy - 44);
    ctx.lineTo(cx + 100, cy - 26);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#3a2413';
    ctx.lineWidth = 3;
    ctx.stroke();
    // Brass lock.
    ctx.fillStyle = '#c9a13b';
    ctx.beginPath();
    ctx.roundRect(cx - 12, cy - 34, 24, 22, 4);
    ctx.fill();
    ctx.strokeStyle = '#8a6d1f';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = '#3a2413';
    ctx.beginPath(); ctx.arc(cx, cy - 24, 3.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(cx - 1.5, cy - 24, 3, 8);
  }
}

function drawRug(ctx, time) {
  // Round braided rug under the table and cat.
  ctx.fillStyle = '#7a3a3a';
  ctx.beginPath(); ctx.ellipse(700, 500, 240, 34, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#a3553a';
  ctx.beginPath(); ctx.ellipse(700, 500, 200, 27, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#c9a86a';
  ctx.beginPath(); ctx.ellipse(700, 500, 150, 20, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#7a3a3a';
  ctx.beginPath(); ctx.ellipse(700, 500, 100, 13, 0, 0, Math.PI * 2); ctx.fill();
}

// Small pulsing sparkles + name tags so every hotspot reads as usable
// in a still screenshot, not only on hover.
function drawHotspotMarkers(ctx, state, time) {
  const labels = {
    lantern: 'Lantern',
    chest: state.chestOpen ? 'Open Chest' : 'Old Chest',
    bookshelf: 'Bookshelf',
    window: 'Round Window',
    cat: 'Marnie',
  };
  for (const h of HOTSPOTS) {
    const pulse = 0.55 + 0.45 * Math.sin(time * 2 + h.x);
    // Sparkle above the hotspot.
    const sx = h.x + h.rx * 0.55;
    const sy = h.y - h.ry - 14;
    ctx.fillStyle = `rgba(255,215,106,${0.5 + 0.5 * pulse})`;
    drawStar(ctx, sx, sy, 4 + 2 * pulse);
    // Name tag.
    ctx.font = '600 13px Georgia, serif';
    const tw = ctx.measureText(labels[h.id]).width;
    const tx = Math.min(Math.max(h.x - tw / 2, 6), 1280 - tw - 12);
    const ty = Math.min(h.y + h.ry + 18, 536);
    ctx.fillStyle = 'rgba(20,14,28,0.78)';
    ctx.beginPath();
    ctx.roundRect(tx - 7, ty - 14, tw + 14, 19, 6);
    ctx.fill();
    ctx.fillStyle = '#ffe9b0';
    ctx.fillText(labels[h.id], tx, ty);
  }
}

function drawStar(ctx, x, y, r) {
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    const rr = i % 2 === 0 ? r : r * 0.35;
    const px = x + Math.cos(a) * rr;
    const py = y + Math.sin(a) * rr;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
}
