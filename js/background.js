(function initGradientGridBackground() {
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

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function renderFrame(isStatic = false) {
    ctx.clearRect(0, 0, width, height);
    if (!isStatic) time += 0.008;

    const g1x = width * (0.22 + 0.16 * Math.sin(time * 0.7));
    const g1y = height * (0.25 + 0.15 * Math.cos(time * 0.55));
    const grad1 = ctx.createRadialGradient(g1x, g1y, 0, g1x, g1y, Math.max(width, height) * 0.55);
    grad1.addColorStop(0, 'rgba(245, 158, 11, 0.14)');
    grad1.addColorStop(0.5, 'rgba(249, 115, 22, 0.05)');
    grad1.addColorStop(1, 'rgba(11, 13, 19, 0)');
    ctx.fillStyle = grad1;
    ctx.fillRect(0, 0, width, height);

    const g2x = width * (0.78 + 0.15 * Math.cos(time * 0.6));
    const g2y = height * (0.74 + 0.16 * Math.sin(time * 0.75));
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
      const spot = ctx.createRadialGradient(smoothMouseX, smoothMouseY, 0, smoothMouseX, smoothMouseY, 260);
      spot.addColorStop(0, 'rgba(245, 158, 11, 0.08)');
      spot.addColorStop(0.6, 'rgba(129, 140, 248, 0.03)');
      spot.addColorStop(1, 'rgba(11, 13, 19, 0)');
      ctx.fillStyle = spot;
      ctx.fillRect(0, 0, width, height);
    }

    const cellSize = width < 768 ? 44 : 56;
    const driftX = (time * 14) % cellSize;
    const driftY = ((time * 10) + (scrollY * 0.18)) % cellSize;

    const gridGrad = ctx.createLinearGradient(0, 0, width, height);
    gridGrad.addColorStop(0, 'rgba(245, 158, 11, 0.09)');
    gridGrad.addColorStop(0.5, 'rgba(148, 163, 184, 0.06)');
    gridGrad.addColorStop(1, 'rgba(129, 140, 248, 0.09)');

    ctx.strokeStyle = gridGrad;
    ctx.lineWidth = 1;
    ctx.beginPath();

    for (let x = -cellSize + driftX; x < width + cellSize; x += cellSize) {
      const px = Math.round(x) + 0.5;
      ctx.moveTo(px, 0);
      ctx.lineTo(px, height);
    }
    for (let y = -cellSize + driftY; y < height + cellSize; y += cellSize) {
      const py = Math.round(y) + 0.5;
      ctx.moveTo(0, py);
      ctx.lineTo(width, py);
    }
    ctx.stroke();

    const pulseAlpha = 0.14 + 0.08 * Math.sin(time * 2.2);
    ctx.fillStyle = `rgba(245, 158, 11, ${pulseAlpha})`;
    for (let x = -cellSize + driftX; x < width + cellSize; x += cellSize * 3) {
      for (let y = -cellSize + driftY; y < height + cellSize; y += cellSize * 3) {
        ctx.fillRect(Math.round(x) - 1, Math.round(y) - 1, 2, 2);
      }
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
