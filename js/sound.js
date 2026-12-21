// Brillion Sound Engine — Tactile Retro-Ocean Sound Effects (Zero background noise!)
// Inspired by Krillion's crisp sonar/bubble/chime audio, with Brillion's own harmonic voicing:
// - Subtle tactile keystroke click while typing
// - Soft double-thump on "no echo" / twist break
// - Crisp sonar tick ONLY when <= 5 seconds remain
// - Water-plunge splash when your answer enters the ocean
// - Ascending water-drop "tick, tick, tick" for each rank passed
// - Distinct bell/chord landing sting for every rank (+ electric crackle for Too Clever!)
// - Gentle downward whoosh on DESCEND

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

  tone(freq, duration, type = 'sine', volume = 0.08, delay = 0, endFreq = null) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== null) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);
    }
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  // Subtle mechanical underwater key click while typing
  playKeyClick() {
    const jitter = 620 + Math.random() * 140;
    this.tone(jitter, 0.022, 'triangle', 0.024, 0, jitter * 0.65);
  }

  // Soft retro double-bump on "no echo. try again"
  playNoEcho() {
    this.tone(195, 0.08, 'triangle', 0.065, 0, 145);
    this.tone(155, 0.11, 'triangle', 0.055, 0.07, 115);
  }

  // Crisp countdown tick — ONLY fires when <= 5 seconds remain
  playTick(urgent = false) {
    this.tone(urgent ? 990 : 790, 0.065, 'triangle', urgent ? 0.065 : 0.045, 0, urgent ? 920 : 740);
  }

  // Water-plunge sound when a valid answer drops into the ocean
  playSplashDive() {
    this.tone(420, 0.18, 'sine', 0.07, 0, 140);
    this.tone(260, 0.14, 'triangle', 0.04, 0.04, 110);
  }

  // Crisp ascending bubble/sonar tick as the answer sinks past each rank
  playDescentTick(stepIndex) {
    // D-major pentatonic water drops (slightly warmer/original interval vs Krillion)
    const freqs = [293.66, 329.63, 369.99, 440.00, 587.33, 739.99];
    const f = freqs[Math.min(stepIndex, freqs.length - 1)];
    this.tone(f, 0.085, 'sine', 0.085, 0, f * 1.12);
    this.tone(f * 2, 0.045, 'triangle', 0.028, 0.01);
  }

  // Gentle downward whoosh when clicking DESCEND
  playDescend() {
    this.tone(320, 0.22, 'sine', 0.05, 0, 125);
  }

  // Distinct bell/chord landing sting for every rank
  playTier(tierId) {
    switch (tierId) {
      case 'brillion':
        // Epic deep-sea trench boom + shimmering golden crystalline arpeggio & resonant bell swell!
        this.tone(110, 0.75, 'sine', 0.14, 0, 55);
        this.tone(146.83, 0.9, 'triangle', 0.06, 0.04);
        [587.33, 739.99, 880.00, 1108.73, 1174.66, 1479.98, 1760.00].forEach((f, i) => {
          this.tone(f, 0.65, 'triangle', 0.085, 0.04 + i * 0.065);
          this.tone(f * 2, 0.42, 'sine', 0.032, 0.06 + i * 0.065);
        });
        // Final warm radiant chord bloom
        [587.33, 880.00, 1174.66, 1479.98].forEach((f) => {
          this.tone(f, 1.05, 'sine', 0.055, 0.50);
        });
        break;
      case 'deep_cut':
        // Deep luminous triad + octave bell
        [440.00, 554.37, 659.25, 880.00].forEach((f, i) => {
          this.tone(f, 0.42, 'sine', 0.075, i * 0.05);
        });
        break;
      case 'rare':
        // Crisp 3-note coral chime
        [369.99, 493.88, 587.33].forEach((f, i) => {
          this.tone(f, 0.34, 'triangle', 0.075, i * 0.055);
        });
        break;
      case 'schooler':
        // Clean 2-note water bell
        this.tone(329.63, 0.24, 'sine', 0.07, 0);
        this.tone(440.00, 0.28, 'triangle', 0.06, 0.065);
        break;
      case 'too_clever':
        // Bright crackling orange electric zap-trill!
        [620, 480, 710, 420, 340].forEach((f, i) => {
          this.tone(f, 0.065, 'sawtooth', 0.048, i * 0.045);
        });
        break;
      case 'plankton':
        // Simple gentle surface pop-bell
        this.tone(293.66, 0.22, 'sine', 0.06, 0, 277.18);
        break;
      default:
        // Nothing landed — muted descending sigh
        this.tone(210, 0.28, 'sine', 0.05, 0, 130);
        break;
    }
  }
}

export const sound = new SoundEngine();
