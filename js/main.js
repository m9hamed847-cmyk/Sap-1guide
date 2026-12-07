/**
 * ============================================================================
 * SAP-1 WEBSITE MAIN ORCHESTRATOR
 * ============================================================================
 * Handles:
 *   - Boot-up intro overlay
 *   - Bilingual EN / AR + RTL layout switching
 *   - Dynamic rendering of Stats, About, Hardware, Team, Gallery, Footer
 *   - Shrinking Navbar + Active section indicator + Mobile drawer
 *   - GSAP ScrollTrigger reveals (with IntersectionObserver fallback)
 *   - Animated counters, 3D Team card tilt, Team Modal & Gallery Lightbox
 *   - Custom glowing cursor trail (non-touch only) & button ripple effects
 * ============================================================================
 */
(function () {
  function isMotionOff() {
    return document.documentElement.classList.contains('reduce-motion');
  }
  const isTouchDevice = window.matchMedia('(hover: none), (pointer: coarse)').matches;
  let currentLang = 'en';
  let currentLightboxIdx = 0;

  /* --------------------------------------------------------------------------
   * 1. HARDWARE COMPONENT SVG ILLUSTRATIONS (Strict 4-Color Palette)
   * -------------------------------------------------------------------------- */
  function getHardwareSVG(id) {
    switch (id) {
      case 'breadboards':
        return `
          <svg viewBox="0 0 220 72" aria-hidden="true">
            <rect x="10" y="8" width="200" height="56" rx="7" fill="#050A22" stroke="#3D5170" stroke-width="1.6"/>
            <line class="anim-bb-rail" x1="20" y1="16" x2="200" y2="16" stroke="#5FC1C1" stroke-width="2" opacity="0.8"/>
            <line x1="20" y1="56" x2="200" y2="56" stroke="#3D5170" stroke-width="2"/>
            <rect x="20" y="33" width="180" height="6" rx="2" fill="#172042"/>
            <g fill="#3D5170">
              <circle cx="34" cy="25" r="2"/><circle cx="50" cy="25" r="2"/><circle cx="66" cy="25" r="2"/>
              <circle cx="82" cy="25" r="2"/><circle cx="98" cy="25" r="2"/><circle cx="114" cy="25" r="2"/>
              <circle cx="130" cy="25" r="2"/><circle cx="146" cy="25" r="2"/><circle cx="162" cy="25" r="2"/>
              <circle cx="178" cy="25" r="2"/><circle cx="194" cy="25" r="2"/>
              <circle cx="34" cy="46" r="2"/><circle cx="50" cy="46" r="2"/><circle cx="66" cy="46" r="2"/>
              <circle cx="82" cy="46" r="2"/><circle cx="98" cy="46" r="2"/><circle cx="114" cy="46" r="2"/>
              <circle cx="130" cy="46" r="2"/><circle cx="146" cy="46" r="2"/><circle cx="162" cy="46" r="2"/>
              <circle cx="178" cy="46" r="2"/><circle cx="194" cy="46" r="2"/>
            </g>
          </svg>`;
      case 'wires':
        return `
          <svg viewBox="0 0 220 72" aria-hidden="true">
            <path class="anim-wire" d="M24 54 V24 Q24 14 34 14 H102 Q112 14 112 24 V54" fill="none" stroke="#5FC1C1" stroke-width="3" stroke-linecap="round"/>
            <path class="anim-wire" d="M56 54 V32 Q56 22 66 22 H148 Q158 22 158 32 V54" fill="none" stroke="#E8F1F5" stroke-width="2.4" stroke-linecap="round" opacity="0.75"/>
            <path class="anim-wire" d="M88 54 V40 Q88 30 98 30 H186 Q196 30 196 40 V54" fill="none" stroke="#3D5170" stroke-width="3" stroke-linecap="round"/>
            <circle cx="24" cy="54" r="3.5" fill="#5FC1C1"/>
            <circle cx="112" cy="54" r="3.5" fill="#5FC1C1"/>
            <circle cx="56" cy="54" r="3" fill="#E8F1F5"/>
            <circle cx="158" cy="54" r="3" fill="#E8F1F5"/>
            <circle cx="88" cy="54" r="3.5" fill="#3D5170"/>
            <circle cx="196" cy="54" r="3.5" fill="#3D5170"/>
          </svg>`;
      case 'resistors':
        return `
          <svg viewBox="0 0 220 72" aria-hidden="true">
            <line x1="16" y1="36" x2="204" y2="36" stroke="#3D5170" stroke-width="3.5" stroke-linecap="round"/>
            <path d="M56 22 Q64 18 72 22 H148 Q156 18 164 22 V50 Q156 54 148 50 H72 Q64 54 56 50 Z" fill="#172042" stroke="#5FC1C1" stroke-width="1.8"/>
            <rect class="anim-resistor-band" x="76" y="21" width="9" height="30" rx="1.5" fill="#5FC1C1"/>
            <rect class="anim-resistor-band" x="96" y="22" width="9" height="28" rx="1.5" fill="#E8F1F5" opacity="0.85"/>
            <rect class="anim-resistor-band" x="116" y="22" width="9" height="28" rx="1.5" fill="#3D5170"/>
            <rect class="anim-resistor-band" x="138" y="21" width="7" height="30" rx="1.5" fill="#5FC1C1" opacity="0.65"/>
          </svg>`;
      case 'leds':
        return `
          <svg viewBox="0 0 220 72" aria-hidden="true">
            <g transform="translate(22, 14)">
              <circle class="anim-led-dot" cx="20" cy="22" r="11" fill="#5FC1C1" stroke="#E8F1F5" stroke-width="1.6"/>
              <circle cx="56" cy="22" r="11" fill="#172042" stroke="#3D5170" stroke-width="1.8"/>
              <circle class="anim-led-dot" cx="92" cy="22" r="11" fill="#5FC1C1" stroke="#E8F1F5" stroke-width="1.6"/>
              <circle class="anim-led-dot" cx="128" cy="22" r="11" fill="#5FC1C1" stroke="#E8F1F5" stroke-width="1.6"/>
              <circle cx="164" cy="22" r="11" fill="#172042" stroke="#3D5170" stroke-width="1.8"/>
            </g>
          </svg>`;
      case 'ics':
        return `
          <svg viewBox="0 0 220 72" aria-hidden="true">
            <g fill="#3D5170">
              <rect class="anim-ic-pin" x="56" y="10" width="8" height="10" rx="1"/>
              <rect class="anim-ic-pin" x="76" y="10" width="8" height="10" rx="1"/>
              <rect class="anim-ic-pin" x="96" y="10" width="8" height="10" rx="1"/>
              <rect class="anim-ic-pin" x="116" y="10" width="8" height="10" rx="1"/>
              <rect class="anim-ic-pin" x="136" y="10" width="8" height="10" rx="1"/>
              <rect class="anim-ic-pin" x="156" y="10" width="8" height="10" rx="1"/>
              <rect class="anim-ic-pin" x="56" y="52" width="8" height="10" rx="1"/>
              <rect class="anim-ic-pin" x="76" y="52" width="8" height="10" rx="1"/>
              <rect class="anim-ic-pin" x="96" y="52" width="8" height="10" rx="1"/>
              <rect class="anim-ic-pin" x="116" y="52" width="8" height="10" rx="1"/>
              <rect class="anim-ic-pin" x="136" y="52" width="8" height="10" rx="1"/>
              <rect class="anim-ic-pin" x="156" y="52" width="8" height="10" rx="1"/>
            </g>
            <rect x="44" y="18" width="132" height="36" rx="5" fill="#172042" stroke="#5FC1C1" stroke-width="1.8"/>
            <circle cx="56" cy="36" r="4.5" fill="#050A22" stroke="#3D5170"/>
            <text x="114" y="40" text-anchor="middle" fill="#E8F1F5" font-family="Orbitron, sans-serif" font-size="11" font-weight="700">74LS SERIES</text>
          </svg>`;
      case 'clock':
        return `
          <svg viewBox="0 0 220 72" aria-hidden="true">
            <path class="anim-clock-wave" d="M16 50 H44 V20 H74 V50 H104 V20 H134 V50 H164 V20 H194 V50 H208" fill="none" stroke="#5FC1C1" stroke-width="2.6" stroke-dasharray="14 4"/>
            <circle cx="44" cy="20" r="3" fill="#E8F1F5"/>
            <circle cx="104" cy="20" r="3" fill="#E8F1F5"/>
            <circle cx="164" cy="20" r="3" fill="#E8F1F5"/>
          </svg>`;
      default:
        return '';
    }
  }

  /* --------------------------------------------------------------------------
   * 2. BOOT SCREEN SEQUENCE
   * -------------------------------------------------------------------------- */
  function initBootScreen() {
    const bootEl = document.getElementById('boot-screen');
    const logList = document.getElementById('boot-log-list');
    const bar = document.getElementById('boot-progress-bar');
    const pct = document.getElementById('boot-percent');
    const skipBtn = document.getElementById('boot-skip-btn');
    if (!bootEl) return;

    if (isMotionOff()) {
      bootEl.classList.add('is-hidden');
      setTimeout(() => bootEl.remove(), 100);
      return;
    }

    const logs = TRANSLATIONS[currentLang].bootLogs;
    let progress = 0;
    let logIdx = 0;
    let finished = false;

    function finishBoot() {
      if (finished) return;
      finished = true;
      if (bar) bar.style.width = '100%';
      if (pct) pct.textContent = '100%';
      bootEl.classList.add('is-hidden');
      setTimeout(() => {
        bootEl.style.display = 'none';
      }, 600);
    }

    skipBtn?.addEventListener('click', finishBoot);

    const interval = setInterval(() => {
      if (finished) {
        clearInterval(interval);
        return;
      }
      progress = Math.min(100, progress + 12);
      if (bar) bar.style.width = `${progress}%`;
      if (pct) pct.textContent = `${progress}%`;

      const targetLogCount = Math.min(logs.length, Math.ceil((progress / 100) * logs.length));
      while (logIdx < targetLogCount) {
        const li = document.createElement('li');
        li.textContent = logs[logIdx];
        logList?.appendChild(li);
        logIdx++;
      }

      if (progress >= 100) {
        clearInterval(interval);
        setTimeout(finishBoot, 420);
      }
    }, 150);
  }

  /* --------------------------------------------------------------------------
   * 3. RENDER DYNAMIC SECTIONS (Stats, About, Hardware, Team, Gallery, Footer)
   * -------------------------------------------------------------------------- */
  function renderStats() {
    const grid = document.getElementById('stats-grid');
    if (!grid) return;
    grid.innerHTML = '';

    PROJECT_STATS.forEach((stat) => {
      const card = document.createElement('div');
      card.className = 'stat-card glass-card glass-card-interactive reveal-item';
      const suffix = currentLang === 'ar' ? stat.suffixAr : stat.suffix;
      const label = currentLang === 'ar' ? stat.labelAr : stat.labelEn;
      card.innerHTML = `
        <div class="stat-value" data-target="${stat.value}" data-suffix="${suffix}" dir="ltr">0${suffix}</div>
        <div class="stat-label">${label}</div>
      `;
      grid.appendChild(card);
    });
  }

  function renderAboutCards() {
    const grid = document.getElementById('about-cards-grid');
    if (!grid) return;
    grid.innerHTML = '';

    TRANSLATIONS[currentLang].aboutCards.forEach((item) => {
      const card = document.createElement('article');
      card.className = 'about-card glass-card glass-card-interactive reveal-item';
      card.innerHTML = `
        <span class="about-card-code">${item.code}</span>
        <h3>${item.title}</h3>
        <p>${item.desc}</p>
      `;
      grid.appendChild(card);
    });
  }

  function renderHardware() {
    const grid = document.getElementById('hardware-grid');
    if (!grid) return;
    grid.innerHTML = '';

    TRANSLATIONS[currentLang].hardwareCards.forEach((hw) => {
      const card = document.createElement('article');
      card.className = 'hw-card glass-card reveal-item';
      card.setAttribute('data-hw', hw.id);
      card.innerHTML = `
        <div class="hw-visual">${getHardwareSVG(hw.id)}</div>
        <span class="hw-badge">${hw.badge}</span>
        <h3>${hw.title}</h3>
        <div class="hw-spec" dir="ltr">${hw.spec}</div>
        <p class="hw-desc">${hw.desc}</p>
      `;
      grid.appendChild(card);
    });
  }

  function renderTeam() {
    const grid = document.getElementById('team-grid');
    if (!grid) return;
    grid.innerHTML = '';

    const viewLabel = TRANSLATIONS[currentLang].teamViewBio;

    TEAM_MEMBERS.forEach((member) => {
      const name = currentLang === 'ar' && member.nameAr ? member.nameAr : member.name;
      const role = currentLang === 'ar' && member.roleAr ? member.roleAr : member.role;

      const card = document.createElement('article');
      card.className = 'team-card glass-card reveal-item';
      card.tabIndex = 0;
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', `${name} — ${role}`);

      card.innerHTML = `
        <div class="avatar-ring-wrap">
          <div class="neon-ring" aria-hidden="true"></div>
          <img src="${member.photo}" alt="${name}" class="team-avatar" loading="lazy" />
        </div>
        <h3 class="team-name">${name}</h3>
        <p class="team-role">${role}</p>
        <span class="team-profile-cta">${viewLabel} &rarr;</span>
      `;

      card.addEventListener('click', () => openTeamModal(member));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openTeamModal(member);
        }
      });

      attachTilt3D(card);
      grid.appendChild(card);
    });
  }

  function renderGallery() {
    const grid = document.getElementById('gallery-grid');
    if (!grid) return;
    grid.innerHTML = '';

    const zoomLabel = TRANSLATIONS[currentLang].galZoom;

    GALLERY_ITEMS.forEach((item, idx) => {
      const title = currentLang === 'ar' ? item.titleAr : item.titleEn;
      const caption = currentLang === 'ar' ? item.captionAr : item.captionEn;
      const tag = currentLang === 'ar' ? item.tagAr : item.tagEn;

      const card = document.createElement('article');
      card.className = 'gallery-card glass-card reveal-item';
      card.tabIndex = 0;
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', `${title} — ${zoomLabel}`);

      card.innerHTML = `
        <div class="gallery-thumb-wrap">
          <img src="${item.src}" alt="${title}" class="gallery-thumb" loading="lazy" />
          <div class="gallery-overlay">
            <span class="gallery-tag">${tag}</span>
            <span class="gallery-zoom">${zoomLabel} &#x2922;</span>
          </div>
        </div>
        <div class="gallery-meta">
          <h3>${title}</h3>
          <p>${caption}</p>
        </div>
      `;

      card.addEventListener('click', () => openLightbox(idx));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openLightbox(idx);
        }
      });

      grid.appendChild(card);
    });
  }

  function renderFooter() {
    const teamEl = document.getElementById('footer-team-name');
    const uniEl = document.getElementById('footer-university');
    const courseEl = document.getElementById('footer-course');
    const yearEl = document.getElementById('footer-year');
    const linksEl = document.getElementById('footer-links');

    if (teamEl) teamEl.textContent = currentLang === 'ar' ? FOOTER_INFO.teamNameAr : FOOTER_INFO.teamNameEn;
    if (uniEl) uniEl.textContent = currentLang === 'ar' ? FOOTER_INFO.universityAr : FOOTER_INFO.universityEn;
    if (courseEl) courseEl.textContent = currentLang === 'ar' ? FOOTER_INFO.courseAr : FOOTER_INFO.courseEn;
    if (yearEl) yearEl.textContent = FOOTER_INFO.year;

    if (linksEl) {
      const wm = currentLang === 'ar' ? FOOTER_INFO.webmasterAr : FOOTER_INFO.webmasterEn;
      linksEl.innerHTML = `
        ${wm ? `<span class="footer-link">${wm}</span>` : ''}
        ${FOOTER_INFO.linkedin ? `<a href="${FOOTER_INFO.linkedin}" target="_blank" rel="noopener noreferrer" class="footer-link">LinkedIn</a>` : ''}
      `;
    }
  }

  /* --------------------------------------------------------------------------
   * 4. LANGUAGE & RTL SWITCHER
   * -------------------------------------------------------------------------- */
  function applyLanguage(lang) {
    currentLang = lang;
    const isAr = lang === 'ar';
    document.documentElement.lang = isAr ? 'ar' : 'en';
    document.documentElement.dir = isAr ? 'rtl' : 'ltr';

    // Update static text nodes
    const dict = TRANSLATIONS[lang];
    document.querySelectorAll('[data-i18n]').forEach((node) => {
      const key = node.getAttribute('data-i18n');
      if (dict[key]) node.textContent = dict[key];
    });

    document.querySelectorAll('[data-i18n-glitch]').forEach((node) => {
      const key = node.getAttribute('data-i18n-glitch');
      if (dict[key]) {
        node.textContent = dict[key];
        node.setAttribute('data-text', dict[key]);
      }
    });

    document.querySelectorAll('.lang-pill').forEach((pill) => {
      pill.classList.toggle('is-current', pill.getAttribute('data-lang') === lang);
    });

    renderStats();
    renderAboutCards();
    renderHardware();
    renderTeam();
    renderGallery();
    renderFooter();

    window.HeroModule?.setLang(lang);
    window.ArchitectureModule?.setLang(lang);

    animateCountersNowIfVisible();
    setupScrollReveals();
  }

  /* --------------------------------------------------------------------------
   * 5. 3D CARD TILT & BUTTON RIPPLE
   * -------------------------------------------------------------------------- */
  function attachTilt3D(card) {
    if (isTouchDevice) return;

    card.addEventListener('pointermove', (e) => {
      if (isMotionOff()) return;
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      const rotateY = x * 12;
      const rotateX = -y * 12;
      card.style.transform = `perspective(700px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    });

    card.addEventListener('pointerleave', () => {
      card.style.transform = '';
    });
  }

  function initButtonRipples() {
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('.ripple-btn');
      if (!btn || isMotionOff()) return;
      const rect = btn.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const circle = document.createElement('span');
      circle.className = 'ripple-circle';
      circle.style.width = circle.style.height = `${size}px`;
      circle.style.left = `${e.clientX - rect.left - size / 2}px`;
      circle.style.top = `${e.clientY - rect.top - size / 2}px`;
      btn.appendChild(circle);
      setTimeout(() => circle.remove(), 650);
    });
  }

  /* --------------------------------------------------------------------------
   * 6. TEAM MODAL & GALLERY LIGHTBOX
   * -------------------------------------------------------------------------- */
  function openTeamModal(member) {
    const modal = document.getElementById('team-modal');
    if (!modal) return;

    const name = currentLang === 'ar' && member.nameAr ? member.nameAr : member.name;
    const role = currentLang === 'ar' && member.roleAr ? member.roleAr : member.role;
    const bio = currentLang === 'ar' && member.bioAr ? member.bioAr : member.bio;

    document.getElementById('modal-member-photo').src = member.photo;
    document.getElementById('modal-member-photo').alt = name;
    document.getElementById('modal-member-name').textContent = name;
    document.getElementById('modal-member-role').textContent = role;
    document.getElementById('modal-member-bio').textContent = bio;

    const linksWrap = document.getElementById('modal-member-links');
    if (linksWrap) linksWrap.innerHTML = '';

    modal.hidden = false;
    document.getElementById('team-modal-close')?.focus({ preventScroll: true });
  }

  function closeTeamModal() {
    const modal = document.getElementById('team-modal');
    if (modal) modal.hidden = true;
  }

  function openLightbox(idx) {
    const lb = document.getElementById('lightbox');
    if (!lb || !GALLERY_ITEMS.length) return;
    currentLightboxIdx = (idx + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
    const item = GALLERY_ITEMS[currentLightboxIdx];

    const title = currentLang === 'ar' ? item.titleAr : item.titleEn;
    const caption = currentLang === 'ar' ? item.captionAr : item.captionEn;
    const tag = currentLang === 'ar' ? item.tagAr : item.tagEn;

    const img = document.getElementById('lightbox-img');
    img.src = item.src;
    img.alt = title;
    document.getElementById('lightbox-tag').textContent = tag;
    document.getElementById('lightbox-title').textContent = title;
    document.getElementById('lightbox-caption').textContent = caption;

    lb.hidden = false;
    document.getElementById('lightbox-close')?.focus({ preventScroll: true });
  }

  function closeLightbox() {
    const lb = document.getElementById('lightbox');
    if (lb) lb.hidden = true;
  }

  function initModals() {
    document.getElementById('team-modal-close')?.addEventListener('click', closeTeamModal);
    document.getElementById('team-modal')?.addEventListener('click', (e) => {
      if (e.target.id === 'team-modal') closeTeamModal();
    });

    document.getElementById('lightbox-close')?.addEventListener('click', closeLightbox);
    document.getElementById('lightbox-prev')?.addEventListener('click', () => openLightbox(currentLightboxIdx - 1));
    document.getElementById('lightbox-next')?.addEventListener('click', () => openLightbox(currentLightboxIdx + 1));
    document.getElementById('lightbox')?.addEventListener('click', (e) => {
      if (e.target.id === 'lightbox') closeLightbox();
    });

    document.addEventListener('keydown', (e) => {
      const lbOpen = !document.getElementById('lightbox')?.hidden;
      const modalOpen = !document.getElementById('team-modal')?.hidden;
      if (e.key === 'Escape') {
        if (lbOpen) closeLightbox();
        if (modalOpen) closeTeamModal();
      } else if (lbOpen && e.key === 'ArrowLeft') {
        openLightbox(currentLightboxIdx - 1);
      } else if (lbOpen && e.key === 'ArrowRight') {
        openLightbox(currentLightboxIdx + 1);
      }
    });
  }

  /* --------------------------------------------------------------------------
   * 7. NAVBAR SCROLL SHRINK, ACTIVE SECTION TRACKING & MOBILE MENU
   * -------------------------------------------------------------------------- */
  function initNavbar() {
    const navbar = document.getElementById('navbar');
    const menuBtn = document.getElementById('mobile-menu-btn');
    const drawer = document.getElementById('mobile-drawer');

    window.addEventListener('scroll', () => {
      navbar?.classList.toggle('is-scrolled', window.scrollY > 36);
    }, { passive: true });

    menuBtn?.addEventListener('click', () => {
      const expanded = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-expanded', String(!expanded));
      if (drawer) drawer.hidden = expanded;
    });

    drawer?.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        menuBtn?.setAttribute('aria-expanded', 'false');
        drawer.hidden = true;
      });
    });

    // Active section indicator via IntersectionObserver
    const sections = document.querySelectorAll('main section[id]');
    const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          navLinks.forEach((lnk) => {
            lnk.classList.toggle('is-active', lnk.getAttribute('data-section') === id);
          });
        });
      },
      { rootMargin: '-38% 0px -52% 0px' }
    );

    sections.forEach((sec) => observer.observe(sec));
  }

  /* --------------------------------------------------------------------------
   * 8. SCROLL REVEALS & ANIMATED COUNTERS (GSAP + FALLBACK)
   * -------------------------------------------------------------------------- */
  function animateCounter(node) {
    if (node.dataset.counted === 'true') return;
    node.dataset.counted = 'true';
    const target = parseInt(node.dataset.target || '0', 10);
    const suffix = node.dataset.suffix || '';

    if (isMotionOff()) {
      node.textContent = `${target}${suffix}`;
      return;
    }

    const duration = 1100;
    const start = performance.now();
    function step(now) {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      node.textContent = `${Math.round(target * eased)}${suffix}`;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  function animateCountersNowIfVisible() {
    const statValues = document.querySelectorAll('.stat-value');
    if (!statValues.length) return;
    const obs = new IntersectionObserver(
      (entries, o) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            o.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.25 }
    );
    statValues.forEach((el) => obs.observe(el));
  }

  function setupScrollReveals() {
    const items = document.querySelectorAll('.reveal-item');
    if (!items.length) return;

    if (isMotionOff()) {
      items.forEach((item) => item.classList.add('is-visible'));
      return;
    }

    const obs = new IntersectionObserver(
      (entries, o) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target;
            el.classList.add('is-visible');
            setTimeout(() => {
              el.style.transitionDelay = '';
            }, 850);
            o.unobserve(el);
          }
        });
      },
      { threshold: 0.08 }
    );

    items.forEach((item, index) => {
      if (item.dataset.revealed === 'true') return;
      item.dataset.revealed = 'true';
      const rect = item.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.94) {
        item.style.transitionDelay = `${(index % 4) * 70}ms`;
        requestAnimationFrame(() => item.classList.add('is-visible'));
        setTimeout(() => {
          item.style.transitionDelay = '';
        }, 900);
        return;
      }
      item.style.transitionDelay = `${(index % 4) * 80}ms`;
      obs.observe(item);
    });
  }

  /* --------------------------------------------------------------------------
   * 9. CUSTOM GLOWING CURSOR TRAIL (Desktop Only)
   * -------------------------------------------------------------------------- */
  function initCursorTrail() {
    if (isTouchDevice) return;
    const glow = document.getElementById('cursor-glow');
    const dot = document.getElementById('cursor-dot');
    if (!glow || !dot) return;

    let gx = -100;
    let gy = -100;
    let tx = -100;
    let ty = -100;
    let visible = false;

    window.addEventListener('pointermove', (e) => {
      if (isMotionOff()) {
        glow.style.opacity = '0';
        dot.style.opacity = '0';
        return;
      }
      tx = e.clientX;
      ty = e.clientY;
      dot.style.left = `${tx}px`;
      dot.style.top = `${ty}px`;
      if (!visible) {
        visible = true;
        glow.style.opacity = '1';
        dot.style.opacity = '1';
      }
    }, { passive: true });

    document.addEventListener('pointerleave', () => {
      visible = false;
      glow.style.opacity = '0';
      dot.style.opacity = '0';
    });

    function follow() {
      gx += (tx - gx) * 0.18;
      gy += (ty - gy) * 0.18;
      glow.style.left = `${gx}px`;
      glow.style.top = `${gy}px`;
      requestAnimationFrame(follow);
    }
    requestAnimationFrame(follow);
  }

  /* --------------------------------------------------------------------------
   * 10. INITIALIZATION
   * -------------------------------------------------------------------------- */
  document.addEventListener('DOMContentLoaded', () => {
    initBootScreen();
    initNavbar();
    initButtonRipples();
    initModals();
    initCursorTrail();

    window.HeroModule?.init(currentLang);
    window.ArchitectureModule?.init(currentLang);
    applyLanguage(currentLang);

    document.getElementById('lang-toggle')?.addEventListener('click', () => {
      applyLanguage(currentLang === 'en' ? 'ar' : 'en');
    });
  });
})();
