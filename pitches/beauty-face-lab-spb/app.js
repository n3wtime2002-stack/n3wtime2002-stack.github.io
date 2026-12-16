/* ==========================================================================
   BEAUTY FACE LAB · SAINT PETERSBURG — INTERACTIVE ENGINE
   ========================================================================== */
(() => {
  'use strict';

  const TG_HANDLE = 'Beauty_Face_Lab';
  const WA_BASE = 'https://wa.me/79956266000';

  /* ==================== 1. FRAMELESS INTRO ==================== */
  const intro = document.getElementById('bflIntro');
  const introBar = document.getElementById('bflIntroBar');
  if (intro) {
    requestAnimationFrame(() => {
      if (introBar) introBar.style.width = '100%';
    });
    setTimeout(() => intro.classList.add('is-leaving'), 540);
    setTimeout(() => intro.classList.add('is-done'), 1400);
  }

  /* ==================== 2. HEADER, FAB & TOAST ==================== */
  const header = document.getElementById('bflHeader');
  const fab = document.getElementById('bflFab');
  const toastEl = document.getElementById('bflToast');
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-show'), 3000);
  }

  function onScroll() {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 28);
    if (fab) fab.classList.toggle('is-visible', window.scrollY > 420);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ==================== 3. INTERACTIVE FACE CONTOUR ATLAS CANVAS ==================== */
  const ZONES = {
    lips: {
      px: 0.50, py: 0.64,
      code: 'STYLAGE M · 1.0 МЛ · АНАТОМИЧНЫЙ ОБЪЁМ',
      badge: 'Экспертная контурная пластика',
      title: 'Контурная пластика губ и коррекция асимметрии',
      desc: 'Деликатное моделирование формы препаратом Stylage M (Франция) с сохранением природной мягкости. Врачи клиники виртуозно исправляют асимметрию и последствия неудачных прошлых процедур — вплоть до работы без растворения филлера.',
      doc: 'Алевтина Павленко / Эльвира Низамова',
      price: '20 000 – 22 000 ₽',
      img: './assets/result-lips.jpg',
      svcId: 'stylage-lips'
    },
    skin: {
      px: 0.34, py: 0.44,
      code: 'CLEAN SKIN + HELEO4 PRO LED · 633 НМ',
      badge: 'Клеточное обновление без боли',
      title: 'Протокол Clean Skin и фотодинамика HELEO4',
      desc: 'Фирменный протокол глубокого очищения кожи и фотодинамической терапии HELEO4 PRO LED. Возвращает здоровое сияние, сужает поры, снимает воспаления и выравнивает тон без периода реабилитации.',
      doc: 'Эльвира Айратовна Низамова',
      price: 'от 5 900 ₽',
      img: './assets/proc-heleo.jpg',
      svcId: 'clean-skin'
    },
    lift: {
      px: 0.68, py: 0.53,
      code: 'RUIKD ЛАЗЕР + АППАРАТНЫЙ SMAS-ЛИФТИНГ',
      badge: 'Аппаратное омоложение и овал',
      title: 'Лазерное омоложение и ультразвуковой лифтинг',
      desc: 'Уплотнение дермы и чёткий овал лица на сертифицированных аппаратах клиники. Стимулирует синтез собственного коллагена, сокращает мелкие морщины и укрепляет ткани средней и нижней трети.',
      doc: 'Команда врачей Beauty Face Lab',
      price: 'от 17 000 ₽',
      img: './assets/proc-smas.jpg',
      svcId: 'laser-rejuv'
    },
    mimic: {
      px: 0.50, py: 0.23,
      code: 'БОТУЛИНОТЕРАПИЯ · ЖИВАЯ МИМИКА',
      badge: 'Асептика и точный анамнез',
      title: 'Ботулинотерапия верхней трети и Full Face',
      desc: 'Точечное расслабление гиперактивных мышц лба, межбровья и уголков глаз без эффекта маски. Оригинальный препарат вскрывается строго при пациенте после сбора подробного медицинского анамнеза.',
      doc: 'Алевтина Павленко / Эльвира Низамова',
      price: 'от 400 ₽ / ед.',
      img: './assets/editorial-glow.jpg',
      svcId: 'botox-zones'
    },
    laser: {
      px: 0.50, py: 0.84,
      code: 'MAGIC ONE 4000W · ДИОДНАЯ ЭПИЛЯЦИЯ',
      badge: 'Мощность 4000 Вт · Без боли',
      title: 'Лазерная эпиляция на аппарате Magic One 4000W',
      desc: 'Высокомощный диодный лазер с контактным охлаждением: выраженный гладкий результат уже после первых визитов. Популярный комплекс S (подмышки, тотальное бикини, голени) — 5 590 ₽.',
      doc: 'Врачи аппаратной косметологии',
      price: 'Комплекс S · 5 590 ₽',
      img: './assets/equip-magic-one.jpg',
      svcId: 'epil-s'
    }
  };

  let activeZone = 'lips';
  const zoneTabs = Array.from(document.querySelectorAll('.bfl-zone-tab'));
  const pins = Array.from(document.querySelectorAll('.bfl-pin'));
  const atlasCode = document.getElementById('atlasCode');
  const atlasBadge = document.getElementById('atlasBadge');
  const atlasTitle = document.getElementById('atlasTitle');
  const atlasDesc = document.getElementById('atlasDesc');
  const atlasDoc = document.getElementById('atlasDoc');
  const atlasPrice = document.getElementById('atlasPrice');
  const atlasPhoto = document.getElementById('atlasPhoto');
  const atlasAddBtn = document.getElementById('atlasAddBtn');
  const atlasScanBtn = document.getElementById('atlasScanBtn');

  const canvas = document.getElementById('atlasCanvas');
  const stage = document.getElementById('atlasStage');
  const ctx = canvas ? canvas.getContext('2d') : null;
  let cw = 0, ch = 0, t = 0;
  let waves = [];

  function resizeCanvas() {
    if (!canvas || !stage || !ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    cw = stage.clientWidth;
    ch = stage.clientHeight;
    canvas.width = Math.max(1, Math.floor(cw * dpr));
    canvas.height = Math.max(1, Math.floor(ch * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function emitWave(zoneKey) {
    const z = ZONES[zoneKey] || ZONES.lips;
    waves.push({ x: z.px, y: z.py, age: 0 });
  }

  function selectZone(key) {
    if (!ZONES[key]) return;
    activeZone = key;
    const z = ZONES[key];
    zoneTabs.forEach((b) => {
      const act = b.dataset.zone === key;
      b.classList.toggle('is-active', act);
      b.setAttribute('aria-selected', String(act));
    });
    pins.forEach((p) => p.classList.toggle('is-active', p.dataset.zone === key));
    if (atlasCode) atlasCode.textContent = z.code;
    if (atlasBadge) atlasBadge.textContent = z.badge;
    if (atlasTitle) atlasTitle.textContent = z.title;
    if (atlasDesc) atlasDesc.textContent = z.desc;
    if (atlasDoc) atlasDoc.textContent = z.doc;
    if (atlasPrice) atlasPrice.textContent = z.price;
    if (atlasPhoto) atlasPhoto.src = z.img;
    emitWave(key);
  }

  zoneTabs.forEach((b) => b.addEventListener('click', () => selectZone(b.dataset.zone)));
  pins.forEach((p) => p.addEventListener('click', () => selectZone(p.dataset.zone)));
  if (atlasScanBtn) atlasScanBtn.addEventListener('click', () => emitWave(activeZone));

  if (canvas && ctx) {
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    setInterval(() => {
      if (waves.length < 3) emitWave(activeZone);
    }, 2600);

    (function drawAtlas() {
      t += 0.014;
      if (!cw || !ch) {
        requestAnimationFrame(drawAtlas);
        return;
      }
      ctx.clearRect(0, 0, cw, ch);

      const cx = cw * 0.5;
      const cy = ch * 0.45;
      const rx = Math.min(cw, ch) * 0.25;
      const ry = Math.min(cw, ch) * 0.34;

      // Subtle architectural polar coordinate rings
      for (let r = 1; r <= 4; r++) {
        ctx.beginPath();
        ctx.ellipse(cx, cy, rx * (0.55 + r * 0.28), ry * (0.55 + r * 0.28), 0, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(223, 191, 192, ${0.06 + r * 0.01})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Sculptural minimalist geometric face contour wireframe (classic golden-ratio oval + cheekbones + brow + lip vector)
      ctx.save();
      ctx.strokeStyle = 'rgba(253, 252, 251, 0.34)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      for (let a = 0; a <= Math.PI * 2 + 0.05; a += 0.06) {
        const taper = a > 0 && a < Math.PI ? (1 - 0.16 * Math.sin(a)) : 1;
        const px = cx + Math.cos(a) * rx * taper;
        const py = cy + Math.sin(a) * ry;
        if (a === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      // Delicate harmonic horizontal contour splines across face silhouette
      for (let i = -3; i <= 3; i++) {
        const ly = cy + i * (ry * 0.24);
        const span = Math.sqrt(Math.max(0.05, 1 - Math.pow((ly - cy) / ry, 2))) * rx * (i > 0 ? 0.88 : 0.96);
        ctx.beginPath();
        ctx.moveTo(cx - span, ly);
        ctx.quadraticCurveTo(cx, ly + Math.sin(t + i * 0.7) * 8 + (i === 1 ? 8 : -4), cx + span, ly);
        ctx.strokeStyle = 'rgba(223, 191, 192, 0.16)';
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Vertical golden-ratio meridian + neck shoulders grace curve
      ctx.beginPath();
      ctx.moveTo(cx, cy - ry * 1.05);
      ctx.lineTo(cx, cy + ry * 1.15);
      ctx.strokeStyle = 'rgba(223, 191, 192, 0.14)';
      ctx.setLineDash([4, 6]);
      ctx.stroke();
      ctx.setLineDash([]);

      // Neck & collarbone architectural arc
      ctx.beginPath();
      ctx.moveTo(cx - rx * 0.95, ch * 0.88);
      ctx.quadraticCurveTo(cx, ch * 0.77, cx + rx * 0.95, ch * 0.88);
      ctx.strokeStyle = 'rgba(223, 191, 192, 0.24)';
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.restore();

      // Active zone glow beacon & radiating diagnostic harmonic waves
      const az = ZONES[activeZone];
      const ax = az.px * cw;
      const ay = az.py * ch;
      const halo = ctx.createRadialGradient(ax, ay, 4, ax, ay, 92);
      halo.addColorStop(0, 'rgba(223, 191, 192, 0.34)');
      halo.addColorStop(0.5, 'rgba(166, 36, 48, 0.16)');
      halo.addColorStop(1, 'rgba(58, 12, 15, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(ax, ay, 92, 0, Math.PI * 2);
      ctx.fill();

      for (let i = waves.length - 1; i >= 0; i--) {
        const wv = waves[i];
        wv.age += 0.015;
        if (wv.age >= 1) {
          waves.splice(i, 1);
          continue;
        }
        const fade = Math.sin(wv.age * Math.PI);
        const rad = 16 + wv.age * 130;
        ctx.beginPath();
        ctx.arc(wv.x * cw, wv.y * ch, rad, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(253, 252, 251, ${0.58 * fade})`;
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }

      requestAnimationFrame(drawAtlas);
    })();
  }

  /* ==================== 4. DOCTOR-TIER PRICE ATELIER ==================== */
  const SERVICES = [
    // Инъекции
    { id: 'stylage-lips', cat: 'inject', name: 'Контурная пластика губ · Stylage M (1.0 мл)', desc: 'Естественный объём, коррекция формы и увлажнение сертифицированным филлером Vivacy', priceDoc: 20000, priceChief: 22000, mins: 45 },
    { id: 'lips-asym', cat: 'inject', name: 'Экспертная коррекция асимметрии губ', desc: 'Деликатное выравнивание контура и исправление прошлых неудачных работ', priceDoc: 21000, priceChief: 23500, mins: 50 },
    { id: 'botox-zones', cat: 'inject', name: 'Ботулинотерапия (лоб / межбровье / глаза)', desc: 'Сохраняем живую мимику, сбор анамнеза и вскрытие препарата при пациенте', priceDoc: 9500, priceChief: 11000, mins: 30 },
    { id: 'biorev', cat: 'inject', name: 'Биоревитализация (глубокое увлажнение)', desc: 'Насыщение дермы гиалуроновой кислотой, сияние и плотность кожи', priceDoc: 14500, priceChief: 16500, mins: 40 },
    { id: 'consult', cat: 'inject', name: 'Первичная врачебная консультация и анамнез', desc: 'Диагностика кожи, подбор домашнего ухода и пошаговый план процедур', priceDoc: 2000, priceChief: 3000, mins: 30 },

    // Аппараты и HELEO4
    { id: 'laser-rejuv', cat: 'hardware', name: 'Аппаратное лазерное омоложение лица', desc: 'Уплотнение кожи, сужение пор и выравнивание тона на аппарате RUIKD', priceDoc: 17000, priceChief: 19000, mins: 45 },
    { id: 'heleo-led', cat: 'hardware', name: 'Фотодинамическая терапия HELEO4 PRO LED', desc: 'Клеточное обновление светом 633 нм без боли, идеально для сияния и реабилитации', priceDoc: 6500, priceChief: 7500, mins: 40 },
    { id: 'smas-lift', cat: 'hardware', name: 'Ультразвуковой SMAS-лифтинг овала лица', desc: 'Глубокая безоперационная подтяжка тканей нижней трети и скул', priceDoc: 24000, priceChief: 27000, mins: 60 },

    // Clean Skin и уходы
    { id: 'clean-skin', cat: 'care', name: 'Авторский протокол Clean Skin', desc: 'Бережное глубокое очищение, противовоспалительный уход и сияние кожи без следов', priceDoc: 5900, priceChief: 6900, mins: 65 },
    { id: 'sesderma-peel', cat: 'care', name: 'Пилинг и уход Sesderma (Испания)', desc: 'Всесезонное обновление тона и мягкая работа с пигментацией и постакне', priceDoc: 4900, priceChief: 5500, mins: 45 },
    { id: 'home-care', cat: 'care', name: 'Разбор и подбор домашнего ухода', desc: 'Индивидуальная схема космецевтики под ваш тип кожи и сезон', priceDoc: 2500, priceChief: 3500, mins: 30 },

    // Лазерная эпиляция Magic One 4000W
    { id: 'epil-s', cat: 'epil', name: 'Комплекс S · Magic One 4000W (подмышки + бикини + голени)', desc: 'Самый популярный комплекс диодной эпиляции с мощным охлаждением без боли', priceDoc: 5590, priceChief: 5590, mins: 45 },
    { id: 'epil-m', cat: 'epil', name: 'Комплекс M · Magic One 4000W (подмышки + бикини + ноги полностью)', desc: 'Комфортная процедура на оригинальном диодном лазере 4000 Вт', priceDoc: 7490, priceChief: 7490, mins: 60 },
    { id: 'epil-1', cat: 'epil', name: 'Лазерная эпиляция: 1 зона на выбор', desc: 'Индивидуальная настройка мощности под ваш фототип кожи', priceDoc: 2400, priceChief: 2400, mins: 20 }
  ];

  let activeTier = 'doctor';
  let activeCat = 'inject';
  const pickedIds = new Set(['stylage-lips']);

  const tierBtns = Array.from(document.querySelectorAll('.bfl-tier-btn'));
  const catTabs = Array.from(document.querySelectorAll('.bfl-cat-tab'));
  const svcListEl = document.getElementById('bflServiceList');
  const visitTierBadge = document.getElementById('visitTierBadge');
  const visitItemsEl = document.getElementById('visitItems');
  const visitMinsEl = document.getElementById('visitMins');
  const visitSumEl = document.getElementById('visitSum');
  const visitTgBtn = document.getElementById('visitTgBtn');
  const visitWaBtn = document.getElementById('visitWaBtn');
  const visitClearBtn = document.getElementById('visitClearBtn');

  function getPrice(svc) {
    return activeTier === 'chief' ? svc.priceChief : svc.priceDoc;
  }

  function fmtRub(v) {
    return v.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' ₽';
  }

  function renderServices() {
    if (!svcListEl) return;
    const rows = SERVICES.filter((s) => s.cat === activeCat);
    svcListEl.innerHTML = rows.map((s) => {
      const sel = pickedIds.has(s.id);
      return `
        <div class="bfl-svc-row ${sel ? 'is-selected' : ''}" data-id="${s.id}">
          <div>
            <span class="bfl-svc-name">${s.name}</span>
            <span class="bfl-svc-desc">${s.desc}</span>
          </div>
          <div class="bfl-svc-right">
            <span class="bfl-svc-price">${fmtRub(getPrice(s))}</span>
            <span class="bfl-svc-mins">~ ${s.mins} мин</span>
          </div>
          <button type="button" class="bfl-svc-btn" aria-label="${sel ? 'Убрать' : 'Добавить'}">${sel ? '✓' : '+'}</button>
        </div>
      `;
    }).join('');
  }

  function renderVisit() {
    if (visitTierBadge) {
      visitTierBadge.textContent = activeTier === 'chief'
        ? 'Тариф: Главный врач (Алевтина Павленко)'
        : 'Тариф: Врач-косметолог';
    }
    const chosen = SERVICES.filter((s) => pickedIds.has(s.id));
    if (!visitItemsEl) return;

    if (!chosen.length) {
      visitItemsEl.innerHTML = '<p class="bfl-visit-empty">Выберите процедуры слева — мы соберём ваш лист визита и сумму.</p>';
      if (visitMinsEl) visitMinsEl.textContent = '0 мин';
      if (visitSumEl) visitSumEl.textContent = '0 ₽';
      if (visitClearBtn) visitClearBtn.hidden = true;
      return;
    }

    visitItemsEl.innerHTML = chosen.map((s) => `
      <div class="bfl-visit-item">
        <span>${s.name}</span>
        <b>${fmtRub(getPrice(s))}</b>
      </div>
    `).join('');

    const mins = chosen.reduce((a, s) => a + s.mins, 0);
    const sum = chosen.reduce((a, s) => a + getPrice(s), 0);
    if (visitMinsEl) visitMinsEl.textContent = `~ ${mins} мин`;
    if (visitSumEl) visitSumEl.textContent = fmtRub(sum);
    if (visitClearBtn) visitClearBtn.hidden = false;

    const tierTxt = activeTier === 'chief' ? 'Главный врач Алевтина Павленко' : 'Врач-косметолог';
    const msg = `Здравствуйте! Собрала лист визита на сайте Beauty Face Lab (${tierTxt}): ${chosen.map((s) => s.name).join(', ')} (ориентир ${fmtRub(sum)}). Подскажите ближайшие окна для записи.`;
    if (visitTgBtn) visitTgBtn.href = `https://t.me/${TG_HANDLE}?text=${encodeURIComponent(msg)}`;
    if (visitWaBtn) visitWaBtn.href = `${WA_BASE}?text=${encodeURIComponent(msg)}`;
  }

  function setTier(tier) {
    activeTier = tier;
    tierBtns.forEach((b) => {
      const act = b.dataset.tier === tier;
      b.classList.toggle('is-active', act);
      b.setAttribute('aria-checked', String(act));
    });
    renderServices();
    renderVisit();
  }

  tierBtns.forEach((b) => b.addEventListener('click', () => setTier(b.dataset.tier)));
  document.querySelectorAll('[data-select-tier]').forEach((b) => {
    b.addEventListener('click', () => {
      setTier(b.dataset.selectTier);
      const sec = document.getElementById('pricing');
      if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  catTabs.forEach((b) => {
    b.addEventListener('click', () => {
      activeCat = b.dataset.cat;
      catTabs.forEach((t) => {
        const act = t.dataset.cat === activeCat;
        t.classList.toggle('is-active', act);
        t.setAttribute('aria-selected', String(act));
      });
      renderServices();
    });
  });

  if (svcListEl) {
    svcListEl.addEventListener('click', (e) => {
      const row = e.target.closest('.bfl-svc-row');
      if (!row) return;
      const id = row.dataset.id;
      if (pickedIds.has(id)) {
        pickedIds.delete(id);
      } else {
        pickedIds.add(id);
        const s = SERVICES.find((x) => x.id === id);
        if (s) showToast(`Добавлено: ${s.name}`);
      }
      renderServices();
      renderVisit();
    });
  }

  if (visitClearBtn) {
    visitClearBtn.addEventListener('click', () => {
      pickedIds.clear();
      renderServices();
      renderVisit();
    });
  }

  if (atlasAddBtn) {
    atlasAddBtn.addEventListener('click', () => {
      const z = ZONES[activeZone];
      if (!z) return;
      pickedIds.add(z.svcId);
      const s = SERVICES.find((x) => x.id === z.svcId);
      if (s) activeCat = s.cat;
      catTabs.forEach((t) => t.classList.toggle('is-active', t.dataset.cat === activeCat));
      renderServices();
      renderVisit();
      showToast(`Добавлено в лист визита: ${z.title}`);
      const sec = document.getElementById('pricing');
      if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  renderServices();
  renderVisit();

  /* ==================== 5. REAL 252 REVIEWS MARQUEE ==================== */
  const REVIEWS = [
    {
      author: 'Ксения Федотова',
      text: 'Лучшее место! После другого косметолога Алевтина легко исправила асимметрию и убрала комок в губе без удаления филлера. В другие клиники больше никогда не пойду.'
    },
    {
      author: 'Арина Флоря',
      text: 'Посетила врача-косметолога Эльвиру Айратовну для ботулинотерапии и контурной пластики губ. Доктор собрала полный анамнез, при мне вскрывала упаковки с препаратами и соблюдала все правила асептики.'
    },
    {
      author: 'Марина Палехова',
      text: 'Делала увеличение губ у Эльвиры Айратовны — осталась очень довольна. Подробно объяснила, какой результат реально достичь с учётом черт лица, и подобрала идеальный препарат.'
    },
    {
      author: 'Анастасия Кузнецова',
      text: 'Пришла впервые на процедуру Clean Skin и осталась в полном восторге! Эльвира Айратовна подробно объяснила каждый этап и дала рекомендации по домашнему уходу. Очень уютное место!'
    },
    {
      author: 'Татьяна Безлепкина',
      text: 'Алевтина Владимировна, спасибо Вам большое, я очень долго искала клинику и ваши ручки! Всегда не больно и виден результат! Теперь только к Вам за красотой.'
    },
    {
      author: 'Алина',
      text: 'Процедура у Эльвиры Айратовны прошла комфортно и безболезненно. Результат получился естественным, именно таким, как я и хотела. Сам салон светлый, стильный, сразу расслабляешься.'
    },
    {
      author: 'Нуртач Худавердиева',
      text: 'Очень приятный косметолог, к которому хочется возвращаться. Внимательная, аккуратная, с лёгкой рукой и искренним отношением к своему делу.'
    }
  ];

  const revTrack = document.getElementById('bflReviewsTrack');
  if (revTrack) {
    const html = REVIEWS.map((r) => `
      <article class="bfl-rev-card">
        <div class="bfl-rev-head">
          <span class="bfl-stars">★★★★★</span>
          <span>Яндекс Карты · 5.0</span>
        </div>
        <p class="bfl-rev-text">«${r.text}»</p>
        <strong class="bfl-rev-author">${r.author}</strong>
      </article>
    `).join('');
    revTrack.innerHTML = html + html;
  }

  /* ==================== 6. CONCIERGE DRAWER & LIGHTBOX ==================== */
  const drawer = document.getElementById('bflDrawer');
  const backdrop = document.getElementById('bflBackdrop');
  const closeDrawerBtn = document.getElementById('bflDrawerClose');
  const openHeroBtn = document.getElementById('openConciergeHero');
  const form = document.getElementById('bflForm');
  const bfName = document.getElementById('bfName');
  const bfDoc = document.getElementById('bfDoc');
  const bfProc = document.getElementById('bfProc');
  const bfNote = document.getElementById('bfNote');
  const bfWaBtn = document.getElementById('bfWaBtn');

  function openDrawer() {
    if (backdrop) backdrop.hidden = false;
    if (drawer) drawer.hidden = false;
    document.body.style.overflow = 'hidden';
  }
  function closeDrawer() {
    if (backdrop) backdrop.hidden = true;
    if (drawer) drawer.hidden = true;
    document.body.style.overflow = '';
  }

  if (fab) fab.addEventListener('click', openDrawer);
  if (openHeroBtn) openHeroBtn.addEventListener('click', openDrawer);
  if (closeDrawerBtn) closeDrawerBtn.addEventListener('click', closeDrawer);
  if (backdrop) backdrop.addEventListener('click', closeDrawer);

  function buildMsg() {
    const n = (bfName && bfName.value.trim()) || 'Гостья сайта';
    const d = (bfDoc && bfDoc.value) || 'Врач клиники';
    const p = (bfProc && bfProc.value) || 'Консультация';
    const nt = (bfNote && bfNote.value.trim()) || '';
    return `Здравствуйте! Меня зовут ${n}. Хочу записаться в Beauty Face Lab (м. Лесная): ${p}, специалист — ${d}.${nt ? ' Комментарий: ' + nt : ''}`;
  }

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      window.open(`https://t.me/${TG_HANDLE}?text=${encodeURIComponent(buildMsg())}`, '_blank', 'noopener');
      showToast('Открываем Telegram @Beauty_Face_Lab...');
      closeDrawer();
    });
  }

  if (bfWaBtn) {
    bfWaBtn.addEventListener('click', () => {
      window.open(`${WA_BASE}?text=${encodeURIComponent(buildMsg())}`, '_blank', 'noopener');
      showToast('Открываем WhatsApp Beauty Face Lab...');
      closeDrawer();
    });
  }

  /* Lightbox */
  const lb = document.getElementById('bflLightbox');
  const lbImg = document.getElementById('bflLbImg');
  const lbCap = document.getElementById('bflLbCap');
  const lbClose = document.getElementById('bflLbClose');

  function closeLb() {
    if (lb) lb.hidden = true;
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-lightbox]').forEach((el) => {
    el.addEventListener('click', () => {
      const src = el.getAttribute('data-lightbox');
      const cap = el.getAttribute('data-caption') || '';
      if (!lb || !lbImg || !src) return;
      lbImg.src = src;
      lbImg.alt = cap;
      if (lbCap) lbCap.textContent = cap;
      lb.hidden = false;
      document.body.style.overflow = 'hidden';
    });
  });

  if (lbClose) lbClose.addEventListener('click', closeLb);
  if (lb) lb.addEventListener('click', (e) => { if (e.target === lb) closeLb(); });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeDrawer();
      closeLb();
    }
  });

  /* Subtle GSAP reveals */
  if (window.gsap && window.ScrollTrigger) {
    window.gsap.registerPlugin(window.ScrollTrigger);
    window.gsap.utils.toArray('.bfl-bento-card, .bfl-doc-card, .bfl-gal-item').forEach((el, i) => {
      window.gsap.from(el, {
        y: 24,
        opacity: 0,
        duration: 0.68,
        delay: (i % 3) * 0.05,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: el, start: 'top 92%', once: true }
      });
    });
  }
})();
