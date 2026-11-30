/* 姓名：张钧健 | 学号：24001010331 | 时间：2026-11-23 | 大模型：Seed-Code */
(function () {
  const Zhang_canvas = document.querySelector('.Zhang_bgCanvas');
  if (!Zhang_canvas) return;
  const Zhang_ctx = Zhang_canvas.getContext('2d');

  let Zhang_W, Zhang_H, Zhang_particles = [], Zhang_mouse = { x: null, y: null };

  function Zhang_resize() {
    Zhang_W = Zhang_canvas.width = window.innerWidth;
    Zhang_H = Zhang_canvas.height = window.innerHeight;
    Zhang_initParticles();
  }

  function Zhang_initParticles() {
    const Zhang_count = Math.min(80, Math.floor((Zhang_W * Zhang_H) / 24000));
    Zhang_particles = [];
    for (let i = 0; i < Zhang_count; i++) {
      Zhang_particles.push({
        x: Math.random() * Zhang_W,
        y: Math.random() * Zhang_H,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 2 + 0.8,
        hue: Math.random() * 40 + 190
      });
    }
  }

  function Zhang_draw() {
    Zhang_ctx.clearRect(0, 0, Zhang_W, Zhang_H);

    for (let i = 0; i < Zhang_particles.length; i++) {
      const p = Zhang_particles[i];
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > Zhang_W) p.vx *= -1;
      if (p.y < 0 || p.y > Zhang_H) p.vy *= -1;

      const grad = Zhang_ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 3);
      grad.addColorStop(0, `hsla(${p.hue}, 80%, 65%, 0.7)`);
      grad.addColorStop(1, `hsla(${p.hue}, 80%, 65%, 0)`);
      Zhang_ctx.beginPath();
      Zhang_ctx.arc(p.x, p.y, p.r * 3, 0, Math.PI * 2);
      Zhang_ctx.fillStyle = grad;
      Zhang_ctx.fill();

      Zhang_ctx.beginPath();
      Zhang_ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      Zhang_ctx.fillStyle = `hsla(${p.hue}, 85%, 55%, 0.9)`;
      Zhang_ctx.fill();
    }

    for (let i = 0; i < Zhang_particles.length; i++) {
      for (let j = i + 1; j < Zhang_particles.length; j++) {
        const a = Zhang_particles[i], b = Zhang_particles[j];
        const dx = a.x - b.x, dy = a.y - b.y;
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d < 140) {
          Zhang_ctx.beginPath();
          Zhang_ctx.moveTo(a.x, a.y);
          Zhang_ctx.lineTo(b.x, b.y);
          Zhang_ctx.strokeStyle = `hsla(${(a.hue + b.hue) / 2}, 70%, 55%, ${(1 - d / 140) * 0.18})`;
          Zhang_ctx.lineWidth = 0.5;
          Zhang_ctx.stroke();
        }
      }
    }

    if (Zhang_mouse.x !== null) {
      for (const p of Zhang_particles) {
        const dx = p.x - Zhang_mouse.x, dy = p.y - Zhang_mouse.y;
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d < 160) {
          p.x += dx * 0.025;
          p.y += dy * 0.025;
        }
      }
    }

    requestAnimationFrame(Zhang_draw);
  }

  window.addEventListener('resize', Zhang_resize);
  window.addEventListener('mousemove', (e) => {
    Zhang_mouse.x = e.clientX;
    Zhang_mouse.y = e.clientY;
  });
  window.addEventListener('mouseleave', () => {
    Zhang_mouse.x = Zhang_mouse.y = null;
  });

  Zhang_resize();
  Zhang_draw();
})();
