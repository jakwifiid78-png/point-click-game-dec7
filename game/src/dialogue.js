// Dialogue: the bottom story bar. One line at a time, speaker named,
// instant text (never mid-typewriter) so every screenshot reads cleanly.

const BAR = { x: 40, y: 548, w: 1200, h: 80 };

export function setDialogue(state, speaker, line) {
  state.speaker = speaker;
  state.line = line;
}

export function say(state, speaker, line) {
  setDialogue(state, speaker, line);
}

function wrapText(ctx, text, maxWidth) {
  const words = text.split(' ');
  const lines = [];
  let cur = '';
  for (const w of words) {
    const test = cur ? cur + ' ' + w : w;
    if (ctx.measureText(test).width > maxWidth && cur) {
      lines.push(cur);
      cur = w;
    } else {
      cur = test;
    }
  }
  if (cur) lines.push(cur);
  return lines;
}

export function drawDialogue(ctx, state, time) {
  ctx.fillStyle = 'rgba(24,16,32,0.92)';
  ctx.beginPath();
  ctx.roundRect(BAR.x, BAR.y, BAR.w, BAR.h, 12);
  ctx.fill();
  ctx.strokeStyle = '#8a6d3b';
  ctx.lineWidth = 2;
  ctx.stroke();
  // Speaker tag.
  ctx.fillStyle = '#ffd76a';
  ctx.font = '700 15px Georgia, serif';
  ctx.fillText(state.speaker.toUpperCase(), BAR.x + 20, BAR.y + 26);
  // Portrait dot in the speaker colour.
  ctx.fillStyle = state.speaker === 'Marnie' ? '#e8a34c' : '#7fc4b2';
  ctx.beginPath();
  ctx.arc(BAR.x + 20, BAR.y + 52, 7, 0, Math.PI * 2);
  ctx.fill();
  // The line itself, wrapped to two lines max.
  ctx.fillStyle = '#f5ead2';
  ctx.font = 'italic 19px Georgia, serif';
  const lines = wrapText(ctx, state.line, BAR.w - 70);
  lines.slice(0, 2).forEach((l, i) => {
    ctx.fillText(l, BAR.x + 42, BAR.y + 58 + i * 22);
  });
  // Blinking "more" chevron.
  if (Math.floor(time * 1.4) % 2 === 0) {
    ctx.fillStyle = '#ffd76a';
    ctx.font = '14px Georgia, serif';
    ctx.fillText('▼', BAR.x + BAR.w - 28, BAR.y + BAR.h - 12);
  }
}
