// Krillion-inspired Deep-Sea Ambient Music & Sonar Sound Engine (Web Audio API)

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = localStorage.getItem('brillion_muted') === 'true';
    this.musicRunning = false;
    this.masterGain = null;
    this.droneFilter = null;
    this.droneOsc1 = null;
    this.droneOsc2 = null;
    this.arpInterval = null;
    this.currentDepth = 0;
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

  startAmbientMusic() {
    if (this.muted || this.musicRunning) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    this.musicRunning = true;

    // Master ambient bus
    this.masterGain = ctx.createGain();
    this.masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
    this.masterGain.gain.linearRampToValueAtTime(0.18, ctx.currentTime + 2.5);
    this.masterGain.connect(ctx.destination);

    // Warm underwater low-pass filter
    this.droneFilter = ctx.createBiquadFilter();
    this.droneFilter.type = 'lowpass';
    this.droneFilter.frequency.setValueAtTime(320, ctx.currentTime);
    this.droneFilter.Q.setValueAtTime(1.4, ctx.currentTime);
    this.droneFilter.connect(this.masterGain);

    // Soft oceanic sub-pad (C2 + G2 fifth)
    this.droneOsc1 = ctx.createOscillator();
    this.droneOsc2 = ctx.createOscillator();
    const padGain = ctx.createGain();
    padGain.gain.setValueAtTime(0.22, ctx.currentTime);

    this.droneOsc1.type = 'sine';
    this.droneOsc2.type = 'triangle';
    this.droneOsc1.frequency.setValueAtTime(65.41, ctx.currentTime); // C2
    this.droneOsc2.frequency.setValueAtTime(98.00, ctx.currentTime); // G2

    this.droneOsc1.connect(padGain);
    this.droneOsc2.connect(padGain);
    padGain.connect(this.droneFilter);

    this.droneOsc1.start();
    this.droneOsc2.start();

    // Gentle dreamy underwater chime/sonar arpeggio loop
    const sunlitScale = [261.63, 293.66, 329.63, 392.00, 440.00, 523.25]; // C major pentatonic
    const deepScale   = [196.00, 220.00, 261.63, 293.66, 329.63, 392.00]; // deeper meditative ocean tones
    let step = 0;

    this.arpInterval = setInterval(() => {
      if (this.muted || !this.ctx || this.ctx.state !== 'running') return;
      const scale = this.currentDepth >= 2500 ? deepScale : sunlitScale;
      const freq = scale[(step * 2 + (step % 3)) % scale.length];
      step++;

      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const env = this.ctx.createGain();
      const lpf = this.ctx.createBiquadFilter();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);

      lpf.type = 'lowpass';
      lpf.frequency.setValueAtTime(this.currentDepth >= 3500 ? 600 : 1200, now);

      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(0.11, now + 0.18);
      env.gain.exponentialRampToValueAtTime(0.0001, now + 2.6);

      osc.connect(lpf);
      lpf.connect(env);
      env.connect(this.masterGain);

      osc.start(now);
      osc.stop(now + 2.7);
    }, 2600);
  }

  stopAmbientMusic() {
    if (!this.musicRunning) return;
    this.musicRunning = false;
    if (this.arpInterval) {
      clearInterval(this.arpInterval);
      this.arpInterval = null;
    }
    try { this.droneOsc1?.stop(); } catch (_) {}
    try { this.droneOsc2?.stop(); } catch (_) {}
    this.droneOsc1 = null;
    this.droneOsc2 = null;
    if (this.masterGain) {
      try { this.masterGain.disconnect(); } catch (_) {}
      this.masterGain = null;
    }
  }

  setDepth(depthMeters) {
    this.currentDepth = depthMeters;
    if (!this.ctx || !this.droneFilter) return;
    // As you dive deeper, the underwater filter gets warmer and deeper
    const targetFreq = Math.max(140, 360 - (depthMeters / 7000) * 200);
    this.droneFilter.frequency.setTargetAtTime(targetFreq, this.ctx.currentTime, 0.8);
  }

  toggleMute() {
    this.muted = !this.muted;
    localStorage.setItem('brillion_muted', String(this.muted));
    if (this.muted) {
      this.stopAmbientMusic();
    } else {
      this.startAmbientMusic();
    }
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
    // Subtle underwater sonar blip
    this.tone(urgent ? 940 : 620, 0.08, 'sine', urgent ? 0.065 : 0.03);
  }

  playDescentTick(stepIndex) {
    // Crisp rising sonar/water-drop tick as the diver descends through each tier
    const freqs = [293.66, 329.63, 392.00, 440.00, 523.25, 659.25];
    const f = freqs[Math.min(stepIndex, freqs.length - 1)];
    this.tone(f, 0.11, 'triangle', 0.085, 0);
  }

  playTier(tierId) {
    switch (tierId) {
      case 'brillion':
        [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
          this.tone(f, 0.65, 'triangle', 0.09, i * 0.07);
        });
        break;
      case 'deep_cut':
        [440, 554.37, 659.25].forEach((f, i) => {
          this.tone(f, 0.45, 'sine', 0.08, i * 0.06);
        });
        break;
      case 'rare':
        [392, 523.25].forEach((f, i) => {
          this.tone(f, 0.38, 'sine', 0.08, i * 0.07);
        });
        break;
      case 'schooler':
        this.tone(349.23, 0.25, 'sine', 0.07, 0);
        this.tone(440, 0.25, 'sine', 0.06, 0.08);
        break;
      case 'too_clever':
        this.tone(420, 0.16, 'triangle', 0.08, 0);
        this.tone(310, 0.28, 'triangle', 0.08, 0.12);
        break;
      case 'plankton':
        this.tone(293.66, 0.24, 'sine', 0.06, 0);
        break;
      default:
        this.tone(180, 0.3, 'sawtooth', 0.045, 0);
        this.tone(145, 0.35, 'sawtooth', 0.035, 0.1);
        break;
    }
  }
}

export const sound = new SoundEngine();
