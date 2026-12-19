/**
 * Procedural Web Audio Engine for "Dư Âm Lúc 17:42"
 * Warm slice-of-life piano/music-box motifs shifting subtly into sparse,
 * quiet psychological tension (zero harsh jump-scare noises).
 */
(function (global) {
  class AudioEngine {
    constructor() {
      this.ctx = null;
      this.masterGain = null;
      this.bgmGain = null;
      this.sfxGain = null;

      this.isMuted = false;
      this.bgmVolume = 0.45;
      this.sfxVolume = 0.65;

      this.currentMood = 'none'; // 'warm' | 'sunset' | 'pale' | 'dawn' | 'none'
      this.loopTimer = null;
      this.stepIndex = 0;
    }

    init() {
      if (this.ctx) {
        if (this.ctx.state === 'suspended') {
          this.ctx.resume().catch(() => {});
        }
        return;
      }

      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;

      this.ctx = new AudioCtx();

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.isMuted ? 0 : 1;
      this.masterGain.connect(this.ctx.destination);

      this.bgmGain = this.ctx.createGain();
      this.bgmGain.gain.value = this.bgmVolume;
      this.bgmGain.connect(this.masterGain);

      this.sfxGain = this.ctx.createGain();
      this.sfxGain.gain.value = this.sfxVolume;
      this.sfxGain.connect(this.masterGain);
    }

    setVolumes(bgm, sfx) {
      this.bgmVolume = bgm;
      this.sfxVolume = sfx;
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      this.bgmGain.gain.setTargetAtTime(bgm, now, 0.08);
      this.sfxGain.gain.setTargetAtTime(sfx, now, 0.08);
    }

    toggleMute() {
      this.isMuted = !this.isMuted;
      if (this.ctx && this.masterGain) {
        this.masterGain.gain.setTargetAtTime(this.isMuted ? 0 : 1, this.ctx.currentTime, 0.06);
      }
      return this.isMuted;
    }

    setMood(mood) {
      if (this.currentMood === mood && this.loopTimer) return;
      this.currentMood = mood;
      this.init();
      if (!this.ctx) return;

      if (this.loopTimer) {
        clearInterval(this.loopTimer);
        this.loopTimer = null;
      }

      if (mood === 'none') return;

      this.stepIndex = 0;
      const intervalMs = mood === 'pale' ? 880 : mood === 'sunset' ? 680 : 540;

      const tickMelody = () => {
        if (!this.ctx || this.ctx.state !== 'running') return;
        this._playMelodyStep(this.currentMood, this.stepIndex++);
      };

      tickMelody();
      this.loopTimer = setInterval(tickMelody, intervalMs);
    }

    _playMelodyStep(mood, step) {
      // Bright sweet DDLC-inspired major waltz motif
      const warmNotes = [
        523.25, 659.25, 783.99, 659.25, 587.33, 659.25, // C -> Em feel
        440.00, 523.25, 659.25, 523.25, 493.88, 523.25, // Am
        349.23, 440.00, 523.25, 659.25, 523.25, 440.00, // Fmaj7
        392.00, 493.88, 587.33, 659.25, 587.33, 493.88  // G
      ];

      // Subtle nostalgic hesitation
      const sunsetNotes = [
        349.23, 440.00, 523.25, 0, 523.25, 440.00,
        329.63, 392.00, 493.88, 0, 493.88, 392.00,
        293.66, 349.23, 440.00, 0, 415.30, 0,
        261.63, 329.63, 392.00, 0, 0, 0
      ];

      // Quiet psychological stillness: sparse notes, slight pause gaps, no harsh noise
      const paleNotes = [
        523.25, 0, 659.25, 0, 0, 493.88,
        0, 440.00, 0, 0, 392.00, 0,
        349.23, 0, 440.00, 0, 415.30, 0,
        0, 0, 329.63, 0, 0, 0
      ];

      const dawnNotes = [
        392.00, 493.88, 587.33, 659.25, 783.99, 659.25,
        349.23, 440.00, 523.25, 659.25, 523.25, 440.00
      ];

      let notes = warmNotes;
      let detune = 0;
      let vol = 0.068;
      let decay = 1.25;

      if (mood === 'sunset') {
        notes = sunsetNotes;
        detune = (Math.random() - 0.5) * 8;
        vol = 0.055;
        decay = 1.45;
      } else if (mood === 'pale') {
        notes = paleNotes;
        detune = -7;
        vol = 0.048;
        decay = 1.9;
      } else if (mood === 'dawn') {
        notes = dawnNotes;
        vol = 0.072;
        decay = 1.5;
      }

      const freq = notes[step % notes.length];
      if (!freq) return;

      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const overtone = this.ctx.createOscillator();
      const env = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();

      osc.type = 'triangle';
      osc.frequency.value = freq;
      osc.detune.value = detune;

      overtone.type = 'sine';
      overtone.frequency.value = freq * 2;
      const overtoneGain = this.ctx.createGain();
      overtoneGain.gain.value = 0.12;

      filter.type = 'lowpass';
      filter.frequency.value = mood === 'pale' ? 1350 : 2200;

      env.gain.setValueAtTime(0.0001, now);
      env.gain.exponentialRampToValueAtTime(vol, now + 0.02);
      env.gain.exponentialRampToValueAtTime(0.0001, now + decay);

      osc.connect(filter);
      overtone.connect(overtoneGain);
      overtoneGain.connect(filter);
      filter.connect(env);
      env.connect(this.bgmGain);

      osc.start(now);
      overtone.start(now);
      osc.stop(now + decay + 0.05);
      overtone.stop(now + decay + 0.05);
    }

    playTextBlip(speaker) {
      if (!this.ctx || this.ctx.state !== 'running' || this.isMuted) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const env = this.ctx.createGain();

      let baseFreq = 540;
      if (speaker === 'Thùy Linh' || speaker === 'Thuy Linh') baseFreq = 720;
      else if (speaker === 'Minh') baseFreq = 460;

      osc.type = 'sine';
      osc.frequency.value = baseFreq + (Math.random() - 0.5) * 35;

      env.gain.setValueAtTime(0.0001, now);
      env.gain.exponentialRampToValueAtTime(0.018, now + 0.007);
      env.gain.exponentialRampToValueAtTime(0.0001, now + 0.036);

      osc.connect(env);
      env.connect(this.sfxGain);
      osc.start(now);
      osc.stop(now + 0.042);
    }

    playClick() {
      this.init();
      if (!this.ctx || this.isMuted) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const env = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(720, now);
      osc.frequency.exponentialRampToValueAtTime(480, now + 0.05);
      env.gain.setValueAtTime(0.065, now);
      env.gain.exponentialRampToValueAtTime(0.0001, now + 0.06);
      osc.connect(env);
      env.connect(this.sfxGain);
      osc.start(now);
      osc.stop(now + 0.07);
    }

    playClockTick() {
      this.init();
      if (!this.ctx || this.isMuted) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const env = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(980, now);
      osc.frequency.exponentialRampToValueAtTime(320, now + 0.03);
      env.gain.setValueAtTime(0.075, now);
      env.gain.exponentialRampToValueAtTime(0.0001, now + 0.045);
      osc.connect(env);
      env.connect(this.sfxGain);
      osc.start(now);
      osc.stop(now + 0.05);
    }

    playPhoneBuzz() {
      this.init();
      if (!this.ctx || this.isMuted) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const env = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = 135;
      env.gain.setValueAtTime(0.0001, now);
      env.gain.exponentialRampToValueAtTime(0.07, now + 0.03);
      env.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
      osc.connect(env);
      env.connect(this.sfxGain);
      osc.start(now);
      osc.stop(now + 0.25);
    }

    playChime() {
      this.init();
      if (!this.ctx || this.isMuted) return;
      const now = this.ctx.currentTime;
      [523.25, 659.25].forEach((f, idx) => {
        const osc = this.ctx.createOscillator();
        const env = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = f;
        env.gain.setValueAtTime(0.001, now);
        env.gain.exponentialRampToValueAtTime(0.065 / (idx + 1), now + 0.025);
        env.gain.exponentialRampToValueAtTime(0.0001, now + 1.8);
        osc.connect(env);
        env.connect(this.sfxGain);
        osc.start(now);
        osc.stop(now + 1.9);
      });
    }

    playPageTurn() {
      this.init();
      if (!this.ctx || this.isMuted) return;
      const now = this.ctx.currentTime;
      const len = Math.floor(this.ctx.sampleRate * 0.18);
      const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        const t = i / len;
        d[i] = (Math.random() * 2 - 1) * Math.sin(t * Math.PI) * 0.18;
      }
      const src = this.ctx.createBufferSource();
      src.buffer = buf;
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 2300;
      const env = this.ctx.createGain();
      env.gain.setValueAtTime(0.11, now);
      src.connect(filter);
      filter.connect(env);
      env.connect(this.sfxGain);
      src.start(now);
    }
  }

  global.VNAudio = new AudioEngine();
})(window);
