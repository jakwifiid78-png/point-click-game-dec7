// The characters: Mira, the lantern keeper, and Marnie, her ginger cat.
// Both are drawn as clear silhouettes — a teal dress and a dark bun for
// Mira, a curled ginger shape with a tall tail for Marnie — so each reads
// at a glance, even shrunk to a contact sheet.

export function drawCharacters(ctx, state, time) {
  drawMira(ctx, state, time);
  drawMarnie(ctx, state, time);
}

function drawMira(ctx, state, time) {
  // Mira stands left of the table, facing it, one hand on her hip.
  const x = 470;
  const feetY = 522;
  const sway = Math.sin(time * 1.1) * 1.5;
  const breathe = Math.sin(time * 1.6) * 1.5;

  ctx.save();
  ctx.translate(x + sway, 0);

  // Soft shadow.
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  ctx.beginPath(); ctx.ellipse(0, feetY + 4, 34, 7, 0, 0, Math.PI * 2); ctx.fill();

  // Long teal dress.
  ctx.fillStyle = '#2e6b5e';
  ctx.beginPath();
  ctx.moveTo(-26, feetY);
  ctx.quadraticCurveTo(-30, feetY - 90, -16, feetY - 118);
  ctx.lineTo(16, feetY - 118);
  ctx.quadraticCurveTo(30, feetY - 90, 26, feetY);
  ctx.closePath();
  ctx.fill();
  // Dress hem and apron.
  ctx.fillStyle = '#3f8a76';
  ctx.beginPath();
  ctx.moveTo(-26, feetY);
  ctx.quadraticCurveTo(0, feetY - 14, 26, feetY);
  ctx.lineTo(22, feetY - 8);
  ctx.quadraticCurveTo(0, feetY - 20, -22, feetY - 8);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#e8dcc0';
  ctx.beginPath();
  ctx.moveTo(-14, feetY - 116);
  ctx.lineTo(14, feetY - 116);
  ctx.lineTo(18, feetY - 52);
  ctx.lineTo(-18, feetY - 52);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#c9b48a';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Arms: one down, one hand on hip.
  ctx.strokeStyle = '#e8b98a';
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-14, feetY - 112); ctx.lineTo(-24, feetY - 66); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(14, feetY - 112); ctx.quadraticCurveTo(26, feetY - 96, 20, feetY - 78); ctx.stroke();

  // Head and hair.
  ctx.fillStyle = '#e8b98a';
  ctx.beginPath(); ctx.arc(0, feetY - 138, 16, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#3a2413';
  ctx.beginPath(); ctx.arc(0, feetY - 142, 16, Math.PI, 0); ctx.fill();
  ctx.beginPath(); ctx.arc(0, feetY - 158, 8, 0, Math.PI * 2); ctx.fill();
  // Hair ribbon.
  ctx.fillStyle = '#c94f3d';
  ctx.beginPath();
  ctx.moveTo(-8, feetY - 156); ctx.lineTo(8, feetY - 156); ctx.lineTo(0, feetY - 148);
  ctx.closePath(); ctx.fill();
  // Face: two eyes, a small smile.
  ctx.fillStyle = '#2c1e16';
  ctx.beginPath(); ctx.arc(-6, feetY - 138, 1.8, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(6, feetY - 138, 1.8, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#8a4a3a';
  ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.arc(0, feetY - 132, 4, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();

  // A small brass key already hangs from her belt (she is the keeper).
  ctx.strokeStyle = '#e8c15a';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(18, feetY - 96, 3.5, 0, Math.PI * 2); ctx.stroke();

  ctx.restore();

  // A thought bubble when the lantern is lit: a tiny sun.
  if (state.lanternLit) {
    const bx = x + 44;
    const by = feetY - 190 + Math.sin(time * 2) * 3;
    ctx.fillStyle = 'rgba(255,245,220,0.95)';
    ctx.beginPath(); ctx.arc(bx, by, 15, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#e8a34c';
    ctx.beginPath(); ctx.arc(bx, by, 7, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(255,245,220,0.95)';
    ctx.beginPath(); ctx.arc(bx - 22, by + 16, 5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(bx - 30, by + 26, 3, 0, Math.PI * 2); ctx.fill();
  }
}

function drawMarnie(ctx, state, time) {
  // Marnie sits on the rug, tail curled around her paws, watching Mira.
  const x = 815;
  const y = 500;
  const blink = (Math.floor(time * 0.6) % 5 === 0) ? 0.3 : 1; // slow blink
  const tailSway = Math.sin(time * 1.3) * 4;

  ctx.save();
  ctx.translate(x, y);

  // Shadow.
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  ctx.beginPath(); ctx.ellipse(0, 6, 36, 7, 0, 0, Math.PI * 2); ctx.fill();

  // Tail, curled around the side.
  ctx.strokeStyle = '#d88a3a';
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(26, 0);
  ctx.quadraticCurveTo(48 + tailSway, 2, 34, -14);
  ctx.stroke();

  // Body: a sitting loaf.
  ctx.fillStyle = '#e8a34c';
  ctx.beginPath();
  ctx.moveTo(-26, 4);
  ctx.quadraticCurveTo(-30, -28, -12, -34);
  ctx.lineTo(12, -34);
  ctx.quadraticCurveTo(30, -28, 26, 4);
  ctx.closePath();
  ctx.fill();
  // Belly patch.
  ctx.fillStyle = '#f4d8a8';
  ctx.beginPath(); ctx.ellipse(0, -12, 13, 14, 0, 0, Math.PI * 2); ctx.fill();
  // Stripes.
  ctx.strokeStyle = '#c97a2e';
  ctx.lineWidth = 2;
  for (const sy of [-28, -20, -12]) {
    ctx.beginPath(); ctx.moveTo(-20, sy); ctx.lineTo(-12, sy); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(12, sy); ctx.lineTo(20, sy); ctx.stroke();
  }

  // Head with ears.
  ctx.fillStyle = '#e8a34c';
  ctx.beginPath(); ctx.arc(0, -44, 15, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-12, -54); ctx.lineTo(-9, -66); ctx.lineTo(-2, -55); ctx.closePath();
  ctx.moveTo(12, -54); ctx.lineTo(9, -66); ctx.lineTo(2, -55); ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#f4d8a8';
  ctx.beginPath();
  ctx.moveTo(-10, -55); ctx.lineTo(-8, -62); ctx.lineTo(-4, -55); ctx.closePath();
  ctx.moveTo(10, -55); ctx.lineTo(8, -62); ctx.lineTo(4, -55); ctx.closePath();
  ctx.fill();
  // Eyes (blink by squashing), nose, whiskers.
  ctx.fillStyle = '#2c4a3a';
  ctx.beginPath(); ctx.ellipse(-6, -46, 2.2, 2.6 * blink, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(6, -46, 2.2, 2.6 * blink, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#c94f3d';
  ctx.beginPath();
  ctx.moveTo(-3, -40); ctx.lineTo(3, -40); ctx.lineTo(0, -37);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(240,220,190,0.8)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(-12, -40); ctx.lineTo(-24, -42);
  ctx.moveTo(-12, -37); ctx.lineTo(-24, -36);
  ctx.moveTo(12, -40); ctx.lineTo(24, -42);
  ctx.moveTo(12, -37); ctx.lineTo(24, -36);
  ctx.stroke();

  ctx.restore();
}
