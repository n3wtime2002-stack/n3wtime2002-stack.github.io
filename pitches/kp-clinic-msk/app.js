/* ==========================================================================
   KP CLINIC · MOSCOW — INTERACTIVE ENGINE
   ========================================================================== */
(() => {
  'use strict';

  const TG_HANDLE = 'dr_KarinaPogosova';
  const WA_LINK = 'https://wa.me/message/MBPEMNWD3IS7I1';

  /* ==================== 1. FRAMELESS INTRO ==================== */
  const intro = document.getElementById('kpIntro');
  const introBar = document.getElementById('kpIntroProgress');
  if (intro) {
    requestAnimationFrame(() => {
      if (introBar) introBar.style.width = '100%';
    });
    setTimeout(() => {
      intro.classList.add('is-opening');
    }, 620);
    setTimeout(() => {
      intro.classList.add('is-done');
    }, 1620);
  }

  /* ==================== 2. HEADER SCROLL & TOAST ==================== */
  const header = document.getElementById('kpHeader');
  const toastEl = document.getElementById('kpToast');
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-show'), 3200);
  }

  const fabEl = document.getElementById('openConciergeFab');
  function onScrollUpdate() {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 32);
    if (fabEl) fabEl.classList.toggle('is-visible', window.scrollY > 420);
  }
  window.addEventListener('scroll', onScrollUpdate, { passive: true });
  onScrollUpdate();

  /* ==================== 3. CUSTOM ATELIER CURSOR ==================== */
  const cursor = document.getElementById('kpCursor');
  const cursorLabel = document.getElementById('kpCursorLabel');
  const isFinePointer = window.matchMedia('(pointer: fine) and (min-width: 1024px)').matches;

  if (cursor && isFinePointer) {
    const dot = cursor.querySelector('.kp-cursor-dot');
    const ring = cursor.querySelector('.kp-cursor-ring');
    let mx = -100, my = -100, rx = -100, ry = -100;

    document.addEventListener('mousemove', (e) => {
      mx = e.clientX;
      my = e.clientY;
      cursor.classList.add('is-visible');
      dot.style.left = mx + 'px';
      dot.style.top = my + 'px';
      if (cursorLabel) {
        cursorLabel.style.left = mx + 'px';
        cursorLabel.style.top = my + 'px';
      }

      const hideZone = e.target.closest('.kp-fab, .kp-drawer, iframe, input, textarea, select');
      cursor.classList.toggle('is-hidden', Boolean(hideZone));

      const interactive = e.target.closest('a, button, .kp-apoth-card, .kp-look-item, .kp-ba-stage, .kp-portrait-frame');
      cursor.classList.toggle('is-hover', Boolean(interactive));

      const customTarget = e.target.closest('[data-cursor]');
      if (customTarget && !hideZone) {
        cursorLabel.textContent = customTarget.getAttribute('data-cursor') || '';
        cursor.classList.add('has-label');
      } else {
        cursor.classList.remove('has-label');
      }
    }, { passive: true });

    document.addEventListener('mouseleave', () => cursor.classList.remove('is-visible'));

    (function tickCursor() {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      ring.style.left = rx + 'px';
      ring.style.top = ry + 'px';
      requestAnimationFrame(tickCursor);
    })();
  }

  /* ==================== 4. HERO SILK WAVE CANVAS ==================== */
  const silkCanvas = document.getElementById('silkCanvas');
  if (silkCanvas) {
    const sctx = silkCanvas.getContext('2d');
    let sw = 0, sh = 0, st = 0, smx = 0.5, smy = 0.5;

    function resizeSilk() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      sw = silkCanvas.offsetWidth;
      sh = silkCanvas.offsetHeight;
      silkCanvas.width = Math.max(1, Math.floor(sw * dpr));
      silkCanvas.height = Math.max(1, Math.floor(sh * dpr));
      sctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resizeSilk();
    window.addEventListener('resize', resizeSilk);
    document.addEventListener('mousemove', (e) => {
      smx = e.clientX / Math.max(1, window.innerWidth);
      smy = e.clientY / Math.max(1, window.innerHeight);
    }, { passive: true });

    (function drawSilk() {
      st += 0.008;
      sctx.clearRect(0, 0, sw, sh);
      for (let i = 0; i < 6; i++) {
        sctx.beginPath();
        const baseY = sh * (0.2 + i * 0.13) + (smy - 0.5) * 18 * (i % 2 ? 1 : -1);
        for (let x = 0; x <= sw; x += 28) {
          const wave =
            Math.sin(x * 0.0032 + st + i * 0.85) * 28 +
            Math.cos(x * 0.0018 - st * 0.7 + smx * 2) * 18;
          const y = baseY + wave;
          if (x === 0) sctx.moveTo(x, y);
          else sctx.lineTo(x, y);
        }
        sctx.strokeStyle = i === 2
          ? 'rgba(184, 29, 42, 0.08)'
          : `rgba(166, 124, 55, ${0.06 + i * 0.015})`;
        sctx.lineWidth = i === 2 ? 1.2 : 1;
        sctx.stroke();
      }
      requestAnimationFrame(drawSilk);
    })();
  }

  /* ==================== 5. HERO 3-FRAME PORTRAIT SWITCHER ==================== */
  const heroSlides = Array.from(document.querySelectorAll('.kp-hero-slide'));
  const switchBtns = Array.from(document.querySelectorAll('.kp-switch-btn'));
  const heroTitleEl = document.getElementById('heroSlideTitle');
  const heroSubEl = document.getElementById('heroSlideSub');
  const portraitFrame = document.querySelector('.kp-portrait-frame');

  const slideMeta = [
    { title: 'Карина Михайловна Погосова', sub: 'Основатель KP Clinic · Врач-косметолог' },
    { title: 'Эстетика губ & Stylage', sub: 'Анатомичная коррекция с естественным контуром' },
    { title: 'Ювелирная техника', sub: 'Комфорт, стерильность и деликатный результат' }
  ];

  let currentSlide = 0;
  let slideInterval = null;

  function setHeroSlide(idx) {
    currentSlide = (idx + heroSlides.length) % heroSlides.length;
    heroSlides.forEach((img, i) => img.classList.toggle('is-active', i === currentSlide));
    switchBtns.forEach((btn, i) => {
      const act = i === currentSlide;
      btn.classList.toggle('is-active', act);
      btn.setAttribute('aria-selected', String(act));
    });
    if (heroTitleEl) heroTitleEl.textContent = slideMeta[currentSlide].title;
    if (heroSubEl) heroSubEl.textContent = slideMeta[currentSlide].sub;
  }

  switchBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      clearInterval(slideInterval);
      setHeroSlide(Number(btn.dataset.target || 0));
    });
  });

  if (portraitFrame) {
    portraitFrame.addEventListener('click', () => {
      clearInterval(slideInterval);
      setHeroSlide(currentSlide + 1);
    });
  }

  slideInterval = setInterval(() => setHeroSlide(currentSlide + 1), 6200);

  /* ==================== 6. BEFORE / AFTER LIP CURTAIN SLIDER ==================== */
  const baStage = document.getElementById('baStage');
  const baBeforeClip = document.getElementById('baBeforeClip');
  const baDivider = document.getElementById('baDivider');
  const baKnob = document.getElementById('baKnob');
  const presetBtns = Array.from(document.querySelectorAll('.kp-preset-btn'));
  let baPos = 50;
  let draggingBA = false;

  function setBAPos(pct) {
    baPos = Math.max(4, Math.min(96, pct));
    if (baBeforeClip) baBeforeClip.style.clipPath = `inset(0 ${100 - baPos}% 0 0)`;
    if (baDivider) baDivider.style.left = `${baPos}%`;
    if (baKnob) baKnob.setAttribute('aria-valuenow', String(Math.round(baPos)));
    presetBtns.forEach((b) => {
      const target = Number(b.dataset.pos);
      b.classList.toggle('is-active', Math.abs(target - baPos) < 12);
    });
  }

  function updateBAFromClientX(clientX) {
    if (!baStage) return;
    const rect = baStage.getBoundingClientRect();
    const pct = ((clientX - rect.left) / Math.max(1, rect.width)) * 100;
    setBAPos(pct);
  }

  if (baStage) {
    baStage.addEventListener('pointerdown', (e) => {
      draggingBA = true;
      baStage.setPointerCapture(e.pointerId);
      updateBAFromClientX(e.clientX);
    });
    baStage.addEventListener('pointermove', (e) => {
      if (!draggingBA) return;
      updateBAFromClientX(e.clientX);
    });
    baStage.addEventListener('pointerup', () => { draggingBA = false; });
    baStage.addEventListener('pointercancel', () => { draggingBA = false; });
  }

  if (baKnob) {
    baKnob.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') setBAPos(baPos - 6);
      if (e.key === 'ArrowRight') setBAPos(baPos + 6);
    });
  }

  presetBtns.forEach((btn) => {
    btn.addEventListener('click', () => setBAPos(Number(btn.dataset.pos || 50)));
  });
  setBAPos(50);

  /* ==================== 7. 3D DERMAL DEPTH & ENERGY PHYSICS LAB ==================== */
  const TECH_DATA = {
    smas: {
      badge: 'Ультразвуковой лифтинг без операции',
      title: 'SMAS-лифтинг лица и подбородка',
      desc: 'Сфокусированный ультразвук проникает на глубину 4.5 мм до мышечно-апоневротического каркаса, создаёт микроточки термокоагуляции и запускает мощную подтяжку овала лица без разрезов и реабилитации.',
      target: 'SMAS-фасция (4.5 мм)',
      recovery: '0 дней — сразу в ритм',
      effect: '2–3 месяца · до 1.5 лет',
      price: 'от 25 000 ₽',
      telemetry: 'Глубина фокуса: 4.5 мм · Лифтинг овала',
      indications: [
        'Чёткий овал лица и подтяжка нижней трети',
        'Уменьшение второго подбородка и брылей',
        'Лифтинг линии бровей и верхнего века'
      ],
      serviceId: 'smas-face'
    },
    rf: {
      badge: 'Фракционное обновление коллагена',
      title: 'Микроигольчатый RF-лифтинг',
      desc: 'Позолоченные микроиглы доставляют радиочастотный импульс точно на глубину 2.5 мм в сетчатый слой дермы, мгновенно уплотняя кожу, сужая поры и сглаживая следы постакне.',
      target: 'Сетчатая дерма (2.5 мм)',
      recovery: '1–2 дня лёгкое покраснение',
      effect: 'Курс 2–3 визита · уплотнение до 1 года',
      price: 'от 18 000 ₽',
      telemetry: 'Глубина игл: 2.5 мм · Неоколлагенез RF',
      indications: [
        'Уплотнение кожи лица, шеи и зоны вокруг глаз',
        'Выравнивание рельефа, рубцов постакне и пор',
        'Выраженный лифтинг без изменения черт лица'
      ],
      serviceId: 'rf-needle'
    },
    lumecca: {
      badge: 'Импульсный свет высокой плотности',
      title: 'Фотоомоложение Lumecca IPL',
      desc: 'Высокоинтенсивная световая вспышка диапазона 515 нм избирательно разрушает пигментные пятна и расширенные сосуды уже за 1–2 сеанса, возвращая коже ровный «фарфоровый» тон.',
      target: 'Эпидермис и сосуды (515 нм)',
      recovery: '0–1 день · без отрыва от дел',
      effect: 'Заметное осветление через 7–10 дней',
      price: 'от 12 000 ₽',
      telemetry: 'Спектр: 515 нм · Пигмент и сосуды',
      indications: [
        'Удаление пигментации, веснушек и следов солнца',
        'Устранение купероза, покраснений и сосудистых звёздочек',
        'Сияние, свежесть и ровный тон кожи лица'
      ],
      serviceId: 'lumecca-ipl'
    },
    biorev: {
      badge: 'Клеточный гидрорезерв и коллаген',
      title: 'Биоревитализация Neauvia & Collost',
      desc: 'Микроинъекции чистой гиалуроновой кислоты с гидроксиапатитом кальция (Neauvia) или нативного коллагена (Collost Micro) насыщают дерму влагой на глубине 1.5 мм и запускают собственный синтез коллагена.',
      target: 'Поверхностная дерма (1.5 мм)',
      recovery: '1–2 дня (микропапулы быстро уходят)',
      effect: 'Сияние с 3-го дня · курс 2–4 сеанса',
      price: 'от 21 000 ₽',
      telemetry: 'Глубина: 1.5 мм · Матрица гидратации',
      indications: [
        'Глубокое увлажнение обезвоженной и тусклой кожи',
        'Уменьшение мелкой сетки морщин вокруг глаз',
        'Подготовка к отпуску и восстановление после солнца'
      ],
      serviceId: 'biorev-neauvia'
    },
    botox: {
      badge: 'Живая мимика без заломов',
      title: 'Ботулинотерапия Full Face',
      desc: 'Точечная микродозировка расслабляет гиперактивные мышцы лба, межбровья, уголков глаз и нижней трети, разглаживая морщины при сохранении вашей естественной, живой мимики.',
      target: 'Мимические мышцы · Full Face',
      recovery: '0 дней — без следов',
      effect: 'Пик через 14 дней · держится 4–6 мес.',
      price: '22 000 ₽ (Full Face)',
      telemetry: 'Режим: Full Face · 400 ₽ / ед.',
      indications: [
        'Разглаживание лба, межбровья и «гусиных лапок»',
        'Расслабление жевательных мышц и лифтинг овала',
        'Деликатная терапия гипергидроза (потливости)'
      ],
      serviceId: 'botox-fullface'
    }
  };

  let activeTech = 'smas';
  const techTabs = Array.from(document.querySelectorAll('.kp-tech-tab'));
  const labBadge = document.getElementById('labBadge');
  const labTitle = document.getElementById('labTitle');
  const labDesc = document.getElementById('labDesc');
  const labTarget = document.getElementById('labTarget');
  const labRecovery = document.getElementById('labRecovery');
  const labEffect = document.getElementById('labEffect');
  const labPrice = document.getElementById('labPrice');
  const labIndications = document.getElementById('labIndications');
  const labTelemetry = document.getElementById('labTelemetry');
  const labAddBtn = document.getElementById('labAddToPlan');
  const pulseBtn = document.getElementById('triggerPulseBtn');

  const dermalCanvas = document.getElementById('dermalCanvas');
  const dermalStage = document.getElementById('dermalStage');
  let dctx = dermalCanvas ? dermalCanvas.getContext('2d') : null;
  let dw = 0, dh = 0, dt = 0;
  let pulses = [];
  let spots = [];

  function initSpots() {
    spots = [];
    for (let i = 0; i < 16; i++) {
      spots.push({
        x: 0.14 + Math.random() * 0.76,
        y: 0.19 + Math.random() * 0.11,
        r: 4 + Math.random() * 6,
        alpha: 0.72
      });
    }
  }
  initSpots();

  function resizeDermal() {
    if (!dermalCanvas || !dermalStage || !dctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    dw = dermalStage.clientWidth;
    dh = dermalStage.clientHeight;
    dermalCanvas.width = Math.max(1, Math.floor(dw * dpr));
    dermalCanvas.height = Math.max(1, Math.floor(dh * dpr));
    dctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function firePulse(normX) {
    const cx = typeof normX === 'number' ? normX : (0.28 + Math.random() * 0.48);
    pulses.push({ x: cx, age: 0, mode: activeTech });
    if (activeTech === 'lumecca') {
      spots.forEach((s) => { s.alpha = Math.max(0.08, s.alpha - 0.34); });
    }
  }

  function renderTechDossier(key) {
    activeTech = key;
    const d = TECH_DATA[key];
    if (!d) return;
    techTabs.forEach((tab) => {
      const act = tab.dataset.tech === key;
      tab.classList.toggle('is-active', act);
      tab.setAttribute('aria-selected', String(act));
    });
    if (labBadge) labBadge.textContent = d.badge;
    if (labTitle) labTitle.textContent = d.title;
    if (labDesc) labDesc.textContent = d.desc;
    if (labTarget) labTarget.textContent = d.target;
    if (labRecovery) labRecovery.textContent = d.recovery;
    if (labEffect) labEffect.textContent = d.effect;
    if (labPrice) labPrice.textContent = d.price;
    if (labTelemetry) labTelemetry.textContent = d.telemetry;
    if (labIndications) {
      labIndications.innerHTML = d.indications.map((li) => `<li>${li}</li>`).join('');
    }
    if (key === 'lumecca') initSpots();
    firePulse(0.54);
  }

  techTabs.forEach((tab) => {
    tab.addEventListener('click', () => renderTechDossier(tab.dataset.tech));
  });

  if (pulseBtn) {
    pulseBtn.addEventListener('click', () => firePulse());
  }

  if (dermalCanvas) {
    resizeDermal();
    window.addEventListener('resize', resizeDermal);
    dermalCanvas.addEventListener('click', (e) => {
      const rect = dermalCanvas.getBoundingClientRect();
      firePulse((e.clientX - rect.left) / Math.max(1, rect.width));
    });

    // Subtle periodic ambient clinical pulse
    setInterval(() => {
      if (pulses.length < 3) firePulse(0.32 + Math.random() * 0.46);
    }, 2800);

    (function drawDermal() {
      dt += 0.018;
      if (!dctx || !dw || !dh) {
        requestAnimationFrame(drawDermal);
        return;
      }

      dctx.clearRect(0, 0, dw, dh);

      // Architectural subtle clinical grid
      dctx.strokeStyle = 'rgba(200, 160, 84, 0.05)';
      dctx.lineWidth = 1;
      for (let gx = 40; gx < dw; gx += 48) {
        dctx.beginPath();
        dctx.moveTo(gx, 0);
        dctx.lineTo(gx, dh);
        dctx.stroke();
      }
      for (let gy = 40; gy < dh; gy += 48) {
        dctx.beginPath();
        dctx.moveTo(0, gy);
        dctx.lineTo(dw, gy);
        dctx.stroke();
      }

      // Compute 3 translucent dermal tissue bands
      const epiY = dh * 0.24;
      const dermaY = dh * 0.50;
      const smasY = dh * 0.74;

      // Active lift factor when SMAS/Botox pulse runs
      let liftOffset = 0;
      pulses.forEach((p) => {
        if (p.mode === 'smas') liftOffset += Math.sin(Math.min(1, p.age) * Math.PI) * 14;
      });

      function drawLayerBand(baseY, amp, colorStroke, colorFill, phaseShift, damp) {
        dctx.beginPath();
        for (let x = 0; x <= dw; x += 12) {
          const wave = Math.sin(x * 0.012 + dt * (damp ? 0.45 : 1.1) + phaseShift) * (damp ? amp * 0.35 : amp)
            + Math.cos(x * 0.006 - dt * 0.6) * (amp * 0.55);
          const y = baseY - liftOffset * (baseY > dh * 0.6 ? 0.8 : 0.35) + wave;
          if (x === 0) dctx.moveTo(x, y);
          else dctx.lineTo(x, y);
        }
        dctx.strokeStyle = colorStroke;
        dctx.lineWidth = 1.6;
        dctx.stroke();

        dctx.lineTo(dw, dh);
        dctx.lineTo(0, dh);
        dctx.closePath();
        dctx.fillStyle = colorFill;
        dctx.fill();
      }

      const botoxSmooth = activeTech === 'botox';
      drawLayerBand(epiY, 7, 'rgba(246, 242, 236, 0.52)', 'rgba(246, 242, 236, 0.035)', 0, botoxSmooth);
      drawLayerBand(dermaY, 10, 'rgba(200, 160, 84, 0.55)', 'rgba(200, 160, 84, 0.045)', 1.5, botoxSmooth);
      drawLayerBand(smasY, 12, 'rgba(184, 29, 42, 0.62)', 'rgba(184, 29, 42, 0.055)', 3.1, false);

      // Mode-specific living ambient structures
      if (activeTech === 'lumecca') {
        spots.forEach((s) => {
          s.alpha = Math.min(0.75, s.alpha + 0.0012);
          dctx.beginPath();
          dctx.arc(s.x * dw, s.y * dh, s.r, 0, Math.PI * 2);
          dctx.fillStyle = `rgba(184, 96, 62, ${s.alpha})`;
          dctx.fill();
        });
      }

      if (activeTech === 'rf') {
        // Collagen lattice weave inside dermis
        dctx.strokeStyle = 'rgba(200, 160, 84, 0.14)';
        dctx.lineWidth = 1;
        for (let x = dw * 0.18; x < dw * 0.88; x += 38) {
          dctx.beginPath();
          dctx.moveTo(x, dermaY - 26);
          dctx.lineTo(x + 26, dermaY + 34);
          dctx.moveTo(x + 26, dermaY - 26);
          dctx.lineTo(x, dermaY + 34);
          dctx.stroke();
        }
      }

      if (activeTech === 'botox') {
        // Delicate anatomical relaxation arcs
        for (let i = 0; i < 5; i++) {
          const bx = dw * (0.24 + i * 0.14);
          const by = dermaY - 12 + Math.sin(dt + i) * 6;
          dctx.beginPath();
          dctx.arc(bx, by, 14 + Math.sin(dt * 1.6 + i) * 3, 0, Math.PI * 2);
          dctx.strokeStyle = 'rgba(246, 242, 236, 0.24)';
          dctx.lineWidth = 1;
          dctx.stroke();
        }
      }

      // Render active clinical pulses
      for (let i = pulses.length - 1; i >= 0; i--) {
        const p = pulses[i];
        p.age += 0.014;
        if (p.age >= 1) {
          pulses.splice(i, 1);
          continue;
        }
        const px = p.x * dw;
        const fade = Math.sin(p.age * Math.PI);

        if (p.mode === 'smas') {
          // Converging acoustic ultrasound cone focusing at 4.5 mm SMAS
          const fy = smasY - liftOffset * 0.6;
          dctx.beginPath();
          dctx.moveTo(px - 68, epiY - 36);
          dctx.lineTo(px, fy);
          dctx.lineTo(px + 68, epiY - 36);
          const grad = dctx.createLinearGradient(px, epiY - 36, px, fy);
          grad.addColorStop(0, 'rgba(200, 160, 84, 0)');
          grad.addColorStop(1, `rgba(200, 160, 84, ${0.42 * fade})`);
          dctx.fillStyle = grad;
          dctx.fill();

          // Focal thermal coagulation point
          const r = 6 + p.age * 38;
          dctx.beginPath();
          dctx.arc(px, fy, r, 0, Math.PI * 2);
          dctx.strokeStyle = `rgba(229, 194, 122, ${0.85 * fade})`;
          dctx.lineWidth = 1.6;
          dctx.stroke();

          dctx.beginPath();
          dctx.arc(px, fy, 5, 0, Math.PI * 2);
          dctx.fillStyle = `rgba(255, 244, 214, ${fade})`;
          dctx.fill();
        } else if (p.mode === 'rf') {
          // 5 Golden micro-needles descending to dermis + RF glow
          const depth = Math.min(1, p.age * 2.2) * (dermaY - epiY + 26);
          for (let n = -2; n <= 2; n++) {
            const nx = px + n * 22;
            dctx.beginPath();
            dctx.moveTo(nx, epiY - 34);
            dctx.lineTo(nx, epiY - 10 + depth);
            dctx.strokeStyle = `rgba(229, 194, 122, ${0.85 * fade})`;
            dctx.lineWidth = 1.4;
            dctx.stroke();

            if (p.age > 0.22) {
              const glowR = 8 + (p.age - 0.22) * 32;
              const rg = dctx.createRadialGradient(nx, epiY - 10 + depth, 1, nx, epiY - 10 + depth, glowR);
              rg.addColorStop(0, `rgba(229, 194, 122, ${0.72 * fade})`);
              rg.addColorStop(0.5, `rgba(184, 29, 42, ${0.35 * fade})`);
              rg.addColorStop(1, 'rgba(184, 29, 42, 0)');
              dctx.fillStyle = rg;
              dctx.beginPath();
              dctx.arc(nx, epiY - 10 + depth, glowR, 0, Math.PI * 2);
              dctx.fill();
            }
          }
        } else if (p.mode === 'lumecca') {
          // Sweeping 515 nm xenon broadband light curtain across epidermis
          const sweepX = dw * (0.1 + p.age * 0.85);
          const lg = dctx.createLinearGradient(sweepX - 70, 0, sweepX + 24, 0);
          lg.addColorStop(0, 'rgba(255, 240, 210, 0)');
          lg.addColorStop(0.75, `rgba(255, 232, 185, ${0.38 * fade})`);
          lg.addColorStop(1, 'rgba(255, 255, 255, 0)');
          dctx.fillStyle = lg;
          dctx.fillRect(sweepX - 70, epiY - 45, 94, dermaY - epiY + 45);
        } else if (p.mode === 'biorev') {
          // Luminous hyaluronic & collagen micro-droplet + hydration ripple
          const dy = epiY + (dermaY - epiY) * 0.65;
          for (let k = -1; k <= 1; k++) {
            const hx = px + k * 46;
            const hr = 6 + p.age * 54;
            dctx.beginPath();
            dctx.arc(hx, dy, hr, 0, Math.PI * 2);
            dctx.strokeStyle = `rgba(246, 242, 236, ${0.65 * fade})`;
            dctx.lineWidth = 1.3;
            dctx.stroke();

            dctx.beginPath();
            dctx.arc(hx, dy, 4.5, 0, Math.PI * 2);
            dctx.fillStyle = `rgba(229, 194, 122, ${fade})`;
            dctx.fill();
          }
        } else if (p.mode === 'botox') {
          // Smooth expanding calming halo
          const br = 10 + p.age * 90;
          const bg = dctx.createRadialGradient(px, dermaY, 2, px, dermaY, br);
          bg.addColorStop(0, `rgba(246, 242, 236, ${0.35 * fade})`);
          bg.addColorStop(1, 'rgba(246, 242, 236, 0)');
          dctx.fillStyle = bg;
          dctx.beginPath();
          dctx.arc(px, dermaY, br, 0, Math.PI * 2);
          dctx.fill();
        }
      }

      requestAnimationFrame(drawDermal);
    })();
  }

  /* ==================== 8. PRICE ATELIER & PRESCRIPTION BUILDER ==================== */
  const SERVICES = [
    // Инъекции и губы
    { id: 'consult', cat: 'inject', name: 'Первичная консультация и диагностика кожи', desc: 'Разбор состояния кожи, подбор домашнего ухода и честный план процедур с д-ром Кариной Погосовой', price: 2000, priceLabel: 'от 2 000 ₽', mins: 30 },
    { id: 'lips-stylage', cat: 'inject', name: 'Контурная пластика губ · Stylage M (1.0 мл)', desc: 'Естественный объём, чёткий контур и глубокое увлажнение без эффекта «перекачанных губ»', price: 18500, priceLabel: 'от 18 500 ₽', mins: 45 },
    { id: 'botox-fullface', cat: 'inject', name: 'Ботулинотерапия Full Face', desc: 'Комплексная гармонизация мимики верхней и нижней трети лица с сохранением живого выражения', price: 22000, priceLabel: '22 000 ₽', mins: 40 },
    { id: 'botox-unit', cat: 'inject', name: 'Ботулинотерапия по зонам (лоб / межбровье / глаза)', desc: 'Точечная коррекция мимических морщин, расчёт от 400 ₽ за единицу препарата', price: 8000, priceLabel: 'от 400 ₽ / ед.', mins: 25 },
    { id: 'biorev-neauvia', cat: 'inject', name: 'Биоревитализация Neauvia Hydro Deluxe / Novacutan', desc: 'Глубокий гидрорезерв, плотность и сияние кожи сертифицированным оригинальным препаратом', price: 21000, priceLabel: 'от 21 000 ₽', mins: 45 },
    { id: 'collost-micro', cat: 'inject', name: 'Коллагенотерапия Collost Micro', desc: 'Восстановление коллагенового каркаса, работа с тонкой кожей, тонусом и постакне', price: 16500, priceLabel: 'от 16 500 ₽', mins: 45 },
    { id: 'lipolytic-biogel', cat: 'inject', name: 'Липолитики Biogel (лицо / подбородок)', desc: 'Деликатная коррекция локальных жировых отложений и чёткость линии подбородка', price: 12000, priceLabel: '12 000 ₽', mins: 30 },
    { id: 'threads', cat: 'inject', name: 'Армирование мезонитями', desc: 'Мягкая поддержка тканей и профилактика птоза нижней трети лица', price: 7000, priceLabel: 'от 7 000 ₽', mins: 45 },

    // Аппаратная косметология
    { id: 'smas-face', cat: 'hardware', name: 'SMAS-лифтинг лица и подбородка', desc: 'Безоперационная подтяжка мышечно-апоневротического слоя на глубине 4.5 мм', price: 25000, priceLabel: 'от 25 000 ₽', mins: 60 },
    { id: 'rf-needle', cat: 'hardware', name: 'Микроигольчатый RF-лифтинг', desc: 'Мощный запуск собственного коллагена, уплотнение дермы и сглаживание пор/постакне', price: 18000, priceLabel: 'от 18 000 ₽', mins: 50 },
    { id: 'lumecca-ipl', cat: 'hardware', name: 'Фотоомоложение Lumecca IPL', desc: 'Удаление пигментных пятен, купероза и выравнивание тона лица за 1–2 процедуры', price: 12000, priceLabel: 'от 12 000 ₽', mins: 35 },
    { id: 'hyperhidrosis', cat: 'hardware', name: 'Лечение гипергидроза (подмышки / ладони)', desc: 'Надёжный комфорт и сухость на 6–8 месяцев за один визит', price: 22000, priceLabel: '22 000 ₽', mins: 40 },

    // Чистки GIGI и пилинги
    { id: 'gigi-clean', cat: 'care', name: 'Комбинированная чистка лица GIGI Laboratories', desc: 'Деликатное очищение пор, противовоспалительный протокол Lipacid и успокаивающая маска', price: 4500, priceLabel: 'от 4 500 ₽', mins: 75 },
    { id: 'biorepeel', cat: 'care', name: 'Двухфазный пилинг BioRePeelCl3 (Италия)', desc: 'Мгновенное сияние, сужение пор и ревитализация без шелушения и реабилитации', price: 5500, priceLabel: 'от 5 500 ₽', mins: 40 },
    { id: 'acne-care', cat: 'care', name: 'Терапия акне + подбор домашнего ухода', desc: 'Лечебный протокол GIGI Skin Expert и персональная схема домашней косметики', price: 5000, priceLabel: 'от 5 000 ₽', mins: 60 },

    // Лазерная эпиляция
    { id: 'laser-complex', cat: 'laser', name: 'Лазерная эпиляция: Комплекс 3 зоны (у Габриелы)', desc: 'Деликатный аппарат с охлаждением — стойкий гладкий результат уже после курса из 6 сеансов', price: 4900, priceLabel: 'от 4 900 ₽', mins: 45 },
    { id: 'laser-total', cat: 'laser', name: 'Лазерная эпиляция: Всё тело', desc: 'Максимально бережно и быстро в комфортной атмосфере клиники', price: 7900, priceLabel: 'от 7 900 ₽', mins: 75 },
    { id: 'laser-zone', cat: 'laser', name: 'Лазерная эпиляция: 1 зона (подмышки / бикини / голени)', desc: 'Индивидуальные параметры под фототип кожи и безболезненное проведение', price: 2500, priceLabel: 'от 2 500 ₽', mins: 20 }
  ];

  const selectedIds = new Set(['consult']);
  let activeCat = 'inject';

  const serviceListEl = document.getElementById('serviceList');
  const catBtns = Array.from(document.querySelectorAll('.kp-cat-btn'));
  const rxItemsEl = document.getElementById('rxItems');
  const rxTimeEl = document.getElementById('rxTime');
  const rxTotalEl = document.getElementById('rxTotal');
  const rxSendTg = document.getElementById('rxSendTg');
  const rxSendWa = document.getElementById('rxSendWa');
  const rxClear = document.getElementById('rxClear');

  function fmtRub(n) {
    return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' ₽';
  }

  function renderServices() {
    if (!serviceListEl) return;
    const list = SERVICES.filter((s) => s.cat === activeCat);
    serviceListEl.innerHTML = list.map((s) => {
      const sel = selectedIds.has(s.id);
      return `
        <div class="kp-svc-item ${sel ? 'is-selected' : ''}" data-svc-id="${s.id}">
          <div>
            <span class="kp-svc-name">${s.name}</span>
            <span class="kp-svc-desc">${s.desc}</span>
          </div>
          <div class="kp-svc-meta">
            <span class="kp-svc-price">${s.priceLabel}</span>
            <span class="kp-svc-time">~ ${s.mins} мин</span>
          </div>
          <button type="button" class="kp-svc-toggle" aria-label="${sel ? 'Убрать из плана' : 'Добавить в план'}">
            ${sel ? '✓' : '+'}
          </button>
        </div>
      `;
    }).join('');
  }

  function renderRx() {
    const picked = SERVICES.filter((s) => selectedIds.has(s.id));
    if (!rxItemsEl) return;

    if (picked.length === 0) {
      rxItemsEl.innerHTML = '<p class="kp-rx-empty">Выберите 1 или несколько процедур слева — мы рассчитаем ориентировочную стоимость и время визита.</p>';
      if (rxTimeEl) rxTimeEl.textContent = '0 мин';
      if (rxTotalEl) rxTotalEl.textContent = '0 ₽';
      if (rxClear) rxClear.hidden = true;
    } else {
      rxItemsEl.innerHTML = picked.map((s) => `
        <div class="kp-rx-pill">
          <span>${s.name}</span>
          <b>${s.priceLabel}</b>
        </div>
      `).join('');
      const totalMins = picked.reduce((acc, s) => acc + s.mins, 0);
      const totalSum = picked.reduce((acc, s) => acc + s.price, 0);
      if (rxTimeEl) rxTimeEl.textContent = `~ ${totalMins} мин`;
      if (rxTotalEl) rxTotalEl.textContent = `от ${fmtRub(totalSum)}`;
      if (rxClear) rxClear.hidden = false;

      const summaryText = `Здравствуйте, Карина Михайловна! Собрала план на сайте KP Clinic: ${picked.map((s) => s.name).join(', ')} (ориентир от ${fmtRub(totalSum)}). Подскажите ближайшие окна для записи.`;
      if (rxSendTg) rxSendTg.href = `https://t.me/${TG_HANDLE}?text=${encodeURIComponent(summaryText)}`;
      if (rxSendWa) rxSendWa.href = WA_LINK;
    }
  }

  if (serviceListEl) {
    serviceListEl.addEventListener('click', (e) => {
      const row = e.target.closest('.kp-svc-item');
      if (!row) return;
      const id = row.dataset.svcId;
      if (selectedIds.has(id)) {
        selectedIds.delete(id);
      } else {
        selectedIds.add(id);
        const item = SERVICES.find((s) => s.id === id);
        if (item) showToast(`Добавлено в план: ${item.name}`);
      }
      renderServices();
      renderRx();
    });
  }

  catBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCat = btn.dataset.cat;
      catBtns.forEach((b) => {
        const act = b.dataset.cat === activeCat;
        b.classList.toggle('is-active', act);
        b.setAttribute('aria-selected', String(act));
      });
      renderServices();
    });
  });

  if (rxClear) {
    rxClear.addEventListener('click', () => {
      selectedIds.clear();
      renderServices();
      renderRx();
    });
  }

  if (labAddBtn) {
    labAddBtn.addEventListener('click', () => {
      const tech = TECH_DATA[activeTech];
      if (!tech) return;
      selectedIds.add(tech.serviceId);
      const svc = SERVICES.find((s) => s.id === tech.serviceId);
      if (svc) activeCat = svc.cat;
      catBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.cat === activeCat));
      renderServices();
      renderRx();
      showToast(`«${tech.title}» добавлено в ваш план!`);
      const prot = document.getElementById('protocols');
      if (prot) prot.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  renderServices();
  renderRx();

  /* ==================== 9. REAL 5.0 REVIEWS MARQUEE ==================== */
  const REAL_REVIEWS = [
    {
      author: 'Юлия',
      date: 'Яндекс Карты · 5.0',
      text: 'Пришла по рекомендации из Инстаграма — и не пожалела. Делала микроигольчатый RF-лифтинг и биоревитализацию лица. Всё прошло комфортно, без боли. Никаких «продаж лишнего» — только то, что реально нужно.'
    },
    {
      author: 'Мария Д.',
      date: 'Яндекс Карты · 5.0',
      text: 'Отдельное спасибо Карине Михайловне за честность — мне не пытались навязать дополнительные услуги или пакеты. Врач внимательно изучила кожу и порекомендовала только то, что действительно необходимо.'
    },
    {
      author: 'Любовь',
      date: 'Яндекс Карты · 5.0',
      text: 'Прекрасная клиника, уютная и чистая. Хожу на лазерную эпиляцию к Габриеле — результат после 6 процедур потрясающий. А Карина Михайловна помогла убрать пигментацию и улучшить качество кожи.'
    },
    {
      author: 'Анна Рыжова',
      date: 'Яндекс Карты · 5.0',
      text: 'С первых секунд попадаешь в приятную дружелюбную атмосферу. Всё очень чисто, аккуратно, светло. Отдельное спасибо косметологу Карине — подробно отвечает на вопросы, сразу чувствуешь профессионала.'
    },
    {
      author: 'Виктория В.',
      date: 'Яндекс Карты · 5.0',
      text: 'Всё прошло спокойно и комфортно: Карина Михайловна подробно объяснила, как будет проходить процедура и что делать после. Кожа стала более увлажнённой и гладкой, цвет лица ровнее!'
    },
    {
      author: 'Виктория Бочанцева',
      date: 'Яндекс Карты · 5.0',
      text: 'Всё продумано до мелочей, даже тапочки создают ощущение заботы. Была на чистке у Габриелы — всё прошло замечательно, подробно проконсультировали по домашнему уходу. Атмосфера, в которую хочется возвращаться!'
    },
    {
      author: 'Юлия П.',
      date: 'Яндекс Карты · 5.0',
      text: 'Посещаю сама и советую всем подругам. Визит всегда проходит по высшему разряду: без навязывания лишних процедур, всё чётко под ваши запросы и тип кожи. Результат превосходит ожидания.'
    }
  ];

  const reviewsRow = document.getElementById('reviewsRow1');
  if (reviewsRow) {
    const cardsHtml = REAL_REVIEWS.map((r) => `
      <article class="kp-review-card">
        <div class="kp-review-top">
          <span class="kp-stars">★★★★★</span>
          <span>${r.date}</span>
        </div>
        <p class="kp-review-text">«${r.text}»</p>
        <strong class="kp-review-author">${r.author}</strong>
      </article>
    `).join('');
    reviewsRow.innerHTML = cardsHtml + cardsHtml;
  }

  /* ==================== 10. CONCIERGE DRAWER & QUICK BOOKING ==================== */
  const drawer = document.getElementById('conciergeDrawer');
  const backdrop = document.getElementById('conciergeBackdrop');
  const closeDrawerBtn = document.getElementById('closeConciergeBtn');
  const openTopBtn = document.getElementById('openConciergeTop');
  const openFabBtn = document.getElementById('openConciergeFab');
  const cfName = document.getElementById('cfName');
  const cfService = document.getElementById('cfService');
  const cfNote = document.getElementById('cfNote');
  const conciergeForm = document.getElementById('conciergeForm');
  const cfSendWa = document.getElementById('cfSendWa');
  const timeChips = Array.from(document.querySelectorAll('.kp-chip'));
  let selectedTime = 'Утро (10:00–13:00)';

  function openConcierge(presetService) {
    if (presetService && cfService) {
      let matched = false;
      Array.from(cfService.options).forEach((o) => {
        if (o.value === presetService) matched = true;
      });
      if (!matched) {
        const opt = document.createElement('option');
        opt.value = presetService;
        opt.textContent = presetService;
        cfService.prepend(opt);
      }
      cfService.value = presetService;
    }
    if (backdrop) backdrop.hidden = false;
    if (drawer) drawer.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeConcierge() {
    if (backdrop) backdrop.hidden = true;
    if (drawer) drawer.hidden = true;
    document.body.style.overflow = '';
  }

  if (openTopBtn) openTopBtn.addEventListener('click', () => openConcierge());
  if (openFabBtn) openFabBtn.addEventListener('click', () => openConcierge());
  if (closeDrawerBtn) closeDrawerBtn.addEventListener('click', closeConcierge);
  if (backdrop) backdrop.addEventListener('click', closeConcierge);

  document.querySelectorAll('[data-quick-service]').forEach((btn) => {
    btn.addEventListener('click', () => openConcierge(btn.getAttribute('data-quick-service')));
  });

  timeChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      selectedTime = chip.dataset.time || chip.textContent;
      timeChips.forEach((c) => c.classList.toggle('is-active', c === chip));
    });
  });

  function buildBookingMessage() {
    const name = (cfName && cfName.value.trim()) || 'Гостья сайта';
    const svc = (cfService && cfService.value) || 'Консультация д-ра Карины Погосовой';
    const note = (cfNote && cfNote.value.trim()) || '';
    return `Здравствуйте, Карина Михайловна! Меня зовут ${name}. Хочу записаться в KP Clinic: ${svc}. Удобное время: ${selectedTime}.${note ? ' Комментарий: ' + note : ''}`;
  }

  if (conciergeForm) {
    conciergeForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const msg = buildBookingMessage();
      window.open(`https://t.me/${TG_HANDLE}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
      showToast('Открываем Telegram д-ра Карины Погосовой...');
      closeConcierge();
    });
  }

  if (cfSendWa) {
    cfSendWa.addEventListener('click', () => {
      window.open(WA_LINK, '_blank', 'noopener');
      showToast('Открываем WhatsApp KP Clinic...');
      closeConcierge();
    });
  }

  /* ==================== 11. PHOTO LIGHTBOX ==================== */
  const lightbox = document.getElementById('kpLightbox');
  const lbImg = document.getElementById('lbImg');
  const lbCaption = document.getElementById('lbCaption');
  const lbClose = document.getElementById('lbClose');

  function closeLightbox() {
    if (lightbox) lightbox.hidden = true;
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-lightbox]').forEach((el) => {
    el.addEventListener('click', () => {
      const src = el.getAttribute('data-lightbox');
      const cap = el.getAttribute('data-caption') || '';
      if (!lightbox || !lbImg || !src) return;
      lbImg.src = src;
      lbImg.alt = cap;
      if (lbCaption) lbCaption.textContent = cap;
      lightbox.hidden = false;
      document.body.style.overflow = 'hidden';
    });
  });

  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeConcierge();
      closeLightbox();
    }
  });

  /* ==================== 12. SUBTLE GSAP EDITORIAL REVEALS ==================== */
  if (window.gsap && window.ScrollTrigger) {
    window.gsap.registerPlugin(window.ScrollTrigger);
    window.gsap.utils.toArray('.kp-apoth-card, .kp-doctor-card, .kp-look-item').forEach((card, i) => {
      window.gsap.from(card, {
        y: 26,
        opacity: 0,
        duration: 0.72,
        delay: (i % 3) * 0.06,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: card,
          start: 'top 90%',
          once: true
        }
      });
    });
  }
})();
