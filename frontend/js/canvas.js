/* 姓名：张钧健 | 学号：24001010331 | 时间：2026-11-19 | 大模型：Seed-Code */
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
    const Zhang_count = Math.min(110, Math.floor((Zhang_W * Zhang_H) / 16000));
    Zhang_particles = [];
    for (let i = 0; i < Zhang_count; i++) {
      Zhang_particles.push({
        x: Math.random() * Zhang_W,
        y: Math.random() * Zhang_H,
        vx: (Math.random() - 0.5) * 0.6,
        vy: (Math.random() - 0.5) * 0.6,
        r: Math.random() * 1.6 + 0.6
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

      Zhang_ctx.beginPath();
      Zhang_ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      Zhang_ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
      Zhang_ctx.fill();
    }

    for (let i = 0; i < Zhang_particles.length; i++) {
      for (let j = i + 1; j < Zhang_particles.length; j++) {
        const a = Zhang_particles[i], b = Zhang_particles[j];
        const dx = a.x - b.x, dy = a.y - b.y;
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d < 120) {
          Zhang_ctx.beginPath();
          Zhang_ctx.moveTo(a.x, a.y);
          Zhang_ctx.lineTo(b.x, b.y);
          Zhang_ctx.strokeStyle = `rgba(140, 190, 255, ${(1 - d / 120) * 0.35})`;
          Zhang_ctx.lineWidth = 0.6;
          Zhang_ctx.stroke();
        }
      }
    }

    if (Zhang_mouse.x !== null) {
      for (const p of Zhang_particles) {
        const dx = p.x - Zhang_mouse.x, dy = p.y - Zhang_mouse.y;
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d < 150) {
          p.x += dx * 0.02;
          p.y += dy * 0.02;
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
