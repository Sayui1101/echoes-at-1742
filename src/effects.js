/**
 * Soft Atmosphere Particle Renderer
 * Modes: 'dust-warm' | 'dust-pale' | 'sakura' | 'none'
 */
(function (global) {
  class AtmosphereRenderer {
    constructor(canvasId) {
      this.canvas = document.getElementById(canvasId);
      this.ctx = this.canvas ? this.canvas.getContext('2d') : null;
      this.mode = 'sakura';
      this.particles = [];
      this.running = false;
      this.rafId = null;

      if (this.canvas) {
        this.resize();
        window.addEventListener('resize', () => this.resize());
      }
    }

    resize() {
      if (!this.canvas) return;
      this.canvas.width = window.innerWidth;
      this.canvas.height = window.innerHeight;
      this._seedParticles();
    }

    setMode(mode) {
      if (this.mode === mode && this.running) return;
      this.mode = mode || 'none';
      this._seedParticles();
      if (!this.running && this.mode !== 'none') {
        this.running = true;
        this._loop();
      }
    }

    _seedParticles() {
      if (!this.canvas) return;
      const w = this.canvas.width;
      const h = this.canvas.height;
      this.particles = [];

      if (this.mode === 'none') return;

      if (this.mode === 'dust-warm' || this.mode === 'dust-pale') {
        for (let i = 0; i < 32; i++) {
          this.particles.push({
            kind: 'mote',
            x: Math.random() * w,
            y: Math.random() * h,
            r: 1.5 + Math.random() * 2.8,
            vx: (Math.random() - 0.5) * 0.25,
            vy: -0.15 - Math.random() * 0.25,
            alpha: 0.22 + Math.random() * 0.35,
            phase: Math.random() * Math.PI * 2
          });
        }
      } else if (this.mode === 'sakura') {
        for (let i = 0; i < 28; i++) {
          this.particles.push({
            kind: 'petal',
            x: Math.random() * w,
            y: Math.random() * h,
            size: 5 + Math.random() * 5.5,
            vx: 0.7 + Math.random() * 0.9,
            vy: 0.9 + Math.random() * 1.0,
            rot: Math.random() * Math.PI * 2,
            vrot: (Math.random() - 0.5) * 0.04,
            alpha: 0.55 + Math.random() * 0.32
          });
        }
      }
    }

    _loop() {
      if (!this.running || !this.ctx) return;
      const ctx = this.ctx;
      const w = this.canvas.width;
      const h = this.canvas.height;
      ctx.clearRect(0, 0, w, h);

      if (this.mode === 'none') {
        this.running = false;
        return;
      }

      const isPale = this.mode === 'dust-pale';
      for (const p of this.particles) {
        if (p.kind === 'mote') {
          p.phase += 0.02;
          p.x += p.vx + Math.sin(p.phase) * 0.16;
          p.y += p.vy;
          if (p.y < -10) {
            p.y = h + 10;
            p.x = Math.random() * w;
          }
          const glow = p.alpha * (0.6 + 0.4 * Math.sin(p.phase));
          ctx.fillStyle = isPale
            ? `rgba(215, 224, 245, ${glow})`
            : `rgba(255, 232, 185, ${glow})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.kind === 'petal') {
          p.x += p.vx + Math.sin(p.rot) * 0.35;
          p.y += p.vy;
          p.rot += p.vrot;
          if (p.y > h + 20 || p.x > w + 20) {
            p.y = -15;
            p.x = Math.random() * w * 0.9;
          }
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = `rgba(255, 194, 214, ${p.alpha})`;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size, p.size * 0.52, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      this.rafId = requestAnimationFrame(() => this._loop());
    }
  }

  global.VNAtmosphere = new AtmosphereRenderer('atmosphere-canvas');
})(window);
