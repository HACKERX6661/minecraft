// ============================================================
// MINECRAFT WEB EDITION — Web Audio API Sound Engine (wie Eaglercraft!)
// 100% prozedurale Sounds (0 externe MP3-Dateien nötig).
// ============================================================

export class MinecraftAudio {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  init() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
      return;
    }
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) this.ctx = new Ctx();
  }

  _tone(freq, endFreq, dur, type = 'square', gainPeak = 0.08) {
    if (this.muted || !this.ctx) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), t + dur);
    gain.gain.setValueAtTime(gainPeak, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + dur);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(t);
    osc.stop(t + dur);
  }

  _noise(dur, gainPeak = 0.14, lowpass = 600) {
    if (this.muted || !this.ctx) return;
    const t = this.ctx.currentTime;
    const len = Math.floor(this.ctx.sampleRate * dur);
    const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = lowpass;
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(gainPeak, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + dur);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);
    src.start(t);
  }

  playBreak() {
    this._noise(0.11, 0.12, 900);
    this._tone(180, 75, 0.09, 'square', 0.05);
  }

  playPlace() {
    this._tone(210, 120, 0.07, 'triangle', 0.09);
    this._noise(0.05, 0.06, 700);
  }

  playExplosion() {
    this._noise(0.65, 0.35, 320);
    this._tone(110, 28, 0.45, 'sawtooth', 0.16);
  }

  playStep() {
    this._noise(0.05, 0.035, 420);
  }

  playCommand() {
    this._tone(520, 780, 0.09, 'triangle', 0.06);
  }

  playHurt() {
    this._tone(220, 90, 0.16, 'sawtooth', 0.1);
  }
}
