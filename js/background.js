(function initGradientStarsBackground() {
  const canvas = document.getElementById('pcb-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  function isMotionOff() {
    return document.documentElement.classList.contains('reduce-motion');
  }

  let width = 0;
  let height = 0;
  let dpr = 1;
  let mouseX = -9999;
  let mouseY = -9999;
  let smoothMouseX = -9999;
  let smoothMouseY = -9999;
  let scrollY = window.scrollY || 0;
  let time = 0;
  let rafId = null;
  let stars = [];

  const STAR_PALETTE = [
    '244, 242, 238',
    '245, 158, 11',
    '129, 140, 248'
  ];

  function buildStars() {
    const count = width < 768 ? 48 : 88;
    stars = [];
    for (let i = 0; i < count; i++) {
      const tintIdx = i % 7 === 0 ? 1 : (i % 9 === 0 ? 2 : 0);
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 0.7 + Math.random() * 1.5,
        baseAlpha: 0.22 + Math.random() * 0.55,
        twinkleSpeed: 1.2 + Math.random() * 2.4,
        phase: Math.random() * Math.PI * 2,
        driftX: (Math.random() - 0.5) * 0.14,
        driftY: -0.08 - Math.random() * 0.18,
        rgb: STAR_PALETTE[tintIdx]
      });
    }
  }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    buildStars();
  }

  function renderFrame(isStatic = false) {
    ctx.clearRect(0, 0, width, height);
    if (!isStatic) time += 0.012;

    const g1x = width * (0.22 + 0.16 * Math.sin(time * 0.45));
    const g1y = height * (0.25 + 0.15 * Math.cos(time * 0.35));
    const grad1 = ctx.createRadialGradient(g1x, g1y, 0, g1x, g1y, Math.max(width, height) * 0.55);
    grad1.addColorStop(0, 'rgba(245, 158, 11, 0.14)');
    grad1.addColorStop(0.5, 'rgba(249, 115, 22, 0.05)');
    grad1.addColorStop(1, 'rgba(11, 13, 19, 0)');
    ctx.fillStyle = grad1;
    ctx.fillRect(0, 0, width, height);

    const g2x = width * (0.78 + 0.15 * Math.cos(time * 0.4));
    const g2y = height * (0.74 + 0.16 * Math.sin(time * 0.5));
    const grad2 = ctx.createRadialGradient(g2x, g2y, 0, g2x, g2y, Math.max(width, height) * 0.52);
    grad2.addColorStop(0, 'rgba(129, 140, 248, 0.13)');
    grad2.addColorStop(0.5, 'rgba(236, 72, 153, 0.04)');
    grad2.addColorStop(1, 'rgba(11, 13, 19, 0)');
    ctx.fillStyle = grad2;
    ctx.fillRect(0, 0, width, height);

    if (mouseX > -1000 && mouseY > -1000) {
      if (smoothMouseX < -1000) {
        smoothMouseX = mouseX;
        smoothMouseY = mouseY;
      } else {
        smoothMouseX += (mouseX - smoothMouseX) * 0.08;
        smoothMouseY += (mouseY - smoothMouseY) * 0.08;
      }
      const spot = ctx.createRadialGradient(smoothMouseX, smoothMouseY, 0, smoothMouseX, smoothMouseY, 240);
      spot.addColorStop(0, 'rgba(245, 158, 11, 0.08)');
      spot.addColorStop(0.6, 'rgba(129, 140, 248, 0.03)');
      spot.addColorStop(1, 'rgba(11, 13, 19, 0)');
      ctx.fillStyle = spot;
      ctx.fillRect(0, 0, width, height);
    }

    const scrollOffset = scrollY * 0.08;
    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];
      if (!isStatic) {
        s.x += s.driftX;
        s.y += s.driftY;
        if (s.x < -4) s.x = width + 4;
        else if (s.x > width + 4) s.x = -4;
        if (s.y < -4) s.y = height + 4;
      }

      const drawY = ((s.y - scrollOffset) % height + height) % height;
      const twinkle = isStatic ? 1 : (0.55 + 0.45 * Math.sin(time * s.twinkleSpeed + s.phase));
      const alpha = (s.baseAlpha * twinkle).toFixed(3);

      ctx.fillStyle = `rgba(${s.rgb}, ${alpha})`;
      ctx.beginPath();
      ctx.arc(s.x, drawY, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function animate() {
    if (isMotionOff()) {
      rafId = null;
      renderFrame(true);
      return;
    }
    renderFrame(false);
    rafId = requestAnimationFrame(animate);
  }

  window.addEventListener('resize', () => {
    resize();
    if (isMotionOff()) renderFrame(true);
  });

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  }, { passive: true });

  window.addEventListener('scroll', () => {
    scrollY = window.scrollY || 0;
  }, { passive: true });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    } else if (!isMotionOff() && !rafId) {
      animate();
    }
  });

  window.pcbBackground = {
    refreshMotion() {
      if (isMotionOff()) {
        if (rafId) cancelAnimationFrame(rafId);
        rafId = null;
        renderFrame(true);
      } else if (!rafId) {
        animate();
      }
    }
  };

  resize();
  if (isMotionOff()) {
    renderFrame(true);
  } else {
    animate();
  }
})();
