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
      badge: 'КЕРАМИКА E-MAX · A2 СЛОНОВАЯ КОСТЬ',
      tag: 'A2 · Слоновая кость',
      method: 'Профгигиена + бережная реставрация',
      price: 'от 4 500 ₽',
      planId: 'hygiene-pro',
      thick: '0.4 мм',
      strength: '420 МПа',
      trans: 'Тёплая природная',
      cervical: '#E7D5B6',
      body: '#F4E9D4',
      incisal: '#FBF5E9',
      halo: 'rgba(220, 232, 246, 0.28)'
    },
    A1: {
      badge: 'КЕРАМИКА E-MAX · A1 СВЕЖИЙ ЖЕМЧУГ',
      tag: 'A1 · Свежий жемчуг',
      method: 'Гигиена + отбеливание / виниры',
      price: 'от 14 500 ₽',
      planId: 'hygiene-pro',
      thick: '0.35 мм',
      strength: '440 МПа',
      trans: 'Жемчужный блеск',
      cervical: '#EFE5D1',
      body: '#FAF5EB',
      incisal: '#FFFDF8',
      halo: 'rgba(210, 230, 250, 0.36)'
    },
    OM3: {
      badge: 'КЕРАМИКА E-MAX · OM3 НАТУРАЛЬНЫЙ ГОЛЛИВУД',
      tag: 'OM3 · Натуральный Голливуд',
      method: 'Керамические виниры E-Max',
      price: 'от 22 000 ₽',
      planId: 'veneers-emax',
      thick: '0.3 мм',
      strength: '460 МПа',
      trans: 'Живая опалесценция',
      cervical: '#F4EFE6',
      body: '#FDFCFA',
      incisal: '#FFFFFF',
      halo: 'rgba(196, 224, 255, 0.45)'
    },
    OM1: {
      badge: 'КЕРАМИКА E-MAX · OM1 ДУБАЙСКИЙ ФАРФОР',
      tag: 'OM1 · Дубайский фарфор E-Max',
      method: 'Премиум-виниры E-Max / Цирконий',
      price: 'от 24 000 ₽',
      planId: 'veneers-emax',
      thick: '0.25 мм',
      strength: '470 МПа',
      trans: 'Кристальная эмаль',
      cervical: '#F3F6FB',
      body: '#FEFFFF',
      incisal: '#FFFFFF',
      halo: 'rgba(186, 224, 255, 0.56)'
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
  // 4. CARTIER-STYLE E-MAX PORCELAIN CERAMIC TABLET SHOWCASE (DELICATE LUXURY)
  //    Zero cartoon mouth — pure jewelry-grade ceramic prism specimens on
  //    mirrored obsidian velvet with interactive studio softbox reflection!
  // =========================================================================
  const smileCanvas = document.getElementById('smileCanvas');
  const smileViewport = document.getElementById('smileViewport');
  const svRange = document.getElementById('svRange');
  const svDivider = document.getElementById('svDivider');

  function drawCeramicLamella(ctx, cx, cy, w, h, tiltDeg, opts) {
    const { isNatural, shade, light, lx, ly, scale = 1, isReflection = false } = opts;

    ctx.save();
    ctx.translate(cx, cy);
    if (isReflection) {
      ctx.scale(1, -0.52);
      ctx.globalAlpha = 0.22;
    }
    ctx.rotate((tiltDeg * Math.PI) / 180);
    ctx.scale(scale, scale);

    const hw = w / 2;
    const hh = h / 2;

    // Delicate sculptural E-Max ceramic veneer lamella silhouette (refined organic shield, zero cartoon features)
    ctx.beginPath();
    ctx.moveTo(-hw * 0.78, -hh);
    ctx.quadraticCurveTo(0, -hh - h * 0.08, hw * 0.78, -hh);
    ctx.bezierCurveTo(hw * 1.04, -hh * 0.4, hw * 1.02, hh * 0.52, hw * 0.72, hh);
    ctx.quadraticCurveTo(0, hh + h * 0.05, -hw * 0.72, hh);
    ctx.bezierCurveTo(-hw * 1.02, hh * 0.52, -hw * 1.04, -hh * 0.4, -hw * 0.78, -hh);
    ctx.closePath();

    // Soft luxury drop shadow behind floating specimen
    if (!isReflection) {
      ctx.shadowColor = 'rgba(0, 0, 0, 0.62)';
      ctx.shadowBlur = 26;
      ctx.shadowOffsetY = 14;
    }

    // Refined porcelain enamel vertical luster gradient
    const g = ctx.createLinearGradient(0, -hh, 0, hh);
    if (isNatural) {
      // Clean, tasteful, natural satin A2 ivory tone (never dirty or sick!)
      g.addColorStop(0, '#DCC9A8');
      g.addColorStop(0.42, '#ECE0C9');
      g.addColorStop(0.84, '#F4ECDC');
      g.addColorStop(1, '#E6D8BE');
    } else {
      g.addColorStop(0, shade.cervical);
      g.addColorStop(0.38, shade.body);
      g.addColorStop(0.84, shade.incisal);
      g.addColorStop(1, shade.incisal);
    }
    ctx.fillStyle = g;
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;

    // Inner optical glazing effects
    ctx.save();
    ctx.clip();

    // Sculpted 3D cylindrical studio curvature lighting
    const cyl = ctx.createLinearGradient(-hw, 0, hw, 0);
    cyl.addColorStop(0, 'rgba(18, 22, 30, 0.22)');
    cyl.addColorStop(0.24, 'rgba(255, 255, 255, 0.06)');
    cyl.addColorStop(0.5, 'rgba(255, 255, 255, 0.16)');
    cyl.addColorStop(0.78, 'rgba(255, 255, 255, 0.05)');
    cyl.addColorStop(1, 'rgba(18, 22, 30, 0.24)');
    ctx.fillStyle = cyl;
    ctx.fillRect(-hw - 6, -hh - 14, w + 12, h + 28);

    // Delicate translucent opalescent edge (stronger & luminous on E-Max side)
    const opH = h * 0.22;
    const opG = ctx.createLinearGradient(0, hh - opH, 0, hh);
    opG.addColorStop(0, 'rgba(200, 225, 255, 0)');
    opG.addColorStop(1, isNatural ? 'rgba(220, 210, 195, 0.18)' : shade.halo);
    ctx.fillStyle = opG;
    ctx.fillRect(-hw, hh - opH, w, opH + 8);

    // Diagonal silky studio softbox sweep reacting smoothly to cursor X/Y!
    const sx = -hw + w * (0.2 + lx * 0.62);
    const sy = -hh + h * (0.18 + ly * 0.45);
    const sheenR = w * (isNatural ? 0.48 : 0.72) * light.glow;
    const spec = ctx.createRadialGradient(sx, sy, 2, sx, sy, sheenR);
    spec.addColorStop(0, isNatural ? 'rgba(255, 250, 240, 0.34)' : light.spec);
    spec.addColorStop(0.5, isNatural ? 'rgba(255, 250, 240, 0.08)' : 'rgba(255, 255, 255, 0.2)');
    spec.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = spec;
    ctx.fillRect(-hw, -hh, w, h);

    // Crisp glazed porcelain vertical light streak on E-Max
    if (!isNatural) {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.34)';
      ctx.beginPath();
      ctx.ellipse(-hw * 0.32 + (lx - 0.5) * w * 0.34, -hh * 0.06, w * 0.075, h * 0.32, -0.08, 0, Math.PI * 2);
      ctx.fill();
    }

    // Ambient lighting color wash
    ctx.fillStyle = light.tint;
    ctx.fillRect(-hw, -hh, w, h);
    ctx.restore();

    // Ultra-delicate champagne-gold specular rim edge
    ctx.strokeStyle = isNatural ? 'rgba(217, 169, 68, 0.25)' : 'rgba(255, 244, 212, 0.62)';
    ctx.lineWidth = isNatural ? 1 : 1.3;
    ctx.stroke();

    ctx.restore();
  }

  function renderGalleryHalf(ctx, cw, ch, isNatural) {
    const shade = SHADES[state.shade] || SHADES.OM3;
    const light = LIGHTING[state.light] || LIGHTING.day;

    // 1. Deep Royal Obsidian Velvet Background with Overhead Spotlight Cone
    const bg = ctx.createRadialGradient(cw * (0.45 + (state.lightX - 0.5) * 0.16), ch * 0.26, 20, cw * 0.5, ch * 0.48, cw * 0.68);
    bg.addColorStop(0, isNatural ? '#181A22' : '#1E2433');
    bg.addColorStop(0.55, '#0C1018');
    bg.addColorStop(1, '#06080E');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, cw, ch);

    // 2. Delicate Cartier Architectural Orbital Gold Rings Behind Ceramic Specimens
    ctx.save();
    ctx.strokeStyle = isNatural ? 'rgba(217, 169, 68, 0.12)' : 'rgba(217, 169, 68, 0.26)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(cw * 0.5, ch * 0.44, 178, 0, Math.PI * 2);
    ctx.stroke();

    ctx.setLineDash([4, 8]);
    ctx.strokeStyle = isNatural ? 'rgba(217, 169, 68, 0.08)' : 'rgba(255, 242, 194, 0.22)';
    ctx.beginPath();
    ctx.arc(cw * 0.5, ch * 0.44, 224, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    // 3. Glossy Mirrored Obsidian Jewelry Pedestal Floor Line
    const floorY = ch * 0.69;
    const pedGrad = ctx.createLinearGradient(cw * 0.12, floorY, cw * 0.88, floorY);
    pedGrad.addColorStop(0, 'rgba(217, 169, 68, 0)');
    pedGrad.addColorStop(0.5, isNatural ? 'rgba(217, 169, 68, 0.28)' : 'rgba(255, 242, 194, 0.65)');
    pedGrad.addColorStop(1, 'rgba(217, 169, 68, 0)');
    ctx.strokeStyle = pedGrad;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(cw * 0.1, floorY);
    ctx.lineTo(cw * 0.9, floorY);
    ctx.stroke();

    // 4. Five Sculpted Luxury Ceramic Veneer Lamellas Arranged in a Graceful Crown Arc
    const specimens = [
      { cx: cw * 0.22, cy: ch * 0.46, w: 84, h: 120, tilt: -7, scale: 0.9 },
      { cx: cw * 0.355, cy: ch * 0.44, w: 94, h: 136, tilt: -3.5, scale: 0.96 },
      { cx: cw * 0.5, cy: ch * 0.425, w: 112, h: 158, tilt: 0, scale: 1.04 },
      { cx: cw * 0.645, cy: ch * 0.44, w: 94, h: 136, tilt: 3.5, scale: 0.96 },
      { cx: cw * 0.78, cy: ch * 0.46, w: 84, h: 120, tilt: 7, scale: 0.9 }
    ];

    // Mirrored reflections cast onto black glass pedestal
    specimens.forEach((sp) => {
      drawCeramicLamella(ctx, sp.cx, floorY + (floorY - sp.cy) * 0.44, sp.w, sp.h, -sp.tilt, {
        isNatural,
        shade,
        light,
        lx: state.lightX,
        ly: state.lightY,
        scale: sp.scale,
        isReflection: true
      });
    });

    // Subtle dark floor fade over reflection
    const fadeG = ctx.createLinearGradient(0, floorY, 0, ch);
    fadeG.addColorStop(0, 'rgba(6, 8, 14, 0.15)');
    fadeG.addColorStop(0.45, 'rgba(6, 8, 14, 0.88)');
    fadeG.addColorStop(1, 'rgba(6, 8, 14, 1)');
    ctx.fillStyle = fadeG;
    ctx.fillRect(0, floorY, cw, ch - floorY);

    // Subtle delicate golden micro-pins holding specimens in museum showcase
    specimens.forEach((sp) => {
      ctx.beginPath();
      ctx.moveTo(sp.cx, sp.cy + sp.h * sp.scale * 0.5);
      ctx.lineTo(sp.cx, floorY);
      ctx.strokeStyle = 'rgba(217, 169, 68, 0.35)';
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(sp.cx, floorY, 3, 0, Math.PI * 2);
      ctx.fillStyle = '#DFB150';
      ctx.fill();
    });

    // Foreground Floating Porcelain Specimens (Outer -> Center Hero)
    [0, 4, 1, 3, 2].forEach((idx) => {
      const sp = specimens[idx];
      drawCeramicLamella(ctx, sp.cx, sp.cy, sp.w, sp.h, sp.tilt, {
        isNatural,
        shade,
        light,
        lx: state.lightX,
        ly: state.lightY,
        scale: sp.scale,
        isReflection: false
      });
    });

    // Crisp micro typography etched inside showcase
    ctx.font = '600 10px Onest, sans-serif';
    ctx.fillStyle = isNatural ? 'rgba(217, 169, 68, 0.42)' : 'rgba(255, 242, 194, 0.65)';
    ctx.textAlign = 'center';
    ctx.fillText(isNatural ? 'VITA CLASSIC · A2 SATIN' : `IVOCLAR E-MAX · ${state.shade} GLAZED PORCELAIN`, cw * 0.5, ch * 0.18);
  }

  function renderSmileCanvas() {
    if (!smileCanvas) return;
    const ctx = smileCanvas.getContext('2d');
    if (!ctx) return;
    const cw = smileCanvas.width;
    const ch = smileCanvas.height;
    const splitX = (state.splitPct / 100) * cw;

    ctx.clearRect(0, 0, cw, ch);

    // Draw Glazed E-Max Porcelain on full canvas (right side visible)
    renderGalleryHalf(ctx, cw, ch, false);

    // Draw Natural Clean Satin Tone clipped to left of golden line
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, splitX, ch);
    ctx.clip();
    renderGalleryHalf(ctx, cw, ch, true);
    ctx.restore();
  }

  function updateSplit(val) {
    state.splitPct = Math.min(90, Math.max(10, Number(val)));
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
      document.getElementById('specThick').textContent = sh.thick;
      document.getElementById('specStrength').textContent = sh.strength;
      document.getElementById('specTrans').textContent = sh.trans;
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
