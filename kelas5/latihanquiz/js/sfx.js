// Offline Web Audio Sound Effects (No external files needed)
window.SFX = (function() {
  let ctx = null;
  function getCtx() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) ctx = new AC();
    }
    if (ctx && ctx.state === "suspended") ctx.resume();
    return ctx;
  }

  function tone(freq, dur, type = "sine", vol = 0.08, delay = 0) {
    try {
      const c = getCtx();
      if (!c) return;
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, c.currentTime + delay);
      gain.gain.setValueAtTime(vol, c.currentTime + delay);
      gain.gain.exponentialRampToValueAtTime(0.001, c.currentTime + delay + dur);
      osc.connect(gain);
      gain.connect(c.destination);
      osc.start(c.currentTime + delay);
      osc.stop(c.currentTime + delay + dur);
    } catch (e) {}
  }

  return {
    move() { tone(520, 0.05, "triangle", 0.05); },
    select() { tone(740, 0.08, "sine", 0.07); },
    color() { tone(620, 0.06, "sine", 0.06); tone(820, 0.07, "sine", 0.06, 0.05); },
    correct() {
      tone(523.25, 0.12, "triangle", 0.09, 0);
      tone(659.25, 0.12, "triangle", 0.09, 0.09);
      tone(783.99, 0.22, "triangle", 0.1, 0.18);
    },
    wrong() {
      tone(240, 0.18, "sawtooth", 0.08, 0);
      tone(180, 0.28, "sawtooth", 0.08, 0.14);
    },
    alert() {
      tone(440, 0.15, "square", 0.07, 0);
      tone(330, 0.2, "square", 0.07, 0.16);
      tone(440, 0.15, "square", 0.07, 0.36);
    },
    win() {
      [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.22, "triangle", 0.1, i * 0.11));
    }
  };
})();
