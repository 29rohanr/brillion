// Brillion Sound Engine — Tick-only audio (NO background music/noise)
// - Crisp tick when <= 5 seconds remain on timer
// - Crisp "tick, tick, tick" as the answer sinks past each rank
// - Clean landing chime when the answer stops at its rightful rank

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = localStorage.getItem('brillion_muted') === 'true';
  }

  ensureContext() {
    if (this.muted) return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  toggleMute() {
    this.muted = !this.muted;
    localStorage.setItem('brillion_muted', String(this.muted));
    return this.muted;
  }

  tone(freq, duration, type = 'sine', volume = 0.08, delay = 0) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  // Only fires when <= 5 seconds remain
  playTick(urgent = false) {
    this.tone(urgent ? 980 : 760, 0.075, 'square', urgent ? 0.055 : 0.04);
  }

  // Crisp tick-tick-tick for each rank passed while sinking into the ocean
  playDescentTick(stepIndex) {
    const freqs = [330, 392, 466, 554, 659, 784];
    const f = freqs[Math.min(stepIndex, freqs.length - 1)];
    this.tone(f, 0.07, 'triangle', 0.09, 0);
  }

  // Subtle landing sound when the sinking answer stops at its rank
  playTier(tierId) {
    switch (tierId) {
      case 'brillion':
        [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
          this.tone(f, 0.45, 'triangle', 0.08, i * 0.06);
        });
        break;
      case 'deep_cut':
        [440, 554.37, 659.25].forEach((f, i) => {
          this.tone(f, 0.35, 'sine', 0.075, i * 0.05);
        });
        break;
      case 'rare':
        this.tone(392, 0.25, 'sine', 0.07, 0);
        this.tone(523.25, 0.3, 'sine', 0.07, 0.06);
        break;
      case 'schooler':
        this.tone(349.23, 0.22, 'sine', 0.065, 0);
        break;
      case 'too_clever':
        this.tone(420, 0.14, 'triangle', 0.07, 0);
        this.tone(300, 0.24, 'triangle', 0.07, 0.1);
        break;
      case 'plankton':
        this.tone(293.66, 0.2, 'sine', 0.055, 0);
        break;
      default:
        this.tone(175, 0.22, 'sawtooth', 0.045, 0);
        break;
    }
  }
}

export const sound = new SoundEngine();
