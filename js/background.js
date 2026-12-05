/**
 * ============================================================================
 * FULL-SCREEN INTERACTIVE FLYING PCB CANVAS BACKGROUND
 * ============================================================================
 * Features:
 *   - Self-drawing --slate copper traces with via pads
 *   - Glowing --teal data packets with comet trails traveling along traces
 *   - Flying wireframe 74LS DIP ICs, Logic Gates, Resistors & LEDs
 *   - Floating binary digits (0 / 1) & SAP-1 tokens with sine-wave flight
 *   - Interactive cursor repulsion + glowing circuit tether lines to nearby nodes
 *   - Click-triggered expanding PCB pulse rings + flying spark bursts
 *   - Mouse & scroll multi-depth parallax
 *   - Respects prefers-reduced-motion & pauses when tab is hidden
 * ============================================================================
 */
(function initPCBBackground() {
  const canvas = document.getElementById('pcb-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const COLORS = {
    slate: '#3D5170',
    teal: '#5FC1C1',
    deep: '#050A22',
    white: '#E8F1F5'
  };

  function isMotionOff() {
    return document.documentElement.classList.contains('reduce-motion');
  }
  let width = 0;
  let height = 0;
  let dpr = 1;
  let traces = [];
  let pulses = [];
  let binaries = [];
  let floatChips = [];
  let electrons = [];
  let leds = [];
  let clickWaves = [];
  let clickSparks = [];

  let mouseX = 0;
  let mouseY = 0;
  let targetMouseX = 0;
  let targetMouseY = 0;
  let cursorScreenX = -9999;
  let cursorScreenY = -9999;
  let scrollY = window.scrollY || 0;
  let time = 0;
  let rafId = null;

  const FLOATING_TOKENS = ['0', '1', '0', '1', 'W-BUS', 'T1', 'T6', '8-BIT', '0x19', 'CLK'];

  // Cached offscreen glow sprite to avoid per-frame createRadialGradient allocations
  const pulseSprite = document.createElement('canvas');
  pulseSprite.width = 24;
  pulseSprite.height = 24;
  const spCtx = pulseSprite.getContext('2d');
  if (spCtx) {
    const g = spCtx.createRadialGradient(12, 12, 0, 12, 12, 12);
    g.addColorStop(0, 'rgba(232, 241, 245, 1)');
    g.addColorStop(0.25, 'rgba(95, 193, 193, 0.92)');
    g.addColorStop(0.6, 'rgba(95, 193, 193, 0.3)');
    g.addColorStop(1, 'rgba(95, 193, 193, 0)');
    spCtx.fillStyle = g;
    spCtx.fillRect(0, 0, 24, 24);
  }

  function rand(min, max) {
    return Math.random() * (max - min) + min;
  }

  /** Build multi-layer PCB traces, flying chips, electron particles, and binary streams */
  function buildScene() {
    traces = [];
    pulses = [];
    binaries = [];
    floatChips = [];
    electrons = [];
    leds = [];

    const isMobile = width < 768;
    const traceCount = isMobile ? 14 : Math.max(18, Math.min(30, Math.floor((width * height) / 48000)));

    for (let i = 0; i < traceCount; i++) {
      const points = [];
      let x = rand(0, width);
      let y = rand(0, height);
      points.push({ x, y });

      const segments = Math.floor(rand(3, 6));
      let horizontal = Math.random() > 0.5;

      for (let s = 0; s < segments; s++) {
        const len = rand(70, 220);
        const dir = Math.random() > 0.5 ? 1 : -1;
        if (horizontal) x += len * dir;
        else y += len * dir;
        points.push({ x, y });

        if (Math.random() > 0.42) {
          const bend = rand(20, 48);
          x += bend * (Math.random() > 0.5 ? 1 : -1);
          y += bend * (Math.random() > 0.5 ? 1 : -1);
          points.push({ x, y });
        }
        horizontal = !horizontal;
      }

      let totalLen = 0;
      const segLens = [];
      for (let p = 0; p < points.length - 1; p++) {
        const l = Math.hypot(points[p + 1].x - points[p].x, points[p + 1].y - points[p].y);
        segLens.push(l);
        totalLen += l;
      }

      const depth = rand(0.35, 1.15);
      traces.push({
        points,
        segLens,
        totalLen,
        drawProgress: isMotionOff() ? 1 : rand(0.15, 0.55),
        drawSpeed: rand(0.005, 0.011),
        parallax: depth
      });

      const packetCount = Math.random() > 0.45 ? 2 : 1;
      for (let k = 0; k < packetCount; k++) {
        pulses.push({
          traceIndex: i,
          pos: rand(0, 1),
          speed: rand(0.0026, 0.0062)
        });
      }

      const endPt = points[points.length - 1];
      leds.push({
        x: endPt.x,
        y: endPt.y,
        phase: rand(0, Math.PI * 2),
        speed: rand(0.03, 0.07),
        parallax: depth
      });
    }

    // Flying binary digits & SAP-1 tokens
    const digitCount = isMobile ? 18 : Math.max(26, Math.min(48, Math.floor(width / 28)));
    for (let i = 0; i < digitCount; i++) {
      binaries.push({
        x: rand(0, width),
        y: rand(0, height),
        pushX: 0,
        pushY: 0,
        char: FLOATING_TOKENS[Math.floor(Math.random() * FLOATING_TOKENS.length)],
        vy: rand(0.35, 0.85),
        swayAmp: rand(10, 26),
        swayFreq: rand(0.009, 0.022),
        phase: rand(0, Math.PI * 2),
        alpha: rand(0.14, 0.34),
        size: Math.floor(rand(11, 16)),
        parallax: rand(0.35, 1.2)
      });
    }

    // Flying wireframe DIP ICs, Logic Gates, Resistors & LEDs
    const chipCount = isMobile ? 7 : Math.max(10, Math.min(16, Math.floor(width / 96)));
    for (let i = 0; i < chipCount; i++) {
      floatChips.push({
        x: rand(40, width - 40),
        y: rand(40, height - 40),
        pushX: 0,
        pushY: 0,
        vy: rand(0.22, 0.52),
        vx: rand(-0.22, 0.22),
        angle: rand(0, Math.PI * 2),
        rotSpeed: rand(-0.006, 0.006),
        scale: rand(0.8, 1.35),
        kind: i % 4, // 0: DIP IC, 1: AND gate, 2: Resistor, 3: LED node
        alpha: rand(0.22, 0.4),
        parallax: rand(0.5, 1.35)
      });
    }

    // Luminous flying electron particles
    const electronCount = isMobile ? 18 : Math.max(24, Math.min(44, Math.floor(width / 32)));
    for (let i = 0; i < electronCount; i++) {
      electrons.push({
        x: rand(0, width),
        y: rand(0, height),
        pushX: 0,
        pushY: 0,
        r: rand(1.4, 3.1),
        vy: rand(0.4, 1.05),
        phase: rand(0, Math.PI * 2),
        alpha: rand(0.25, 0.62),
        parallax: rand(0.5, 1.4)
      });
    }
  }

  function resize() {
    const newWidth = window.innerWidth;
    const newHeight = window.innerHeight;
    const widthChanged = Math.abs(newWidth - width) >= 2;
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    width = newWidth;
    height = newHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (widthChanged || traces.length === 0) {
      buildScene();
    }
    if (isMotionOff()) renderFrame(true);
  }

  function pointAlongTrace(trace, t) {
    const clamped = ((t % 1) + 1) % 1;
    const targetDist = clamped * trace.totalLen;
    let accum = 0;
    for (let i = 0; i < trace.segLens.length; i++) {
      const segL = trace.segLens[i];
      if (accum + segL >= targetDist || i === trace.segLens.length - 1) {
        const localT = segL > 0 ? (targetDist - accum) / segL : 0;
        const a = trace.points[i];
        const b = trace.points[i + 1];
        return {
          x: a.x + (b.x - a.x) * localT,
          y: a.y + (b.y - a.y) * localT
        };
      }
      accum += segL;
    }
    return trace.points[0];
  }

  function applyCursorRepel(item, screenX, screenY, radius = 150, strength = 1.8) {
    const dx = screenX - cursorScreenX;
    const dy = screenY - cursorScreenY;
    const dist = Math.hypot(dx, dy);
    if (dist > 0 && dist < radius) {
      const force = ((radius - dist) / radius) * strength;
      item.pushX += (dx / dist) * force;
      item.pushY += (dy / dist) * force;
    }
    item.pushX *= 0.92;
    item.pushY *= 0.92;
    return dist;
  }

  function drawFloatingComponent(chip, sx, sy, boostAlpha = 0) {
    ctx.save();
    ctx.translate(sx, sy);
    ctx.rotate(chip.angle);
    ctx.scale(chip.scale, chip.scale);
    const alpha = Math.min(0.85, chip.alpha + boostAlpha);
    ctx.strokeStyle = `rgba(95, 193, 193, ${alpha})`;
    ctx.lineWidth = 1.5;

    if (chip.kind === 0) {
      // Wireframe 74LS DIP IC
      ctx.strokeRect(-18, -10, 36, 20);
      for (let p = -12; p <= 12; p += 8) {
        ctx.beginPath();
        ctx.moveTo(p, -10);
        ctx.lineTo(p, -15);
        ctx.moveTo(p, 10);
        ctx.lineTo(p, 15);
        ctx.stroke();
      }
    } else if (chip.kind === 1) {
      // Wireframe AND Logic Gate
      ctx.beginPath();
      ctx.moveTo(-14, -12);
      ctx.lineTo(0, -12);
      ctx.arc(0, 0, 12, -Math.PI / 2, Math.PI / 2);
      ctx.lineTo(-14, 12);
      ctx.closePath();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-22, -6);
      ctx.lineTo(-14, -6);
      ctx.moveTo(-22, 6);
      ctx.lineTo(-14, 6);
      ctx.moveTo(12, 0);
      ctx.lineTo(22, 0);
      ctx.stroke();
    } else if (chip.kind === 2) {
      // Wireframe Resistor symbol
      ctx.beginPath();
      ctx.moveTo(-22, 0);
      ctx.lineTo(-14, 0);
      ctx.lineTo(-10, -7);
      ctx.lineTo(-4, 7);
      ctx.lineTo(2, -7);
      ctx.lineTo(8, 7);
      ctx.lineTo(14, 0);
      ctx.lineTo(22, 0);
      ctx.stroke();
    } else {
      // Flying LED node
      ctx.beginPath();
      ctx.arc(0, 0, 7, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, 2.5, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(95, 193, 193, ${alpha})`;
      ctx.fill();
    }
    ctx.restore();
  }

  function spawnClickBurst(cx, cy) {
    if (isMotionOff()) return;
    clickWaves.push({ x: cx, y: cy, r: 8, alpha: 0.75 });
    for (let i = 0; i < 12; i++) {
      const a = (Math.PI * 2 * i) / 12 + rand(-0.2, 0.2);
      const spd = rand(1.6, 4.2);
      clickSparks.push({
        x: cx,
        y: cy,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd,
        char: Math.random() > 0.45 ? (Math.random() > 0.5 ? '1' : '0') : null,
        life: 1
      });
    }
  }

  function renderFrame(isStatic = false) {
    ctx.clearRect(0, 0, width, height);
    if (!isStatic) time += 1;

    mouseX += (targetMouseX - mouseX) * 0.06;
    mouseY += (targetMouseY - mouseY) * 0.06;
    const scrollShift = (scrollY * 0.06) % 240;

    // 1. Self-drawing copper traces in --slate
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    for (const t of traces) {
      if (!isStatic && t.drawProgress < 1) {
        t.drawProgress = Math.min(1, t.drawProgress + t.drawSpeed);
      }

      const ox = mouseX * 26 * t.parallax;
      const oy = mouseY * 26 * t.parallax - scrollShift * 0.35 * t.parallax;
      const maxDist = t.totalLen * t.drawProgress;
      let drawn = 0;

      ctx.beginPath();
      ctx.moveTo(t.points[0].x + ox, t.points[0].y + oy);
      for (let i = 0; i < t.segLens.length; i++) {
        const segL = t.segLens[i];
        const a = t.points[i];
        const b = t.points[i + 1];
        if (drawn + segL <= maxDist) {
          ctx.lineTo(b.x + ox, b.y + oy);
          drawn += segL;
        } else {
          const rem = Math.max(0, maxDist - drawn);
          const ratio = segL > 0 ? rem / segL : 0;
          ctx.lineTo(a.x + (b.x - a.x) * ratio + ox, a.y + (b.y - a.y) * ratio + oy);
          break;
        }
      }
      ctx.strokeStyle = 'rgba(61, 81, 112, 0.45)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(t.points[0].x + ox, t.points[0].y + oy, 3.2, 0, Math.PI * 2);
      ctx.fillStyle = COLORS.deep;
      ctx.fill();
      ctx.strokeStyle = 'rgba(95, 193, 193, 0.42)';
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }

    // 2. Flying wireframe components + interactive cursor tethers
    for (const chip of floatChips) {
      if (!isStatic) {
        chip.y -= chip.vy;
        chip.x += chip.vx + Math.sin(time * 0.016 + chip.angle) * 0.25;
        chip.angle += chip.rotSpeed;
        if (chip.y < -45) {
          chip.y = height + 45;
          chip.x = rand(40, width - 40);
          chip.pushX = 0;
          chip.pushY = 0;
        }
        if (chip.x < -45) chip.x = width + 45;
        if (chip.x > width + 45) chip.x = -45;
      }

      const baseX = chip.x + mouseX * 32 * chip.parallax;
      const baseY = chip.y + mouseY * 32 * chip.parallax - scrollShift * 0.28 * chip.parallax;
      const dist = isStatic ? 9999 : applyCursorRepel(chip, baseX + chip.pushX, baseY + chip.pushY, 175, 2.2);
      const sx = baseX + chip.pushX;
      const sy = baseY + chip.pushY;

      // Draw interactive electric tether to cursor when nearby
      let boost = 0;
      if (dist < 175) {
        const proximity = 1 - dist / 175;
        boost = proximity * 0.45;
        ctx.beginPath();
        ctx.moveTo(cursorScreenX, cursorScreenY);
        ctx.lineTo(sx, sy);
        ctx.strokeStyle = `rgba(95, 193, 193, ${proximity * 0.35})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      drawFloatingComponent(chip, sx, sy, boost);
    }

    // 3. Flying binary digits & tokens with sine sway + cursor interaction
    ctx.textAlign = 'center';
    for (const b of binaries) {
      if (!isStatic) {
        b.y -= b.vy;
        if (b.y < -28) {
          b.y = height + 28;
          b.x = rand(0, width);
          b.pushX = 0;
          b.pushY = 0;
          b.char = FLOATING_TOKENS[Math.floor(Math.random() * FLOATING_TOKENS.length)];
        }
      }
      const sway = isStatic ? 0 : Math.sin(time * b.swayFreq + b.phase) * b.swayAmp;
      const baseX = b.x + sway + mouseX * 22 * b.parallax;
      const wrappedY = ((b.y + mouseY * 22 * b.parallax - scrollShift * 0.25 * b.parallax) % (height + 56) + (height + 56)) % (height + 56) - 28;
      const dist = isStatic ? 9999 : applyCursorRepel(b, baseX + b.pushX, wrappedY + b.pushY, 130, 1.5);
      const boost = dist < 130 ? (1 - dist / 130) * 0.45 : 0;

      ctx.font = `700 ${b.size}px "Space Grotesk", monospace`;
      ctx.fillStyle = `rgba(95, 193, 193, ${Math.min(0.85, b.alpha + boost)})`;
      ctx.fillText(b.char, baseX + b.pushX, wrappedY + b.pushY);
    }

    // 4. Luminous flying electron particles + interactive tethers
    for (const el of electrons) {
      if (!isStatic) {
        el.y -= el.vy;
        if (el.y < -15) {
          el.y = height + 15;
          el.x = rand(0, width);
          el.pushX = 0;
          el.pushY = 0;
        }
      }
      const sway = isStatic ? 0 : Math.cos(time * 0.022 + el.phase) * 14;
      const baseX = el.x + sway + mouseX * 36 * el.parallax;
      const wrappedY = ((el.y + mouseY * 36 * el.parallax) % (height + 30) + (height + 30)) % (height + 30) - 15;
      const dist = isStatic ? 9999 : applyCursorRepel(el, baseX + el.pushX, wrappedY + el.pushY, 135, 1.9);
      const ex = baseX + el.pushX;
      const ey = wrappedY + el.pushY;

      if (dist < 135) {
        ctx.beginPath();
        ctx.moveTo(cursorScreenX, cursorScreenY);
        ctx.lineTo(ex, ey);
        ctx.strokeStyle = `rgba(95, 193, 193, ${(1 - dist / 135) * 0.25})`;
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }

      ctx.beginPath();
      ctx.arc(ex, ey, el.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(95, 193, 193, ${el.alpha})`;
      ctx.fill();
    }

    // 5. Blinking LED pads
    for (const led of leds) {
      if (!isStatic) led.phase += led.speed;
      const glow = 0.25 + 0.7 * (0.5 + 0.5 * Math.sin(led.phase));
      const ox = mouseX * 26 * led.parallax;
      const oy = mouseY * 26 * led.parallax - scrollShift * 0.35 * led.parallax;
      ctx.beginPath();
      ctx.arc(led.x + ox, led.y + oy, 3.3, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(95, 193, 193, ${glow * 0.8})`;
      ctx.fill();
    }

    // 6. Traveling --teal data packets with glowing comet trails
    if (!isStatic) {
      for (const p of pulses) {
        const trace = traces[p.traceIndex];
        if (!trace || trace.drawProgress < 0.85) continue;
        p.pos = (p.pos + p.speed) % 1;
        const ox = mouseX * 26 * trace.parallax;
        const oy = mouseY * 26 * trace.parallax - scrollShift * 0.35 * trace.parallax;

        for (let tail = 3; tail >= 1; tail--) {
          const tPt = pointAlongTrace(trace, p.pos - tail * 0.014);
          ctx.beginPath();
          ctx.arc(tPt.x + ox, tPt.y + oy, 3 - tail * 0.6, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(95, 193, 193, ${0.42 - tail * 0.1})`;
          ctx.fill();
        }

        const pt = pointAlongTrace(trace, p.pos);
        const px = pt.x + ox;
        const py = pt.y + oy;

        ctx.drawImage(pulseSprite, px - 12, py - 12);
      }
    }

    // 7. Click-triggered expanding PCB pulse rings & flying sparks
    if (!isStatic) {
      for (let i = clickWaves.length - 1; i >= 0; i--) {
        const w = clickWaves[i];
        w.r += 4.8;
        w.alpha *= 0.93;
        ctx.beginPath();
        ctx.arc(w.x, w.y, w.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(95, 193, 193, ${w.alpha})`;
        ctx.lineWidth = 1.6;
        ctx.stroke();
        if (w.alpha < 0.03) clickWaves.splice(i, 1);
      }

      for (let i = clickSparks.length - 1; i >= 0; i--) {
        const s = clickSparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.96;
        s.vy *= 0.96;
        s.life -= 0.025;
        if (s.life <= 0) {
          clickSparks.splice(i, 1);
          continue;
        }
        if (s.char) {
          ctx.font = '700 12px "Space Grotesk", monospace';
          ctx.fillStyle = `rgba(95, 193, 193, ${s.life})`;
          ctx.fillText(s.char, s.x, s.y);
        } else {
          ctx.beginPath();
          ctx.arc(s.x, s.y, 2.4, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(232, 241, 245, ${s.life})`;
          ctx.fill();
        }
      }
    }
  }

  function loop() {
    if (!document.hidden && !isMotionOff()) {
      renderFrame(false);
    }
    rafId = window.requestAnimationFrame(loop);
  }

  window.addEventListener('resize', resize);
  window.addEventListener('scroll', () => {
    scrollY = window.scrollY || 0;
  }, { passive: true });
  window.addEventListener('pointermove', (e) => {
    cursorScreenX = e.clientX;
    cursorScreenY = e.clientY;
    targetMouseX = (e.clientX / Math.max(1, width) - 0.5) * 2;
    targetMouseY = (e.clientY / Math.max(1, height) - 0.5) * 2;
  }, { passive: true });
  window.addEventListener('pointerdown', (e) => {
    spawnClickBurst(e.clientX, e.clientY);
  }, { passive: true });

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && !rafId) {
      rafId = window.requestAnimationFrame(loop);
    }
  });

  window.addEventListener('motionchange', () => {
    if (isMotionOff()) {
      renderFrame(true);
    }
  });

  resize();
  rafId = window.requestAnimationFrame(loop);
})();
