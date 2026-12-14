window.FGM = window.FGM || {};

(function (FGM) {
  FGM.Audio = {
    ctx: null,
    enabled: true,

    init() {
      if (!this.ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) this.ctx = new AC();
      }
      if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
    },

    hit(m = 1) {
      if (!this.enabled) return;
      this.init();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const o = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      o.type = 'triangle';
      o.frequency.setValueAtTime(165 + (m - 1) * 140, now);
      o.frequency.exponentialRampToValueAtTime(55, now + 0.09);
      g.gain.setValueAtTime(0.35, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
      o.connect(g).connect(this.ctx.destination);
      o.start(now);
      o.stop(now + 0.095);
    },

    wall() {
      if (!this.enabled) return;
      this.init();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const o = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(120, now);
      o.frequency.exponentialRampToValueAtTime(60, now + 0.06);
      g.gain.setValueAtTime(0.16, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
      o.connect(g).connect(this.ctx.destination);
      o.start(now);
      o.stop(now + 0.065);
    },

    post() {
      if (!this.enabled) return;
      this.init();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      [780, 1175, 1610].forEach((f, i) => {
        const o = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        o.type = 'sine';
        o.frequency.setValueAtTime(f, now);
        g.gain.setValueAtTime(0.22 / (i + 1), now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.36);
        o.connect(g).connect(this.ctx.destination);
        o.start(now);
        o.stop(now + 0.37);
      });
    },

    whistle() {
      if (!this.enabled) return;
      this.init();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const o = this.ctx.createOscillator();
      const l = this.ctx.createOscillator();
      const lg = this.ctx.createGain();
      const g = this.ctx.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(2650, now);
      l.frequency.setValueAtTime(38, now);
      lg.gain.setValueAtTime(95, now);
      l.connect(lg).connect(o.frequency);
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(0.14, now + 0.03);
      g.gain.setValueAtTime(0.14, now + 0.19);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
      o.connect(g).connect(this.ctx.destination);
      l.start(now);
      o.start(now);
      l.stop(now + 0.29);
      o.stop(now + 0.29);
    },

    card(isRed = false) {
      if (!this.enabled) return;
      this.init();
      if (!this.ctx) return;
      this.whistle();
      const now = this.ctx.currentTime;
      const o = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      o.type = 'sawtooth';
      o.frequency.setValueAtTime(isRed ? 190 : 340, now + 0.08);
      o.frequency.linearRampToValueAtTime(isRed ? 120 : 280, now + 0.32);
      g.gain.setValueAtTime(0.16, now + 0.08);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
      o.connect(g).connect(this.ctx.destination);
      o.start(now + 0.08);
      o.stop(now + 0.36);
    },

    cash() {
      if (!this.enabled) return;
      this.init();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      [880, 1318].forEach((f, i) => {
        const o = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        o.type = 'sine';
        o.frequency.setValueAtTime(f, now + i * 0.07);
        g.gain.setValueAtTime(0.15, now + i * 0.07);
        g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.07 + 0.18);
        o.connect(g).connect(this.ctx.destination);
        o.start(now + i * 0.07);
        o.stop(now + i * 0.07 + 0.19);
      });
    },

    goal() {
      if (!this.enabled) return;
      this.init();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const dur = 1.9;
      const buf = this.ctx.createBuffer(1, Math.floor(this.ctx.sampleRate * dur), this.ctx.sampleRate);
      const d = buf.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0;
      for (let i = 0; i < d.length; i++) {
        const w = Math.random() * 2 - 1;
        b0 = 0.997 * b0 + w * 0.029;
        b1 = 0.985 * b1 + w * 0.032;
        b2 = 0.95 * b2 + w * 0.048;
        d[i] = (b0 + b1 + b2 + w * 0.08) * 1.4;
      }
      const n = this.ctx.createBufferSource();
      n.buffer = buf;
      const flt = this.ctx.createBiquadFilter();
      flt.type = 'bandpass';
      flt.frequency.setValueAtTime(480, now);
      flt.frequency.linearRampToValueAtTime(920, now + 0.55);
      flt.Q.value = 0.9;
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.01, now);
      g.gain.linearRampToValueAtTime(0.45, now + 0.25);
      g.gain.exponentialRampToValueAtTime(0.001, now + dur);
      n.connect(flt).connect(g).connect(this.ctx.destination);
      n.start(now);
    }
  };
})(window.FGM);