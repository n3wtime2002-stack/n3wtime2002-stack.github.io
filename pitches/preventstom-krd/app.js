/* ==========================================================================
   ПРЕВЕНТСТОМ. v2 — Zurich Longevity & Swiss Bio-Esthetics Cinema Engine
   Frameless Zoom Intro · Magnetic Optical Cursor · 3D Silk-Wave Hero Canvas
   ScrollTrigger Portal Expansion · 3D Orbital Bio-Scanner Canvas · 3D Tilt
   VIP Treatment Deck · Infinite 5.0 ★ Review Marquee · Concierge 24/7
   ========================================================================== */

(() => {
  'use strict';

  const WA_BASE = 'https://wa.me/79898217700';
  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouch = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;

  /* ------------------------------------------------------------------------
     1. Toast & Clipboard
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toastEl.hidden = true; }, 3400);
  }

  function copyQuietly(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
  }

  /* ------------------------------------------------------------------------
     2. Frameless Zoom-Portal Intro
     ------------------------------------------------------------------------ */
  const introEl = document.getElementById('cinemaIntro');
  function closeIntro() {
    if (!introEl || introEl.classList.contains('is-exit')) return;
    introEl.classList.add('is-exit');
    setTimeout(() => { introEl.hidden = true; }, 880);
  }
  if (introEl) {
    if (prefersReduced) {
      introEl.hidden = true;
    } else {
      introEl.addEventListener('click', closeIntro);
      setTimeout(closeIntro, 1380);
    }
  }

  /* ------------------------------------------------------------------------
     3. Floating Nav Scroll State + Parallax Floating Hero Chips
     ------------------------------------------------------------------------ */
  const luxNav = document.getElementById('luxNav');
  const chipTop = document.getElementById('floatChipTop');
  const chipBot = document.getElementById('floatChipBot');

  function onScroll() {
    const y = window.scrollY || 0;
    if (luxNav) luxNav.classList.toggle('is-scrolled', y > 36);
    if (!prefersReduced && y < window.innerHeight * 1.4) {
      if (chipTop) chipTop.style.transform = `translate3d(0, ${(-y * 0.08).toFixed(1)}px, 0)`;
      if (chipBot) chipBot.style.transform = `translate3d(0, ${(y * 0.06).toFixed(1)}px, 0)`;
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ------------------------------------------------------------------------
     4. Custom Magnetic Optical Cursor + 3D Tilt with Live Glass Glare
     ------------------------------------------------------------------------ */
  if (!isTouch && !prefersReduced) {
    const ring = document.getElementById('cursorRing');
    const dot = document.getElementById('cursorDot');
    let mx = -100, my = -100, rx = -100, ry = -100;

    window.addEventListener('pointermove', (e) => {
      mx = e.clientX;
      my = e.clientY;
      if (ring && !ring.classList.contains('is-visible')) {
        ring.classList.add('is-visible');
        if (dot) dot.classList.add('is-visible');
      }
      if (dot) {
        dot.style.left = `${mx}px`;
        dot.style.top = `${my}px`;
      }
    });

    function followCursor() {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      if (ring) {
        ring.style.left = `${rx.toFixed(1)}px`;
        ring.style.top = `${ry.toFixed(1)}px`;
      }
      requestAnimationFrame(followCursor);
    }
    requestAnimationFrame(followCursor);

    const interactiveSel = 'a, button, [data-mag], .bio-tile, .tr-card';
    document.addEventListener('pointerover', (e) => {
      if (ring && e.target.closest(interactiveSel)) ring.classList.add('is-hover');
    });
    document.addEventListener('pointerout', (e) => {
      if (ring && e.target.closest(interactiveSel)) ring.classList.remove('is-hover');
    });

    // Subtle Magnetic Pull on [data-mag] CTA buttons
    document.querySelectorAll('[data-mag]').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) * 0.16;
        const dy = (e.clientY - (r.top + r.height / 2)) * 0.18;
        el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      });
      el.addEventListener('pointerleave', () => {
        el.style.transform = '';
      });
    });

    // 3D Tilt + Dynamic Optical Glass Reflection on [data-tilt-3d]
    document.querySelectorAll('[data-tilt-3d]').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        const rxDeg = (0.5 - py) * 10;
        const ryDeg = (px - 0.5) * 11;
        card.style.transform = `perspective(1000px) rotateX(${rxDeg.toFixed(2)}deg) rotateY(${ryDeg.toFixed(2)}deg) translateY(-4px)`;
        card.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`);
        card.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`);
      });
      card.addEventListener('pointerleave', () => {
        card.style.transform = '';
      });
    });
  }

  /* ------------------------------------------------------------------------
     5. SCENE 1: 3D Bio-Silk Light Waves & Micro-Element Particles (#bioSilkCanvas)
     ------------------------------------------------------------------------ */
  (function initHeroSilkCanvas() {
    const canvas = document.getElementById('bioSilkCanvas');
    if (!canvas || prefersReduced) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0, h = 0, visible = true;
    let pointerX = 0.5, pointerY = 0.5;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const particles = [];

    function resize() {
      const r = canvas.getBoundingClientRect();
      w = Math.max(1, r.width);
      h = Math.max(1, r.height);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function seed() {
      particles.length = 0;
      const n = w < 700 ? 22 : 44;
      for (let i = 0; i < n; i++) {
        particles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: 1 + Math.random() * 2.2,
          vy: 0.14 + Math.random() * 0.28,
          phase: Math.random() * Math.PI * 2,
          gold: Math.random() > 0.28
        });
      }
    }
    resize();
    seed();
    window.addEventListener('resize', () => { resize(); seed(); });
    window.addEventListener('pointermove', (e) => {
      pointerX = e.clientX / Math.max(1, window.innerWidth);
      pointerY = e.clientY / Math.max(1, window.innerHeight);
    });

    if ('IntersectionObserver' in window) {
      new IntersectionObserver((e) => { visible = e[0].isIntersecting; }, { threshold: 0.02 }).observe(canvas);
    }

    let t = 0;
    function frame() {
      if (visible) {
        t += 0.0085;
        ctx.clearRect(0, 0, w, h);

        // Luminous organic silk ribbons (enamel mineral light refraction)
        for (let ribbon = 0; ribbon < 4; ribbon++) {
          ctx.beginPath();
          const baseY = h * (0.28 + ribbon * 0.17) + (pointerY - 0.5) * 32;
          const amp = 34 + ribbon * 14;
          for (let x = 0; x <= w; x += 28) {
            const nx = x / w;
            const y = baseY
              + Math.sin(nx * 4.2 + t * (1 + ribbon * 0.22) + ribbon) * amp
              + Math.cos(nx * 2.1 - t * 0.7 + pointerX * 2.4) * (amp * 0.45);
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          const grad = ctx.createLinearGradient(0, baseY - 60, w, baseY + 60);
          grad.addColorStop(0, 'rgba(223, 200, 162, 0)');
          grad.addColorStop(0.35, ribbon % 2 === 0 ? 'rgba(223, 200, 162, 0.16)' : 'rgba(201, 106, 70, 0.12)');
          grad.addColorStop(0.7, 'rgba(138, 174, 120, 0.14)');
          grad.addColorStop(1, 'rgba(223, 200, 162, 0)');
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.4 + ribbon * 0.35;
          ctx.stroke();
        }

        // Floating bio-mineral champagne particles
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          p.y -= p.vy;
          p.x += Math.sin(t * 2 + p.phase) * 0.35 + (pointerX - 0.5) * 0.2;
          if (p.y < -12) { p.y = h + 12; p.x = Math.random() * w; }
          if (p.x < -12) p.x = w + 12;
          if (p.x > w + 12) p.x = -12;
          const a = 0.22 + 0.45 * (0.5 + 0.5 * Math.sin(t * 3.2 + p.phase));
          ctx.fillStyle = p.gold
            ? `rgba(244, 230, 204, ${a.toFixed(3)})`
            : `rgba(201, 106, 70, ${(a * 0.85).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  })();

  /* ------------------------------------------------------------------------
     6. SCENE 2: Scroll-Driven Cinema Portal Dimensions
     ------------------------------------------------------------------------ */
  const DIMENSIONS = [
    {
      counter: 'ИЗМЕРЕНИЕ 01 / 03 · ПРОФИЛАКТИКА',
      title: 'Светлая клиника, <em>куда приходят без страха</em>',
      desc: 'Вместо холодного запаха лекарств и спешки — тихий светлый холл, бархатные кресла, живые цветы и глубокая беседа с врачом о первопричинах состояния ваших зубов и организма.'
    },
    {
      counter: 'ИЗМЕРЕНИЕ 02 / 03 · ЗАБОТА',
      title: 'Превентивный подход <em>и нутрициология</em>',
      desc: 'Сохраняем родные зубы на десятилетия, оценивая дефициты витамина D3, K2, кальция и магния. Никакого навязывания лишних процедур — только научно обоснованный план.'
    },
    {
      counter: 'ИЗМЕРЕНИЕ 03 / 03 · ВОССТАНОВЛЕНИЕ',
      title: 'Точность 0.1 мм — <em>эстетика на 20+ лет</em>',
      desc: 'Лицевая дуга для идеального прикуса и сустава ВНЧС, мгновенный цифровой рентген PORT-X II прямо в кресле, апекслокатор DTE DPEX III и безметалловая керамика премиум-класса.'
    }
  ];

  const pfCounter = document.getElementById('pfCounter');
  const pfTitle = document.getElementById('pfTitle');
  const pfDesc = document.getElementById('pfDesc');
  const portalSlides = document.getElementById('portalSlides');
  const portalSwitcher = document.getElementById('portalSwitcher');
  let activeDim = 0;

  function setDimension(idx) {
    const safe = Math.max(0, Math.min(DIMENSIONS.length - 1, idx));
    if (safe === activeDim && pfTitle && pfTitle.dataset.init === '1') return;
    activeDim = safe;
    const d = DIMENSIONS[safe];

    if (pfCounter) pfCounter.textContent = d.counter;
    if (pfTitle) {
      pfTitle.innerHTML = d.title;
      pfTitle.dataset.init = '1';
    }
    if (pfDesc) pfDesc.textContent = d.desc;

    if (portalSlides) {
      portalSlides.querySelectorAll('.pf-img').forEach((img) => {
        img.classList.toggle('is-active', Number(img.dataset.dim) === safe);
      });
    }
    if (portalSwitcher) {
      portalSwitcher.querySelectorAll('.pfs-btn').forEach((btn) => {
        btn.classList.toggle('is-active', Number(btn.dataset.dim) === safe);
      });
    }
  }

  if (portalSwitcher) {
    portalSwitcher.querySelectorAll('.pfs-btn').forEach((btn) => {
      btn.addEventListener('click', () => setDimension(Number(btn.dataset.dim)));
    });
  }
  setDimension(0);

  /* ------------------------------------------------------------------------
     7. SCENE 3: 3D Orbital Bio-Scanner Canvas (#bioOrbCanvas) + Tactile Cards
     ------------------------------------------------------------------------ */
  const selectedConcerns = new Set(['aesthetics', 'nutri']);
  const bioCardsEl = document.getElementById('bioCards');
  const holoScore = document.getElementById('holoScore');
  const holoMode = document.getElementById('holoMode');
  const holoTitle = document.getElementById('holoTitle');
  const holoSteps = document.getElementById('holoSteps');
  const holoDocImg = document.getElementById('holoDocImg');
  const holoDocName = document.getElementById('holoDocName');
  const holoDocRole = document.getElementById('holoDocRole');
  const holoWaBtn = document.getElementById('holoWaBtn');
  const holoTgBtn = document.getElementById('holoTgBtn');

  let orbPulse = 0;
  let orbWarmth = 0.45;
  let bioPlanMessage = '';

  function evaluateBioOrb() {
    const has = (k) => selectedConcerns.has(k);
    const count = selectedConcerns.size;
    orbPulse = 1;

    let score = Math.min(99, 86 + count * 3);
    let mode = 'ЭСТЕТИКА + ПРЕВЕНЦИЯ';
    let title = 'Эстетическая реабилитация и защита эмали';
    let steps = [
      ['01', 'Первичная диагностика и фотопротокол улыбки (от 0 ₽ по акции)'],
      ['02', 'Калибровка прикуса лицевой дугой + разбор нутриентов D3/K2/Ca'],
      ['03', 'Подбор безметалловой керамики или цельнокерамических виниров']
    ];
    let doc = {
      img: 'assets/doc-ekaterina.jpg',
      name: 'Жукова Екатерина Сергеевна',
      role: 'Ортопед · терапевт · нутрициолог · стаж 19 лет'
    };
    orbWarmth = 0.35;

    if (has('implant')) {
      mode = 'ИМПЛАНТАЦИЯ · ОРТОПЕДИЯ';
      title = 'Надёжное восстановление на имплантах под ключ';
      steps = [
        ['01', 'Очная консультация хирурга-имплантолога со стажем 20+ лет'],
        ['02', 'Прицельная цифровая диагностика PORT-X II и расчёт нагрузки'],
        ['03', 'Атравматичная имплантация без боли и коронка из циркония']
      ];
      doc = {
        img: 'assets/doc-mikhail.jpg',
        name: 'Семыкин Михаил Владимирович',
        role: 'Хирург · имплантолог · ортопед · стаж 20+ лет'
      };
      orbWarmth = 0.8;
    } else if (has('tmj')) {
      mode = 'ГНАТОЛОГИЯ · СУСТАВ ВНЧС';
      title = 'Точная балансировка прикуса с лицевой дугой';
      steps = [
        ['01', 'Диагностика сустава ВНЧС и снятие осей лицевой дугой'],
        ['02', 'Оценка стираемости эмали и скрытых перегрузок зубов'],
        ['03', 'Бережная разгрузка сустава и укрепляющий превентивный план']
      ];
      orbWarmth = 0.65;
    } else if (has('therapy') && !has('aesthetics')) {
      mode = 'МИКРОЭНДОДОНТИЯ · PORT-X II';
      title = 'Спасение родных зубов с точностью 0.1 мм';
      steps = [
        ['01', 'Снимок PORT-X II прямо в кресле за 2 секунды без боли'],
        ['02', 'Бережная терапия и прохождение каналов под контролем DTE DPEX III'],
        ['03', 'Эстетическая реставрация под естественный цвет эмали']
      ];
      orbWarmth = 0.55;
    } else if (has('hygiene') && count <= 2 && !has('aesthetics')) {
      mode = 'ПРОФИЛАКТИКА · ЗАЩИТА';
      title = 'Превентивный чек-ап и реминерализация';
      steps = [
        ['01', 'Осмотр врача и выявление ранних зон деминерализации'],
        ['02', 'Комплексная ультразвуковая профгигиена + реминерализация'],
        ['03', 'Индивидуальный подбор домашнего ухода и нутри-поддержки']
      ];
      orbWarmth = 0.2;
    }

    if (holoScore) holoScore.textContent = `${score}%`;
    if (holoMode) holoMode.textContent = mode;
    if (holoTitle) holoTitle.textContent = title;
    if (holoSteps) holoSteps.innerHTML = steps.map(([n, t]) => `<div><b>${n}</b><span>${t}</span></div>`).join('');
    if (holoDocImg) holoDocImg.src = doc.img;
    if (holoDocName) holoDocName.textContent = doc.name;
    if (holoDocRole) holoDocRole.textContent = doc.role;

    const pickedNames = Array.from(document.querySelectorAll('#bioCards .bio-tile.is-selected strong'))
      .map((el) => el.textContent.trim());

    bioPlanMessage =
      `Здравствуйте! Прошёл(ла) 3D био-диагностику на сайте «Превентстом.»:\n` +
      `• Приоритеты: ${pickedNames.join(', ') || 'Первичный осмотр'}\n` +
      `• Рекомендуемый маршрут: ${title}\n` +
      `• Врач: ${doc.name}\n` +
      `Подскажите ближайшие окна в мкр. Любимово, 2?`;

    if (holoWaBtn) holoWaBtn.href = `${WA_BASE}?text=${encodeURIComponent(bioPlanMessage)}`;
  }

  if (bioCardsEl) {
    bioCardsEl.querySelectorAll('.bio-tile').forEach((tile) => {
      tile.addEventListener('click', () => {
        const key = tile.dataset.concern;
        if (tile.classList.contains('is-selected') && selectedConcerns.size === 1) {
          showToast('Оставьте хотя бы одно направление для расчёта плана');
          return;
        }
        const nowOn = tile.classList.toggle('is-selected');
        if (nowOn) selectedConcerns.add(key);
        else selectedConcerns.delete(key);
        evaluateBioOrb();
      });
    });
  }

  if (holoTgBtn) {
    holoTgBtn.addEventListener('click', () => {
      copyQuietly(bioPlanMessage);
      showToast('Маршрут скопирован — вставьте его в @preventstom');
    });
  }

  // 3D Orbital Bio-Scanner Canvas Animation
  (function initBioOrbCanvas() {
    const canvas = document.getElementById('bioOrbCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let visible = true;
    if ('IntersectionObserver' in window) {
      new IntersectionObserver((e) => { visible = e[0].isIntersecting; }, { threshold: 0.02 }).observe(canvas);
    }

    let angle = 0;
    function drawOrb() {
      if (visible) {
        orbPulse *= 0.94;
        angle += prefersReduced ? 0 : (0.011 + orbPulse * 0.045);

        const size = 340;
        const cx = size / 2;
        const cy = size / 2;
        ctx.clearRect(0, 0, size, size);

        // Ambient radial mineral aura
        const aura = ctx.createRadialGradient(cx, cy, 24, cx, cy, 148);
        aura.addColorStop(0, `rgba(223, 200, 162, ${(0.22 + orbPulse * 0.22).toFixed(3)})`);
        aura.addColorStop(0.55, `rgba(201, 106, 70, ${(0.08 + orbWarmth * 0.14).toFixed(3)})`);
        aura.addColorStop(1, 'rgba(17, 24, 16, 0)');
        ctx.fillStyle = aura;
        ctx.beginPath();
        ctx.arc(cx, cy, 148, 0, Math.PI * 2);
        ctx.fill();

        // Outer Swiss chronometer precision tick ring
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(angle * 0.25);
        for (let i = 0; i < 60; i++) {
          const a = (i / 60) * Math.PI * 2;
          const major = i % 5 === 0;
          const r1 = major ? 124 : 130;
          const r2 = 136;
          ctx.beginPath();
          ctx.moveTo(Math.cos(a) * r1, Math.sin(a) * r1);
          ctx.lineTo(Math.cos(a) * r2, Math.sin(a) * r2);
          ctx.strokeStyle = major ? 'rgba(244, 230, 204, 0.55)' : 'rgba(223, 200, 162, 0.22)';
          ctx.lineWidth = major ? 1.6 : 1;
          ctx.stroke();
        }
        ctx.restore();

        // 3 Rotating 3D Tilted Orbital Rings
        const rings = [
          { rx: 112, ry: 52, rot: angle, color: 'rgba(244, 230, 204, 0.65)', lw: 1.5 },
          { rx: 108, ry: 60, rot: -angle * 0.78 + 1.1, color: 'rgba(201, 106, 70, 0.52)', lw: 1.3 },
          { rx: 98,  ry: 86, rot: angle * 0.52 + 2.2, color: 'rgba(148, 184, 130, 0.45)', lw: 1.2 }
        ];
        rings.forEach((rg, idx) => {
          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate(rg.rot);
          ctx.beginPath();
          ctx.ellipse(0, 0, rg.rx, rg.ry, 0, 0, Math.PI * 2);
          ctx.strokeStyle = rg.color;
          ctx.lineWidth = rg.lw;
          ctx.stroke();

          // Orbiting luminous satellite node
          const sa = angle * (1.8 + idx * 0.5);
          const sx = Math.cos(sa) * rg.rx;
          const sy = Math.sin(sa) * rg.ry;
          ctx.beginPath();
          ctx.arc(sx, sy, 3.6 + orbPulse * 2, 0, Math.PI * 2);
          ctx.fillStyle = '#F4E6CC';
          ctx.fill();
          ctx.restore();
        });
      }
      requestAnimationFrame(drawOrb);
    }
    requestAnimationFrame(drawOrb);
  })();

  evaluateBioOrb();

  /* ------------------------------------------------------------------------
     8. SCENE 6: Interactive VIP Treatment Deck + Floating Estimate Ribbon
     ------------------------------------------------------------------------ */
  const TREATMENTS = [
    // est — Эстетика и керамика
    { id: 'veneer', cat: 'est', badge: 'ЭСТЕТИКА · ПРЕМИУМ', title: 'Цельнокерамический винир', desc: 'Естественная полупрозрачность эмали с калибровкой прикуса лицевой дугой.', price: 25000, label: 'от 25 000 ₽' },
    { id: 'zirc', cat: 'est', badge: 'БЕЗМЕТАЛЛОВАЯ КЕРАМИКА', title: 'Коронка из диоксида циркония', desc: 'Биосовместимая, сверхпрочная реставрация без тёмного края у десны.', price: 18000, label: 'от 18 000 ₽' },
    { id: 'mk', cat: 'est', badge: 'ОРТОПЕДИЯ', title: 'Металлокерамическая коронка', desc: 'Надёжное функциональное восстановление жевательных зубов.', price: 16000, label: 'от 16 000 ₽' },
    // prev — Диагностика и гигиена
    { id: 'consult', cat: 'prev', badge: 'АКЦИЯ КЛИНИКИ', title: 'Первичная консультация врача', desc: 'Подробный осмотр и прозрачный план здоровья улыбки без навязывания.', price: 0, label: 'от 0 ₽' },
    { id: 'hyg_full', cat: 'prev', badge: 'ПРЕВЕНЦИЯ', title: 'Комплексная профгигиена + реминерализация', desc: 'Ультразвук, бережная полировка и глубокое укрепление эмали.', price: 6000, label: 'от 6 000 ₽' },
    { id: 'hyg_base', cat: 'prev', badge: 'БАЗОВЫЙ УХОД', title: 'Ультразвуковая чистка', desc: 'Снятие наддесневого налёта и зубного камня за 45 минут.', price: 3000, label: 'от 3 000 ₽' },
    // ther — Терапия и каналы
    { id: 'caries', cat: 'ther', badge: 'ТЕРАПИЯ', title: 'Лечение кариеса', desc: 'Бережное сохранение живых тканей зуба под комфортной анестезией.', price: 3500, label: 'от 1 700 – 3 500 ₽' },
    { id: 'filling', cat: 'ther', badge: 'РЕСТАВРАЦИЯ', title: 'Фотополимерная реставрация', desc: 'Восстановление анатомии бугров и точного природного оттенка.', price: 5000, label: 'от 5 000 ₽' },
    { id: 'pulpitis', cat: 'ther', badge: 'DTE DPEX III', title: 'Лечение пульпита / каналов', desc: 'Цифровая точность до 0.1 мм и герметичное пломбирование.', price: 10500, label: 'от 10 500 ₽' },
    // surg — Хирургия и прикус
    { id: 'extract', cat: 'surg', badge: 'БЕЗ БОЛИ', title: 'Атравматичное удаление зуба', desc: 'Деликатная работа хирурга с быстрым и спокойным заживлением.', price: 3500, label: 'от 3 500 ₽' },
    { id: 'implant', cat: 'surg', badge: 'СТАЖ 20+ ЛЕТ', title: 'Консультация по имплантации', desc: 'Расчёт индивидуального плана у Семыкина М.В. с подбором системы.', price: 0, label: 'по плану' },
    { id: 'ortho', cat: 'surg', badge: 'ОРТОДОНТИЯ', title: 'Брекеты и элайнеры', desc: 'Исправление прикуса и выравнивание улыбки в любом возрасте.', price: 0, label: 'по плану' }
  ];

  const TR_MAP = Object.fromEntries(TREATMENTS.map((t) => [t.id, t]));
  const pickedTreatments = new Set(['consult', 'veneer']);
  let activePriceCat = 'est';
  let estimateMsg = '';

  const deckEl = document.getElementById('treatmentDeck');
  const erCount = document.getElementById('erCount');
  const erPicked = document.getElementById('erPicked');
  const erTotal = document.getElementById('erTotal');
  const erWaBtn = document.getElementById('erWaBtn');
  const erTgBtn = document.getElementById('erTgBtn');

  function fmtRub(n) {
    return `${n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} ₽`;
  }

  function syncEstimate() {
    const items = Array.from(pickedTreatments).map((id) => TR_MAP[id]).filter(Boolean);
    const total = items.reduce((sum, it) => sum + it.price, 0);

    if (erCount) erCount.textContent = String(items.length);
    if (erPicked) {
      erPicked.textContent = items.length
        ? items.map((it) => it.title).join(' · ')
        : 'Нажмите на любые карточки выше, чтобы собрать ориентировочный план';
    }
    if (erTotal) erTotal.textContent = fmtRub(total);

    const listStr = items.length
      ? items.map((it) => `• ${it.title} (${it.label})`).join('\n')
      : '• Первичная консультация врача';

    estimateMsg =
      `Здравствуйте! Собрал(а) план процедур на сайте «Превентстом.»:\n${listStr}\n` +
      `Ориентир по сайту: от ${fmtRub(total)}.\nПодскажите, пожалуйста, ближайшие окна для записи в мкр. Любимово, 2?`;

    if (erWaBtn) erWaBtn.href = `${WA_BASE}?text=${encodeURIComponent(estimateMsg)}`;
  }

  function renderDeck(cat) {
    activePriceCat = cat;
    if (!deckEl) return;
    const list = TREATMENTS.filter((t) => t.cat === cat);
    deckEl.innerHTML = list.map((t) => {
      const on = pickedTreatments.has(t.id);
      return `
        <button type="button" class="tr-card ${on ? 'is-picked' : ''}" data-tid="${t.id}">
          <div>
            <div class="tr-top">
              <span class="tr-badge">${t.badge}</span>
              <span class="tr-check">${on ? '✓' : '+'}</span>
            </div>
            <h3 style="margin-top: 12px;">${t.title}</h3>
            <p style="margin-top: 8px;">${t.desc}</p>
          </div>
          <div class="tr-price">${t.label}</div>
        </button>
      `;
    }).join('');

    deckEl.querySelectorAll('.tr-card').forEach((card) => {
      card.addEventListener('click', () => {
        const id = card.dataset.tid;
        if (pickedTreatments.has(id)) pickedTreatments.delete(id);
        else pickedTreatments.add(id);
        renderDeck(activePriceCat);
        syncEstimate();
      });
    });
  }

  document.querySelectorAll('#priceTabs .pt-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#priceTabs .pt-btn').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      renderDeck(btn.dataset.pcat || 'est');
    });
  });

  if (erTgBtn) {
    erTgBtn.addEventListener('click', () => {
      copyQuietly(estimateMsg);
      showToast('План скопирован — вставьте его в @preventstom');
    });
  }

  renderDeck('est');
  syncEstimate();

  /* ------------------------------------------------------------------------
     9. Seamless Infinite Marquee Duplication + On-Demand Yandex Map
     ------------------------------------------------------------------------ */
  const marqueeTrack = document.getElementById('marqueeTrack');
  if (marqueeTrack) {
    marqueeTrack.innerHTML += marqueeTrack.innerHTML;
  }

  const toggleClinicMap = document.getElementById('toggleClinicMap');
  const clinicMapBox = document.getElementById('clinicMapBox');
  const clinicMapIframe = document.getElementById('clinicMapIframe');

  if (toggleClinicMap && clinicMapBox && clinicMapIframe) {
    toggleClinicMap.addEventListener('click', () => {
      const show = clinicMapBox.hidden;
      if (show && !clinicMapIframe.src && clinicMapIframe.dataset.src) {
        clinicMapIframe.src = clinicMapIframe.dataset.src;
      }
      clinicMapBox.hidden = !show;
      toggleClinicMap.textContent = show ? 'Скрыть карту' : 'Яндекс Карта';
    });
  }

  /* ------------------------------------------------------------------------
     10. Floating Concierge Drawer (@preventstom)
     ------------------------------------------------------------------------ */
  const botPill = document.getElementById('botPill');
  const botDrawer = document.getElementById('botDrawer');
  const botClose = document.getElementById('botClose');
  const botFeed = document.getElementById('botFeed');
  const botKeys = document.getElementById('botKeys');

  if (botPill && botDrawer) {
    botPill.addEventListener('click', () => { botDrawer.hidden = !botDrawer.hidden; });
  }
  if (botClose && botDrawer) {
    botClose.addEventListener('click', () => { botDrawer.hidden = true; });
  }

  const CONCIERGE = {
    veneers: {
      q: 'Виниры и керамика',
      a: '💎 Цельнокерамический винир — от 25 000 ₽, безметалловая коронка из диоксида циркония — от 18 000 ₽.\nОбязательно проводим калибровку прикуса лицевой дугой у Жуковой Е.С. (стаж 19 лет), чтобы реставрации служили десятилетиями.'
    },
    implant: {
      q: 'Имплантация (20+ лет)',
      a: '🩺 Ведущий хирург-имплантолог Семыкин Михаил Владимирович (опыт 20+ лет).\nРаботаем бережно и без боли — составим пошаговый план и точную смету на первичной консультации.'
    },
    nutri: {
      q: 'Приём нутрициолога',
      a: '🌿 Уникальность «Превентстом.» — мы ищем первопричину кариеса и воспаления дёсен в дефицитах D3, K2, Ca, Mg и образе жизни. Записать на комплексный превентивный приём?'
    },
    free: {
      q: 'Первичный осмотр 0 ₽',
      a: '✨ По акции клиники первичная консультация и составление плана — от 0 ₽.\nСвободные окна в мкр. Любимово, 2: завтра 11:00, 15:30 и 18:30. Напишите нам в WhatsApp +7 (989) 821-77-00 или @preventstom!'
    }
  };

  let botLock = false;
  function hhmm() {
    const d = new Date();
    return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  }

  if (botKeys && botFeed) {
    botKeys.querySelectorAll('.bd-key').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (botLock) return;
        const item = CONCIERGE[btn.dataset.k];
        if (!item) return;
        botLock = true;

        const u = document.createElement('div');
        u.className = 'bd-msg is-user';
        u.innerHTML = `${item.q}<em>${hhmm()}</em>`;
        botFeed.appendChild(u);
        botFeed.scrollTop = botFeed.scrollHeight;

        setTimeout(() => {
          const b = document.createElement('div');
          b.className = 'bd-msg is-bot';
          b.innerHTML = `${item.a.replace(/\n/g, '<br>')}<em>${hhmm()}</em>`;
          botFeed.appendChild(b);
          botFeed.scrollTop = botFeed.scrollHeight;
          botLock = false;
        }, 460);
      });
    });
  }

  /* ------------------------------------------------------------------------
     11. GSAP 3.12 + ScrollTrigger Cinema Choreography
     ------------------------------------------------------------------------ */
  function initCinemaGsap() {
    if (prefersReduced || !window.gsap) return;
    const gsap = window.gsap;
    if (window.ScrollTrigger) gsap.registerPlugin(window.ScrollTrigger);

    // Mask Line Reveal for Hero H1
    gsap.from('.js-line', {
      yPercent: 118,
      duration: 1.05,
      stagger: 0.12,
      delay: 0.9,
      ease: 'power4.out'
    });
    gsap.from('.js-mask, .js-fade', {
      y: 26,
      opacity: 0,
      duration: 0.95,
      stagger: 0.1,
      delay: 1.05,
      ease: 'power3.out',
      clearProps: 'transform,opacity'
    });

    if (window.ScrollTrigger) {
      // Apple / La Prairie Scroll-Driven Portal Expansion + Auto Dimension Switch
      const portalSec = document.getElementById('portal-reveal');
      const portalFrame = document.getElementById('portalFrame');
      if (portalSec && portalFrame && window.innerWidth > 1120) {
        gsap.fromTo(
          portalFrame,
          { scale: 0.86, borderRadius: '44px' },
          {
            scale: 1,
            borderRadius: '18px',
            ease: 'none',
            scrollTrigger: {
              trigger: portalSec,
              start: 'top bottom',
              end: 'top top',
              scrub: 0.8
            }
          }
        );

        window.ScrollTrigger.create({
          trigger: portalSec,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
          onUpdate: (self) => {
            const p = self.progress;
            const targetDim = p < 0.34 ? 0 : p < 0.68 ? 1 : 2;
            setDimension(targetDim);
          }
        });
      }

      // Clip-Path Luxury Reveals on Equipment Cards
      document.querySelectorAll('.js-clip-reveal').forEach((card, i) => {
        gsap.from(card, {
          clipPath: 'inset(14% 0% 14% 0% round 26px)',
          y: 36,
          opacity: 0,
          duration: 0.9,
          delay: i * 0.08,
          ease: 'power3.out',
          clearProps: 'clipPath,transform,opacity',
          scrollTrigger: { trigger: card, start: 'top 86%', once: true }
        });
      });

      // Standard Cinema Scroll Reveals
      document.querySelectorAll('.js-reveal').forEach((el) => {
        gsap.from(el, {
          y: 34,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: el, start: 'top 86%', once: true }
        });
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCinemaGsap);
  } else {
    initCinemaGsap();
  }
})();
