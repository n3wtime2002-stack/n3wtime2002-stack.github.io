/* ==========================================================================
   DUBAI DENT v2 — ROYAL OBSIDIAN & 24K LIQUID GOLD ENGINE
   Palace Curtain Preloader, Liquid Gold Caustics Canvas, Photorealistic
   Anatomical Porcelain Smile Before/After Renderer with Studio Specular Light,
   Palace Accordion, Marble Room Wipe, Golden Cursor & GSAP ScrollTrigger
   ========================================================================== */

(function () {
  'use strict';

  const SHADES = {
    A2: {
      badge: 'ПОСЛЕ DUBAI DENT · A2 СЛОНОВАЯ КОСТЬ',
      tag: 'A2 · Слоновая кость',
      method: 'Профгигиена + бережная реставрация',
      price: 'от 4 500 ₽',
      planId: 'hygiene-pro',
      cervical: '#E2CEAA',
      body: '#F4E8D1',
      incisal: '#FAF4E7',
      halo: 'rgba(210, 224, 240, 0.28)'
    },
    A1: {
      badge: 'ПОСЛЕ DUBAI DENT · A1 СВЕЖИЙ ЖЕМЧУГ',
      tag: 'A1 · Свежий жемчуг',
      method: 'Гигиена + эстетическое отбеливание / виниры',
      price: 'от 14 500 ₽',
      planId: 'hygiene-pro',
      cervical: '#ECE0C9',
      body: '#FAF4E8',
      incisal: '#FFFDF8',
      halo: 'rgba(205, 226, 248, 0.34)'
    },
    OM3: {
      badge: 'ПОСЛЕ DUBAI DENT · OM3 НАТУРАЛЬНЫЙ ГОЛЛИВУД',
      tag: 'OM3 · Натуральный Голливуд',
      method: 'Керамические виниры E-Max',
      price: 'от 22 000 ₽',
      planId: 'veneers-emax',
      cervical: '#F2EBE0',
      body: '#FCFBF7',
      incisal: '#FFFFFF',
      halo: 'rgba(196, 224, 255, 0.42)'
    },
    OM1: {
      badge: 'ПОСЛЕ DUBAI DENT · OM1 ДУБАЙСКИЙ ФАРФОР',
      tag: 'OM1 · Дубайский фарфор E-Max',
      method: 'Премиум-виниры E-Max / Цирконий',
      price: 'от 24 000 ₽',
      planId: 'veneers-emax',
      cervical: '#F2F5FA',
      body: '#FDFEFF',
      incisal: '#FFFFFF',
      halo: 'rgba(186, 222, 255, 0.52)'
    }
  };

  const LIGHTING = {
    day: { tint: 'rgba(255, 255, 255, 0)', spec: 'rgba(255, 255, 255, 0.72)', glow: 1.0 },
    evening: { tint: 'rgba(242, 196, 108, 0.14)', spec: 'rgba(255, 242, 200, 0.78)', glow: 1.15 },
    studio: { tint: 'rgba(215, 236, 255, 0.1)', spec: 'rgba(255, 255, 255, 0.92)', glow: 1.35 }
  };

  const ROOMS = {
    cab1: {
      num: '01 / 04',
      img: 'assets/cabinet-main.jpg',
      tag: 'Установка Mercury · Рентген у кресла · Экран ТВ',
      title: 'Терапевтический и хирургический кабинет №1',
      desc: 'Бесшумная анатомическая установка Mercury, портативный прицельный рентген прямо у кресла и большой экран — чтобы вы чувствовали себя в VIP-ателье, а не в поликлинике.',
      s1: ['Контроль боли', 'Современная деликатная анестезия'],
      s2: ['Крафт-пакеты', 'Вскрываются строго при пациенте']
    },
    sterile: {
      num: '02 / 04',
      img: 'assets/sterile.jpg',
      tag: 'ЦСО · Автоклав Woson класс B · Мраморная стерильная',
      title: 'Собственная стерилизационная класса B',
      desc: 'Каждый инструмент проходит многоступенчатую ультразвуковую очистку, герметичную запайку и вакуумное автоклавирование высшего медицинского класса B на оборудовании Woson.',
      s1: ['Автоклав Woson B', 'Вакуумная стерилизация внутренних каналов'],
      s2: ['Индикатор стерильности', '100% контроль каждого набора']
    },
    lounge: {
      num: '03 / 04',
      img: 'assets/lounge.jpg',
      tag: 'Лаунж-зона · Аромадиффузор · Заботливый сервис',
      title: 'Бархатный лаунж-ресепшн без «больничного» запаха',
      desc: 'Мягкий дизайнерский диван, тёплый приём администратора, чай и отсутствие очередей — приём идёт строго по вашему времени, спокойно и без суеты.',
      s1: ['Точно по времени', 'Ценим каждую минуту вашего графика'],
      s2: ['Семейный уют', 'Удобно приезжать даже с маленькими детьми']
    },
    cab2: {
      num: '04 / 04',
      img: 'assets/cabinet-2.jpg',
      tag: 'Кабинет №2 · Ортопедия, имплантация и детский приём',
      title: 'Кабинет эстетики, ортопедии и детского приёма',
      desc: 'Просторный светлый кабинет с эргономичной установкой, экраном с мультфильмами для малышей и полным оснащением для точного протезирования, виниров и коронок.',
      s1: ['Мультфильмы', 'Ребёнок спокойно смотрит кино на приёме'],
      s2: ['Официальная гарантия', 'Все нюансы решаются бесплатно']
    }
  };

  const PLAN_ITEMS = [
    { id: 'consult-free', aud: 'both', name: 'Первичная консультация и план лечения', desc: 'Осмотр, диагностика, разбор вариантов и фиксированная смета', price: 0 },
    { id: 'hygiene-pro', aud: 'adult', name: 'Профгигиена SPA + щётка в подарок', desc: 'Деликатное снятие камня и налёта без боли и обезболивания', price: 4500 },
    { id: 'caries-treat', aud: 'adult', name: 'Лечение кариеса и реставрация', desc: 'Комфортная анестезия и незаметная пломба в тон эмали', price: 4500 },
    { id: 'endo-save', aud: 'adult', name: 'Спасение сложного зуба / перелечивание каналов', desc: 'Берёмся за сложные случаи, когда в других местах предлагают удаление', price: 8500 },
    { id: 'wisdom-remove', aud: 'adult', name: 'Атравматичное удаление «восьмёрки»', desc: 'Хирург со стажем 20+ лет — быстро и безболезненно', price: 5500 },
    { id: 'implant-dentium', aud: 'adult', name: 'Имплантация под ключ (Dentium)', desc: 'Надёжный имплантат с полным сопровождением ортопеда', price: 35000 },
    { id: 'veneers-emax', aud: 'adult', name: 'Керамический винир E-Max / коронка цирконий', desc: 'Естественная эстетика по шкале VITA и гарантия клиники', price: 22000 },
    { id: 'kids-care', aud: 'kids', name: 'Детское лечение кариеса / пульпита без страха', desc: 'Бережная адаптация и мультфильмы у Ярославы Сергеевны', price: 3900 },
    { id: 'kids-hygiene', aud: 'kids', name: 'Детская бережная профгигиена', desc: 'Мягкая чистка молочных зубов и обучение домашнему уходу', price: 2900 }
  ];

  const BOT_SCRIPTS = {
    consult: {
      user: 'Консультация 0 ₽',
      reply: 'Запишем вас на бесплатную консультацию в DUBAI DENT (ул. Валерия Гассия, 4/7к3).\n\nСвободные окна:\n• Завтра — 10:30, 15:00, 18:30\n• Послезавтра — 09:30, 13:00\n\nНапишите удобное время — сразу закрепим кабинет.'
    },
    farhad: {
      user: 'К Фархаду Закировичу',
      reply: 'Исмаилов Фархад Закирович (стаж 20+ лет) специализируется на сложном безболезненном удалении зубов мудрости, спасении каналов и протезировании.\n\nПодобрать ближайшее окно на этой неделе?'
    },
    kids: {
      user: 'Детский приём',
      reply: 'Ярослава Сергеевна бережно адаптирует ребёнка без слёз — с мультфильмами на экране и мягким знакомством.\n\nНапишите возраст малыша, чтобы мы выделили комфортный запас времени.'
    },
    hygiene: {
      user: 'Напомнить о гигиене',
      reply: 'Напоминание активировано.\n\nЧерез 6 месяцев бот деликатно напомнит о профгигиене и предложит удобное время (новая профессиональная щётка в подарок!).'
    }
  };

  const state = {
    shade: 'OM3',
    light: 'day',
    splitPct: 48,
    lightX: 0.52,
    lightY: 0.36,
    activeRoom: 'cab1',
    activeAud: 'all',
    selectedIds: new Set(['consult-free', 'veneers-emax']),
    doctor: 'любой свободный специалист',
    patientName: '',
    preferredTime: 'Утро (09:00–13:00)',
    mapLoaded: false
  };

  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasGSAP = () => typeof window.gsap !== 'undefined' && !prefersReduced;
  const fmtRub = (n) => `${n.toLocaleString('ru-RU')} ₽`;

  const toastEl = document.getElementById('toast');
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    if (hasGSAP()) {
      window.gsap.killTweensOf(toastEl);
      window.gsap.fromTo(toastEl, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.24, ease: 'power2.out' });
    }
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      if (hasGSAP()) {
        window.gsap.to(toastEl, { opacity: 0, y: 8, duration: 0.18, onComplete: () => { toastEl.hidden = true; } });
      } else {
        toastEl.hidden = true;
      }
    }, 2800);
  }

  // =========================================================================
  // 1. Royal Golden Palace Curtain Preloader
  // =========================================================================
  const preloader = document.getElementById('royalPreloader');
  if (preloader) {
    if (hasGSAP()) {
      const ptl = window.gsap.timeline({
        onComplete: () => { preloader.hidden = true; }
      });
      ptl.fromTo('.pre-draw', { strokeDashoffset: 240 }, { strokeDashoffset: 0, duration: 0.55, stagger: 0.06, ease: 'power2.out' })
        .fromTo('.pre-title, .pre-sub', { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.35, stagger: 0.06 }, 0.2)
        .to('.pre-emblem', { opacity: 0, scale: 0.94, duration: 0.26, ease: 'power2.in' }, '+=0.12')
        .to('.pre-door-l', { xPercent: -102, duration: 0.65, ease: 'power3.inOut' }, '-=0.06')
        .to('.pre-door-r', { xPercent: 102, duration: 0.65, ease: 'power3.inOut' }, '<');
    } else {
      preloader.hidden = true;
    }
  }

  // =========================================================================
  // 2. Custom Golden Cursor Follower + Header Scroll & Gold Timeline Rail
  // =========================================================================
  const luxCursor = document.getElementById('luxCursor');
  const luxCursorTxt = document.getElementById('luxCursorTxt');
  if (luxCursor && !prefersReduced && window.matchMedia('(pointer: fine)').matches) {
    let qx = null;
    let qy = null;
    if (hasGSAP()) {
      qx = window.gsap.quickTo(luxCursor, 'left', { duration: 0.22, ease: 'power3.out' });
      qy = window.gsap.quickTo(luxCursor, 'top', { duration: 0.22, ease: 'power3.out' });
    }
    window.addEventListener('mousemove', (e) => {
      luxCursor.classList.add('is-visible');
      if (qx && qy) { qx(e.clientX); qy(e.clientY); }
      else { luxCursor.style.left = `${e.clientX}px`; luxCursor.style.top = `${e.clientY}px`; }
    }, { passive: true });

    document.querySelectorAll('[data-cursor]').forEach((el) => {
      el.addEventListener('mouseenter', () => {
        luxCursor.classList.add('is-active');
        if (luxCursorTxt) luxCursorTxt.textContent = el.dataset.cursor || '';
      });
      el.addEventListener('mouseleave', () => {
        luxCursor.classList.remove('is-active');
        if (luxCursorTxt) luxCursorTxt.textContent = '';
      });
    });
  }

  const royalHeader = document.getElementById('royalHeader');
  const gSteps = Array.from(document.querySelectorAll('.g-step'));
  const secIds = ['royal-hero', 'smile-studio', 'protocols', 'gallery', 'masters', 'vault']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  function onScroll() {
    const y = window.scrollY || window.pageYOffset;
    if (royalHeader) royalHeader.classList.toggle('is-scrolled', y > 36);
    let cur = 'royal-hero';
    for (const s of secIds) {
      if (s.getBoundingClientRect().top <= window.innerHeight * 0.42) cur = s.id;
    }
    gSteps.forEach((g) => g.classList.toggle('is-active', g.dataset.sec === cur));
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // =========================================================================
  // 3. Liquid 24K Gold Caustics & Champagne Starlight Hero Canvas
  // =========================================================================
  (function initLiquidGold() {
    const canvas = document.getElementById('liquidGoldCanvas');
    if (!canvas || prefersReduced) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let mx = 0.5;
    let my = 0.4;

    function resize() {
      w = canvas.width = canvas.offsetWidth || window.innerWidth;
      h = canvas.height = canvas.offsetHeight || window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    window.addEventListener('mousemove', (e) => {
      mx = e.clientX / window.innerWidth;
      my = e.clientY / window.innerHeight;
    }, { passive: true });

    const stars = Array.from({ length: 48 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 2 + 0.5,
      vx: (Math.random() - 0.5) * 0.32,
      vy: -(Math.random() * 0.35 + 0.08),
      phase: Math.random() * Math.PI * 2
    }));

    let t = 0;
    function frame() {
      ctx.clearRect(0, 0, w, h);
      t += 0.012;

      // Flowing silky molten-gold light ribbons
      for (let i = 0; i < 3; i++) {
        ctx.beginPath();
        const baseY = h * (0.28 + i * 0.24) + (my - 0.5) * 35;
        for (let x = 0; x <= w; x += 28) {
          const y = baseY + Math.sin(x * 0.0032 + t + i * 1.6) * 38 + Math.cos(x * 0.0018 - t * 0.7) * 20;
          if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        const grad = ctx.createLinearGradient(0, baseY - 40, w, baseY + 40);
        grad.addColorStop(0, 'rgba(217, 169, 68, 0)');
        grad.addColorStop(Math.min(0.85, Math.max(0.15, mx)), 'rgba(255, 242, 194, 0.2)');
        grad.addColorStop(1, 'rgba(217, 169, 68, 0)');
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }

      // Twinkling gold dust motes
      for (const s of stars) {
        s.x += s.vx;
        s.y += s.vy;
        if (s.y < -10) { s.y = h + 10; s.x = Math.random() * w; }
        if (s.x < -10) s.x = w + 10;
        if (s.x > w + 10) s.x = -10;
        const twinkle = 0.22 + 0.45 * (0.5 + 0.5 * Math.sin(t * 2.4 + s.phase));
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(247, 220, 145, ${twinkle.toFixed(2)})`;
        ctx.fill();
      }

      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  })();

  // Magnetic & 3D Tilt Effects
  if (!prefersReduced) {
    document.querySelectorAll('[data-magnetic]').forEach((el) => {
      el.addEventListener('mousemove', (e) => {
        const r = el.getBoundingClientRect();
        el.style.transform = `translate(${(e.clientX - (r.left + r.width / 2)) * 0.16}px, ${(e.clientY - (r.top + r.height / 2)) * 0.16}px)`;
      });
      el.addEventListener('mouseleave', () => { el.style.transform = ''; });
    });

    document.querySelectorAll('[data-tilt]').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(1000px) rotateX(${(-py * 5).toFixed(2)}deg) rotateY(${(px * 5).toFixed(2)}deg) translateY(-3px)`;
      });
      card.addEventListener('mouseleave', () => { card.style.transform = ''; });
    });
  }

  // =========================================================================
  // 4. PHOTOREALISTIC MACRO PORCELAIN SMILE BEFORE/AFTER CANVAS RENDERER
  //    Multi-layer realistic enamel optics + Studio Ring-Light Specular Glare
  // =========================================================================
  const smileCanvas = document.getElementById('smileCanvas');
  const smileViewport = document.getElementById('smileViewport');
  const svRange = document.getElementById('svRange');
  const svDivider = document.getElementById('svDivider');

  function drawAnatomicalTooth(ctx, x, y, w, h, opts) {
    const { isUpper, isBefore, shade, light, lx, ly, chip, indexFromCenter } = opts;

    ctx.save();
    // Realistic anatomical crown contour (narrower cervical neck, fuller contact points, sculpted incisal corners)
    ctx.beginPath();
    if (isUpper) {
      const neckInset = w * 0.11;
      const cornerR = w * 0.18;
      ctx.moveTo(x + neckInset, y);
      ctx.quadraticCurveTo(x + w * 0.5, y - h * 0.12, x + w - neckInset, y);
      ctx.bezierCurveTo(x + w + w * 0.03, y + h * 0.35, x + w + w * 0.02, y + h * 0.78, x + w - cornerR, y + h);
      if (isBefore && chip) {
        // Realistic slight natural incisal wear / micro-chip on "before" side
        ctx.lineTo(x + w * 0.62, y + h - 5);
        ctx.lineTo(x + w * 0.44, y + h - 1);
        ctx.lineTo(x + cornerR, y + h - 4);
      } else {
        ctx.quadraticCurveTo(x + w * 0.5, y + h + 3.5, x + cornerR, y + h);
      }
      ctx.bezierCurveTo(x - w * 0.02, y + h * 0.78, x - w * 0.03, y + h * 0.35, x + neckInset, y);
    } else {
      const neckInset = w * 0.1;
      ctx.moveTo(x + neckInset, y + h);
      ctx.quadraticCurveTo(x + w * 0.5, y + h + h * 0.1, x + w - neckInset, y + h);
      ctx.bezierCurveTo(x + w, y + h * 0.6, x + w, y + h * 0.22, x + w - w * 0.14, y);
      ctx.quadraticCurveTo(x + w * 0.5, y - 2, x + w * 0.14, y);
      ctx.bezierCurveTo(x, y + h * 0.22, x, y + h * 0.6, x + neckInset, y + h);
    }
    ctx.closePath();

    // Base Enamel Vertical Gradient (Cervical Dentin -> Body -> Translucent Incisal Edge)
    const g = ctx.createLinearGradient(x, isUpper ? y : y + h, x, isUpper ? y + h : y);
    if (isBefore) {
      g.addColorStop(0, '#AE956B');
      g.addColorStop(0.32, '#C8B38A');
      g.addColorStop(0.78, '#D5C39F');
      g.addColorStop(1, '#B8A582');
    } else {
      g.addColorStop(0, shade.cervical);
      g.addColorStop(0.38, shade.body);
      g.addColorStop(0.84, shade.incisal);
      g.addColorStop(1, shade.incisal);
    }
    ctx.fillStyle = g;
    ctx.fill();

    // Clip inner tooth optics
    ctx.save();
    ctx.clip();

    // Realistic Buccal Corridor Depth Shading (teeth further back softly darken into shadow)
    if (indexFromCenter > 0) {
      const depthAlpha = Math.min(0.46, indexFromCenter * 0.11);
      ctx.fillStyle = `rgba(18, 12, 16, ${depthAlpha})`;
      ctx.fillRect(x - 4, y - 10, w + 8, h + 20);
    }

    // Lateral cylindrical 3D curvature shading (makes teeth round & sculptural, NOT flat!)
    const cyl = ctx.createLinearGradient(x, y, x + w, y);
    cyl.addColorStop(0, 'rgba(34, 24, 18, 0.2)');
    cyl.addColorStop(0.22, 'rgba(255, 255, 255, 0.05)');
    cyl.addColorStop(0.5, 'rgba(255, 255, 255, 0.12)');
    cyl.addColorStop(0.82, 'rgba(255, 255, 255, 0.04)');
    cyl.addColorStop(1, 'rgba(34, 24, 18, 0.22)');
    ctx.fillStyle = cyl;
    ctx.fillRect(x - 2, y - 6, w + 4, h + 12);

    if (isBefore) {
      // Natural tea/coffee cervical stain near gumline on BEFORE side
      const stain = ctx.createLinearGradient(x, isUpper ? y : y + h, x, isUpper ? y + h * 0.45 : y + h * 0.55);
      stain.addColorStop(0, 'rgba(110, 74, 34, 0.36)');
      stain.addColorStop(1, 'rgba(110, 74, 34, 0)');
      ctx.fillStyle = stain;
      ctx.fillRect(x, y, w, h);
    } else {
      // Translucent Opalescent Incisal Edge Halo (Signature E-Max Porcelain realism!)
      const haloH = h * 0.22;
      const haloY = isUpper ? y + h - haloH : y;
      const haloG = ctx.createLinearGradient(x, isUpper ? haloY : haloY + haloH, x, isUpper ? y + h : y);
      haloG.addColorStop(0, 'rgba(200, 224, 255, 0)');
      haloG.addColorStop(1, shade.halo);
      ctx.fillStyle = haloG;
      ctx.fillRect(x, haloY, w, haloH);

      // Interactive Studio Ring-Light Wet Specular Highlight Following Cursor!
      const cx = x + w * (0.28 + lx * 0.44);
      const cy = y + h * (isUpper ? (0.26 + ly * 0.32) : (0.38 + ly * 0.24));
      const specG = ctx.createRadialGradient(cx, cy, 1, cx, cy, w * 0.58 * light.glow);
      specG.addColorStop(0, light.spec);
      specG.addColorStop(0.45, 'rgba(255, 255, 255, 0.18)');
      specG.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = specG;
      ctx.fillRect(x, y, w, h);

      // Subtle vertical porcelain micro-texture flute reflection
      ctx.fillStyle = 'rgba(255, 255, 255, 0.24)';
      ctx.beginPath();
      ctx.ellipse(x + w * (0.34 + (lx - 0.5) * 0.18), y + h * 0.42, w * 0.09, h * 0.24, -0.06, 0, Math.PI * 2);
      ctx.fill();
    }

    // Lighting ambient tint
    ctx.fillStyle = light.tint;
    ctx.fillRect(x, y, w, h);

    ctx.restore();

    // Ultra-fine realistic enamel contact border
    ctx.strokeStyle = isBefore ? 'rgba(92, 68, 42, 0.4)' : 'rgba(164, 152, 134, 0.32)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.restore();
  }

  function renderSmileHalf(ctx, cw, ch, isBefore) {
    const shade = SHADES[state.shade] || SHADES.OM3;
    const light = LIGHTING[state.light] || LIGHTING.day;

    // 1. Luxury Obsidian Velvet Studio Backdrop
    const bg = ctx.createRadialGradient(cw * 0.5, ch * 0.5, 40, cw * 0.5, ch * 0.5, cw * 0.65);
    bg.addColorStop(0, isBefore ? '#1C1718' : '#211A1E');
    bg.addColorStop(0.65, '#0F0D12');
    bg.addColorStop(1, '#07090F');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, cw, ch);

    // 2. Outer Sculpted Soft Studio-Lit Lips Silhouette Framing the Smile
    const lipGrad = ctx.createRadialGradient(cw * 0.5, ch * 0.52, 120, cw * 0.5, ch * 0.52, 410);
    lipGrad.addColorStop(0, isBefore ? '#8E494D' : '#B45B62');
    lipGrad.addColorStop(0.58, isBefore ? '#6A3136' : '#8A3E46');
    lipGrad.addColorStop(1, 'rgba(18, 12, 16, 0)');
    ctx.fillStyle = lipGrad;
    ctx.beginPath();
    ctx.ellipse(cw * 0.5, ch * 0.52, 430, 195, 0, 0, Math.PI * 2);
    ctx.fill();

    // 3. Natural Open Smile Aperture Clipping Path (Cupid's bow upper lip + smooth lower lip curve)
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(cw * 0.1, ch * 0.5);
    // Upper lip arch curving gracefully over incisors
    ctx.bezierCurveTo(cw * 0.24, ch * 0.25, cw * 0.38, ch * 0.27, cw * 0.5, ch * 0.3);
    ctx.bezierCurveTo(cw * 0.62, ch * 0.27, cw * 0.76, ch * 0.25, cw * 0.9, ch * 0.5);
    // Lower lip smiling sweep
    ctx.bezierCurveTo(cw * 0.76, ch * 0.78, cw * 0.24, ch * 0.78, cw * 0.1, ch * 0.5);
    ctx.closePath();

    // Inner oral dark cavity depth
    const cav = ctx.createRadialGradient(cw * 0.5, ch * 0.54, 40, cw * 0.5, ch * 0.54, 380);
    cav.addColorStop(0, '#2B1015');
    cav.addColorStop(0.7, '#14070A');
    cav.addColorStop(1, '#080305');
    ctx.fillStyle = cav;
    ctx.fill();
    ctx.clip();

    // 4. Healthy Coral-Rose Upper Gingiva (Gums)
    const gumUpper = ctx.createLinearGradient(0, ch * 0.22, 0, ch * 0.42);
    gumUpper.addColorStop(0, isBefore ? '#9A545B' : '#C97B84');
    gumUpper.addColorStop(0.65, isBefore ? '#B66A72' : '#DF959E');
    gumUpper.addColorStop(1, isBefore ? '#8E4A52' : '#BA6B75');
    ctx.fillStyle = gumUpper;
    ctx.fillRect(cw * 0.08, ch * 0.2, cw * 0.84, ch * 0.2);

    // Lower Gingiva
    const gumLower = ctx.createLinearGradient(0, ch * 0.62, 0, ch * 0.8);
    gumLower.addColorStop(0, isBefore ? '#8E4A52' : '#C2747D');
    gumLower.addColorStop(1, isBefore ? '#753940' : '#A65B64');
    ctx.fillStyle = gumLower;
    ctx.fillRect(cw * 0.12, ch * 0.64, cw * 0.76, ch * 0.18);

    // 5. Lower Arch Teeth (8 realistic smaller incisors/canines sitting slightly behind upper arch)
    const lowerWidths = [42, 46, 48, 52, 52, 48, 46, 42];
    const totalLowerW = lowerWidths.reduce((a, b) => a + b, 0);
    let lxPos = (cw - totalLowerW) / 2;
    lowerWidths.forEach((tw, i) => {
      const dist = Math.abs(i - 3.5);
      const th = 72 - dist * 4;
      const ty = ch * 0.54 + dist * 2.5 + (isBefore && i === 2 ? 4 : 0);
      drawAnatomicalTooth(ctx, lxPos + 1, ty, tw - 2, th, {
        isUpper: false,
        isBefore,
        shade,
        light,
        lx: state.lightX,
        ly: state.lightY,
        chip: false,
        indexFromCenter: Math.floor(dist) + 1
      });
      lxPos += tw;
    });

    // Subtle shadow cast by upper teeth onto lower teeth
    const castG = ctx.createLinearGradient(0, ch * 0.5, 0, ch * 0.62);
    castG.addColorStop(0, 'rgba(12, 4, 7, 0.55)');
    castG.addColorStop(1, 'rgba(12, 4, 7, 0)');
    ctx.fillStyle = castG;
    ctx.fillRect(0, ch * 0.5, cw, ch * 0.12);

    // 6. Upper Hero Arch — 10 Anatomically Proportioned Teeth (Premolars -> Canines -> Laterals -> Centrals)
    const upperSpec = [
      { w: 46, h: 86, yOff: 8, chip: false },
      { w: 54, h: 94, yOff: 5, chip: false },
      { w: 62, h: 108, yOff: 2, chip: false },
      { w: 60, h: 102, yOff: 4, chip: true },
      { w: 78, h: 118, yOff: 0, chip: true },
      { w: 78, h: 118, yOff: 0, chip: false },
      { w: 60, h: 102, yOff: 4, chip: false },
      { w: 62, h: 108, yOff: 2, chip: false },
      { w: 54, h: 94, yOff: 5, chip: false },
      { w: 46, h: 86, yOff: 8, chip: false }
    ];
    const totalUpperW = upperSpec.reduce((a, b) => a + b.w, 0);
    let uxPos = (cw - totalUpperW) / 2;
    upperSpec.forEach((spec, idx) => {
      const dist = Math.abs(idx - 4.5);
      const slightGap = isBefore && idx === 5 ? 3 : 0;
      const ty = ch * 0.31 + spec.yOff + (isBefore && idx === 3 ? -4 : 0);
      drawAnatomicalTooth(ctx, uxPos + 1 + slightGap, ty, spec.w - 2, spec.h, {
        isUpper: true,
        isBefore,
        shade,
        light,
        lx: state.lightX,
        ly: state.lightY,
        chip: spec.chip,
        indexFromCenter: Math.floor(dist)
      });
      uxPos += spec.w;
    });

    // Soft upper lip ambient shadow across top of gums/teeth
    const lipShad = ctx.createLinearGradient(0, ch * 0.25, 0, ch * 0.39);
    lipShad.addColorStop(0, 'rgba(12, 4, 8, 0.72)');
    lipShad.addColorStop(0.55, 'rgba(12, 4, 8, 0.18)');
    lipShad.addColorStop(1, 'rgba(12, 4, 8, 0)');
    ctx.fillStyle = lipShad;
    ctx.fillRect(0, ch * 0.24, cw, ch * 0.16);

    ctx.restore();

    // 7. Glossy Natural Lip Specular Rim Highlight
    ctx.strokeStyle = isBefore ? 'rgba(220, 155, 160, 0.18)' : 'rgba(255, 224, 210, 0.32)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cw * 0.22, ch * 0.67);
    ctx.quadraticCurveTo(cw * 0.5, ch * 0.78, cw * 0.78, ch * 0.67);
    ctx.stroke();
  }

  function renderSmileCanvas() {
    if (!smileCanvas) return;
    const ctx = smileCanvas.getContext('2d');
    if (!ctx) return;
    const cw = smileCanvas.width;
    const ch = smileCanvas.height;
    const splitX = (state.splitPct / 100) * cw;

    ctx.clearRect(0, 0, cw, ch);

    // Draw AFTER (Dubai Dent E-Max Porcelain) full canvas
    renderSmileHalf(ctx, cw, ch, false);

    // Draw BEFORE clipped to left of golden curtain
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, splitX, ch);
    ctx.clip();
    renderSmileHalf(ctx, cw, ch, true);
    ctx.restore();
  }

  function updateSplit(val) {
    state.splitPct = Math.min(92, Math.max(8, Number(val)));
    if (svDivider) svDivider.style.left = `${state.splitPct}%`;
    renderSmileCanvas();
  }

  if (svRange) {
    svRange.addEventListener('input', () => updateSplit(svRange.value));
  }

  if (smileViewport && !prefersReduced) {
    smileViewport.addEventListener('mousemove', (e) => {
      const r = smileViewport.getBoundingClientRect();
      state.lightX = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
      state.lightY = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
      renderSmileCanvas();
    }, { passive: true });
  }

  // Shade & Lighting Buttons
  document.querySelectorAll('.sh-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.shade;
      const sh = SHADES[id];
      if (!sh) return;
      state.shade = id;
      document.querySelectorAll('.sh-btn').forEach((b) => b.classList.toggle('is-active', b === btn));
      document.getElementById('afterShadeBadge').textContent = sh.badge;
      document.getElementById('shadeMethod').textContent = sh.method;
      document.getElementById('shadePrice').textContent = sh.price;
      document.getElementById('psShadeTag').textContent = `Оттенок VITA: ${sh.tag}`;
      renderSmileCanvas();
      renderSummary();
    });
  });

  document.querySelectorAll('.lt-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.light = btn.dataset.light || 'day';
      document.querySelectorAll('.lt-pill').forEach((b) => b.classList.toggle('is-active', b === btn));
      renderSmileCanvas();
    });
  });

  const lockShadeBtn = document.getElementById('lockShadeBtn');
  if (lockShadeBtn) {
    lockShadeBtn.addEventListener('click', () => {
      const sh = SHADES[state.shade];
      if (sh) state.selectedIds.add(sh.planId);
      renderPlanCards();
      renderSummary();
      document.getElementById('vault')?.scrollIntoView({ behavior: 'smooth' });
      showToast(`Оттенок ${sh.tag} добавлен в ваш персональный план`);
    });
  }

  // =========================================================================
  // 5. Expanding Vertical Gold Palace Accordion (6 Protocols)
  // =========================================================================
  const palaceDoors = Array.from(document.querySelectorAll('.palace-door'));
  palaceDoors.forEach((door) => {
    door.addEventListener('click', (e) => {
      if (e.target.closest('.door-add')) return;
      palaceDoors.forEach((d) => d.classList.toggle('is-open', d === door));
    });
  });

  document.querySelectorAll('.door-add').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.planAdd;
      if (id) state.selectedIds.add(id);
      renderPlanCards();
      renderSummary();
      document.getElementById('vault')?.scrollIntoView({ behavior: 'smooth' });
      showToast('Процедура добавлена в ваш VIP-план визита');
    });
  });

  // =========================================================================
  // 6. Calacatta Marble 4-Room Clinic Showcase with Molten-Gold Wipe
  // =========================================================================
  const roomBtns = Array.from(document.querySelectorAll('.rp-btn'));
  const roomImg = document.getElementById('roomImg');
  const roomWipe = document.getElementById('roomWipe');

  roomBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.room;
      const r = ROOMS[id];
      if (!r || id === state.activeRoom) return;
      state.activeRoom = id;
      roomBtns.forEach((b) => b.classList.toggle('is-active', b === btn));

      const swap = () => {
        if (roomImg) roomImg.src = r.img;
        document.getElementById('roomTag').textContent = r.tag;
        document.getElementById('roomNum').textContent = r.num;
        document.getElementById('roomTitle').textContent = r.title;
        document.getElementById('roomDesc').textContent = r.desc;
        document.getElementById('roomSpecs').innerHTML = `
          <div><strong>${r.s1[0]}</strong><span>${r.s1[1]}</span></div>
          <div><strong>${r.s2[0]}</strong><span>${r.s2[1]}</span></div>
        `;
      };

      if (hasGSAP() && roomWipe) {
        window.gsap.timeline()
          .set(roomWipe, { transformOrigin: 'left' })
          .to(roomWipe, { scaleX: 1, duration: 0.24, ease: 'power2.in' })
          .add(swap)
          .set(roomWipe, { transformOrigin: 'right' })
          .to(roomWipe, { scaleX: 0, duration: 0.3, ease: 'power2.out' });
      } else {
        swap();
      }
    });
  });

  // =========================================================================
  // 7. Doctors Booking Pre-Fill & Obsidian VIP Smile Plan Vault
  // =========================================================================
  document.querySelectorAll('.doc-pick').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.doctor = btn.dataset.doc || 'любой свободный специалист';
      document.getElementById('psDoctorTag').textContent = `Врач: ${state.doctor}`;
      renderSummary();
      document.getElementById('vault')?.scrollIntoView({ behavior: 'smooth' });
      showToast(`Выбран врач: ${state.doctor}`);
    });
  });

  const planCardsEl = document.getElementById('planCards');
  const planListEl = document.getElementById('planList');
  const planTotalEl = document.getElementById('planTotal');
  const patientNameInput = document.getElementById('patientName');
  const sendWaBtn = document.getElementById('sendWaBtn');
  const sendTgBtn = document.getElementById('sendTgBtn');

  function buildMessage() {
    const chosen = PLAN_ITEMS.filter((i) => state.selectedIds.has(i.id));
    const lines = ['Здравствуйте! VIP-заявка с сайта DUBAI DENT (ул. Валерия Гассия, 4/7к3):'];
    if (state.patientName.trim()) lines.push(`Пациент: ${state.patientName.trim()}`);
    lines.push(`Врач: ${state.doctor}`);
    lines.push(`Удобное время: ${state.preferredTime}`);
    lines.push(`Оттенок VITA: ${SHADES[state.shade].tag}`);
    if (chosen.length) {
      lines.push('Процедуры:');
      let sum = 0;
      chosen.forEach((i) => {
        sum += i.price;
        lines.push(`- ${i.name}: ${i.price === 0 ? '0 ₽ (бесплатно)' : `от ${fmtRub(i.price)}`}`);
      });
      if (sum > 0) lines.push(`Ориентир: от ${fmtRub(sum)}`);
    }
    return lines.join('\n');
  }

  function renderPlanCards() {
    if (!planCardsEl) return;
    const list = state.activeAud === 'all'
      ? PLAN_ITEMS
      : PLAN_ITEMS.filter((i) => i.aud === 'both' || i.aud === state.activeAud);

    planCardsEl.innerHTML = list.map((i) => {
      const picked = state.selectedIds.has(i.id);
      return `
        <button type="button" class="vs-card${picked ? ' is-picked' : ''}" data-plan="${i.id}" role="listitem" aria-pressed="${picked}">
          <div class="vsc-top">
            <span class="vsc-name">${i.name}</span>
            <span class="vsc-chk" aria-hidden="true">${picked ? '✓' : ''}</span>
          </div>
          <span class="vsc-desc">${i.desc}</span>
          <span class="vsc-price">${i.price === 0 ? '0 ₽ · Бесплатно' : `от ${fmtRub(i.price)}`}</span>
        </button>
      `;
    }).join('');
  }

  function renderSummary() {
    const chosen = PLAN_ITEMS.filter((i) => state.selectedIds.has(i.id));
    if (planListEl) {
      planListEl.innerHTML = chosen.length
        ? chosen.map((i) => `<li><span>${i.name}</span><strong>${i.price === 0 ? '0 ₽' : `от ${fmtRub(i.price)}`}</strong></li>`).join('')
        : '<li><span style="opacity:.6">Выберите процедуры слева</span></li>';
    }
    const sum = chosen.reduce((acc, i) => acc + i.price, 0);
    if (planTotalEl) planTotalEl.textContent = sum > 0 ? `от ${fmtRub(sum)}` : '0 ₽ (осмотр)';
    if (sendWaBtn) sendWaBtn.href = `https://wa.me/79181383232?text=${encodeURIComponent(buildMessage())}`;
  }

  if (planCardsEl) {
    planCardsEl.addEventListener('click', (e) => {
      const card = e.target.closest('.vs-card');
      if (!card) return;
      const id = card.dataset.plan;
      if (state.selectedIds.has(id)) state.selectedIds.delete(id);
      else state.selectedIds.add(id);
      renderPlanCards();
      renderSummary();
    });
  }

  document.querySelectorAll('.at-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeAud = btn.dataset.aud;
      document.querySelectorAll('.at-btn').forEach((b) => b.classList.toggle('is-active', b === btn));
      renderPlanCards();
    });
  });

  if (patientNameInput) {
    patientNameInput.addEventListener('input', () => {
      state.patientName = patientNameInput.value;
      renderSummary();
    });
  }

  document.querySelectorAll('.gt-btn').forEach((b) => {
    b.addEventListener('click', () => {
      state.preferredTime = b.dataset.time || 'Утро (09:00–13:00)';
      document.querySelectorAll('.gt-btn').forEach((x) => x.classList.toggle('is-active', x === b));
      renderSummary();
    });
  });

  const clearPlanBtn = document.getElementById('clearPlanBtn');
  if (clearPlanBtn) {
    clearPlanBtn.addEventListener('click', () => {
      state.selectedIds.clear();
      renderPlanCards();
      renderSummary();
    });
  }

  if (sendTgBtn) {
    sendTgBtn.addEventListener('click', () => {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(buildMessage()).catch(() => {});
      }
      showToast('План визита скопирован — вставьте его в Telegram');
    });
  }

  // =========================================================================
  // 8. Obsidian-Gold Concierge Telegram Bot + On-Demand Yandex Map
  // =========================================================================
  const tgFeed = document.getElementById('tgFeed');
  const tgPad = document.getElementById('tgPad');

  function pushMsg(text, role) {
    if (!tgFeed) return null;
    const now = new Date();
    const tm = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    const el = document.createElement('div');
    el.className = `op-msg ${role === 'user' ? 'is-user' : 'is-bot'}`;
    el.textContent = text;
    const em = document.createElement('em');
    em.textContent = tm;
    el.appendChild(em);
    tgFeed.appendChild(el);
    tgFeed.scrollTop = tgFeed.scrollHeight;
    if (hasGSAP()) {
      window.gsap.fromTo(el, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.24, ease: 'power2.out', clearProps: 'transform,opacity' });
    }
    return el;
  }

  if (tgPad) {
    tgPad.addEventListener('click', (e) => {
      const btn = e.target.closest('.op-key');
      if (!btn) return;
      const script = BOT_SCRIPTS[btn.dataset.bot];
      if (!script) return;
      pushMsg(script.user, 'user');
      const typing = pushMsg('печатает •••', 'bot');
      setTimeout(() => {
        if (typing && typing.parentNode) typing.parentNode.removeChild(typing);
        pushMsg(script.reply, 'bot');
      }, 420);
    });
  }

  const loadYandexMapBtn = document.getElementById('loadYandexMapBtn');
  if (loadYandexMapBtn) {
    loadYandexMapBtn.addEventListener('click', () => {
      const iframe = document.getElementById('yandexMapFrame');
      const bp = document.getElementById('goldMapBlueprint');
      if (iframe && iframe.dataset.src && !state.mapLoaded) {
        iframe.src = iframe.dataset.src;
        iframe.hidden = false;
        if (bp) bp.hidden = true;
        state.mapLoaded = true;
      }
    });
  }

  // =========================================================================
  // 9. Hydrate & Rich GSAP ScrollTrigger Choreography
  // =========================================================================
  renderSmileCanvas();
  renderPlanCards();
  renderSummary();

  if (hasGSAP()) {
    const gsap = window.gsap;
    if (typeof window.ScrollTrigger !== 'undefined') {
      gsap.registerPlugin(window.ScrollTrigger);
    }

    gsap.from('.js-h', {
      y: 30,
      opacity: 0,
      duration: 0.78,
      stagger: 0.1,
      delay: 0.72,
      ease: 'power3.out',
      clearProps: 'transform,opacity'
    });

    if (typeof window.ScrollTrigger !== 'undefined') {
      gsap.to('#heroGhostText', {
        xPercent: -16,
        ease: 'none',
        scrollTrigger: { trigger: '#royal-hero', start: 'top top', end: 'bottom top', scrub: 0.7 }
      });

      gsap.to('#heroSterileChip', {
        y: -28,
        ease: 'none',
        scrollTrigger: { trigger: '#royal-hero', start: 'top top', end: 'bottom top', scrub: 0.7 }
      });

      document.querySelectorAll('.js-reveal').forEach((el) => {
        gsap.from(el, {
          y: 38,
          opacity: 0,
          duration: 0.78,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: el, start: 'top 86%', once: true }
        });
      });

      document.querySelectorAll('[data-num]').forEach((el) => {
        const target = parseFloat(el.dataset.num || '0');
        const dec = parseInt(el.dataset.dec || '0', 10);
        const suf = el.dataset.suf || '';
        const obj = { v: 0 };
        gsap.to(obj, {
          v: target,
          duration: 1.5,
          delay: 0.85,
          ease: 'power2.out',
          onUpdate: () => { el.textContent = `${obj.v.toFixed(dec)}${suf}`; }
        });
      });
    }
  }
})();
