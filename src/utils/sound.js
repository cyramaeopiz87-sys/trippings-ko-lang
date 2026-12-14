// Lightweight Web Audio API sound effects & optional background music loop
// No external audio files required, zero network dependencies.

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.enabled = false;
    this.bgmTimer = null;
    this.noteIndex = 0;
  }

  init() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  toggle() {
    this.enabled = !this.enabled;
    if (this.enabled) {
      this.init();
      this.playClick();
      this.startBgm();
    } else {
      this.stopBgm();
    }
    return this.enabled;
  }

  playTone(freq, duration = 0.12, type = 'sine', volume = 0.08, delay = 0) {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playClick() {
    this.playTone(540, 0.08, 'sine', 0.07);
    this.playTone(720, 0.06, 'triangle', 0.05, 0.03);
  }

  playBoing() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(280, now);
    osc.frequency.exponentialRampToValueAtTime(520, now + 0.14);
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.18);
  }

  playCelebration() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, i) => {
      this.playTone(n, 0.22, 'triangle', 0.09, i * 0.08);
    });
  }

  playReveal() {
    this.playTone(392, 0.12, 'square', 0.04, 0);
    this.playTone(523.25, 0.22, 'triangle', 0.08, 0.1);
  }

  playGiftOpen() {
    const notes = [440, 554.37, 659.25, 880];
    notes.forEach((n, i) => {
      this.playTone(n, 0.18, 'sine', 0.07, i * 0.07);
    });
  }

  playPop() {
    this.playTone(680, 0.06, 'sine', 0.05);
  }

  startBgm() {
    if (this.bgmTimer) return;
    // Gentle music-box style pentatonic melody
    const melody = [523.25, 659.25, 587.33, 783.99, 659.25, 523.25, 440, 587.33];
    this.bgmTimer = setInterval(() => {
      if (!this.enabled) return;
      const freq = melody[this.noteIndex % melody.length];
      this.playTone(freq, 0.35, 'sine', 0.025);
      this.noteIndex += 1;
    }, 650);
  }

  stopBgm() {
    if (this.bgmTimer) {
      clearInterval(this.bgmTimer);
      this.bgmTimer = null;
    }
  }
}

export const sound = new SoundEngine();
