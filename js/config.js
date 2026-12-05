/**
 * ============================================================================
 * SAP-1 COMPUTER — EDITABLE SITE CONFIGURATION & BILINGUAL CONTENT
 * ============================================================================
 * Edit TEAM_MEMBERS, GALLERY_ITEMS, PROJECT_STATS, and FOOTER_INFO below
 * to customize names, roles, photos, bios, and project details.
 *
 * COLOR PALETTE (Strict):
 *   --bg-deep: #050A22
 *   --bg-card: #172042
 *   --slate:   #3D5170
 *   --teal:    #5FC1C1
 *   --text:    #E8F1F5
 * ============================================================================
 */

/**
 * Helper to generate a clean PCB-themed SVG placeholder portrait
 * using strictly the project's 4-color palette.
 * Replace `photo` in TEAM_MEMBERS with a relative path like
 * "assets/team/ahmed.jpg" when adding real team photos.
 */
function createAvatarPlaceholder(initials, circuitSeed = 1) {
  const angle = (circuitSeed * 47) % 360;
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240">
      <defs>
        <radialGradient id="bg${circuitSeed}" cx="50%" cy="38%" r="65%">
          <stop offset="0%" stop-color="#172042"/>
          <stop offset="100%" stop-color="#050A22"/>
        </radialGradient>
      </defs>
      <rect width="240" height="240" fill="url(#bg${circuitSeed})"/>
      <g stroke="#3D5170" stroke-width="1.5" fill="none" opacity="0.55">
        <path d="M0 44 H54 L74 64 H166 L186 44 H240"/>
        <path d="M0 196 H62 L82 176 H158 L178 196 H240"/>
        <path d="M36 0 V60 L56 80 V160 L36 180 V240"/>
        <path d="M204 0 V60 L184 80 V160 L204 180 V240"/>
      </g>
      <g fill="#5FC1C1" opacity="0.75">
        <circle cx="54" cy="44" r="3"/>
        <circle cx="186" cy="44" r="3"/>
        <circle cx="62" cy="196" r="3"/>
        <circle cx="178" cy="196" r="3"/>
      </g>
      <circle cx="120" cy="120" r="76" fill="none" stroke="#3D5170" stroke-width="1.5" stroke-dasharray="6 6" transform="rotate(${angle} 120 120)"/>
      <circle cx="120" cy="96" r="28" fill="#172042" stroke="#5FC1C1" stroke-width="2"/>
      <path d="M68 182 C72 146 168 146 172 182" fill="#172042" stroke="#5FC1C1" stroke-width="2"/>
      <text x="120" y="105" text-anchor="middle" font-family="Orbitron, sans-serif" font-size="22" font-weight="700" fill="#E8F1F5">${initials}</text>
    </svg>
  `.trim();
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

/**
 * ----------------------------------------------------------------------------
 * 1. TEAM MEMBERS (Easy-to-edit array)
 * Fields: { name, role, photo, bio, ...optional AR translations & links }
 * ----------------------------------------------------------------------------
 */
const TEAM_MEMBERS = [
  {
    id: 'member-1',
    name: 'Ahmed Abdelbaset',
    nameAr: 'أحمد عبد الباسط',
    role: 'Team Leader',
    roleAr: 'قائد الفريق (Team Leader)',
    photo: createAvatarPlaceholder('AA', 1),
    bio: 'Team Leader of the SAP-1 8-bit breadboard computer project, coordinating the team and overall project execution.',
    bioAr: 'قائد فريق مشروع حاسوب SAP-1 8-بت على ألواح التجارب، والمسؤول عن قيادة الفريق وتنسيق سير العمل.'
  },
  {
    id: 'member-2',
    name: 'Ahmed Sameh',
    nameAr: 'أحمد سامح',
    role: 'Team Member',
    roleAr: 'عضو الفريق',
    photo: createAvatarPlaceholder('AS', 2),
    bio: 'Worked on building and implementing the SAP-1 8-bit breadboard computer project.',
    bioAr: 'شارك في بناء وتنفيذ مشروع حاسوب SAP-1 8-بت على ألواح التجارب.'
  },
  {
    id: 'member-3',
    name: 'Seif Badr',
    nameAr: 'سيف بدر',
    role: 'Team Member',
    roleAr: 'عضو الفريق',
    photo: createAvatarPlaceholder('SB', 3),
    bio: 'Worked on building and implementing the SAP-1 8-bit breadboard computer project.',
    bioAr: 'شارك في بناء وتنفيذ مشروع حاسوب SAP-1 8-بت على ألواح التجارب.'
  },
  {
    id: 'member-4',
    name: 'Mohamed Osama',
    nameAr: 'محمد أسامة',
    role: 'Team Member',
    roleAr: 'عضو الفريق',
    photo: 'assets/team/mohamed-osama.jpg',
    bio: 'Worked on building and implementing the SAP-1 8-bit breadboard computer project.',
    bioAr: 'شارك في بناء وتنفيذ مشروع حاسوب SAP-1 8-بت على ألواح التجارب.'
  },
  {
    id: 'member-5',
    name: 'Abdelrahman Veto',
    nameAr: 'عبد الرحمن فيتو',
    role: 'Team Member',
    roleAr: 'عضو الفريق',
    photo: 'assets/team/abdelrahman-veto.jpg',
    bio: 'Worked on building and implementing the SAP-1 8-bit breadboard computer project.',
    bioAr: 'شارك في بناء وتنفيذ مشروع حاسوب SAP-1 8-بت على ألواح التجارب.'
  },
  {
    id: 'member-6',
    name: 'Ahmed Wessam',
    nameAr: 'أحمد وسام',
    role: 'Team Member',
    roleAr: 'عضو الفريق',
    photo: 'assets/team/ahmed-wessam.jpg',
    bio: 'Worked on building and implementing the SAP-1 8-bit breadboard computer project.',
    bioAr: 'شارك في بناء وتنفيذ مشروع حاسوب SAP-1 8-بت على ألواح التجارب.'
  },
  {
    id: 'member-7',
    name: 'Elsayed Salem',
    nameAr: 'السيد سالم',
    role: 'Team Member',
    roleAr: 'عضو الفريق',
    photo: 'assets/team/elsayed-salem.jpg',
    bio: 'Worked on building and implementing the SAP-1 8-bit breadboard computer project.',
    bioAr: 'شارك في بناء وتنفيذ مشروع حاسوب SAP-1 8-بت على ألواح التجارب.'
  },
  {
    id: 'member-8',
    name: 'Soliman Ali',
    nameAr: 'سليمان علي',
    role: 'Team Member',
    roleAr: 'عضو الفريق',
    photo: 'assets/team/soliman-ali.jpg',
    bio: 'Worked on building and implementing the SAP-1 8-bit breadboard computer project.',
    bioAr: 'شارك في بناء وتنفيذ مشروع حاسوب SAP-1 8-بت على ألواح التجارب.'
  },
  {
    id: 'member-9',
    name: 'Mohamed Musbah',
    nameAr: 'محمد مصباح',
    role: 'Team Member',
    roleAr: 'عضو الفريق',
    photo: 'assets/team/mohamed-musbah.jpg',
    bio: 'Worked on building and implementing the SAP-1 8-bit breadboard computer project.',
    bioAr: 'شارك في بناء وتنفيذ مشروع حاسوب SAP-1 8-بت على ألواح التجارب.'
  },
  {
    id: 'member-10',
    name: 'Khalid Walid',
    nameAr: 'خالد وليد',
    role: 'Team Member',
    roleAr: 'عضو الفريق',
    photo: createAvatarPlaceholder('KW', 10),
    bio: 'Worked on building and implementing the SAP-1 8-bit breadboard computer project.',
    bioAr: 'شارك في بناء وتنفيذ مشروع حاسوب SAP-1 8-بت على ألواح التجارب.'
  },
  {
    id: 'member-11',
    name: 'Al-hassan Hani',
    nameAr: 'الحسن هاني',
    role: 'Team Member',
    roleAr: 'عضو الفريق',
    photo: 'assets/team/al-hassan-hani.jpg',
    bio: 'Worked on building and implementing the SAP-1 8-bit breadboard computer project.',
    bioAr: 'شارك في بناء وتنفيذ مشروع حاسوب SAP-1 8-بت على ألواح التجارب.'
  },
  {
    id: 'member-12',
    name: 'Moaz Ayman',
    nameAr: 'معاذ أيمن',
    role: 'Team Member',
    roleAr: 'عضو الفريق',
    photo: 'assets/team/moaz-ayman.jpg',
    bio: 'Worked on building and implementing the SAP-1 8-bit breadboard computer project.',
    bioAr: 'شارك في بناء وتنفيذ مشروع حاسوب SAP-1 8-بت على ألواح التجارب.'
  },
  {
    id: 'member-13',
    name: 'Kamel Elgwady',
    nameAr: 'كامل الجوادي',
    role: 'Team Member',
    roleAr: 'عضو الفريق',
    photo: createAvatarPlaceholder('KE', 13),
    bio: 'Worked on building and implementing the SAP-1 8-bit breadboard computer project.',
    bioAr: 'شارك في بناء وتنفيذ مشروع حاسوب SAP-1 8-بت على ألواح التجارب.'
  },
  {
    id: 'member-14',
    name: 'Abdelrahman Ayman',
    nameAr: 'عبد الرحمن أيمن',
    role: 'Team Member',
    roleAr: 'عضو الفريق',
    photo: createAvatarPlaceholder('AA', 14),
    bio: 'Worked on building and implementing the SAP-1 8-bit breadboard computer project.',
    bioAr: 'شارك في بناء وتنفيذ مشروع حاسوب SAP-1 8-بت على ألواح التجارب.'
  },
  {
    id: 'member-15',
    name: 'Abdelrahman Elfadali',
    nameAr: 'عبد الرحمن الفضالي',
    role: 'Team Member',
    roleAr: 'عضو الفريق',
    photo: 'assets/team/abdelrahman-elfadali.jpg',
    bio: 'Worked on building and implementing the SAP-1 8-bit breadboard computer project.',
    bioAr: 'شارك في بناء وتنفيذ مشروع حاسوب SAP-1 8-بت على ألواح التجارب.'
  }
];

/**
 * ----------------------------------------------------------------------------
 * 2. PROJECT STATS (Animated Counters in About Section)
 * ----------------------------------------------------------------------------
 */
const PROJECT_STATS = [
  {
    id: 'bits',
    value: 8,
    suffix: '-bit',
    suffixAr: '-بت',
    labelEn: 'Data Bus Width',
    labelAr: 'عرض ناقل البيانات'
  },
  {
    id: 'memory',
    value: 16,
    suffix: ' B',
    suffixAr: ' بايت',
    labelEn: 'Static RAM (16 × 8)',
    labelAr: 'ذاكرة عشوائية (16 × 8)'
  },
  {
    id: 'components',
    value: 42,
    suffix: '+',
    suffixAr: '+',
    labelEn: 'ICs, LEDs & Resistors',
    labelAr: 'دوائر متكاملة ومقاومات'
  },
  {
    id: 'wires',
    value: 240,
    suffix: '+',
    suffixAr: '+',
    labelEn: 'Hand-Cut Jumper Wires',
    labelAr: 'أسلاك توصيل يدوية'
  }
];

/**
 * ----------------------------------------------------------------------------
 * 3. GALLERY ITEMS (Breadboard Build Photos)
 * ----------------------------------------------------------------------------
 */
const GALLERY_ITEMS = [
  {
    id: 'gal-1',
    src: 'assets/gallery/build-overview.svg',
    titleEn: 'Full SAP-1 Breadboard Layout',
    titleAr: 'التصميم الكامل لحاسوب SAP-1 على ألواح التجارب',
    captionEn: 'Complete 8-bit breadboard computer interconnecting Program Counter, MAR, 16×8 RAM, ALU, and Control Unit.',
    captionAr: 'الحاسوب الكامل 8-بت يربط عداد البرنامج ومسجل العناوين والذاكرة ووحدة الحساب ووحدة التحكم.',
    tagEn: 'SYSTEM OVERVIEW',
    tagAr: 'نظرة عامة'
  },
  {
    id: 'gal-2',
    src: 'assets/gallery/bus-wiring.svg',
    titleEn: '8-Bit W-Bus & Jumper Routing',
    titleAr: 'ناقل البيانات 8-بت وتوجيه الأسلاك',
    captionEn: 'Color-coded solid-core jumper wires routing the central 8-bit tri-state W-Bus across breadboard rails.',
    captionAr: 'أسلاك نحاسية صلبة موجهة بدقة لتشكيل ناقل البيانات المركزي W-Bus بين الوحدات.',
    tagEn: 'W-BUS ROUTING',
    tagAr: 'ناقل البيانات'
  },
  {
    id: 'gal-3',
    src: 'assets/gallery/alu-register.svg',
    titleEn: 'ALU, Accumulator & Binary Display',
    titleAr: 'وحدة الحساب والمراكم وشاشة العرض الثنائية',
    captionEn: '74LS283 8-bit adder/subtractor paired with Accumulator A, B Register, and 8-LED output indicator bank.',
    captionAr: 'دائرة الجمع والطرح 74LS283 متصلة بالمراكم A ومسجل B ومصفوفة 8 مصابيح LED لعرض الناتج.',
    tagEn: 'ALU & OUTPUT',
    tagAr: 'الحساب والإخراج'
  },
  {
    id: 'gal-4',
    src: 'assets/gallery/clock-control.svg',
    titleEn: '555 Clock & T1–T6 Ring Counter',
    titleAr: 'ساعة 555 وعداد الحلقات T1–T6',
    captionEn: 'Variable-speed 555 timer clock with manual single-step mode driving the T1–T6 instruction cycle sequencer.',
    captionAr: 'دائرة ساعة بمؤقت 555 مع وضع الخطوة اليدوية لتشغيل متسلسل دورة الجلب والتنفيذ T1–T6.',
    tagEn: 'CLOCK & CONTROL',
    tagAr: 'الساعة والتحكم'
  }
];

/**
 * ----------------------------------------------------------------------------
 * 4. FOOTER & COURSE METADATA
 * ----------------------------------------------------------------------------
 */
const FOOTER_INFO = {
  teamNameEn: 'SAP-1 Hardware Engineering Team',
  teamNameAr: 'فريق هندسة عتاد SAP-1',
  universityEn: 'Faculty of Engineering — Communication & Computer Engineering',
  universityAr: 'كلية الهندسة — هندسة الاتصالات والحاسبات',
  courseEn: 'Computer Organization & Architecture',
  courseAr: 'تنظيم ومعمارية الحاسوب',
  year: '2026',
  webmasterEn: 'Webmaster: Mohamed Osama',
  webmasterAr: 'مسؤول الموقع: محمد أسامة',
  linkedin: 'https://www.linkedin.com/in/mohamed-osama-3ab87b2a1?utm_source=share_via&utm_content=profile&utm_medium=member_android'
};

/**
 * ----------------------------------------------------------------------------
 * 5. FULL BILINGUAL DICTIONARY (EN / AR)
 * ----------------------------------------------------------------------------
 */
const TRANSLATIONS = {
  en: {
    bootInit: 'INITIALIZING SAP-1 HARDWARE INTERFACE',
    bootLogs: [
      'CHECKING 5V VCC POWER RAILS... OK',
      'SYNCING 555 CLOCK & RING COUNTER T1-T6... OK',
      'CLEARING W-BUS TRI-STATE BUFFERS... OK',
      'LOADING 16x8 STATIC RAM... READY'
    ],
    bootSkip: 'Skip Boot',
    navLogo: 'SAP-1',
    navAbout: 'About',
    navArch: 'Architecture',
    navHardware: 'Hardware',
    navTeam: 'Team',
    navGallery: 'Gallery',
    heroBadge: '8-BIT BREADBOARD COMPUTER',
    heroTitle: 'SAP-1 Computer',
    heroTaglinePrefix: 'Simple-As-Possible Architecture — ',
    heroTaglines: [
      'Built from Discrete 74LS ICs & Breadboards.',
      'Visualizing Every Fetch–Execute Micro-Step.',
      '240+ Hand-Routed Jumper Wires, Zero Shortcuts.'
    ],
    heroDesc:
      'An educational 8-bit computer constructed completely from scratch on solderless breadboards using TTL logic gates, registers, resistors, and LEDs—bringing Malvino’s classic SAP-1 architecture to physical life.',
    heroCtaTeam: 'Meet the Team',
    heroCtaExplore: 'Explore the Project',
    heroBoardLabel: 'LIVE BREADBOARD PREVIEW',
    heroBoardCounter: 'BINARY CLK',

    aboutTag: '02 // OVERVIEW',
    aboutTitle: 'About the Project',
    aboutSubtitle:
      'From Boolean logic gates to a programmable 8-bit stored-program machine—engineered on breadboards to expose every wire, clock edge, and control signal.',
    aboutCards: [
      {
        code: 'MOD-01',
        title: 'Stored-Program Execution',
        desc: 'Executes 5 core machine instructions (LDA, ADD, SUB, OUT, HLT) stored in a 16-byte static RAM array using a unified 8-bit W-Bus.'
      },
      {
        code: 'MOD-02',
        title: 'Hardwired T1–T6 Sequencer',
        desc: 'Every instruction unfolds across 6 deterministic T-states (3 Fetch + 3 Execute) driven by a 12-bit Control Word (CON).'
      },
      {
        code: 'MOD-03',
        title: '100% Observable Hardware',
        desc: 'Dedicated indicator LEDs on the bus, registers, clock, and binary output let students inspect data flow in real time.'
      }
    ],

    archTag: '03 // BLOCK DIAGRAM & SIMULATOR',
    archTitle: 'SAP-1 Architecture',
    archSubtitle:
      'Interactive schematic matching the classic SAP-1 block diagram. Press Play to watch the Ring Counter step from T1 to T6, flip the 12-bit CON word, and pulse data across the 8-bit W-Bus.',
    archPlay: 'Play',
    archPause: 'Pause',
    archStep: 'Step',
    archReset: 'Reset',
    archSpeed: 'Speed',
    archProgramLabel: 'Demo Program:',
    archStateLabel: 'T-State',
    archInstrLabel: 'Instruction',
    archOpLabel: 'Micro-Operation',
    archMobileHint: 'Scroll horizontally to inspect the full SAP-1 schematic →',
    archTooltipHint: 'Hover any block to inspect its role & control signals',

    hwTag: '04 // PHYSICAL BUILD',
    hwTitle: 'Hardware & Components',
    hwSubtitle:
      'Every subsystem is assembled from discrete electronic components—no microcontrollers, no FPGAs, only pure TTL digital logic.',
    hardwareCards: [
      {
        id: 'breadboards',
        badge: 'PLATFORM',
        title: 'Breadboards',
        spec: '10× Interlocked 830-Point Boards',
        desc: 'Modular power and signal rails arranged cleanly per functional block—Control, Memory, ALU, and Registers.'
      },
      {
        id: 'wires',
        badge: 'INTERCONNECT',
        title: 'Jumper Wires',
        spec: '240+ 22 AWG Solid-Core Wires',
        desc: 'Precision-cut and bent flat against the board to form the 8-bit W-Bus, address lines, and active-low control routes.'
      },
      {
        id: 'resistors',
        badge: 'PROTECTION',
        title: 'Resistors',
        spec: '220 Ω, 1 kΩ & 10 kΩ Arrays',
        desc: 'Current-limiting resistors protecting every status LED alongside pull-up/pull-down networks for stable TTL logic levels.'
      },
      {
        id: 'leds',
        badge: 'DIAGNOSTICS',
        title: 'LEDs',
        spec: '36+ Bus & Register Indicators',
        desc: 'High-visibility indicator LEDs visualizing the 8-bit Binary Display, W-Bus state, ring counter T-states, and clock pulses.'
      },
      {
        id: 'ics',
        badge: 'TTL LOGIC',
        title: '74LS Series ICs',
        spec: '74LS173, 74LS245, 74LS283, 74LS161',
        desc: 'Tri-state registers, octal bus transceivers, 4-bit binary adders, synchronous counters, and combinatorial logic gates.'
      },
      {
        id: 'clock',
        badge: 'TIMING',
        title: '555 Clock Module',
        spec: 'Astable (1–20 Hz) + Manual Step',
        desc: 'Dual-mode 555 timer circuit offering variable automatic clock speed and debounced single-step debugging.'
      }
    ],

    teamTag: '01 // ENGINEERS',
    teamTitle: 'Meet the Team',
    teamSubtitle:
      'The engineering students behind the schematic design, breadboard assembly, and hardware verification. Click any card for full details.',
    teamViewBio: 'View Profile',

    galTag: '05 // HARDWARE GALLERY',
    galTitle: 'Build Gallery',
    galSubtitle:
      'Close-up views of the wired breadboards, 8-bit W-Bus, ALU module, and clock sequencer. Click any photo to expand.',
    galZoom: 'Inspect Photo',

    footerPower: 'POWER ON // 5.00V DC',
    footerRights: 'Built with TTL Logic & Precision Wiring.'
  },

  ar: {
    bootInit: 'جارٍ تهيئة واجهة عتاد حاسوب SAP-1',
    bootLogs: [
      'فحص خطوط الطاقة 5V VCC... سليم',
      'مزامنة ساعة 555 وعداد الحلقات T1-T6... سليم',
      'تصفير عوازل الناقل ثلاثية الحالة W-BUS... سليم',
      'تحميل الذاكرة الساكنة 16×8... جاهز'
    ],
    bootSkip: 'تخطي',
    navLogo: 'SAP-1',
    navAbout: 'عن المشروع',
    navArch: 'المعمارية',
    navHardware: 'المكونات',
    navTeam: 'الفريق',
    navGallery: 'المعرض',
    heroBadge: 'حاسوب 8-بت على ألواح التجارب',
    heroTitle: 'حاسوب SAP-1',
    heroTaglinePrefix: 'أبسط معمارية حاسوب ممكنة — ',
    heroTaglines: [
      'مبني من دوائر 74LS المتكاملة وألواح التجارب.',
      'محاكاة حية لكل خطوة في دورة الجلب والتنفيذ.',
      'أكثر من 240 سلك توصيل منسّق بدقة دون أي اختصارات.'
    ],
    heroDesc:
      'حاسوب تعليمي 8-بت تم بناؤه بالكامل من الصفر على ألواح التجارب باستخدام بوابات TTL المنطقية والمسجلات والمقاومات ومصابيح LED — لتجسيد معمارية SAP-1 الكلاسيكية على أرض الواقع.',
    heroCtaTeam: 'تعرّف على الفريق',
    heroCtaExplore: 'استكشف المشروع',
    heroBoardLabel: 'معاينة لوح التجارب المباشرة',
    heroBoardCounter: 'ساعة ثنائية',

    aboutTag: '02 // نظرة عامة',
    aboutTitle: 'عن المشروع',
    aboutSubtitle:
      'من البوابات المنطقية الأساسية إلى آلة قابلة للبرمجة بنظام البرنامج المخزن 8-بت — مصمم على ألواح التجارب لإظهار كل سلك ونبضة ساعة وإشارة تحكم.',
    aboutCards: [
      {
        code: 'MOD-01',
        title: 'تنفيذ البرنامج المخزّن',
        desc: 'ينفذ 5 تعليمات آلة أساسية (LDA, ADD, SUB, OUT, HLT) مخزنة في ذاكرة RAM سعتها 16 بايت عبر ناقل W-Bus موحد بعرض 8-بت.'
      },
      {
        code: 'MOD-02',
        title: 'وحدة تحكم T1–T6 صلبة',
        desc: 'تنفذ كل تعليمة عبر 6 حالات زمنية محددة (3 للجلب + 3 للتنفيذ) تقودها كلمة تحكم من 12 بت (CON).'
      },
      {
        code: 'MOD-03',
        title: 'عتاد قابل للمراقبة بالكامل',
        desc: 'مصابيح LED مخصصة على الناقل والمسجلات والساعة وشاشة الإخراج تتيح تتبع تدفق البيانات لحظياً.'
      }
    ],

    archTag: '03 // المخطط الكتلي والمحاكي',
    archTitle: 'معمارية SAP-1',
    archSubtitle:
      'مخطط تفاعلي مطابق تماماً للمخطط الكتلي القياسي لحاسوب SAP-1. اضغط تشغيل لمتابعة عداد الحلقات من T1 إلى T6 وتغير بتات كلمة التحكم CON ونبضات البيانات على ناقل W-Bus.',
    archPlay: 'تشغيل',
    archPause: 'إيقاف مؤقت',
    archStep: 'خطوة',
    archReset: 'إعادة ضبط',
    archSpeed: 'السرعة',
    archProgramLabel: 'البرنامج التجريبي:',
    archStateLabel: 'الحالة الزمنية',
    archInstrLabel: 'التعليمة',
    archOpLabel: 'العملية الدقيقة',
    archMobileHint: 'مرّر أفقياً لاستعراض المخطط الكامل ←',
    archTooltipHint: 'مرّر المؤشر فوق أي وحدة لمعرفة وظيفتها وإشارات التحكم الخاصة بها',

    hwTag: '04 // البناء الفيزيائي',
    hwTitle: 'المكونات والعتاد',
    hwSubtitle:
      'تم تجميع كل وحدة فرعية من مكونات إلكترونية منفصلة — دون متحكمات دقيقة أو FPGAs، فقط منطق TTL الرقمي الخالص.',
    hardwareCards: [
      {
        id: 'breadboards',
        badge: 'المنصة',
        title: 'ألواح التجارب (Breadboards)',
        spec: '10 ألواح مترابطة بـ 830 نقطة',
        desc: 'توزيع منظم لقضبان الطاقة والإشارات لكل وحدة وظيفية: التحكم، الذاكرة، وحدة الحساب والمنطق، والمسجلات.'
      },
      {
        id: 'wires',
        badge: 'التوصيلات',
        title: 'أسلاك التوصيل (Jumper Wires)',
        spec: 'أكثر من 240 سلكاً صلباً 22 AWG',
        desc: 'أسلاك مقصوصة ومثنية بدقة على مستوى اللوح لتشكيل ناقل البيانات W-Bus ومسارات العناوين وإشارات التحكم.'
      },
      {
        id: 'resistors',
        badge: 'الحماية',
        title: 'المقاومات (Resistors)',
        spec: 'مجموعات 220 Ω و 1 kΩ و 10 kΩ',
        desc: 'مقاومات لتحديد التيار لحماية جميع مصابيح LED مع شبكات سحب لأعلى ولأسفل لضمان استقرار مستويات TTL.'
      },
      {
        id: 'leds',
        badge: 'المراقبة',
        title: 'مصابيح LED',
        spec: 'أكثر من 36 مؤشراً ضوئياً',
        desc: 'مصابيح عالية الوضوح لعرض شاشة الإخراج الثنائية 8-بت وحالة ناقل W-Bus وحالات عداد الحلقات ونبضات الساعة.'
      },
      {
        id: 'ics',
        badge: 'منطق TTL',
        title: 'الدوائر المتكاملة 74LS',
        spec: '74LS173, 74LS245, 74LS283, 74LS161',
        desc: 'مسجلات ثلاثية الحالة، عوازل ناقل ثمانية، وحدات جمع 4-بت، عدادات متزامنة، وبوابات منطقية توافقية.'
      },
      {
        id: 'clock',
        badge: 'التوقيت',
        title: 'وحدة ساعة 555',
        spec: 'تردد متغير (1–20 Hz) + خطوة يدوية',
        desc: 'دائرة مؤقت 555 مزدوجة الوضع تتيح التحكم في سرعة الساعة التلقائية أو التنفيذ خطوة بخطوة مع إزالة الارتداد.'
      }
    ],

    teamTag: '01 // المهندسون',
    teamTitle: 'فريق العمل',
    teamSubtitle:
      'طلاب الهندسة المسؤولون عن تصميم المخطط وبناء ألواح التجارب والتحقق من عمل العتاد. اضغط على أي بطاقة لعرض التفاصيل.',
    teamViewBio: 'عرض الملف',

    galTag: '05 // معرض البناء',
    galTitle: 'معرض الصور',
    galSubtitle:
      'لقطات مقربة لألواح التجارب الموصّلة، وناقل W-Bus، ووحدة الحساب والمنطق، ومتسلسل الساعة. اضغط على أي صورة للتكبير.',
    galZoom: 'تكبير الصورة',

    footerPower: 'التشغيل نشط // 5.00V DC',
    footerRights: 'صُمم بمنطق TTL وتوصيل هندسي دقيق.'
  }
};
