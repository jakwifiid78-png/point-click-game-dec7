// Sound: tiny synthesized blips from the Web Audio API — no audio files.
// Everything is guarded: if audio is unavailable the game stays silent
// instead of throwing.

let audioCtx = null;

function ctx() {
  if (audioCtx) return audioCtx;
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    audioCtx = new AC();
    return audioCtx;
  } catch {
    return null;
  }
}

function tone(freq, dur, type, gain, when = 0) {
  const ac = ctx();
  if (!ac) return;
  try {
    if (ac.state === 'suspended') void ac.resume();
    const osc = ac.createOscillator();
    const g = ac.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    g.gain.setValueAtTime(0.0001, ac.currentTime + when);
    g.gain.exponentialRampToValueAtTime(gain, ac.currentTime + when + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + when + dur);
    osc.connect(g);
    g.connect(ac.destination);
    osc.start(ac.currentTime + when);
    osc.stop(ac.currentTime + when + dur + 0.05);
  } catch {
    // Silence is fine.
  }
}

// A soft click for ordinary interactions.
export function blip() {
  tone(620, 0.09, 'sine', 0.08);
}

// A warm little chime for picking something up or solving a step.
export function chime() {
  tone(523, 0.18, 'sine', 0.09);
  tone(784, 0.24, 'sine', 0.09, 0.09);
  tone(1047, 0.3, 'sine', 0.07, 0.18);
}

// A low thunk for a locked door or a dead match.
export function thunk() {
  tone(140, 0.16, 'triangle', 0.12);
}
