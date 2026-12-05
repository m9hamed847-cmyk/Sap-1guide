/**
 * ============================================================================
 * HERO ANIMATED BREADBOARD + TYPING / GLITCH TAGLINE
 * ============================================================================
 * Draws an interactive SVG breadboard where:
 *   - Jumper wires "plug in" sequentially
 *   - Resistors glow subtly
 *   - 8 LEDs count upward in binary (00000000 -> 11111111)
 * ============================================================================
 */
window.HeroModule = (function () {
  const SVG_NS = 'http://www.w3.org/2000/svg';
  function isMotionOff() {
    return document.documentElement.classList.contains('reduce-motion');
  }
  let binaryCount = 0;
  let binaryTimer = null;
  let typingTimer = null;
  let currentLang = 'en';

  function el(tag, attrs = {}, parent = null) {
    const node = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) {
      node.setAttribute(k, v);
    }
    if (parent) parent.appendChild(node);
    return node;
  }

  function buildHeroBreadboard() {
    const svg = document.getElementById('hero-breadboard-svg');
    if (!svg) return;
    svg.innerHTML = '';

    // Base Breadboard Body
    el('rect', {
      x: 16, y: 16, width: 528, height: 368, rx: 14,
      fill: '#050A22', stroke: '#3D5170', 'stroke-width': 2
    }, svg);

    // Top & Bottom Power Rails (+5V teal, GND slate)
    el('line', { x1: 36, y1: 40, x2: 524, y2: 40, stroke: '#5FC1C1', 'stroke-width': 2, opacity: 0.75 }, svg);
    el('line', { x1: 36, y1: 52, x2: 524, y2: 52, stroke: '#3D5170', 'stroke-width': 2 }, svg);
    el('line', { x1: 36, y1: 348, x2: 524, y2: 348, stroke: '#5FC1C1', 'stroke-width': 2, opacity: 0.75 }, svg);
    el('line', { x1: 36, y1: 360, x2: 524, y2: 360, stroke: '#3D5170', 'stroke-width': 2 }, svg);

    // Breadboard Tie-Point Grid
    const holesGroup = el('g', { fill: '#3D5170', opacity: 0.45 }, svg);
    for (let x = 44; x <= 516; x += 18) {
      for (let y = 74; y <= 164; y += 18) {
        el('circle', { cx: x, cy: y, r: 1.7 }, holesGroup);
      }
      for (let y = 216; y <= 306; y += 18) {
        el('circle', { cx: x, cy: y, r: 1.7 }, holesGroup);
      }
    }

    // Center DIP Channel Groove
    el('rect', {
      x: 34, y: 180, width: 492, height: 22, rx: 4,
      fill: '#172042', opacity: 0.65
    }, svg);

    // Two 74LS DIP ICs straddling the center channel
    const ics = [
      { x: 64, label: '74LS173 REG' },
      { x: 304, label: '74LS245 BUS' }
    ];

    ics.forEach((ic) => {
      const g = el('g', {}, svg);
      // Pins
      for (let p = 0; p < 8; p++) {
        const px = ic.x + 14 + p * 22;
        el('rect', { x: px, y: 152, width: 8, height: 12, rx: 1, fill: '#3D5170' }, g);
        el('rect', { x: px, y: 218, width: 8, height: 12, rx: 1, fill: '#3D5170' }, g);
      }
      el('rect', {
        x: ic.x, y: 162, width: 192, height: 58, rx: 6,
        fill: '#172042', stroke: '#5FC1C1', 'stroke-width': 1.8
      }, g);
      el('circle', { cx: ic.x + 12, cy: 191, r: 6, fill: '#050A22', stroke: '#3D5170' }, g);
      const t = el('text', {
        x: ic.x + 102, y: 196, 'text-anchor': 'middle',
        fill: '#E8F1F5', 'font-family': 'Orbitron, sans-serif', 'font-size': '13', 'font-weight': '700'
      }, g);
      t.textContent = ic.label;
    });

    // Jumper Wires that "plug in" one by one
    const wirePaths = [
      'M 80 152 V 92 H 214 V 152',
      'M 102 152 V 104 H 320 V 152',
      'M 124 152 V 116 H 342 V 152',
      'M 146 152 V 128 H 364 V 152',
      'M 214 230 V 262 H 386 V 230',
      'M 236 230 V 276 H 408 V 230',
      'M 320 230 V 252 H 430 V 230',
      'M 452 230 V 288 H 496 V 348'
    ];

    const wireNodes = [];
    wirePaths.forEach((d, idx) => {
      const path = el('path', {
        d,
        fill: 'none',
        stroke: idx % 2 === 0 ? '#5FC1C1' : '#3D5170',
        'stroke-width': idx % 2 === 0 ? 2.4 : 2.1,
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round',
        class: 'bb-wire-anim'
      }, svg);

      const len = typeof path.getTotalLength === 'function' ? path.getTotalLength() : 220;
      if (!isMotionOff()) {
        path.style.strokeDasharray = `${len}`;
        path.style.strokeDashoffset = `${len}`;
      }
      wireNodes.push(path);
    });

    // 8 Resistors + 8 Binary LEDs along the bottom
    const ledNodes = [];
    for (let i = 0; i < 8; i++) {
      const cx = 86 + i * 56;

      // Current-limiting resistor with subtle glow
      const resGroup = el('g', { class: 'bb-resistor-glow' }, svg);
      el('line', { x1: cx, y1: 230, x2: cx, y2: 306, stroke: '#3D5170', 'stroke-width': 2 }, resGroup);
      el('rect', {
        x: cx - 7, y: 256, width: 14, height: 28, rx: 4,
        fill: '#172042', stroke: '#5FC1C1', 'stroke-width': 1.4
      }, resGroup);
      el('line', { x1: cx - 6, y1: 263, x2: cx + 6, y2: 263, stroke: '#5FC1C1', 'stroke-width': 2 }, resGroup);
      el('line', { x1: cx - 6, y1: 271, x2: cx + 6, y2: 271, stroke: '#E8F1F5', 'stroke-width': 1.5, opacity: 0.7 }, resGroup);
      el('line', { x1: cx - 6, y1: 278, x2: cx + 6, y2: 278, stroke: '#5FC1C1', 'stroke-width': 2 }, resGroup);

      // LED housing + lit core
      const led = el('circle', {
        cx, cy: 324, r: 9.5,
        fill: '#172042', stroke: '#3D5170', 'stroke-width': 2
      }, svg);
      ledNodes.push(led);
    }

    // Sequentially plug in jumper wires
    if (!isMotionOff()) {
      wireNodes.forEach((node, idx) => {
        setTimeout(() => {
          node.style.strokeDashoffset = '0';
        }, 420 + idx * 190);
      });
    }

    // Binary counter loop driving the 8 LEDs
    function renderBinaryLEDs(val) {
      const readout = document.getElementById('hero-binary-readout');
      const binStr = val.toString(2).padStart(8, '0');
      if (readout) readout.textContent = binStr;

      ledNodes.forEach((led, idx) => {
        const bit = binStr[idx] === '1';
        if (bit) {
          led.setAttribute('fill', '#5FC1C1');
          led.setAttribute('stroke', '#E8F1F5');
          led.style.filter = 'drop-shadow(0 0 8px #5FC1C1)';
        } else {
          led.setAttribute('fill', '#172042');
          led.setAttribute('stroke', '#3D5170');
          led.style.filter = 'none';
        }
      });
    }

    renderBinaryLEDs(0b01010101);
    if (binaryTimer) clearInterval(binaryTimer);
    binaryTimer = setInterval(() => {
      if (isMotionOff()) return;
      binaryCount = (binaryCount + 1) & 0xff;
      renderBinaryLEDs(binaryCount);
    }, 450);
  }

  /** Typing & glitch tagline effect */
  function startTaglineTyping(lang) {
    currentLang = lang;
    const target = document.getElementById('typed-tagline');
    if (!target || typeof TRANSLATIONS === 'undefined') return;

    if (typingTimer) clearTimeout(typingTimer);
    const phrases = TRANSLATIONS[lang].heroTaglines;

    if (isMotionOff()) {
      target.textContent = phrases[0];
      return;
    }

    let phraseIdx = 0;
    let charIdx = 0;
    let deleting = false;

    function tick() {
      if (currentLang !== lang) return;
      const phrase = phrases[phraseIdx];

      if (!deleting) {
        charIdx++;
        target.textContent = phrase.slice(0, charIdx);
        if (charIdx >= phrase.length) {
          deleting = true;
          typingTimer = setTimeout(tick, 2100);
          return;
        }
        typingTimer = setTimeout(tick, 38);
      } else {
        charIdx--;
        target.textContent = phrase.slice(0, charIdx);
        if (charIdx <= 0) {
          deleting = false;
          phraseIdx = (phraseIdx + 1) % phrases.length;
          typingTimer = setTimeout(tick, 360);
          return;
        }
        typingTimer = setTimeout(tick, 20);
      }
    }

    tick();
  }

  /** Periodic subtle glitch pulse on Hero title */
  function initGlitchPulse() {
    const title = document.querySelector('.hero-title');
    if (!title) return;
    setInterval(() => {
      if (isMotionOff()) return;
      title.classList.add('is-glitching');
      setTimeout(() => title.classList.remove('is-glitching'), 180);
    }, 4800);
  }

  return {
    init(lang = 'en') {
      buildHeroBreadboard();
      startTaglineTyping(lang);
      initGlitchPulse();
    },
    setLang(lang) {
      startTaglineTyping(lang);
    }
  };
})();
