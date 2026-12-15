/* ==========================================================================
   ТВОЙ RAI — Interactive Thermal SPA Sanctuary Engine
   Warm Steam & Candlelight Canvas · Interactive Water-Ripple & Rose-Petal Pool
   3-Step Ritual Composer · 9 Real Programs · 3D Gift Certificate Atelier
   Live Telegram SPA-Concierge (@spa_rai) · On-Demand Yandex Map · GSAP
   ========================================================================== */

(() => {
  'use strict';

  const WA_BASE = 'https://wa.me/79292720809';
  const TG_BASE = 'https://t.me/spa_rai';
  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     0. Verified Real Programs & Exact Prices («Твой Rai», Западный Обход, 39/1к4)
     ------------------------------------------------------------------------ */
  const PROGRAMS = [
    {
      id: 'lovers',
      cat: 'pair',
      tag: 'ДЛЯ ДВОИХ · ХИТ',
      duration: '150 мин · 2.5 ч',
      title: '«Влюблённые в СПА»',
      desc: 'Приватное романтическое свидание: тёплое джакузи с аромамаслами и лепестками роз при свечах, бокал игристого, релаксирующий массаж тела, травяной сбор и сладкий комплимент.',
      price: '10 000 ₽',
      certLabel: '«Влюблённые в СПА» · для пары',
      steps: [
        'Погружение в джакузи с аромамаслами и лепестками роз при свечах',
        'Бокал игристого в приватной приглушённой атмосфере',
        'Релаксирующий массаж всего тела тёплыми ароматными маслами',
        'Чаепитие со специально приготовленным травяным сбором и сладостями'
      ]
    },
    {
      id: 'royal',
      cat: 'spa',
      tag: 'ПРЕМИУМ · 3 ЧАСА',
      duration: '180 мин · 3 ч',
      title: '«Королевский СПА»',
      desc: 'Глубокое трёхчасовое обновление: хаммам с ароматерапией, джакузи с аромапеной при свечах, нежный кокосовый пилинг, массаж в 4 руки, питание кремом и чайная церемония.',
      price: '7 000 ₽',
      certLabel: '«Королевский СПА» · 3 часа',
      steps: [
        'Мягкий прогрев в ароматном хаммаме и очищение кокосовым пилингом',
        'Тёплое джакузи с воздушной аромапеной в мягком свете свечей',
        'Синхронный массаж всего тела в 4 руки — двойное расслабление',
        'Питание кожи шёлковым кремом и отдых в лаунж-зоне с травяным чаем'
      ]
    },
    {
      id: 'silk',
      cat: 'pair',
      tag: 'ДЛЯ 2 ПЕРСОН',
      duration: '150 мин · 2.5 ч',
      title: '«Шёлковый путь / Сказка Востока»',
      desc: 'Восточный SPA-ритуал для пары или с подругой: прогрев в хаммаме, деликатный пилинг, шёлковое увлажнение, расслабляющий массаж маслами и неспешное чаепитие вдвоём.',
      price: '6 500 ₽',
      certLabel: '«Шёлковый путь» · 2 персоны',
      steps: [
        'Прогрев в хаммаме с восточными эфирными маслами вдвоём',
        'Деликатный солевой или сахарный пилинг для бархатной кожи',
        'Расслабляющий аромамассаж спины, шеи и всего тела',
        'Травяной чай со сладким комплиментом в тихой лаунж-зоне'
      ]
    },
    {
      id: 'choco',
      cat: 'spa',
      tag: 'ШОКОЛАДНЫЙ УХОД',
      duration: '150 мин · 2.5 ч',
      title: '«Шоколадный СПА»',
      desc: 'Антистресс-уход для шелковистой кожи и идеального настроения: мягкий хаммам, шоколадный скраб, тёплое шоколадное обёртывание, релакс-массаж и ароматный чай.',
      price: '6 500 ₽',
      certLabel: '«Шоколадный СПА» · 2.5 часа',
      steps: [
        'Деликатное распаривание в хаммаме с тёплыми нотами какао',
        'Нежный шоколадный пилинг и тёплое питательное обёртывание',
        'Расслабляющий массаж всего тела с ароматным маслом',
        'Чайная церемония и сладкий комплимент после ритуала'
      ]
    },
    {
      id: 'harmony',
      cat: 'spa',
      tag: 'ПЕРЕЗАГРУЗКА',
      duration: '120 мин · 2 ч',
      title: '«Гармония души»',
      desc: 'Два часа тишины и заботы: джакузи при свечах, расслабляющий массаж всего тела тёплым маслом, снятие зажимов в шее и плечах и травяной чай в лаунж-зоне.',
      price: '6 000 ₽',
      certLabel: '«Гармония души» · 2 часа',
      steps: [
        'Тёплое джакузи при свечах с расслабляющей композицией масел',
        'Плавный релаксирующий массаж тела для глубокого снятия стресса',
        'Мягкая проработка шейно-воротниковой зоны и головы',
        'Отдых в лаунж-зоне с травяным сбором и сладостями'
      ]
    },
    {
      id: 'stone',
      cat: 'spa',
      tag: 'СТОУН-ТЕРАПИЯ',
      duration: '150 мин · 2.5 ч',
      title: '«Сила Камня»',
      desc: 'Глубокий прогрев и восстановление сил: джакузи с розами при свечах, стоун-терапия тёплыми базальтовыми камнями, массаж спины/рук/ног и массаж стоп с тайским бальзамом.',
      price: '5 500 ₽',
      certLabel: '«Сила Камня» · 2.5 часа',
      steps: [
        'Джакузи с лепестками роз и тёплым светом свечей',
        'Стоун-терапия прогретыми гладкими камнями по линиям спины',
        'Глубокий массаж спины, рук и ног для снятия мышечной усталости',
        'Массаж стоп с ароматным тайским бальзамом и травяной чай'
      ]
    },
    {
      id: 'fourhands',
      cat: 'massage',
      tag: 'МАССАЖ · ХИТ',
      duration: '60 мин',
      title: 'Массаж в 4 руки',
      desc: 'Синхронная работа двух мастеров отключает поток мыслей уже на пятой минуте — тело полностью расслабляется и наполняется лёгкостью.',
      price: '3 500 ₽',
      certLabel: 'Массаж в 4 руки · 60 мин'
    },
    {
      id: 'anticellulite',
      cat: 'massage',
      tag: 'КОРРЕКЦИЯ ФИГУРЫ',
      duration: '60 мин',
      title: 'Антицеллюлитный массаж',
      desc: 'Интенсивная ручная проработка проблемных зон для тонуса, гладкости кожи и выраженного лимфодренажного эффекта.',
      price: '3 000 ₽',
      certLabel: 'Антицеллюлитный массаж · 60 мин'
    },
    {
      id: 'classic',
      cat: 'massage',
      tag: 'МАССАЖ ТЕЛА',
      duration: '60 мин',
      title: 'Классический / расслабляющий массаж',
      desc: 'Индивидуальный подбор глубины проработки: снимает усталость спины, шеи и ног, дарит спокойный сон и прилив энергии.',
      price: '2 800 ₽',
      certLabel: 'Расслабляющий массаж · 60 мин'
    }
  ];

  const PROGRAM_MAP = Object.fromEntries(PROGRAMS.map((p) => [p.id, p]));

  /* ------------------------------------------------------------------------
     1. Toast Helper & Clipboard Copy
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 3400);
  }

  function copyQuietly(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
  }

  /* ------------------------------------------------------------------------
     2. Sticky Header Scroll State + Subtle Hero Photo Parallax
     ------------------------------------------------------------------------ */
  const headerEl = document.getElementById('sanctuaryHeader');
  const heroPhotoEl = document.getElementById('heroPhotoLayer');

  function onScroll() {
    const y = window.scrollY || 0;
    if (headerEl) headerEl.classList.toggle('is-scrolled', y > 36);
    if (heroPhotoEl && !prefersReducedMotion && y < window.innerHeight * 1.4) {
      heroPhotoEl.style.transform = `translate3d(0, ${(y * 0.16).toFixed(1)}px, 0) scale(1.03)`;
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ------------------------------------------------------------------------
     3. CHAPTER 1: Rising Hammam Steam & Candlelight Bokeh Canvas (#steamCanvas)
     ------------------------------------------------------------------------ */
  (function initSteamCanvas() {
    const canvas = document.getElementById('steamCanvas');
    if (!canvas || prefersReducedMotion) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let visible = true;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const puffs = [];
    const embers = [];

    function resize() {
      const rect = canvas.getBoundingClientRect();
      w = Math.max(1, rect.width);
      h = Math.max(1, rect.height);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function seed() {
      puffs.length = 0;
      embers.length = 0;
      for (let i = 0; i < 16; i++) {
        puffs.push({
          x: Math.random() * w,
          y: h * (0.35 + Math.random() * 0.75),
          r: 85 + Math.random() * 145,
          vy: 0.18 + Math.random() * 0.28,
          vx: (Math.random() - 0.5) * 0.22,
          phase: Math.random() * Math.PI * 2,
          alpha: 0.035 + Math.random() * 0.045
        });
      }
      for (let i = 0; i < 28; i++) {
        embers.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: 1.1 + Math.random() * 2.4,
          vy: 0.16 + Math.random() * 0.34,
          drift: 0.4 + Math.random() * 0.9,
          phase: Math.random() * Math.PI * 2,
          warm: Math.random() > 0.3
        });
      }
    }

    resize();
    seed();
    window.addEventListener('resize', () => {
      resize();
      seed();
    });

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        visible = entries[0].isIntersecting;
      }, { threshold: 0.02 });
      io.observe(canvas);
    }

    let t = 0;
    function frame() {
      if (visible) {
        t += 0.012;
        ctx.clearRect(0, 0, w, h);

        // Soft warm hammam mist plumes
        for (let i = 0; i < puffs.length; i++) {
          const p = puffs[i];
          p.y -= p.vy;
          p.x += p.vx + Math.sin(t + p.phase) * 0.22;
          if (p.y + p.r < -30) {
            p.y = h + p.r * 0.7;
            p.x = Math.random() * w;
          }
          const grad = ctx.createRadialGradient(p.x, p.y, 4, p.x, p.y, p.r);
          grad.addColorStop(0, `rgba(250, 217, 161, ${p.alpha})`);
          grad.addColorStop(0.55, `rgba(212, 138, 69, ${p.alpha * 0.4})`);
          grad.addColorStop(1, 'rgba(212, 138, 69, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }

        // Delicate glowing candlelight sparkles
        for (let i = 0; i < embers.length; i++) {
          const e = embers[i];
          e.y -= e.vy;
          e.x += Math.sin(t * 1.3 + e.phase) * 0.28 * e.drift;
          if (e.y < -12) {
            e.y = h + 12;
            e.x = Math.random() * w;
          }
          const flicker = 0.35 + 0.45 * (0.5 + 0.5 * Math.sin(t * 3.1 + e.phase));
          ctx.fillStyle = e.warm
            ? `rgba(252, 211, 77, ${flicker.toFixed(3)})`
            : `rgba(244, 178, 178, ${(flicker * 0.85).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  })();

  /* ------------------------------------------------------------------------
     4. CHAPTER 2: Interactive Water-Ripple & Floating Rose-Petal Pool (#rippleCanvas)
     ------------------------------------------------------------------------ */
  const ELEMENT_PALETTES = {
    jacuzzi: { stroke: '250, 217, 161', glow: '216, 138, 142', petalA: '#E5979B', petalB: '#B85460' },
    hammam:  { stroke: '236, 224, 200', glow: '186, 210, 198', petalA: '#EED9B8', petalB: '#B98752' },
    stones:  { stroke: '226, 159, 90',  glow: '180, 101, 37',  petalA: '#D99457', petalB: '#8C4D20' },
    choco:   { stroke: '218, 164, 114', glow: '146, 86, 46',   petalA: '#C78A5B', petalB: '#734022' }
  };

  let activeElementKey = 'jacuzzi';
  let triggerPoolWave = () => {};

  (function initRipplePool() {
    const section = document.getElementById('ritual-pool');
    const canvas = document.getElementById('rippleCanvas');
    if (!section || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let visible = true;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const ripples = [];
    const petals = [];

    function resize() {
      const rect = section.getBoundingClientRect();
      w = Math.max(1, rect.width);
      h = Math.max(1, rect.height);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function seedPetals() {
      petals.length = 0;
      const count = w < 700 ? 12 : 22;
      for (let i = 0; i < count; i++) {
        petals.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.25,
          vy: (Math.random() - 0.5) * 0.18,
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 0.008,
          size: 7 + Math.random() * 8,
          alpha: 0.3 + Math.random() * 0.32
        });
      }
    }

    function spawnRipple(x, y, maxR, strong) {
      ripples.push({
        x,
        y,
        r: strong ? 10 : 6,
        maxR: maxR || (strong ? 220 : 125),
        speed: strong ? 2.15 : 1.55,
        alpha: strong ? 0.52 : 0.34,
        double: !!strong
      });
      if (ripples.length > 36) ripples.shift();

      // Gently push nearby floating rose petals away from the water ripple
      for (let i = 0; i < petals.length; i++) {
        const pt = petals[i];
        const dx = pt.x - x;
        const dy = pt.y - y;
        const dist = Math.hypot(dx, dy);
        if (dist > 4 && dist < 170) {
          const force = ((170 - dist) / 170) * (strong ? 1.15 : 0.45);
          pt.vx += (dx / dist) * force;
          pt.vy += (dy / dist) * force;
          pt.vrot += (Math.random() - 0.5) * 0.02;
        }
      }
    }

    triggerPoolWave = () => {
      if (!w || !h) return;
      spawnRipple(w * 0.52, h * 0.52, Math.min(w, h) * 0.48, true);
      setTimeout(() => spawnRipple(w * 0.46, h * 0.48, Math.min(w, h) * 0.36, true), 160);
    };

    resize();
    seedPetals();
    window.addEventListener('resize', () => {
      resize();
      seedPetals();
    });

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        visible = entries[0].isIntersecting;
      }, { threshold: 0.02 });
      io.observe(section);
    }

    let lastMove = 0;
    section.addEventListener('pointermove', (e) => {
      if (prefersReducedMotion) return;
      const now = performance.now();
      if (now - lastMove < 75) return;
      lastMove = now;
      const rect = section.getBoundingClientRect();
      spawnRipple(e.clientX - rect.left, e.clientY - rect.top, 115 + Math.random() * 45, false);
    });

    section.addEventListener('pointerdown', (e) => {
      if (prefersReducedMotion) return;
      const rect = section.getBoundingClientRect();
      spawnRipple(e.clientX - rect.left, e.clientY - rect.top, 230, true);
    });

    let lastAmbient = 0;
    function frame(now) {
      if (visible && !prefersReducedMotion) {
        ctx.clearRect(0, 0, w, h);
        const pal = ELEMENT_PALETTES[activeElementKey] || ELEMENT_PALETTES.jacuzzi;

        // Ambient gentle drop every 1.9s so water always feels alive
        if (now - lastAmbient > 1900) {
          lastAmbient = now;
          spawnRipple(w * (0.15 + Math.random() * 0.7), h * (0.18 + Math.random() * 0.65), 145 + Math.random() * 65, false);
        }

        // Draw expanding translucent thermal water ripples
        for (let i = ripples.length - 1; i >= 0; i--) {
          const rp = ripples[i];
          rp.r += rp.speed;
          const progress = rp.r / rp.maxR;
          if (progress >= 1) {
            ripples.splice(i, 1);
            continue;
          }
          const a = rp.alpha * (1 - progress) * (1 - progress);
          ctx.strokeStyle = `rgba(${pal.stroke}, ${a.toFixed(3)})`;
          ctx.lineWidth = rp.double ? 1.8 : 1.25;
          ctx.beginPath();
          ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
          ctx.stroke();

          if (rp.double && rp.r > 22) {
            ctx.strokeStyle = `rgba(${pal.glow}, ${(a * 0.65).toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.arc(rp.x, rp.y, rp.r * 0.68, 0, Math.PI * 2);
            ctx.stroke();
          }
        }

        // Draw drifting rose petals on the warm water surface
        for (let i = 0; i < petals.length; i++) {
          const pt = petals[i];
          pt.x += pt.vx;
          pt.y += pt.vy;
          pt.vx *= 0.985;
          pt.vy *= 0.985;
          pt.vx += Math.sin(now * 0.0005 + i) * 0.005;
          pt.vy += Math.cos(now * 0.0004 + i) * 0.004;
          pt.rot += pt.vrot;
          pt.vrot *= 0.992;

          if (pt.x < -24) pt.x = w + 24;
          if (pt.x > w + 24) pt.x = -24;
          if (pt.y < -24) pt.y = h + 24;
          if (pt.y > h + 24) pt.y = -24;

          ctx.save();
          ctx.translate(pt.x, pt.y);
          ctx.rotate(pt.rot);
          ctx.globalAlpha = pt.alpha;
          const pg = ctx.createLinearGradient(-pt.size, -pt.size * 0.5, pt.size, pt.size * 0.7);
          pg.addColorStop(0, pal.petalA);
          pg.addColorStop(1, pal.petalB);
          ctx.fillStyle = pg;
          ctx.beginPath();
          ctx.moveTo(0, -pt.size);
          ctx.bezierCurveTo(pt.size * 1.15, -pt.size * 0.45, pt.size * 0.95, pt.size * 0.85, 0, pt.size);
          ctx.bezierCurveTo(-pt.size * 0.9, pt.size * 0.65, -pt.size * 1.0, -pt.size * 0.55, 0, -pt.size);
          ctx.fill();
          ctx.restore();
        }
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  })();

  /* ------------------------------------------------------------------------
     5. 3-Step SPA Ritual Composer Logic
     ------------------------------------------------------------------------ */
  const composerState = {
    who: 'pair',
    element: 'jacuzzi',
    massage: 'relax'
  };

  const rrBadge = document.getElementById('rrBadge');
  const rrDuration = document.getElementById('rrDuration');
  const rrTitle = document.getElementById('rrTitle');
  const rrDesc = document.getElementById('rrDesc');
  const rrTimeline = document.getElementById('rrTimeline');
  const rrPrice = document.getElementById('rrPrice');
  const rrWaBtn = document.getElementById('rrWaBtn');
  const rrTgBtn = document.getElementById('rrTgBtn');
  const ritualResultEl = document.getElementById('ritualResult');

  function resolveRitual() {
    const { who, element, massage } = composerState;
    if (who === 'pair') {
      if (element === 'jacuzzi' && massage !== 'thai') {
        return { prog: PROGRAM_MAP.lovers, badge: 'ИДЕАЛЬНОЕ СВИДАНИЕ ДЛЯ ДВОИХ' };
      }
      if (element === 'choco') {
        return { prog: PROGRAM_MAP.choco, badge: 'СЛАДКИЙ SPA-ВЕЧЕР' };
      }
      return { prog: PROGRAM_MAP.silk, badge: 'ВОСТОЧНЫЙ РИТУАЛ НА ДВОИХ' };
    }
    if (who === 'friends') {
      return { prog: PROGRAM_MAP.silk, badge: 'ИДЕАЛЬНО С ПОДРУГОЙ · 2 ПЕРСОНЫ' };
    }
    // solo
    if (massage === 'four' || element === 'hammam') {
      return { prog: PROGRAM_MAP.royal, badge: 'МАКСИМАЛЬНЫЙ РЕЛАКС · 3 ЧАСА' };
    }
    if (element === 'stones' || massage === 'thai') {
      return { prog: PROGRAM_MAP.stone, badge: 'ГЛУБОКИЙ ПРОГРЕВ КАМНЯМИ' };
    }
    if (element === 'choco') {
      return { prog: PROGRAM_MAP.choco, badge: 'ШОКОЛАДНЫЙ АНТИСТРЕСС' };
    }
    return { prog: PROGRAM_MAP.harmony, badge: 'ЛИЧНАЯ ПЕРЕЗАГРУЗКА' };
  }

  let currentRitualText = '';

  function updateRitualView(animate) {
    const { prog, badge } = resolveRitual();
    if (!prog) return;

    activeElementKey = composerState.element;

    if (rrBadge) rrBadge.textContent = badge;
    if (rrDuration) rrDuration.textContent = prog.duration;
    if (rrTitle) rrTitle.textContent = prog.title;
    if (rrDesc) rrDesc.textContent = prog.desc;
    if (rrPrice) rrPrice.textContent = prog.price;

    if (rrTimeline && prog.steps) {
      rrTimeline.innerHTML = prog.steps
        .map((step, idx) => `<div><i>${idx + 1}</i><span>${step}</span></div>`)
        .join('');
    }

    currentRitualText = `Здравствуйте! Подобрал(а) на сайте SPA «Твой Rai» программу ${prog.title} (${prog.price}, ${prog.duration}). Подскажите, пожалуйста, ближайшие свободные окна на Западном Обходе, 39/1к4?`;
    if (rrWaBtn) {
      rrWaBtn.href = `${WA_BASE}?text=${encodeURIComponent(currentRitualText)}`;
    }

    if (animate && ritualResultEl && window.gsap && !prefersReducedMotion) {
      window.gsap.fromTo(
        ritualResultEl,
        { y: 10, opacity: 0.65 },
        { y: 0, opacity: 1, duration: 0.42, ease: 'power2.out' }
      );
    }
  }

  document.querySelectorAll('.cs-pills').forEach((groupEl) => {
    const groupKey = groupEl.dataset.group;
    groupEl.querySelectorAll('.pill-opt').forEach((btn) => {
      btn.addEventListener('click', () => {
        groupEl.querySelectorAll('.pill-opt').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        composerState[groupKey] = btn.dataset.val;
        updateRitualView(true);
        triggerPoolWave();
      });
    });
  });

  if (rrTgBtn) {
    rrTgBtn.addEventListener('click', () => {
      copyQuietly(currentRitualText);
      showToast('Текст заявки скопирован — просто вставьте его в чат @spa_rai');
    });
  }

  updateRitualView(false);

  /* ------------------------------------------------------------------------
     6. CHAPTER 3: 9 Real Programs Menu + Filter Tabs + One-Click "В сертификат"
     ------------------------------------------------------------------------ */
  const programsGridEl = document.getElementById('programsGrid');

  function renderPrograms(cat) {
    if (!programsGridEl) return;
    const list = cat === 'all' ? PROGRAMS : PROGRAMS.filter((p) => p.cat === cat);

    programsGridEl.innerHTML = list.map((p) => {
      const waMsg = `Здравствуйте! Хочу записаться в SPA «Твой Rai» на программу ${p.title} (${p.price}). Какие окна есть?`;
      return `
        <article class="prog-card" data-prog-id="${p.id}">
          <div>
            <div class="pc-meta">
              <span>${p.tag}</span>
              <span>${p.duration}</span>
            </div>
            <h3 style="margin-top: 8px;">${p.title}</h3>
            <p style="margin-top: 10px;">${p.desc}</p>
          </div>
          <div class="pc-bottom">
            <strong class="pc-price">${p.price}</strong>
            <div class="pc-actions">
              <button type="button" class="pc-gift-btn" data-gift-prog="${p.certLabel}" data-gift-price="${p.price}">В сертификат</button>
              <a href="${WA_BASE}?text=${encodeURIComponent(waMsg)}" target="_blank" rel="noopener noreferrer" class="pc-book-btn">Записаться</a>
            </div>
          </div>
        </article>
      `;
    }).join('');

    // Wire "В сертификат" buttons to jump directly into the live 3D certificate builder
    programsGridEl.querySelectorAll('.pc-gift-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        setCertificateProgram(btn.dataset.giftProg, btn.dataset.giftPrice, true);
        const certSec = document.getElementById('certificates');
        if (certSec) certSec.scrollIntoView({ behavior: 'smooth' });
        showToast(`Программа ${btn.dataset.giftProg} добавлена на подарочный сертификат`);
      });
    });

    if (window.gsap && !prefersReducedMotion) {
      window.gsap.fromTo(
        programsGridEl.querySelectorAll('.prog-card'),
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.42, stagger: 0.045, ease: 'power2.out', clearProps: 'transform' }
      );
    }
  }

  document.querySelectorAll('.m-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.m-tab').forEach((t) => t.classList.remove('is-active'));
      tab.classList.add('is-active');
      renderPrograms(tab.dataset.cat || 'all');
    });
  });

  renderPrograms('all');

  /* ------------------------------------------------------------------------
     7. CHAPTER 4: Live 3D Gift Certificate Atelier (#liveCertCard)
     ------------------------------------------------------------------------ */
  const liveCertCard = document.getElementById('liveCertCard');
  const certRecPreview = document.getElementById('certRecPreview');
  const certWishPreview = document.getElementById('certWishPreview');
  const certProgPreview = document.getElementById('certProgPreview');
  const certPricePreview = document.getElementById('certPricePreview');
  const certNameInput = document.getElementById('certNameInput');
  const certWishInput = document.getElementById('certWishInput');
  const certWaBtn = document.getElementById('certWaBtn');
  const certTgBtn = document.getElementById('certTgBtn');

  const certState = {
    recipient: 'Для любимой Анны',
    wish: 'Пусть этот вечер подарит тебе полное спокойствие, тепло и перезагрузку',
    prog: '«Королевский СПА» · 3 часа',
    price: '7 000 ₽',
    themeLabel: 'Золотой шёлк'
  };

  let currentCertMsg = '';

  function syncCertificate() {
    if (certRecPreview) certRecPreview.textContent = certState.recipient || 'Для особенного человека';
    if (certWishPreview) certWishPreview.textContent = certState.wish || 'Тепла, уюта и полного восстановления в «Твой Rai»';
    if (certProgPreview) certProgPreview.textContent = certState.prog;
    if (certPricePreview) certPricePreview.textContent = certState.price;

    currentCertMsg = `Здравствуйте! Хочу оформить подарочный сертификат в SPA «Твой Rai»:\n• Получатель: ${certState.recipient}\n• Программа / номинал: ${certState.prog} (${certState.price})\n• Оформление: ${certState.themeLabel}\n• Пожелание: «${certState.wish}»\nПодскажите, можно сделать электронный или забрать в крафт-конверте на Западном Обходе?`;

    if (certWaBtn) {
      certWaBtn.href = `${WA_BASE}?text=${encodeURIComponent(currentCertMsg)}`;
    }
  }

  function setCertificateProgram(progLabel, priceStr, pulse) {
    certState.prog = progLabel;
    certState.price = priceStr;
    document.querySelectorAll('#certNominals .nom-btn').forEach((b) => {
      const match = b.dataset.prog === progLabel && b.dataset.price === priceStr;
      b.classList.toggle('is-active', match);
    });
    syncCertificate();
    if (pulse && liveCertCard && window.gsap && !prefersReducedMotion) {
      window.gsap.fromTo(liveCertCard, { scale: 0.96 }, { scale: 1, duration: 0.45, ease: 'back.out(1.6)' });
    }
  }

  if (certNameInput) {
    certNameInput.addEventListener('input', () => {
      certState.recipient = certNameInput.value.trim();
      document.querySelectorAll('.cf-chip').forEach((c) => {
        c.classList.toggle('is-active', c.dataset.rec === certState.recipient);
      });
      syncCertificate();
    });
  }

  if (certWishInput) {
    certWishInput.addEventListener('input', () => {
      certState.wish = certWishInput.value.trim();
      syncCertificate();
    });
  }

  document.querySelectorAll('.cf-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.cf-chip').forEach((c) => c.classList.remove('is-active'));
      chip.classList.add('is-active');
      const val = chip.dataset.rec || '';
      certState.recipient = val;
      if (certNameInput) certNameInput.value = val;
      syncCertificate();
    });
  });

  document.querySelectorAll('#certNominals .nom-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      setCertificateProgram(btn.dataset.prog, btn.dataset.price, true);
    });
  });

  document.querySelectorAll('.th-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.th-btn').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      const theme = btn.dataset.theme;
      certState.themeLabel = btn.textContent.trim();
      if (liveCertCard) {
        liveCertCard.classList.remove('theme-silk', 'theme-hammam', 'theme-rose');
        liveCertCard.classList.add(theme);
      }
      syncCertificate();
    });
  });

  if (certTgBtn) {
    certTgBtn.addEventListener('click', () => {
      copyQuietly(currentCertMsg);
      showToast('Данные сертификата скопированы — вставьте их в @spa_rai');
    });
  }

  // Smooth 3D tilt on certificate card
  if (liveCertCard && !prefersReducedMotion) {
    liveCertCard.addEventListener('pointermove', (e) => {
      const r = liveCertCard.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      liveCertCard.style.transform = `rotateY(${(px * 12).toFixed(2)}deg) rotateX(${(-py * 10).toFixed(2)}deg) translateZ(6px)`;
    });
    liveCertCard.addEventListener('pointerleave', () => {
      liveCertCard.style.transform = 'rotateY(0deg) rotateX(0deg) translateZ(0px)';
    });
  }

  syncCertificate();

  /* ------------------------------------------------------------------------
     8. CHAPTER 5: Live Telegram SPA-Concierge Bot (@spa_rai)
     ------------------------------------------------------------------------ */
  const tgFeed = document.getElementById('tgFeed');
  const tgPad = document.getElementById('tgPad');

  const BOT_SCRIPTS = {
    pair: {
      user: 'Свидание «Влюблённые в СПА»',
      reply:
        '✨ «Влюблённые в СПА» — наш самый популярный вечер для двоих (150 мин · 10 000 ₽):\n' +
        '• Джакузи с лепестками роз и аромамаслами при свечах\n' +
        '• Бокал игристого и приватная атмосфера\n' +
        '• Релакс-массаж тела тёплыми маслами + травяной чай\n\n' +
        'Ближайшие свободные окна на Западном Обходе, 39/1к4:\n' +
        'Сегодня: 18:30, 20:30 · Завтра: 14:00, 17:30, 20:00. Закрепить за вами?'
    },
    royal: {
      user: '«Королевский СПА» 3 часа',
      reply:
        '👑 «Королевский СПА» — 3 часа полного обновления (7 000 ₽):\n' +
        'Арома-хаммам → кокосовый пилинг → джакузи с пеной при свечах → синхронный массаж в 4 руки → шёлковый крем и чай со сладостями.\n\n' +
        'Хаммам прогреваем заранее к вашему приезду. На какой день и время подобрать окно?'
    },
    cert: {
      user: 'Купить сертификат',
      reply:
        '🎁 Подарочные сертификаты «Твой Rai» оформляем за 5 минут:\n' +
        '• Электронный именной (пришлём сразу в WhatsApp / Telegram)\n' +
        '• Или в фирменном крафт-конверте на ул. Западный Обход, 39/1к4\n\n' +
        'Популярные варианты: депозит 5 000 ₽, «Сила Камня» 5 500 ₽, «Королевский СПА» 7 000 ₽, «Влюблённые в СПА» 10 000 ₽.'
    },
    massage: {
      user: 'Массаж в 4 руки',
      reply:
        '🌿 Массаж в 4 руки (60 мин · 3 500 ₽) — два мастера работают синхронно, чтобы голова и тело полностью отключились от забот.\n' +
        'Также есть классический / релакс массаж (2 800 ₽) и антицеллюлитный (3 000 ₽).\n\n' +
        'Написать администратору @spa_rai, чтобы выбрать удобное время?'
    }
  };

  let botBusy = false;

  function nowTimeStr() {
    const d = new Date();
    return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  }

  function appendBotBubble(text, isUser) {
    if (!tgFeed) return null;
    const div = document.createElement('div');
    div.className = `ced-bub ${isUser ? 'is-user' : 'is-bot'}`;
    div.innerHTML = `${text.replace(/\n/g, '<br>')}<em>${nowTimeStr()}</em>`;
    tgFeed.appendChild(div);
    tgFeed.scrollTop = tgFeed.scrollHeight;
    return div;
  }

  if (tgPad && tgFeed) {
    tgPad.querySelectorAll('.ced-key').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (botBusy) return;
        const script = BOT_SCRIPTS[btn.dataset.bot];
        if (!script) return;
        botBusy = true;

        appendBotBubble(script.user, true);

        const typing = document.createElement('div');
        typing.className = 'ced-bub is-bot ced-typing';
        typing.innerHTML = '<span></span><span></span><span></span>';
        tgFeed.appendChild(typing);
        tgFeed.scrollTop = tgFeed.scrollHeight;

        setTimeout(() => {
          typing.remove();
          appendBotBubble(script.reply, false);
          botBusy = false;
        }, 620);
      });
    });
  }

  /* ------------------------------------------------------------------------
     9. On-Demand Yandex Map Loader (Zero Auto-Freeze)
     ------------------------------------------------------------------------ */
  const loadMapBtn = document.getElementById('loadYandexMapBtn');
  const mapBlueprint = document.getElementById('warmMapBlueprint');
  const mapFrame = document.getElementById('yandexMapFrame');

  if (loadMapBtn && mapBlueprint && mapFrame) {
    loadMapBtn.addEventListener('click', () => {
      if (!mapFrame.src && mapFrame.dataset.src) {
        mapFrame.src = mapFrame.dataset.src;
      }
      mapBlueprint.hidden = true;
      mapFrame.hidden = false;
    });
  }

  /* ------------------------------------------------------------------------
     10. GSAP 3.12 + ScrollTrigger Choreography
     ------------------------------------------------------------------------ */
  function initMotion() {
    if (prefersReducedMotion || !window.gsap) return;
    const gsap = window.gsap;
    if (window.ScrollTrigger) {
      gsap.registerPlugin(window.ScrollTrigger);
    }

    // Hero atmospheric entrance
    gsap.from('.js-in', {
      y: 26,
      opacity: 0,
      duration: 0.9,
      stagger: 0.11,
      ease: 'power3.out',
      clearProps: 'transform,opacity'
    });

    // Scroll reveals across chapters
    if (window.ScrollTrigger) {
      document.querySelectorAll('.js-reveal').forEach((el) => {
        gsap.from(el, {
          y: 34,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true
          }
        });
      });

      // Gentle float on hero sensory pills
      gsap.from('.hs-pill', {
        y: 18,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        delay: 0.45,
        ease: 'power2.out',
        clearProps: 'transform,opacity'
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initMotion);
  } else {
    initMotion();
  }
})();
