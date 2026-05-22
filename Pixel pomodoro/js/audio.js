let ctx = null;

function getCtx() {
  if (!ctx) {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}


export function playChime() {
  try {
    const ac = getCtx();
    const now = ac.currentTime;

    const notes = [523.25, 659.25, 783.99];

    notes.forEach((freq, i) => {
      const osc   = ac.createOscillator();
      const gain  = ac.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);

      const start = now + i * 0.12;
      const peak  = start + 0.05;
      const end   = start + 1.2;

      gain.gain.setValueAtTime(0.14, start);
      gain.gain.linearRampToValueAtTime(0.35, peak);
      gain.gain.exponentialRampToValueAtTime(0.0001, end);

      osc.connect(gain);
      gain.connect(ac.destination);

      osc.start(start);
      osc.stop(end);
    });
  } catch {
    // Audio unavailable — silently ignore
  }
}


export function primeAudio() {
  try {
    const ac = getCtx();

if (ac.state === 'suspended') {
ac.resume();
}
  } catch { /* empty */ }
}
