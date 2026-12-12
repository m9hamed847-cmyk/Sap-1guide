window.ArchitectureModule = (function () {
  const SVG_NS = 'http://www.w3.org/2000/svg';
  function isMotionOff() {
    return document.documentElement.classList.contains('reduce-motion');
  }

  const CON_DEFS = [
    { key: 'Cp', label: 'Cp', activeLow: false },
    { key: 'Ep', label: 'Ep', activeLow: false },
    { key: 'LM', label: 'LM', activeLow: true },
    { key: 'CE', label: 'CE', activeLow: true },
    { key: 'LI', label: 'LI', activeLow: true },
    { key: 'EI', label: 'EI', activeLow: true },
    { key: 'LA', label: 'LA', activeLow: true },
    { key: 'EA', label: 'EA', activeLow: false },
    { key: 'SU', label: 'SU', activeLow: false },
    { key: 'EU', label: 'EU', activeLow: false },
    { key: 'LB', label: 'LB', activeLow: true },
    { key: 'LO', label: 'LO', activeLow: true }
  ];

  const BLOCK_INFO = {
    pc: {
      titleEn: 'Program Counter (PC)',
      titleAr: 'عدّاد البرنامج (PC)',
      bits: '4-BIT',
      descEn: 'Holds the 4-bit RAM address of the next instruction to fetch. Increments during T2 (Cp) and drives the W-Bus during T1 (Ep).',
      descAr: 'يحتفظ بعنوان الذاكرة (4 بت) للتعليمة التالية. يزداد في T2 عبر Cp ويضع العنوان على ناقل W-Bus في T1 عبر Ep.',
      signals: 'Signals: Cp, Ep, CLK, CLR'
    },
    mar: {
      titleEn: 'Input & MAR',
      titleAr: 'الإدخال ومسجل العناوين (MAR)',
      bits: '4-BIT',
      descEn: 'Memory Address Register latches the 4-bit address from the W-Bus when L̄M is low, selecting one of the 16 RAM locations.',
      descAr: 'مسجل عناوين الذاكرة يلتقط العنوان (4 بت) من ناقل W-Bus عند انخفاض L̄M لتحديد أحد مواقع الذاكرة الـ 16.',
      signals: 'Signals: L̄M, CLK'
    },
    ram: {
      titleEn: '16 × 8 Static RAM',
      titleAr: 'ذاكرة عشوائية 16 × 8',
      bits: '16 B',
      descEn: 'Stores 16 bytes of instructions and data. When C̄E is low, outputs the addressed 8-bit word onto the W-Bus.',
      descAr: 'تخزن 16 بايت من التعليمات والبيانات. عند انخفاض C̄E تخرج الكلمة المعنونة (8 بت) إلى ناقل W-Bus.',
      signals: 'Signals: C̄E'
    },
    ir: {
      titleEn: 'Instruction Register (IR)',
      titleAr: 'مسجل التعليمات (IR)',
      bits: '8-BIT (4+4)',
      descEn: 'Latches the fetched byte (L̄I). Upper 4 bits (opcode) feed the Control Unit; lower 4 bits (operand) return to W-Bus via Ē_I.',
      descAr: 'يخزن التعليمة المجلبة (L̄I). البتات الأربعة العليا (Opcode) تتجه لوحدة التحكم، والسفلى (Operand) تعود للناقل عبر Ē_I.',
      signals: 'Signals: L̄I, Ē_I, CLK, CLR'
    },
    acc: {
      titleEn: 'Accumulator A',
      titleAr: 'المراكم (Accumulator A)',
      bits: '8-BIT',
      descEn: 'Primary 8-bit working register. Loads data from W-Bus (L̄A), outputs to W-Bus (EA), and continuously feeds the Adder/Subtractor.',
      descAr: 'مسجل العمل الرئيسي (8 بت). يحمّل البيانات من الناقل (L̄A)، ويخرجها للناقل (EA)، ويغذي وحدة الجمع والطرح باستمرار.',
      signals: 'Signals: L̄A, EA, CLK'
    },
    alu: {
      titleEn: 'Adder / Subtractor (ALU)',
      titleAr: 'وحدة الجمع والطرح (ALU)',
      bits: '8-BIT',
      descEn: 'Computes A + B when SU=0, or A - B (2’s complement) when SU=1. Places the 8-bit result onto the W-Bus when EU=1.',
      descAr: 'تحسب A + B عند SU=0 أو A - B بالمتمم الثنائي عند SU=1، وتضع النتيجة (8 بت) على الناقل عند EU=1.',
      signals: 'Signals: SU, EU'
    },
    breg: {
      titleEn: 'B Register',
      titleAr: 'مسجل B',
      bits: '8-BIT',
      descEn: 'Buffer register storing the second 8-bit operand from the W-Bus (L̄B=0) for arithmetic operations in the Adder/Subtractor.',
      descAr: 'مسجل مؤقت يخزن المعامل الثاني (8 بت) من ناقل W-Bus عند L̄B=0 لعمليات الجمع والطرح.',
      signals: 'Signals: L̄B, CLK'
    },
    outreg: {
      titleEn: 'Output Register',
      titleAr: 'مسجل الإخراج',
      bits: '8-BIT',
      descEn: 'Latches the 8-bit result from the W-Bus during an OUT instruction when L̄O goes low, holding it steady for display.',
      descAr: 'يلتقط النتيجة (8 بت) من ناقل W-Bus أثناء تعليمة OUT عند انخفاض L̄O ويثبتها للعرض.',
      signals: 'Signals: L̄O, CLK'
    },
    display: {
      titleEn: 'Binary Display (8 LEDs)',
      titleAr: 'شاشة العرض الثنائية (8 LEDs)',
      bits: '8 LEDs',
      descEn: 'Row of 8 LEDs driven by the Output Register showing the final computed binary value in real time.',
      descAr: 'صف من 8 مصابيح LED موصلة بمسجل الإخراج لعرض القيمة الثنائية النهائية المحسوبة لحظياً.',
      signals: 'Driven directly by Output Register (8-bit)'
    },
    control: {
      titleEn: 'Control Unit & Ring Counter',
      titleAr: 'وحدة التحكم وعداد الحلقات',
      bits: 'T1–T6 / 12-BIT CON',
      descEn: 'Contains the T1–T6 Ring Counter and Control Matrix. Decodes IR opcode + T-state into the 12-bit CON control word.',
      descAr: 'تحتوي على عداد الحلقات T1–T6 ومصفوفة التحكم. تفك شيفرة التعليمة مع الحالة الزمنية لإنتاج كلمة التحكم CON (12 بت).',
      signals: 'CON: Cp Ep L̄M C̄E L̄I Ē_I L̄A EA SU EU L̄B L̄O'
    }
  };

  const INITIAL_RAM = {
    0x0: 0x19,
    0x1: 0x2A,
    0x2: 0x3B,
    0x3: 0xE0,
    0x4: 0xF0,
    0x9: 0x0A,
    0xA: 0x05,
    0xB: 0x03
  };

  const OPCODE_NAMES = {
    0x1: 'LDA',
    0x2: 'ADD',
    0x3: 'SUB',
    0xE: 'OUT',
    0xF: 'HLT'
  };

  let currentLang = 'en';
  let isPlaying = false;
  let speedMultiplier = 1;
  let playTimer = null;
  let pulseAnimFrame = null;
  let lastEvalResult = null;

  let state = {
    pc: 0,
    mar: 0,
    ir: 0,
    a: 0,
    b: 0,
    alu: 0,
    out: 0,
    tIndex: 0,
    halted: false,
    ram: { ...INITIAL_RAM }
  };

  const dom = {
    svg: null,
    blocks: {},
    regTexts: {},
    tNodes: {},
    conTexts: {},
    conBitHtml: {},
    busConns: {},
    sigLines: {},
    sigLabels: {},
    displayLeds: [],
    pulseLayer: null
  };

  function svgEl(tag, attrs = {}, parent = null) {
    const node = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) {
      node.setAttribute(k, v);
    }
    if (parent) parent.appendChild(node);
    return node;
  }

  function drawSignalLabel(parent, x, y, text, activeLow = false, id = '') {
    const g = svgEl('g', { class: 'signal-label', ...(id ? { id } : {}) }, parent);
    const t = svgEl('text', {
      x, y,
      'text-anchor': 'middle',
      'font-family': 'Space Grotesk, monospace',
      'font-size': '11.5',
      'font-weight': '700'
    }, g);
    t.textContent = text;
    if (activeLow) {

      const barWidth = text.length > 1 ? 8 : 11;
      const startX = x - (text.length * 3.3);
      svgEl('line', {
        x1: startX, y1: y - 11.5, x2: startX + barWidth, y2: y - 11.5,
        stroke: 'currentColor', 'stroke-width': '1.5'
      }, g);
    }
    return g;
  }

  function hex2(n) {
    return '0x' + (n & 0xff).toString(16).toUpperCase().padStart(2, '0');
  }

  function hex1(n) {
    return (n & 0xf).toString(16).toUpperCase() + 'H';
  }

  function formatOverlineHTML(def) {
    if (!def.activeLow) return def.label;
    const first = def.label[0];
    const rest = def.label.slice(1);
    return `<span class="ov">${first}</span>${rest}`;
  }

  function buildSchematicSVG() {
    const svg = document.getElementById('sap1-diagram-svg');
    if (!svg) return;
    dom.svg = svg;
    svg.innerHTML = '';

    const defs = svgEl('defs', {}, svg);
    ['slate', 'teal'].forEach((colorKey) => {
      const marker = svgEl('marker', {
        id: `arrow-${colorKey}`,
        viewBox: '0 0 10 10',
        refX: '8', refY: '5',
        markerWidth: '6', markerHeight: '6',
        orient: 'auto-start-reverse'
      }, defs);
      svgEl('path', {
        d: 'M 0 1.5 L 8.5 5 L 0 8.5 z',
        fill: colorKey === 'teal' ? '#F59E0B' : '#3A3F52'
      }, marker);
    });

    const gridG = svgEl('g', { opacity: '0.18' }, svg);
    for (let x = 40; x < 1120; x += 40) {
      svgEl('line', { x1: x, y1: 0, x2: x, y2: 790, stroke: '#3A3F52', 'stroke-width': '0.6' }, gridG);
    }
    for (let y = 40; y < 790; y += 40) {
      svgEl('line', { x1: 0, y1: y, x2: 1120, y2: y, stroke: '#3A3F52', 'stroke-width': '0.6' }, gridG);
    }

    const wbusG = svgEl('g', {}, svg);
    svgEl('line', { x1: 560, y1: 42, x2: 560, y2: 650, class: 'wbus-core' }, wbusG);
    svgEl('rect', {
      x: 516, y: 12, width: 88, height: 24, rx: 6,
      fill: '#0B0D13', stroke: '#F59E0B', 'stroke-width': '1.6'
    }, wbusG);
    const wLabel = svgEl('text', {
      x: 560, y: 28, 'text-anchor': 'middle', fill: '#F59E0B',
      'font-family': 'Orbitron, sans-serif', 'font-size': '12', 'font-weight': '800'
    }, wbusG);
    wLabel.textContent = 'W BUS (8)';

    const connG = svgEl('g', {}, svg);

    function addConn(id, d, bitWidth = '', bitPos = null) {
      const p = svgEl('path', {
        d,
        class: 'bus-conn',
        'marker-end': 'url(#arrow-slate)'
      }, connG);
      dom.busConns[id] = p;
      if (bitWidth && bitPos) {
        svgEl('rect', {
          x: bitPos.x - 10, y: bitPos.y - 9, width: 20, height: 18, rx: 4,
          fill: '#0B0D13', stroke: '#3A3F52', 'stroke-width': '1'
        }, connG);
        const bt = svgEl('text', {
          x: bitPos.x, y: bitPos.y + 4, 'text-anchor': 'middle',
          fill: '#9DB1CB', 'font-family': 'Orbitron, sans-serif', 'font-size': '10', 'font-weight': '700'
        }, connG);
        bt.textContent = bitWidth;
      }
    }

    addConn('pc_to_bus', 'M 380 85 H 546', '4', { x: 465, y: 85 });
    addConn('bus_to_mar', 'M 548 195 H 390', '4', { x: 465, y: 195 });
    addConn('mar_to_ram', 'M 250 235 V 268', '4', { x: 266, y: 252 });
    addConn('ram_to_bus', 'M 380 315 H 546', '8', { x: 465, y: 315 });
    addConn('bus_to_ir', 'M 548 430 H 390', '8', { x: 465, y: 430 });
    addConn('ir_to_bus', 'M 380 462 H 546', '4', { x: 465, y: 462 });
    addConn('ir_to_ctrl', 'M 250 486 V 540', '4', { x: 266, y: 513 });

    addConn('bus_to_acc', 'M 572 72 H 730', '8', { x: 650, y: 72 });
    addConn('acc_to_bus', 'M 738 102 H 574', '8', { x: 650, y: 102 });
    addConn('acc_to_alu', 'M 860 128 V 184', '8', { x: 878, y: 156 });
    addConn('alu_to_bus', 'M 738 232 H 574', '8', { x: 650, y: 232 });
    addConn('bus_to_breg', 'M 572 356 H 730', '8', { x: 650, y: 356 });
    addConn('breg_to_alu', 'M 860 316 V 280', '8', { x: 878, y: 298 });
    addConn('bus_to_out', 'M 572 482 H 730', '8', { x: 650, y: 482 });
    addConn('out_to_disp', 'M 860 524 V 576', '8', { x: 878, y: 550 });

    const blocksG = svgEl('g', {}, svg);

    function createBlock(key, x, y, w, h, title, sub, regId = null) {
      const g = svgEl('g', { class: 'sap-block', 'data-block': key, tabindex: '0' }, blocksG);
      svgEl('rect', { x, y, width: w, height: h, rx: 10, class: 'block-box' }, g);

      const t1 = svgEl('text', {
        x: x + w / 2, y: y + 26, 'text-anchor': 'middle',
        fill: '#F4F2EE', 'font-family': 'Orbitron, sans-serif', 'font-size': '15', 'font-weight': '700'
      }, g);
      t1.textContent = title;

      const t2 = svgEl('text', {
        x: x + w / 2, y: y + 44, 'text-anchor': 'middle',
        fill: '#9DB1CB', 'font-family': 'Space Grotesk, monospace', 'font-size': '11'
      }, g);
      t2.textContent = sub;

      if (regId) {
        svgEl('rect', {
          x: x + w / 2 - 48, y: y + 54, width: 96, height: 22, rx: 5,
          fill: '#0B0D13', stroke: '#3A3F52', 'stroke-width': '1.2'
        }, g);
        const rt = svgEl('text', {
          x: x + w / 2, y: y + 69, 'text-anchor': 'middle',
          fill: '#F59E0B', 'font-family': 'Space Grotesk, monospace', 'font-size': '13.5', 'font-weight': '700'
        }, g);
        dom.regTexts[regId] = rt;
      }

      dom.blocks[key] = g;
      return g;
    }

    createBlock('pc', 130, 44, 250, 84, 'Program Counter', '4-Bit Address', 'pc');
    createBlock('mar', 130, 152, 250, 84, 'Input and MAR', '4-Bit Memory Address', 'mar');
    createBlock('ram', 130, 274, 250, 84, '16 × 8 RAM', 'Static Memory Array', 'ram');
    createBlock('ir', 130, 402, 250, 84, 'Instruction Register', '4-Bit Opcode | 4-Bit Addr', 'ir');

    createBlock('acc', 740, 44, 240, 84, 'Accumulator A', '8-Bit Working Register', 'acc');
    createBlock('alu', 740, 190, 240, 84, 'Adder / Subtractor', '8-Bit ALU (2’s Comp)', 'alu');
    createBlock('breg', 740, 316, 240, 84, 'B Register', '8-Bit Operand Buffer', 'breg');
    createBlock('outreg', 740, 440, 240, 84, 'Output Register', '8-Bit Display Latch', 'outreg');

    const dispG = svgEl('g', { class: 'sap-block', 'data-block': 'display', tabindex: '0' }, blocksG);
    svgEl('rect', { x: 720, y: 582, width: 280, height: 96, rx: 10, class: 'block-box' }, dispG);
    const dispTitle = svgEl('text', {
      x: 860, y: 608, 'text-anchor': 'middle',
      fill: '#F4F2EE', 'font-family': 'Orbitron, sans-serif', 'font-size': '13.5', 'font-weight': '700'
    }, dispG);
    dispTitle.textContent = 'Binary Display';

    dom.displayLeds = [];
    for (let i = 0; i < 8; i++) {
      const lx = 748 + i * 32;
      const led = svgEl('circle', {
        cx: lx, cy: 642, r: 10,
        fill: '#0B0D13', stroke: '#3A3F52', 'stroke-width': '2'
      }, dispG);
      const bitLbl = svgEl('text', {
        x: lx, y: 667, 'text-anchor': 'middle',
        fill: '#9DB1CB', 'font-family': 'Space Grotesk, monospace', 'font-size': '9.5'
      }, dispG);
      bitLbl.textContent = `D${7 - i}`;
      dom.displayLeds.push(led);
    }
    dom.blocks.display = dispG;

    const ctrlG = svgEl('g', { class: 'sap-block', 'data-block': 'control', tabindex: '0' }, blocksG);
    svgEl('rect', { x: 60, y: 546, width: 452, height: 214, rx: 12, class: 'block-box' }, ctrlG);

    const ctrlTitle = svgEl('text', {
      x: 286, y: 572, 'text-anchor': 'middle',
      fill: '#F4F2EE', 'font-family': 'Orbitron, sans-serif', 'font-size': '14', 'font-weight': '800'
    }, ctrlG);
    ctrlTitle.textContent = 'Control Unit (Controller–Sequencer)';

    svgEl('rect', {
      x: 82, y: 588, width: 408, height: 64, rx: 8,
      fill: '#0B0D13', stroke: '#3A3F52', 'stroke-width': '1.4'
    }, ctrlG);
    const rcLbl = svgEl('text', {
      x: 96, y: 607, fill: '#9DB1CB',
      'font-family': 'Orbitron, sans-serif', 'font-size': '10.5', 'font-weight': '700'
    }, ctrlG);
    rcLbl.textContent = 'RING COUNTER';

    dom.tNodes = {};
    for (let i = 1; i <= 6; i++) {
      const tx = 96 + (i - 1) * 64;
      const box = svgEl('rect', {
        x: tx, y: 616, width: 54, height: 26, rx: 6,
        fill: '#161923', stroke: '#3A3F52', 'stroke-width': '1.5'
      }, ctrlG);
      const txt = svgEl('text', {
        x: tx + 27, y: 634, 'text-anchor': 'middle',
        fill: '#9DB1CB', 'font-family': 'Orbitron, sans-serif', 'font-size': '12', 'font-weight': '700'
      }, ctrlG);
      txt.textContent = `T${i}`;
      dom.tNodes[`T${i}`] = { box, txt };
    }

    svgEl('rect', {
      x: 82, y: 664, width: 408, height: 80, rx: 8,
      fill: '#0B0D13', stroke: '#3A3F52', 'stroke-width': '1.4'
    }, ctrlG);
    const conHeader = svgEl('text', {
      x: 96, y: 682, fill: '#F59E0B',
      'font-family': 'Orbitron, sans-serif', 'font-size': '10.5', 'font-weight': '700'
    }, ctrlG);
    conHeader.textContent = 'CON =';

    dom.conTexts = {};
    CON_DEFS.forEach((def, idx) => {
      const cx = 104 + idx * 32;
      drawSignalLabel(ctrlG, cx, 704, def.label, def.activeLow, `svg-con-lbl-${def.key}`);
      const bitBox = svgEl('rect', {
        x: cx - 11, y: 712, width: 22, height: 22, rx: 4,
        fill: '#161923', stroke: '#3A3F52', 'stroke-width': '1.2'
      }, ctrlG);
      const bitVal = svgEl('text', {
        x: cx, y: 727, 'text-anchor': 'middle',
        fill: '#F4F2EE', 'font-family': 'Orbitron, sans-serif', 'font-size': '11.5', 'font-weight': '800'
      }, ctrlG);
      bitVal.textContent = def.activeLow ? '1' : '0';
      dom.conTexts[def.key] = { bitBox, bitVal };
    });
    dom.blocks.control = ctrlG;

    const sigG = svgEl('g', {}, svg);

    function addSig(id, lineCoords, labelPos, text, activeLow = false) {
      const line = svgEl('path', {
        d: `M ${lineCoords.x1} ${lineCoords.y1} L ${lineCoords.x2} ${lineCoords.y2}`,
        class: 'signal-line'
      }, sigG);
      const lbl = drawSignalLabel(sigG, labelPos.x, labelPos.y, text, activeLow);
      dom.sigLines[id] = line;
      dom.sigLabels[id] = lbl;
    }

    addSig('Cp', { x1: 92, y1: 60, x2: 130, y2: 60 }, { x: 74, y: 64 }, 'Cp', false);
    addSig('Ep', { x1: 92, y1: 80, x2: 130, y2: 80 }, { x: 74, y: 84 }, 'Ep', false);
    addSig('PC_CLK', { x1: 92, y1: 100, x2: 130, y2: 100 }, { x: 70, y: 104 }, 'CLK', false);
    addSig('PC_CLR', { x1: 92, y1: 118, x2: 130, y2: 118 }, { x: 70, y: 122 }, 'CLR', false);

    addSig('LM', { x1: 92, y1: 178, x2: 130, y2: 178 }, { x: 72, y: 182 }, 'LM', true);
    addSig('MAR_CLK', { x1: 92, y1: 208, x2: 130, y2: 208 }, { x: 70, y: 212 }, 'CLK', false);

    addSig('CE', { x1: 92, y1: 316, x2: 130, y2: 316 }, { x: 72, y: 320 }, 'CE', true);

    addSig('LI', { x1: 92, y1: 416, x2: 130, y2: 416 }, { x: 72, y: 420 }, 'LI', true);
    addSig('EI', { x1: 92, y1: 436, x2: 130, y2: 436 }, { x: 72, y: 440 }, 'EI', true);
    addSig('IR_CLK', { x1: 92, y1: 456, x2: 130, y2: 456 }, { x: 70, y: 460 }, 'CLK', false);
    addSig('IR_CLR', { x1: 92, y1: 476, x2: 130, y2: 476 }, { x: 70, y: 480 }, 'CLR', false);

    addSig('LA', { x1: 980, y1: 64, x2: 1020, y2: 64 }, { x: 1040, y: 68 }, 'LA', true);
    addSig('EA', { x1: 980, y1: 86, x2: 1020, y2: 86 }, { x: 1040, y: 90 }, 'EA', false);
    addSig('ACC_CLK', { x1: 980, y1: 108, x2: 1020, y2: 108 }, { x: 1044, y: 112 }, 'CLK', false);

    addSig('SU', { x1: 980, y1: 218, x2: 1020, y2: 218 }, { x: 1040, y: 222 }, 'SU', false);
    addSig('EU', { x1: 980, y1: 246, x2: 1020, y2: 246 }, { x: 1040, y: 250 }, 'EU', false);

    addSig('LB', { x1: 980, y1: 344, x2: 1020, y2: 344 }, { x: 1040, y: 348 }, 'LB', true);
    addSig('B_CLK', { x1: 980, y1: 372, x2: 1020, y2: 372 }, { x: 1044, y: 376 }, 'CLK', false);

    addSig('LO', { x1: 980, y1: 468, x2: 1020, y2: 468 }, { x: 1040, y: 472 }, 'LO', true);
    addSig('OUT_CLK', { x1: 980, y1: 496, x2: 1020, y2: 496 }, { x: 1044, y: 500 }, 'CLK', false);

    svgEl('path', {
      d: 'M 512 650 H 532 V 768 H 42 V 60 H 60',
      fill: 'none', stroke: '#3A3F52', 'stroke-width': '1.2', 'stroke-dasharray': '4 4', opacity: '0.6'
    }, sigG);

    dom.pulseLayer = svgEl('g', { id: 'sap1-pulse-layer' }, svg);

    const conBar = document.getElementById('con-word-bits');
    if (conBar) {
      conBar.innerHTML = '';
      dom.conBitHtml = {};
      CON_DEFS.forEach((def) => {
        const cell = document.createElement('div');
        cell.className = 'con-bit-cell';
        cell.innerHTML = `
          <span class="con-bit-name">${formatOverlineHTML(def)}</span>
          <span class="con-bit-val">${def.activeLow ? '1' : '0'}</span>
        `;
        conBar.appendChild(cell);
        dom.conBitHtml[def.key] = cell;
      });
    }

    attachBlockTooltips();
  }

  function attachBlockTooltips() {
    const tooltip = document.getElementById('arch-tooltip');
    const titleEl = document.getElementById('tooltip-title');
    const bitsEl = document.getElementById('tooltip-bits');
    const descEl = document.getElementById('tooltip-desc');
    const sigEl = document.getElementById('tooltip-signals');
    if (!tooltip || !dom.svg) return;

    function showTooltip(key) {
      const info = BLOCK_INFO[key];
      if (!info) return;
      dom.svg.classList.add('has-hover');
      Object.values(dom.blocks).forEach((b) => b.classList.remove('is-hovered'));
      dom.blocks[key]?.classList.add('is-hovered');

      titleEl.textContent = currentLang === 'ar' ? info.titleAr : info.titleEn;
      bitsEl.textContent = info.bits;
      descEl.textContent = currentLang === 'ar' ? info.descAr : info.descEn;
      sigEl.textContent = info.signals;
      const rightSideBlocks = ['acc', 'alu', 'breg', 'outreg', 'display'];
      if (rightSideBlocks.includes(key)) {
        tooltip.style.left = '16px';
        tooltip.style.right = 'auto';
      } else {
        tooltip.style.right = '16px';
        tooltip.style.left = 'auto';
      }
      tooltip.hidden = false;
    }

    function hideTooltip() {
      dom.svg.classList.remove('has-hover');
      Object.values(dom.blocks).forEach((b) => b.classList.remove('is-hovered'));
      tooltip.hidden = true;
    }

    let activeTooltipKey = null;

    Object.entries(dom.blocks).forEach(([key, node]) => {
      node.addEventListener('mouseenter', () => {
        activeTooltipKey = key;
        showTooltip(key);
      });
      node.addEventListener('mouseleave', () => {
        activeTooltipKey = null;
        hideTooltip();
      });
      node.addEventListener('focus', () => {
        activeTooltipKey = key;
        showTooltip(key);
      });
      node.addEventListener('blur', () => {
        activeTooltipKey = null;
        hideTooltip();
      });
      node.addEventListener('click', (e) => {
        e.stopPropagation();
        if (activeTooltipKey === key && !tooltip.hidden) {
          activeTooltipKey = null;
          hideTooltip();
        } else {
          activeTooltipKey = key;
          showTooltip(key);
        }
      });
    });

    document.addEventListener('click', (e) => {
      if (!tooltip.hidden && !e.target.closest('.sap-block')) {
        activeTooltipKey = null;
        hideTooltip();
      }
    });
  }

  function evaluateMicroStep() {
    const t = state.tIndex + 1;
    const opcode = (state.ir >> 4) & 0xf;
    const operand = state.ir & 0xf;
    const instrName = OPCODE_NAMES[opcode] || 'NOP';

    const con = {
      Cp: 0, Ep: 0, LM: 1, CE: 1, LI: 1, EI: 1,
      LA: 1, EA: 0, SU: 0, EU: 0, LB: 1, LO: 1
    };
    const activeBlocks = ['control'];
    const activeConns = [];
    const activeSignals = [];
    let pulseWaypoints = null;
    let opTextEn = '';
    let opTextAr = '';

    if (t === 1) {
      con.Ep = 1;
      con.LM = 0;
      state.mar = state.pc;
      activeBlocks.push('pc', 'mar');
      activeConns.push('pc_to_bus', 'bus_to_mar');
      activeSignals.push('Ep', 'LM');
      pulseWaypoints = [{ x: 380, y: 85 }, { x: 560, y: 85 }, { x: 560, y: 195 }, { x: 380, y: 195 }];
      opTextEn = `T1 Address: PC (${hex1(state.pc)}) → W-Bus → MAR`;
      opTextAr = `T1 عنونة: عداد البرنامج (${hex1(state.pc)}) ← W-Bus ← MAR`;
    } else if (t === 2) {
      con.Cp = 1;
      state.pc = (state.pc + 1) & 0xf;
      activeBlocks.push('pc');
      activeSignals.push('Cp', 'PC_CLK');
      opTextEn = `T2 Increment: PC increments to ${hex1(state.pc)}`;
      opTextAr = `T2 زيادة: زيادة عداد البرنامج إلى ${hex1(state.pc)}`;
    } else if (t === 3) {
      con.CE = 0;
      con.LI = 0;
      state.ir = state.ram[state.mar] ?? 0xf0;
      activeBlocks.push('ram', 'ir');
      activeConns.push('mar_to_ram', 'ram_to_bus', 'bus_to_ir');
      activeSignals.push('CE', 'LI', 'IR_CLK');
      pulseWaypoints = [{ x: 380, y: 315 }, { x: 560, y: 315 }, { x: 560, y: 430 }, { x: 380, y: 430 }];
      const nextOp = OPCODE_NAMES[(state.ir >> 4) & 0xf] || 'NOP';
      opTextEn = `T3 Memory: RAM[${hex1(state.mar)}] (${hex2(state.ir)} = ${nextOp}) → W-Bus → IR`;
      opTextAr = `T3 ذاكرة: جلب ${hex2(state.ir)} (${nextOp}) من RAM ← W-Bus ← IR`;
    } else if (t === 4) {
      if (instrName === 'LDA' || instrName === 'ADD' || instrName === 'SUB') {
        con.EI = 0;
        con.LM = 0;
        state.mar = operand;
        activeBlocks.push('ir', 'mar');
        activeConns.push('ir_to_ctrl', 'ir_to_bus', 'bus_to_mar');
        activeSignals.push('EI', 'LM', 'MAR_CLK');
        pulseWaypoints = [{ x: 380, y: 462 }, { x: 560, y: 462 }, { x: 560, y: 195 }, { x: 380, y: 195 }];
        opTextEn = `T4 Execute (${instrName}): IR operand (${hex1(operand)}) → W-Bus → MAR`;
        opTextAr = `T4 تنفيذ (${instrName}): معامل التعليمة (${hex1(operand)}) ← W-Bus ← MAR`;
      } else if (instrName === 'OUT') {
        con.EA = 1;
        con.LO = 0;
        state.out = state.a;
        activeBlocks.push('acc', 'outreg', 'display');
        activeConns.push('acc_to_bus', 'bus_to_out', 'out_to_disp');
        activeSignals.push('EA', 'LO', 'OUT_CLK');
        pulseWaypoints = [{ x: 740, y: 102 }, { x: 560, y: 102 }, { x: 560, y: 482 }, { x: 740, y: 482 }];
        opTextEn = `T4 Execute (OUT): Accumulator (${hex2(state.a)}) → W-Bus → Output Register & LEDs`;
        opTextAr = `T4 تنفيذ (OUT): المراكم (${hex2(state.a)}) ← W-Bus ← مسجل الإخراج والمصابيح`;
      } else {
        state.halted = true;
        activeBlocks.push('ir');
        activeConns.push('ir_to_ctrl');
        opTextEn = `T4 Execute (HLT): Program Halted — Resetting cycle on next step`;
        opTextAr = `T4 تنفيذ (HLT): توقف المعالج — ستعاد الدورة في الخطوة التالية`;
      }
    } else if (t === 5) {
      if (instrName === 'LDA') {
        con.CE = 0;
        con.LA = 0;
        state.a = state.ram[state.mar] ?? 0;
        state.alu = (state.a + state.b) & 0xff;
        activeBlocks.push('ram', 'acc');
        activeConns.push('mar_to_ram', 'ram_to_bus', 'bus_to_acc');
        activeSignals.push('CE', 'LA', 'ACC_CLK');
        pulseWaypoints = [{ x: 380, y: 315 }, { x: 560, y: 315 }, { x: 560, y: 72 }, { x: 740, y: 72 }];
        opTextEn = `T5 Execute (LDA): RAM[${hex1(state.mar)}] (${hex2(state.a)}) → W-Bus → Accumulator A`;
        opTextAr = `T5 تنفيذ (LDA): تحميل ${hex2(state.a)} من RAM ← W-Bus ← المراكم A`;
      } else if (instrName === 'ADD' || instrName === 'SUB') {
        con.CE = 0;
        con.LB = 0;
        state.b = state.ram[state.mar] ?? 0;
        state.alu = instrName === 'SUB' ? (state.a - state.b) & 0xff : (state.a + state.b) & 0xff;
        activeBlocks.push('ram', 'breg');
        activeConns.push('mar_to_ram', 'ram_to_bus', 'bus_to_breg');
        activeSignals.push('CE', 'LB', 'B_CLK');
        pulseWaypoints = [{ x: 380, y: 315 }, { x: 560, y: 315 }, { x: 560, y: 356 }, { x: 740, y: 356 }];
        opTextEn = `T5 Execute (${instrName}): RAM[${hex1(state.mar)}] (${hex2(state.b)}) → W-Bus → B Register`;
        opTextAr = `T5 تنفيذ (${instrName}): تحميل ${hex2(state.b)} من RAM ← W-Bus ← مسجل B`;
      } else {
        opTextEn = `T5 Idle (${instrName}): No micro-operation`;
        opTextAr = `T5 انتظار (${instrName}): لا توجد عملية دقيقة`;
      }
    } else if (t === 6) {
      if (instrName === 'ADD') {
        con.EU = 1;
        con.LA = 0;
        state.alu = (state.a + state.b) & 0xff;
        state.a = state.alu;
        activeBlocks.push('alu', 'acc', 'breg');
        activeConns.push('acc_to_alu', 'breg_to_alu', 'alu_to_bus', 'bus_to_acc');
        activeSignals.push('EU', 'LA', 'ACC_CLK');
        pulseWaypoints = [{ x: 740, y: 232 }, { x: 560, y: 232 }, { x: 560, y: 72 }, { x: 740, y: 72 }];
        opTextEn = `T6 Execute (ADD): ALU sum (${hex2(state.a)}) → W-Bus → Accumulator A`;
        opTextAr = `T6 تنفيذ (ADD): ناتج الجمع (${hex2(state.a)}) ← W-Bus ← المراكم A`;
      } else if (instrName === 'SUB') {
        con.SU = 1;
        con.EU = 1;
        con.LA = 0;
        state.alu = (state.a - state.b) & 0xff;
        state.a = state.alu;
        activeBlocks.push('alu', 'acc', 'breg');
        activeConns.push('acc_to_alu', 'breg_to_alu', 'alu_to_bus', 'bus_to_acc');
        activeSignals.push('SU', 'EU', 'LA', 'ACC_CLK');
        pulseWaypoints = [{ x: 740, y: 232 }, { x: 560, y: 232 }, { x: 560, y: 72 }, { x: 740, y: 72 }];
        opTextEn = `T6 Execute (SUB): ALU diff (${hex2(state.a)}) → W-Bus → Accumulator A`;
        opTextAr = `T6 تنفيذ (SUB): ناتج الطرح (${hex2(state.a)}) ← W-Bus ← المراكم A`;
      } else {
        opTextEn = `T6 Idle (${instrName}): Cycle complete`;
        opTextAr = `T6 انتظار (${instrName}): اكتملت الدورة`;
      }
    }

    return { t, con, activeBlocks, activeConns, activeSignals, pulseWaypoints, opTextEn, opTextAr };
  }

  function animateBusPulse(waypoints) {
    if (!dom.pulseLayer) return;
    dom.pulseLayer.innerHTML = '';
    if (!waypoints || waypoints.length < 2 || isMotionOff()) return;

    if (pulseAnimFrame) cancelAnimationFrame(pulseAnimFrame);

    const pulse = svgEl('circle', {
      cx: waypoints[0].x,
      cy: waypoints[0].y,
      r: 7,
      fill: '#F59E0B',
      stroke: '#F4F2EE',
      'stroke-width': '2'
    }, dom.pulseLayer);
    pulse.style.filter = 'drop-shadow(0 0 10px #F59E0B)';

    const segments = [];
    let totalLen = 0;
    for (let i = 0; i < waypoints.length - 1; i++) {
      const l = Math.hypot(waypoints[i + 1].x - waypoints[i].x, waypoints[i + 1].y - waypoints[i].y);
      segments.push(l);
      totalLen += l;
    }

    const duration = Math.max(260, 620 / speedMultiplier);
    const start = performance.now();

    function frame(now) {
      const progress = Math.min(1, (now - start) / duration);
      const targetDist = progress * totalLen;
      let acc = 0;
      for (let i = 0; i < segments.length; i++) {
        if (acc + segments[i] >= targetDist || i === segments.length - 1) {
          const lt = segments[i] > 0 ? (targetDist - acc) / segments[i] : 0;
          const x = waypoints[i].x + (waypoints[i + 1].x - waypoints[i].x) * lt;
          const y = waypoints[i].y + (waypoints[i + 1].y - waypoints[i].y) * lt;
          pulse.setAttribute('cx', x);
          pulse.setAttribute('cy', y);
          break;
        }
        acc += segments[i];
      }
      if (progress < 1) {
        pulseAnimFrame = requestAnimationFrame(frame);
      } else {
        pulse.setAttribute('opacity', '0');
      }
    }

    pulseAnimFrame = requestAnimationFrame(frame);
  }

  function renderState(evalResult = null) {

    if (dom.regTexts.pc) dom.regTexts.pc.textContent = `PC: ${hex1(state.pc)}`;
    if (dom.regTexts.mar) dom.regTexts.mar.textContent = `MAR: ${hex1(state.mar)}`;
    if (dom.regTexts.ram) dom.regTexts.ram.textContent = `[${hex1(state.mar)}]=${hex2(state.ram[state.mar] ?? 0)}`;
    const opName = OPCODE_NAMES[(state.ir >> 4) & 0xf] || '---';
    if (dom.regTexts.ir) dom.regTexts.ir.textContent = `${opName} ${hex1(state.ir & 0xf)}`;
    if (dom.regTexts.acc) dom.regTexts.acc.textContent = `A: ${hex2(state.a)}`;
    if (dom.regTexts.alu) dom.regTexts.alu.textContent = `ALU: ${hex2(state.alu)}`;
    if (dom.regTexts.breg) dom.regTexts.breg.textContent = `B: ${hex2(state.b)}`;
    if (dom.regTexts.outreg) dom.regTexts.outreg.textContent = `OUT: ${hex2(state.out)}`;

    const binOut = (state.out & 0xff).toString(2).padStart(8, '0');
    dom.displayLeds.forEach((led, idx) => {
      if (binOut[idx] === '1') {
        led.setAttribute('fill', '#F59E0B');
        led.setAttribute('stroke', '#F4F2EE');
        led.style.filter = 'drop-shadow(0 0 8px #F59E0B)';
      } else {
        led.setAttribute('fill', '#0B0D13');
        led.setAttribute('stroke', '#3A3F52');
        led.style.filter = 'none';
      }
    });

    Object.values(dom.blocks).forEach((b) => b.classList.remove('is-active'));
    Object.values(dom.busConns).forEach((c) => {
      c.classList.remove('is-active');
      c.setAttribute('marker-end', 'url(#arrow-slate)');
    });
    Object.values(dom.sigLines).forEach((l) => l.classList.remove('is-active'));
    Object.values(dom.sigLabels).forEach((l) => l.classList.remove('is-active'));

    const activeT = `T${state.tIndex + 1}`;
    Object.entries(dom.tNodes).forEach(([k, obj]) => {
      const isCurr = k === activeT;
      obj.box.setAttribute('stroke', isCurr ? '#F59E0B' : '#3A3F52');
      obj.box.setAttribute('fill', isCurr ? 'rgba(245, 158, 11, 0.22)' : '#161923');
      obj.txt.setAttribute('fill', isCurr ? '#F59E0B' : '#9DB1CB');
    });

    const tEl = document.getElementById('sim-tstate');
    const iEl = document.getElementById('sim-instr');
    const oEl = document.getElementById('sim-op');
    if (tEl) tEl.textContent = activeT;
    if (iEl) iEl.textContent = state.ir ? `${opName} ${hex1(state.ir & 0xf)}` : 'READY';

    if (!evalResult) {

      CON_DEFS.forEach((def) => updateConBit(def, def.activeLow ? 1 : 0));
      if (oEl) {
        oEl.textContent =
          currentLang === 'ar'
            ? 'جاهز — اضغط تشغيل أو خطوة لبدء دورة الجلب والتنفيذ'
            : 'Ready — Press Play or Step to begin Fetch/Execute cycle';
      }
      return;
    }

    evalResult.activeBlocks.forEach((b) => dom.blocks[b]?.classList.add('is-active'));
    evalResult.activeConns.forEach((c) => {
      const node = dom.busConns[c];
      if (node) {
        node.classList.add('is-active');
        node.setAttribute('marker-end', 'url(#arrow-teal)');
      }
    });
    evalResult.activeSignals.forEach((s) => {
      dom.sigLines[s]?.classList.add('is-active');
      dom.sigLabels[s]?.classList.add('is-active');
    });

    CON_DEFS.forEach((def) => {
      updateConBit(def, evalResult.con[def.key]);
    });

    if (oEl) {
      oEl.textContent = currentLang === 'ar' ? evalResult.opTextAr : evalResult.opTextEn;
    }

    if (evalResult.pulseWaypoints) {
      animateBusPulse(evalResult.pulseWaypoints);
    }
  }

  function updateConBit(def, val) {
    const asserted = def.activeLow ? val === 0 : val === 1;
    const svgObj = dom.conTexts[def.key];
    if (svgObj) {
      svgObj.bitVal.textContent = String(val);
      svgObj.bitVal.setAttribute('fill', asserted ? '#F59E0B' : '#F4F2EE');
      svgObj.bitBox.setAttribute('stroke', asserted ? '#F59E0B' : '#3A3F52');
      svgObj.bitBox.setAttribute('fill', asserted ? 'rgba(245, 158, 11, 0.2)' : '#161923');
    }
    const htmlCell = dom.conBitHtml[def.key];
    if (htmlCell) {
      htmlCell.classList.toggle('is-asserted', asserted);
      const valSpan = htmlCell.querySelector('.con-bit-val');
      if (valSpan) valSpan.textContent = String(val);
    }
  }

  function stepSimulation() {
    if (state.halted) {
      resetSimulation(false);
    }
    const res = evaluateMicroStep();
    lastEvalResult = res;
    renderState(res);

    state.tIndex = (state.tIndex + 1) % 6;
  }

  function resetSimulation(stopPlay = true) {
    if (stopPlay) pauseSimulation();
    lastEvalResult = null;
    state = {
      pc: 0,
      mar: 0,
      ir: 0,
      a: 0,
      b: 0,
      alu: 0,
      out: 0,
      tIndex: 0,
      halted: false,
      ram: { ...INITIAL_RAM }
    };
    if (dom.pulseLayer) dom.pulseLayer.innerHTML = '';
    renderState(null);
  }

  function scheduleNextTick() {
    if (!isPlaying) return;
    const interval = Math.round(1150 / speedMultiplier);
    playTimer = setTimeout(() => {
      stepSimulation();
      if (state.halted) {

        playTimer = setTimeout(() => {
          if (isPlaying) {
            resetSimulation(false);
            scheduleNextTick();
          }
        }, interval * 1.4);
      } else {
        scheduleNextTick();
      }
    }, interval);
  }

  function playSimulation() {
    if (isPlaying) return;
    isPlaying = true;
    updatePlayButton();
    stepSimulation();
    scheduleNextTick();
  }

  function pauseSimulation() {
    isPlaying = false;
    if (playTimer) clearTimeout(playTimer);
    playTimer = null;
    updatePlayButton();
  }

  function updatePlayButton() {
    const btn = document.getElementById('arch-play-btn');
    const lbl = document.getElementById('arch-play-label');
    const icon = btn?.querySelector('.btn-icon');
    if (!lbl || typeof TRANSLATIONS === 'undefined') return;
    lbl.textContent = isPlaying ? TRANSLATIONS[currentLang].archPause : TRANSLATIONS[currentLang].archPlay;
    if (icon) icon.textContent = isPlaying ? '❚❚' : '▶';
  }

  function bindControls() {
    document.getElementById('arch-play-btn')?.addEventListener('click', () => {
      if (isPlaying) pauseSimulation();
      else playSimulation();
    });
    document.getElementById('arch-step-btn')?.addEventListener('click', () => {
      pauseSimulation();
      stepSimulation();
    });
    document.getElementById('arch-reset-btn')?.addEventListener('click', () => {
      resetSimulation(true);
    });
    const slider = document.getElementById('arch-speed-slider');
    const badge = document.getElementById('arch-speed-value');
    slider?.addEventListener('input', (e) => {
      speedMultiplier = parseFloat(e.target.value) || 1;
      if (badge) badge.textContent = `${speedMultiplier.toFixed(2).replace(/\.00$/, '.0')}x`;
    });
  }

  return {
    init(lang = 'en') {
      currentLang = lang;
      buildSchematicSVG();
      bindControls();
      resetSimulation(true);
    },
    setLang(lang) {
      currentLang = lang;
      updatePlayButton();
      const oEl = document.getElementById('sim-op');
      if (oEl) {
        if (lastEvalResult) {
          oEl.textContent = currentLang === 'ar' ? lastEvalResult.opTextAr : lastEvalResult.opTextEn;
        } else {
          oEl.textContent =
            currentLang === 'ar'
              ? 'جاهز — اضغط تشغيل أو خطوة لبدء دورة الجلب والتنفيذ'
              : 'Ready — Press Play or Step to begin Fetch/Execute cycle';
        }
      }
    }
  };
})();
