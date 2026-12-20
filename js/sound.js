// Lightweight Web Audio underwater sound effects for Brillion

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
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playTick(urgent = false) {
    this.tone(urgent ? 880 : 520, 0.06, 'sine', urgent ? 0.07 : 0.03);
  }

  playTier(tierId) {
    switch (tierId) {
      case 'brillion':
        // Shimmering golden chord
        [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
          this.tone(f, 0.55, 'triangle', 0.09, i * 0.07);
        });
        break;
      case 'deep_cut':
        [440, 554.37, 659.25].forEach((f, i) => {
          this.tone(f, 0.4, 'sine', 0.08, i * 0.06);
        });
        break;
      case 'rare':
        [392, 523.25].forEach((f, i) => {
          this.tone(f, 0.35, 'sine', 0.08, i * 0.07);
        });
        break;
      case 'schooler':
        this.tone(349.23, 0.25, 'sine', 0.07, 0);
        this.tone(440, 0.25, 'sine', 0.06, 0.08);
        break;
      case 'too_clever':
        // Playful descending "gotcha" wobble
        this.tone(420, 0.16, 'triangle', 0.08, 0);
        this.tone(310, 0.28, 'triangle', 0.08, 0.12);
        break;
      case 'plankton':
        this.tone(293.66, 0.22, 'sine', 0.06, 0);
        break;
      default:
        // Miss
        this.tone(180, 0.3, 'sawtooth', 0.05, 0);
        this.tone(145, 0.35, 'sawtooth', 0.04, 0.1);
        break;
    }
  }
}

export const sound = new SoundEngine();
