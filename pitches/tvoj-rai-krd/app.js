/* ==========================================================================
   ТВОЙ RAI v2 — Oriental Silk Tent & Boho Macramé Luxury SPA Atelier Engine
   Frameless Wings Veil · Live Day ↔ Candlelight Mood Switch · 7-Photo Lookbook
   Boutique Arch Menu + Minute Timeline · Amethyst Water Mirror · Wax-Sealed Envelope
   Slide-Out Telegram Concierge (@spa_rai) · Floating Dock · GSAP 3.12
   ========================================================================== */

(() => {
  'use strict';

  const WA_BASE = 'https://wa.me/79292720809';
  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     0. Verified Real Programs, Exact Prices & Real Salon Photos
     ------------------------------------------------------------------------ */
  const PROGRAMS = [
    {
      id: 'lovers',
      num: '01',
      cat: 'pair',
      tag: 'ДЛЯ ДВОИХ · ХИТ',
      duration: '150 мин · 2.5 часа',
      title: '«Влюблённые в СПА»',
      short: 'Джакузи с лепестками роз, свечи, игристое, массаж и чай вдвоём',
      desc: 'Приватное романтическое свидание под шёлковым шатром: тёплое джакузи с аромамаслами и лепестками роз при свечах, бокал игристого, релаксирующий массаж и чаепитие в бохо-лаунже.',
      price: '10 000 ₽',
      certLabel: '«Влюблённые в СПА» · для пары',
      photo: 'assets/jacuzzi-candles.jpg',
      timeline: [
        ['00:00', 'Встреча в приватном зале, тёплое джакузи с аромапеной и розами при свечах'],
        ['00:45', 'Бокал игристого и отдых в мягком свете под шёлковым балдахином'],
        ['01:15', 'Релаксирующий массаж всего тела тёплыми ароматными маслами'],
        ['02:15', 'Турецкий чай из медного чайника с рахат-лукумом в коконах макраме']
      ]
    },
    {
      id: 'royal',
      num: '02',
      cat: 'spa',
      tag: 'ПРЕМИУМ · 3 ЧАСА',
      duration: '180 мин · 3 часа',
      title: '«Королевский СПА»',
      short: 'Хаммам, кокосовый пилинг, джакузи, массаж в 4 руки и питание кремом',
      desc: 'Полная трёхчасовая перезагрузка: ароматный хаммам, нежный кокосовый пилинг, воздушное джакузи с пеной при свечах, синхронный массаж в 4 руки и шёлковый крем.',
      price: '7 000 ₽',
      certLabel: '«Королевский СПА» · 3 часа',
      photo: 'assets/tent-day.jpg',
      timeline: [
        ['00:00', 'Мягкий прогрев в хаммаме с эфирными маслами и кокосовый пилинг'],
        ['00:50', 'Погружение в джакузи с густой аромапеной и живыми свечами'],
        ['01:30', 'Синхронный массаж всего тела в 4 руки — двойное расслабление'],
        ['02:35', 'Питание кожи шёлковым кремом и неспешное чаепитие в лаунже']
      ]
    },
    {
      id: 'silk',
      num: '03',
      cat: 'pair',
      tag: 'ДЛЯ 2 ПЕРСОН',
      duration: '150 мин · 2.5 часа',
      title: '«Шёлковый путь / Сказка Востока»',
      short: 'Восточный SPA-ритуал для двоих или с подругой: хаммам, пилинг, массаж',
      desc: 'Тёплый восточный ритуал для пары или девичника вдвоём: прогрев в хаммаме, деликатный пилинг, бархатное увлажнение, аромамассаж и турецкий чай в плетёных коконах.',
      price: '6 500 ₽',
      certLabel: '«Шёлковый путь» · 2 персоны',
      photo: 'assets/tent-evening.jpg',
      timeline: [
        ['00:00', 'Прогрев в ароматном хаммаме с восточными нотами вдвоём'],
        ['00:40', 'Деликатное скрабирование для идеальной гладкости кожи'],
        ['01:15', 'Расслабляющий аромамассаж спины, шеи и всего тела'],
        ['02:15', 'Чайная церемония со сладостями в бохо-лаунже']
      ]
    },
    {
      id: 'choco',
      num: '04',
      cat: 'spa',
      tag: 'ШОКОЛАДНЫЙ УХОД',
      duration: '150 мин · 2.5 часа',
      title: '«Шоколадный СПА»',
      short: 'Хаммам, шоколадный скраб, тёплое обёртывание какао и релакс-массаж',
      desc: 'Антистресс-уход для сияния кожи и эндорфинов: мягкий хаммам, нежный скраб, тёплое шоколадное обёртывание, расслабляющий массаж и ароматный травяной чай.',
      price: '6 500 ₽',
      certLabel: '«Шоколадный СПА» · 2.5 часа',
      photo: 'assets/tea-ceremony.jpg',
      timeline: [
        ['00:00', 'Распаривание в хаммаме для раскрытия кожи и снятия напряжения'],
        ['00:35', 'Шоколадный пилинг и тёплое питательное обёртывание всего тела'],
        ['01:25', 'Плавный релаксирующий массаж с ароматным маслом'],
        ['02:15', 'Отдых со свечой Thai Orchid, травяным чаем и сладостями']
      ]
    },
    {
      id: 'harmony',
      num: '05',
      cat: 'spa',
      tag: 'ПЕРЕЗАГРУЗКА',
      duration: '120 мин · 2 часа',
      title: '«Гармония души»',
      short: 'Джакузи со свечами и лотосом, расслабляющий аромамассаж и чай',
      desc: 'Два часа тишины, когда суета остаётся за дверью: тёплое джакузи при свечах, расслабляющий массаж всего тела тёплым маслом, снятие зажимов в шее и чай в макраме.',
      price: '6 000 ₽',
      certLabel: '«Гармония души» · 2 часа',
      photo: 'assets/jacuzzi-lotus.jpg',
      timeline: [
        ['00:00', 'Тёплая ванна-джакузи с пеной, цветком лотоса и живыми свечами'],
        ['00:40', 'Расслабляющий массаж тела с тёплой композицией масел'],
        ['01:25', 'Мягкая проработка шеи, плеч и головы для глубокого спокойствия'],
        ['01:45', 'Травяной сбор и рахат-лукум в подвесном кресле-коконе']
      ]
    },
    {
      id: 'stone',
      num: '06',
      cat: 'spa',
      tag: 'СТОУН-ТЕРАПИЯ',
      duration: '150 мин · 2.5 часа',
      title: '«Сила Камня»',
      short: 'Джакузи при свечах, стоун-терапия, массаж тела и стоп с тайским бальзамом',
      desc: 'Глубокое прогревание и восстановление после рабочей недели: джакузи с розами, тёплые гладкие камни по линиям спины, проработка рук и ног и стопы с тайским бальзамом.',
      price: '5 500 ₽',
      certLabel: '«Сила Камня» · 2.5 часа',
      photo: 'assets/lounge-pampas.jpg',
      timeline: [
        ['00:00', 'Тёплое джакузи при свечах для мягкого расслабления мышц'],
        ['00:40', 'Стоун-терапия прогретыми базальтовыми камнями вдоль спины'],
        ['01:20', 'Глубокий массаж спины, рук и ног для снятия зажимов'],
        ['02:05', 'Массаж стоп с ароматным тайским бальзамом + травяной чай']
      ]
    },
    {
      id: 'fourhands',
      num: '07',
      cat: 'massage',
      tag: 'МАССАЖ · ХИТ',
      duration: '60 мин',
      title: 'Массаж в 4 руки',
      short: 'Синхронная работа двух мастеров при свечах — отключает мысли на 5-й минуте',
      desc: 'Четыре тёплых руки работают в идеальном зеркальном ритме: мозг перестаёт контролировать движения и проваливается в состояние глубокого, невесомого отдыха.',
      price: '3 500 ₽',
      certLabel: 'Массаж в 4 руки · 60 мин',
      photo: 'assets/massage-four.jpg',
      timeline: [
        ['00:00', 'Выбор ароматического масла и тёплая подготовка комнаты со свечами'],
        ['00:08', 'Синхронное расслабление спины, плеч и поясницы двумя мастерами'],
        ['00:35', 'Глубокая зеркальная проработка рук, ног и шейного отдела'],
        ['00:55', 'Мягкий выход из релакса и чашка тёплого травяного чая']
      ]
    },
    {
      id: 'anticellulite',
      num: '08',
      cat: 'massage',
      tag: 'ТОНУС И ЛИМФОДРЕНАЖ',
      duration: '60 мин',
      title: 'Антицеллюлитный массаж',
      short: 'Интенсивная ручная коррекция, лимфодренаж и гладкость кожи',
      desc: 'Эффективная ручная методика для подтянутого силуэта, снятия отёчности и упругости кожи с индивидуальным подбором интенсивности без синяков.',
      price: '3 000 ₽',
      certLabel: 'Антицеллюлитный массаж · 60 мин',
      photo: 'assets/boho-lounge.jpg',
      timeline: [
        ['00:00', 'Разогрев и запуск лимфотока тёплым активным маслом'],
        ['00:15', 'Интенсивная ручная проработка бёдер, ягодиц и зоны талии'],
        ['00:45', 'Моделирующий лимфодренаж для лёгкости и ровного рельефа'],
        ['00:55', 'Успокаивающий финал и травяной чай в лаунже']
      ]
    },
    {
      id: 'classic',
      num: '09',
      cat: 'massage',
      tag: 'МАССАЖ ТЕЛА',
      duration: '60 мин',
      title: 'Классический / расслабляющий массаж',
      short: 'Индивидуальная глубина проработки спины, шеи и всего тела',
      desc: 'Деликатное или глубокое снятие мышечных зажимов от офисной усталости и стресса — восстанавливает лёгкость в теле и глубокий здоровый сон.',
      price: '2 800 ₽',
      certLabel: 'Расслабляющий массаж · 60 мин',
      photo: 'assets/wings-wall.jpg',
      timeline: [
        ['00:00', 'Определение зон напряжения (шея, лопатки, поясница, ноги)'],
        ['00:10', 'Плавный прогрев и проработка глубоких мышечных зажимов'],
        ['00:40', 'Расслабляющие поглаживания тёплым маслом всего тела'],
        ['00:55', 'Отдых в тишине и травяной чай в бохо-зоне']
      ]
    }
  ];

  const PROGRAM_MAP = Object.fromEntries(PROGRAMS.map((p) => [p.id, p]));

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
     2. Frameless Wings Veil Intro (Dissolves Cleanly Without Any Seam)
     ------------------------------------------------------------------------ */
  const veilEl = document.getElementById('wingsVeil');
  function dismissVeil() {
    if (!veilEl || veilEl.classList.contains('is-gone')) return;
    veilEl.classList.add('is-gone');
    setTimeout(() => { veilEl.hidden = true; }, 820);
  }
  if (veilEl) {
    if (prefersReduced) {
      veilEl.hidden = true;
    } else {
      veilEl.addEventListener('click', dismissVeil);
      setTimeout(dismissVeil, 1450);
    }
  }

  /* ------------------------------------------------------------------------
     3. Topbar Scroll State + Floating Dock Active Section Highlight
     ------------------------------------------------------------------------ */
  const topbarEl = document.getElementById('atelierTopbar');
  const floatingVignette = document.getElementById('floatingVignette');
  const dockLinks = Array.from(document.querySelectorAll('.dock-link'));
  const watchedSections = dockLinks
    .map((a) => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);

  function handleScroll() {
    const y = window.scrollY || 0;
    if (topbarEl) topbarEl.classList.toggle('is-scrolled', y > 40);
    if (floatingVignette && !prefersReduced && y < window.innerHeight * 1.3) {
      floatingVignette.style.transform = `translate3d(0, ${(-y * 0.09).toFixed(1)}px, 0)`;
    }

    // Highlight active section in floating bottom dock
    const mid = y + window.innerHeight * 0.42;
    let activeHref = '';
    for (let i = 0; i < watchedSections.length; i++) {
      const sec = watchedSections[i];
      if (sec.offsetTop <= mid) activeHref = `#${sec.id}`;
    }
    dockLinks.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === activeHref));
  }
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  /* ------------------------------------------------------------------------
     4. SCENE 1: Live Day ↔ Candlelight Evening Switch + Ambient Cover Canvas
     ------------------------------------------------------------------------ */
  const coverImgDay = document.getElementById('coverImgDay');
  const coverImgEvening = document.getElementById('coverImgEvening');
  const vigImgDay = document.getElementById('vigImgDay');
  const vigImgEvening = document.getElementById('vigImgEvening');
  const coverArchCaption = document.getElementById('coverArchCaption');
  const vigLabel = document.getElementById('vigLabel');
  const moodSwitch = document.getElementById('moodSwitch');

  let currentMood = 'day';

  function applyMood(mood) {
    currentMood = mood === 'evening' ? 'evening' : 'day';
    document.body.dataset.mood = currentMood;

    if (moodSwitch) {
      moodSwitch.querySelectorAll('.ms-btn').forEach((b) => {
        b.classList.toggle('is-active', b.dataset.setMood === currentMood);
      });
    }

    const isEve = currentMood === 'evening';
    if (coverImgDay) coverImgDay.classList.toggle('is-shown', !isEve);
    if (coverImgEvening) coverImgEvening.classList.toggle('is-shown', isEve);
    if (vigImgDay) vigImgDay.classList.toggle('is-shown', !isEve);
    if (vigImgEvening) vigImgEvening.classList.toggle('is-shown', isEve);

    if (coverArchCaption) {
      coverArchCaption.textContent = isEve
        ? 'Вечерний шатёр · Аметистовый свет, свечи и тихая музыка'
        : 'Восточный шатёр · Дневной свет и тёплый шёлк';
    }
    if (vigLabel) {
      vigLabel.textContent = isEve ? 'Джакузи со свечами' : 'Лаунж макраме';
    }
  }

  if (moodSwitch) {
    moodSwitch.querySelectorAll('.ms-btn').forEach((btn) => {
      btn.addEventListener('click', () => applyMood(btn.dataset.setMood));
    });
  }

  (function initCoverGlowCanvas() {
    const canvas = document.getElementById('coverGlowCanvas');
    if (!canvas || prefersReduced) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let vis = true;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const motes = [];

    function resize() {
      const r = canvas.getBoundingClientRect();
      w = Math.max(1, r.width);
      h = Math.max(1, r.height);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function seed() {
      motes.length = 0;
      for (let i = 0; i < 32; i++) {
        motes.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: 1.3 + Math.random() * 2.8,
          vy: 0.14 + Math.random() * 0.28,
          phase: Math.random() * Math.PI * 2
        });
      }
    }
    resize();
    seed();
    window.addEventListener('resize', () => { resize(); seed(); });

    if ('IntersectionObserver' in window) {
      new IntersectionObserver((e) => { vis = e[0].isIntersecting; }, { threshold: 0.02 }).observe(canvas);
    }

    let t = 0;
    function loop() {
      if (vis) {
        t += 0.015;
        ctx.clearRect(0, 0, w, h);
        const isEve = currentMood === 'evening';
        for (let i = 0; i < motes.length; i++) {
          const m = motes[i];
          m.y -= m.vy;
          m.x += Math.sin(t + m.phase) * 0.25;
          if (m.y < -12) { m.y = h + 12; m.x = Math.random() * w; }
          const a = (isEve ? 0.35 : 0.22) + (isEve ? 0.45 : 0.2) * (0.5 + 0.5 * Math.sin(t * 2.6 + m.phase));
          ctx.fillStyle = isEve
            ? `rgba(242, 212, 156, ${a.toFixed(3)})`
            : `rgba(200, 155, 91, ${a.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
  })();

  /* ------------------------------------------------------------------------
     5. SCENE 2: Horizontal Lookbook Drag + Arrows + Fullscreen Lightbox
     ------------------------------------------------------------------------ */
  const lookbookTrack = document.getElementById('lookbookTrack');
  const lookbookWrap = lookbookTrack ? lookbookTrack.parentElement : null;
  const lbPrev = document.getElementById('lbPrev');
  const lbNext = document.getElementById('lbNext');

  if (lookbookWrap) {
    if (lbPrev) lbPrev.addEventListener('click', () => lookbookWrap.scrollBy({ left: -360, behavior: 'smooth' }));
    if (lbNext) lbNext.addEventListener('click', () => lookbookWrap.scrollBy({ left: 360, behavior: 'smooth' }));

    let isDown = false;
    let startX = 0;
    let scrollLeft = 0;
    let moved = false;

    lookbookWrap.addEventListener('pointerdown', (e) => {
      isDown = true;
      moved = false;
      startX = e.pageX;
      scrollLeft = lookbookWrap.scrollLeft;
      lookbookWrap.classList.add('is-dragging');
    });
    window.addEventListener('pointerup', () => {
      isDown = false;
      lookbookWrap.classList.remove('is-dragging');
    });
    lookbookWrap.addEventListener('pointermove', (e) => {
      if (!isDown) return;
      const dx = e.pageX - startX;
      if (Math.abs(dx) > 6) moved = true;
      lookbookWrap.scrollLeft = scrollLeft - dx * 1.2;
    });

    // Lightbox wiring
    const lightbox = document.getElementById('photoLightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxCap = document.getElementById('lightboxCap');
    const lightboxClose = document.getElementById('lightboxClose');

    function closeLightbox() {
      if (lightbox) lightbox.hidden = true;
    }

    lookbookWrap.querySelectorAll('.lb-frame').forEach((card) => {
      card.addEventListener('click', () => {
        if (moved) return;
        if (!lightbox || !lightboxImg) return;
        lightboxImg.src = card.dataset.full || '';
        lightboxImg.alt = card.dataset.cap || '';
        if (lightboxCap) lightboxCap.textContent = card.dataset.cap || '';
        lightbox.hidden = false;
      });
    });

    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    if (lightbox) {
      lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
      });
    }
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeLightbox();
        closeConcierge();
      }
    });
  }

  /* ------------------------------------------------------------------------
     6. SCENE 3: Boutique Editorial Menu — Sticky Arch Preview + Minute Timeline
     ------------------------------------------------------------------------ */
  const menuLedger = document.getElementById('menuLedger');
  const stagePhoto = document.getElementById('stagePhoto');
  const stageDuration = document.getElementById('stageDuration');
  const stageTag = document.getElementById('stageTag');
  const stageTitle = document.getElementById('stageTitle');
  const stagePrice = document.getElementById('stagePrice');
  const stageDesc = document.getElementById('stageDesc');
  const stageTimeline = document.getElementById('stageTimeline');
  const stageWaBtn = document.getElementById('stageWaBtn');
  const stageToGiftBtn = document.getElementById('stageToGiftBtn');

  let activeProgramId = 'lovers';

  function selectProgram(id, animate) {
    const p = PROGRAM_MAP[id];
    if (!p) return;
    activeProgramId = id;

    if (menuLedger) {
      menuLedger.querySelectorAll('.ledger-row').forEach((row) => {
        row.classList.toggle('is-active', row.dataset.pid === id);
      });
    }

    if (stagePhoto) {
      stagePhoto.src = p.photo;
      stagePhoto.alt = `${p.title} в SPA-салоне Твой RAI`;
    }
    if (stageDuration) stageDuration.textContent = p.duration;
    if (stageTag) stageTag.textContent = p.tag;
    if (stageTitle) stageTitle.textContent = p.title;
    if (stagePrice) stagePrice.textContent = p.price;
    if (stageDesc) stageDesc.textContent = p.desc;

    if (stageTimeline) {
      stageTimeline.innerHTML = p.timeline
        .map(([time, text]) => `<div class="mt-item"><b>${time}</b><span>${text}</span></div>`)
        .join('');
    }

    const waText = `Здравствуйте! Хочу записаться в SPA «Твой RAI» (Западный Обход, 39/1к4) на программу ${p.title} (${p.price}, ${p.duration}). Подскажите ближайшие свободные окна?`;
    if (stageWaBtn) {
      stageWaBtn.href = `${WA_BASE}?text=${encodeURIComponent(waText)}`;
    }

    if (animate && window.gsap && !prefersReduced && stagePhoto) {
      window.gsap.fromTo(stagePhoto, { scale: 1.07, opacity: 0.72 }, { scale: 1, opacity: 1, duration: 0.45, ease: 'power2.out' });
    }
  }

  function renderLedger(cat) {
    if (!menuLedger) return;
    const list = cat === 'all' ? PROGRAMS : PROGRAMS.filter((p) => p.cat === cat);
    menuLedger.innerHTML = list.map((p) => `
      <button type="button" class="ledger-row ${p.id === activeProgramId ? 'is-active' : ''}" data-pid="${p.id}">
        <span class="lr-num">${p.num}</span>
        <span class="lr-main">
          <strong>${p.title}</strong>
          <span>${p.short}</span>
        </span>
        <span class="lr-right">
          <strong class="lr-price">${p.price}</strong>
          <span class="lr-dur">${p.duration}</span>
        </span>
      </button>
    `).join('');

    const rows = menuLedger.querySelectorAll('.ledger-row');
    rows.forEach((row) => {
      row.addEventListener('click', () => selectProgram(row.dataset.pid, true));
      row.addEventListener('mouseenter', () => {
        if (window.innerWidth > 1080 && row.dataset.pid !== activeProgramId) {
          selectProgram(row.dataset.pid, true);
        }
      });
    });

    if (list.length && !list.some((p) => p.id === activeProgramId)) {
      selectProgram(list[0].id, false);
    } else {
      selectProgram(activeProgramId, false);
    }
  }

  document.querySelectorAll('.cat-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.cat-pill').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      renderLedger(btn.dataset.cat || 'all');
    });
  });

  if (stageToGiftBtn) {
    stageToGiftBtn.addEventListener('click', () => {
      const p = PROGRAM_MAP[activeProgramId];
      if (!p) return;
      loadIntoGiftEnvelope(p.certLabel, p.price);
      const envSec = document.getElementById('gift-envelope');
      if (envSec) envSec.scrollIntoView({ behavior: 'smooth' });
      showToast(`Программа ${p.title} вложена в подарочный конверт`);
    });
  }

  renderLedger('all');

  /* ------------------------------------------------------------------------
     7. SCENE 4: Amethyst Velvet Mood Mirror & Interactive Water Canvas
     ------------------------------------------------------------------------ */
  const MOOD_ORBS = {
    romance: {
      prog: PROGRAM_MAP.lovers,
      kicker: 'ИДЕАЛЬНО ДЛЯ ПАРЫ · 150 МИН',
      photo: 'assets/jacuzzi-lotus.jpg',
      text: 'Полное уединение под шёлковым шатром: джакузи с лепестками роз и пеной, мягкий свет свечей, игристое, массаж тёплыми маслами и травяной чай вдвоём.',
      rippleRgb: '242, 212, 156'
    },
    royal: {
      prog: PROGRAM_MAP.royal,
      kicker: 'МАКСИМАЛЬНЫЙ РЕЛАКС · 180 МИН',
      photo: 'assets/tent-day.jpg',
      text: 'Три часа без звонков и спешки: ароматный хаммам, нежный кокосовый пилинг, джакузи с пеной при свечах и синхронный массаж в 4 руки.',
      rippleRgb: '234, 188, 128'
    },
    stones: {
      prog: PROGRAM_MAP.stone,
      kicker: 'ГЛУБОКИЙ ПРОГРЕВ · 150 МИН',
      photo: 'assets/lounge-pampas.jpg',
      text: 'Тёплая ванна с розами, гладкие прогретые камни по линиям спины, проработка рук и ног, а в финале — массаж стоп с тайским бальзамом и травяной чай.',
      rippleRgb: '216, 156, 108'
    },
    choco: {
      prog: PROGRAM_MAP.choco,
      kicker: 'СЛАДКИЙ АНТИСТРЕСС · 150 МИН',
      photo: 'assets/tea-ceremony.jpg',
      text: 'Распаривание в хаммаме, ароматный шоколадный скраб и тёплое обёртывание, расслабляющий массаж и турецкий чай со сладостями в коконах макраме.',
      rippleRgb: '222, 140, 168'
    }
  };

  let activeOrbKey = 'romance';
  let burstMirrorWave = () => {};

  const mrPhoto = document.getElementById('mrPhoto');
  const mrKicker = document.getElementById('mrKicker');
  const mrTitle = document.getElementById('mrTitle');
  const mrText = document.getElementById('mrText');
  const mrPrice = document.getElementById('mrPrice');
  const mrWaBtn = document.getElementById('mrWaBtn');
  const mrTgBtn = document.getElementById('mrTgBtn');
  const mirrorRevealCard = document.getElementById('mirrorRevealCard');

  let currentMirrorMsg = '';

  function selectOrb(key, animate) {
    const data = MOOD_ORBS[key];
    if (!data) return;
    activeOrbKey = key;

    document.querySelectorAll('#orbArc .mood-orb').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.orb === key);
    });

    if (mrPhoto) mrPhoto.src = data.photo;
    if (mrKicker) mrKicker.textContent = data.kicker;
    if (mrTitle) mrTitle.textContent = data.prog.title;
    if (mrText) mrText.textContent = data.text;
    if (mrPrice) mrPrice.textContent = data.prog.price;

    currentMirrorMsg = `Здравствуйте! Выбрал(а) на сайте «Твой RAI» ритуал ${data.prog.title} (${data.prog.price}). Подскажите, пожалуйста, свободное время на Западном Обходе, 39/1к4?`;
    if (mrWaBtn) mrWaBtn.href = `${WA_BASE}?text=${encodeURIComponent(currentMirrorMsg)}`;

    burstMirrorWave();
    if (animate && mirrorRevealCard && window.gsap && !prefersReduced) {
      window.gsap.fromTo(mirrorRevealCard, { y: 12, opacity: 0.72 }, { y: 0, opacity: 1, duration: 0.45, ease: 'power2.out' });
    }
  }

  document.querySelectorAll('#orbArc .mood-orb').forEach((btn) => {
    btn.addEventListener('click', () => selectOrb(btn.dataset.orb, true));
  });

  if (mrTgBtn) {
    mrTgBtn.addEventListener('click', () => {
      copyQuietly(currentMirrorMsg);
      showToast('Заявка скопирована — вставьте её в Telegram @spa_rai');
    });
  }

  (function initMirrorWater() {
    const sec = document.getElementById('mood-mirror');
    const canvas = document.getElementById('mirrorWaterCanvas');
    if (!sec || !canvas || prefersReduced) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let vis = true;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const ripples = [];

    function resize() {
      const r = sec.getBoundingClientRect();
      w = Math.max(1, r.width);
      h = Math.max(1, r.height);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function addRipple(x, y, maxR, strong) {
      ripples.push({
        x, y,
        r: strong ? 12 : 6,
        maxR: maxR || (strong ? 250 : 120),
        speed: strong ? 2.2 : 1.5,
        alpha: strong ? 0.5 : 0.3,
        strong: !!strong
      });
      if (ripples.length > 34) ripples.shift();
    }
    burstMirrorWave = () => {
      if (!w || !h) return;
      addRipple(w * 0.5, h * 0.52, Math.min(w, h) * 0.52, true);
    };

    resize();
    window.addEventListener('resize', resize);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver((e) => { vis = e[0].isIntersecting; }, { threshold: 0.02 }).observe(sec);
    }

    let lastPtr = 0;
    sec.addEventListener('pointermove', (e) => {
      const now = performance.now();
      if (now - lastPtr < 85) return;
      lastPtr = now;
      const r = sec.getBoundingClientRect();
      addRipple(e.clientX - r.left, e.clientY - r.top, 115, false);
    });
    sec.addEventListener('pointerdown', (e) => {
      const r = sec.getBoundingClientRect();
      addRipple(e.clientX - r.left, e.clientY - r.top, 230, true);
    });

    let lastAmb = 0;
    function tick(now) {
      if (vis) {
        ctx.clearRect(0, 0, w, h);
        const rgb = (MOOD_ORBS[activeOrbKey] && MOOD_ORBS[activeOrbKey].rippleRgb) || '242, 212, 156';
        if (now - lastAmb > 2200) {
          lastAmb = now;
          addRipple(w * (0.15 + Math.random() * 0.7), h * (0.2 + Math.random() * 0.6), 150, false);
        }
        for (let i = ripples.length - 1; i >= 0; i--) {
          const rp = ripples[i];
          rp.r += rp.speed;
          const p = rp.r / rp.maxR;
          if (p >= 1) { ripples.splice(i, 1); continue; }
          const a = rp.alpha * (1 - p) * (1 - p);
          ctx.strokeStyle = `rgba(${rgb}, ${a.toFixed(3)})`;
          ctx.lineWidth = rp.strong ? 1.7 : 1.1;
          ctx.beginPath();
          ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
          ctx.stroke();
        }
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  })();

  selectOrb('romance', false);

  /* ------------------------------------------------------------------------
     8. SCENE 5: Tactile Wax-Sealed Envelope & Live Sliding Certificate
     ------------------------------------------------------------------------ */
  const envelopeAssembly = document.getElementById('envelopeAssembly');
  const waxSealBtn = document.getElementById('waxSealBtn');
  const waxSealHint = document.getElementById('waxSealHint');
  const giftCardEl = document.getElementById('giftCardEl');
  const gcRecOut = document.getElementById('gcRecOut');
  const gcWishOut = document.getElementById('gcWishOut');
  const gcProgOut = document.getElementById('gcProgOut');
  const gcPriceOut = document.getElementById('gcPriceOut');
  const gcNameIn = document.getElementById('gcNameIn');
  const gcWishIn = document.getElementById('gcWishIn');
  const gcWaBtn = document.getElementById('gcWaBtn');
  const gcTgBtn = document.getElementById('gcTgBtn');

  const giftState = {
    rec: 'Для самой любимой',
    wish: 'Пусть в этом вечере останутся только тепло, свечи и полное спокойствие',
    prog: '«Королевский СПА» · 3 часа',
    price: '7 000 ₽',
    paperLabel: 'Сливочный мрамор'
  };

  let currentGiftMsg = '';

  function openEnvelope() {
    if (!envelopeAssembly) return;
    envelopeAssembly.classList.add('is-open');
    if (waxSealHint) waxSealHint.textContent = 'открыт';
  }

  function syncGiftCard() {
    if (gcRecOut) gcRecOut.textContent = giftState.rec || 'Для особенного человека';
    if (gcWishOut) gcWishOut.textContent = giftState.wish || 'Тепла, свечей и полного спокойствия в «Твой RAI»';
    if (gcProgOut) gcProgOut.textContent = giftState.prog;
    if (gcPriceOut) gcPriceOut.textContent = giftState.price;

    currentGiftMsg =
      `Здравствуйте! Хочу оформить подарочный сертификат в SPA «Твой RAI»:\n` +
      `• Получатель: ${giftState.rec}\n` +
      `• Программа / номинал: ${giftState.prog} (${giftState.price})\n` +
      `• Бумага открытки: ${giftState.paperLabel}\n` +
      `• Пожелание: «${giftState.wish}»\n` +
      `Нужен электронный или в красивом конверте на Западном Обходе, 39/1к4.`;

    if (gcWaBtn) gcWaBtn.href = `${WA_BASE}?text=${encodeURIComponent(currentGiftMsg)}`;
  }

  function loadIntoGiftEnvelope(progLabel, priceStr) {
    giftState.prog = progLabel;
    giftState.price = priceStr;
    document.querySelectorAll('#gcNominals .ef-nom').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.prog === progLabel && b.dataset.price === priceStr);
    });
    openEnvelope();
    syncGiftCard();
  }

  if (waxSealBtn && envelopeAssembly) {
    waxSealBtn.addEventListener('click', () => {
      const nowOpen = envelopeAssembly.classList.toggle('is-open');
      if (waxSealHint) waxSealHint.textContent = nowOpen ? 'открыт' : 'открыть';
    });
  }

  if (gcNameIn) {
    gcNameIn.addEventListener('input', () => {
      giftState.rec = gcNameIn.value.trim();
      document.querySelectorAll('.ef-chip').forEach((c) => c.classList.toggle('is-active', c.dataset.rec === giftState.rec));
      openEnvelope();
      syncGiftCard();
    });
  }
  if (gcWishIn) {
    gcWishIn.addEventListener('input', () => {
      giftState.wish = gcWishIn.value.trim();
      openEnvelope();
      syncGiftCard();
    });
  }
  document.querySelectorAll('.ef-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.ef-chip').forEach((c) => c.classList.remove('is-active'));
      chip.classList.add('is-active');
      giftState.rec = chip.dataset.rec || '';
      if (gcNameIn) gcNameIn.value = giftState.rec;
      openEnvelope();
      syncGiftCard();
    });
  });
  document.querySelectorAll('#gcNominals .ef-nom').forEach((btn) => {
    btn.addEventListener('click', () => loadIntoGiftEnvelope(btn.dataset.prog, btn.dataset.price));
  });
  document.querySelectorAll('.sw-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.sw-btn').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      giftState.paperLabel = btn.textContent.trim();
      if (giftCardEl) {
        giftCardEl.classList.remove('paper-travertine', 'paper-amethyst', 'paper-orchid');
        giftCardEl.classList.add(btn.dataset.paper);
      }
      openEnvelope();
      syncGiftCard();
    });
  });
  if (gcTgBtn) {
    gcTgBtn.addEventListener('click', () => {
      copyQuietly(currentGiftMsg);
      showToast('Текст сертификата скопирован — просто вставьте в @spa_rai');
    });
  }
  syncGiftCard();

  /* ------------------------------------------------------------------------
     9. SCENE 6: Verified 4.9 ★ Yandex Quotes Carousel + Collapsible Yandex Map
     ------------------------------------------------------------------------ */
  const QUOTES = [
    {
      text: '«Ходили с мужем на спа для двоих: джакузи, хаммам, массаж маслами. Вышли как из другой реальности, суета осталась за дверью. Спасибо за вечер, который перезагрузил нас обоих.»',
      name: 'Татьяна Васильева',
      meta: '13 декабря · ★★★★★ · Яндекс Карты'
    },
    {
      text: '«Просто отличное место. Сразу после посещения купили сертификат на подарок друзьям, чтобы и они поняли, какой это РАЙ!»',
      name: 'Likol22',
      meta: '19 декабря · ★★★★★ · Яндекс Карты'
    },
    {
      text: '«Посещаю данное спа уже второй раз. Атмосфера уюта, приглушённый свет, мягкая музыка — всё для полного релакса. Массаж великолепный, после предлагают пройти в лаундж-зону и выпить чай.»',
      name: 'Анастасия К.',
      meta: '1 февраля · ★★★★★ · Яндекс Карты'
    },
    {
      text: '«Джакузи, свечи, приятная музыка. Добрые, заботливые руки прекрасной девушки зарядили меня энергией, позитивом и подарили лёгкость!»',
      name: 'Оля',
      meta: '16 ноября · ★★★★★ · Яндекс Карты'
    }
  ];

  let quoteIdx = 0;
  const fqText = document.getElementById('fqText');
  const fqName = document.getElementById('fqName');
  const fqMeta = document.getElementById('fqMeta');
  const quoteCounter = document.getElementById('quoteCounter');
  const quotePrev = document.getElementById('quotePrev');
  const quoteNext = document.getElementById('quoteNext');
  const featuredQuote = document.getElementById('featuredQuote');

  function renderQuote(animate) {
    const q = QUOTES[quoteIdx];
    if (fqText) fqText.textContent = q.text;
    if (fqName) fqName.textContent = q.name;
    if (fqMeta) fqMeta.textContent = q.meta;
    if (quoteCounter) quoteCounter.textContent = `0${quoteIdx + 1} / 0${QUOTES.length}`;
    if (animate && featuredQuote && window.gsap && !prefersReduced) {
      window.gsap.fromTo(featuredQuote, { y: 10, opacity: 0.4 }, { y: 0, opacity: 1, duration: 0.4, ease: 'power2.out' });
    }
  }
  if (quotePrev) quotePrev.addEventListener('click', () => { quoteIdx = (quoteIdx - 1 + QUOTES.length) % QUOTES.length; renderQuote(true); });
  if (quoteNext) quoteNext.addEventListener('click', () => { quoteIdx = (quoteIdx + 1) % QUOTES.length; renderQuote(true); });

  const toggleMapBtn = document.getElementById('toggleMapBtn');
  const mapRevealBox = document.getElementById('mapRevealBox');
  const liveYandexMap = document.getElementById('liveYandexMap');

  if (toggleMapBtn && mapRevealBox && liveYandexMap) {
    toggleMapBtn.addEventListener('click', () => {
      const willShow = mapRevealBox.hidden;
      if (willShow && !liveYandexMap.src && liveYandexMap.dataset.src) {
        liveYandexMap.src = liveYandexMap.dataset.src;
      }
      mapRevealBox.hidden = !willShow;
      toggleMapBtn.textContent = willShow ? 'Скрыть Яндекс Карту' : 'Показать на Яндекс Карте';
    });
  }

  /* ------------------------------------------------------------------------
     10. Slide-Out Luxury SPA Concierge Drawer (@spa_rai)
     ------------------------------------------------------------------------ */
  const drawer = document.getElementById('conciergeDrawer');
  const backdrop = document.getElementById('drawerBackdrop');
  const closeConciergeBtn = document.getElementById('closeConciergeBtn');
  const conciergeFeed = document.getElementById('conciergeFeed');
  const conciergePrompts = document.getElementById('conciergePrompts');

  function openConcierge() {
    if (!drawer || !backdrop) return;
    backdrop.hidden = false;
    drawer.hidden = false;
    if (window.gsap && !prefersReduced) {
      window.gsap.fromTo(drawer, { x: 46, opacity: 0 }, { x: 0, opacity: 1, duration: 0.36, ease: 'power3.out' });
    }
  }
  function closeConcierge() {
    if (!drawer || !backdrop) return;
    drawer.hidden = true;
    backdrop.hidden = true;
  }

  ['openConciergeTop', 'openConciergeDock', 'openConciergeFoot'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('click', openConcierge);
  });
  if (closeConciergeBtn) closeConciergeBtn.addEventListener('click', closeConcierge);
  if (backdrop) backdrop.addEventListener('click', closeConcierge);

  const CONCIERGE_REPLIES = {
    pair: {
      q: 'Свидание «Влюблённые в СПА»',
      a: '🌹 «Влюблённые в СПА» (150 мин · 10 000 ₽) — наш любимый вечер для пары под шёлковым шатром:\n• Джакузи с лепестками роз и пеной при свечах\n• Бокал игристого и уединение\n• Релаксирующий массаж тёплыми маслами + турецкий чай в коконах макраме.\n\nСвободные окна: сегодня 18:00, завтра 14:30 и 19:00. Забронировать?'
    },
    royal: {
      q: '«Королевский СПА» 3 часа',
      a: '👑 «Королевский СПА» (180 мин · 7 000 ₽):\nАрома-хаммам → кокосовый пилинг → джакузи с пеной при свечах → синхронный массаж в 4 руки → питание кремом и чайная церемония.\nХаммам прогреваем заранее к вашему визиту!'
    },
    cert: {
      q: 'Подарочный сертификат',
      a: '🎁 Оформляем именные сертификаты за 5 минут:\n• Электронный (пришлём сразу в WhatsApp / Telegram)\n• Или бумажный в дизайнерском конверте на ул. Западный Обход, 39/1к4.\nПопулярные: депозит 5 000 ₽, «Сила Камня» 5 500 ₽, «Королевский СПА» 7 000 ₽, «Влюблённые в СПА» 10 000 ₽.'
    },
    hours: {
      q: 'График и свободные окна',
      a: '🕒 Работаем ежедневно с 12:00 до 21:00 без перерыва и выходных (строго по предварительной записи).\nАдрес: Краснодар, мкр. Южане, ул. Западный Обход, 39/1к4 (1 этаж).\nНапишите в @spa_rai — закрепим удобное время за 2 минуты!'
    }
  };

  let conciergeBusy = false;
  function timeNow() {
    const d = new Date();
    return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  }
  function pushMsg(text, isUser) {
    if (!conciergeFeed) return;
    const div = document.createElement('div');
    div.className = `cd-msg ${isUser ? 'is-user' : 'is-bot'}`;
    div.innerHTML = `${text.replace(/\n/g, '<br>')}<em>${timeNow()}</em>`;
    conciergeFeed.appendChild(div);
    conciergeFeed.scrollTop = conciergeFeed.scrollHeight;
  }

  if (conciergePrompts && conciergeFeed) {
    conciergePrompts.querySelectorAll('.cd-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (conciergeBusy) return;
        const item = CONCIERGE_REPLIES[btn.dataset.ask];
        if (!item) return;
        conciergeBusy = true;
        pushMsg(item.q, true);

        const typing = document.createElement('div');
        typing.className = 'cd-msg is-bot cd-typing';
        typing.innerHTML = '<span></span><span></span><span></span>';
        conciergeFeed.appendChild(typing);
        conciergeFeed.scrollTop = conciergeFeed.scrollHeight;

        setTimeout(() => {
          typing.remove();
          pushMsg(item.a, false);
          conciergeBusy = false;
        }, 580);
      });
    });
  }

  /* ------------------------------------------------------------------------
     11. GSAP 3.12 + ScrollTrigger Editorial Motion
     ------------------------------------------------------------------------ */
  function initGsap() {
    if (prefersReduced || !window.gsap) return;
    const gsap = window.gsap;
    if (window.ScrollTrigger) gsap.registerPlugin(window.ScrollTrigger);

    gsap.from('.js-hero', {
      y: 26,
      opacity: 0,
      duration: 0.9,
      stagger: 0.1,
      delay: 0.85,
      ease: 'power3.out',
      clearProps: 'transform,opacity'
    });

    if (window.ScrollTrigger) {
      document.querySelectorAll('.js-reveal').forEach((el) => {
        gsap.from(el, {
          y: 32,
          opacity: 0,
          duration: 0.82,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: el, start: 'top 86%', once: true }
        });
      });

      gsap.from('.lb-frame', {
        y: 28,
        opacity: 0,
        duration: 0.72,
        stagger: 0.07,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: '#lookbook', start: 'top 80%', once: true }
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGsap);
  } else {
    initGsap();
  }
})();
