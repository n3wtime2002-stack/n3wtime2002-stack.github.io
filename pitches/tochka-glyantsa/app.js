/* ==================== ТОЧКА ГЛЯНЦА · ЗЕЛЕНОГРАД · ОПТИЧЕСКАЯ ЛАБОРАТОРИЯ ==================== */

const HERO_CARS = [
  { name: 'Zeekr 001 · Матовый полиуретан PPF', spec: 'Полная защита кузова + броня оптики' },
  { name: 'BMW M3 E46 · Phoenix Yellow', spec: 'Восстановительная полировка + керамика 9H' },
  { name: 'Toyota GT86 · Зеркальный глянец', spec: 'Многоступенчатая полировка + защита ЛКП' },
  { name: 'Audi S8 V10 · Тонировка + Оптика', spec: 'Тонировка стёкол + реставрация фар' },
];

const CASES = [
  {
    id: 'headlight_split',
    img: 'assets/headlight-split.jpg',
    tag: 'ОПТИКА · 50 / 50',
    short: 'Фара 50/50',
    sub: 'Реставрация',
    title: 'Реставрация фары 50/50: жёлтый пластик → хрусталь',
    desc: 'Многоступенчатая шлифовка с удалением выгоревшего лака, финишная полировка и бронирование прозрачной плёнкой PPF.',
    est: 'от 6 000 ₽ · 2–3 часа',
    calcId: 'headlights',
  },
  {
    id: 'zeekr_ppf',
    img: 'assets/zeekr-hero.jpg',
    tag: 'ZEEKR 001 · МАТОВЫЙ PPF',
    short: 'Zeekr 001',
    sub: 'Матовый PPF',
    title: 'Zeekr 001 — полная оклейка матовым полиуретаном',
    desc: 'Заводской стелс-сатин с толщиной 200 мкм: надёжная защита от гравия, сколов и зимних реагентов на 5–7 лет.',
    est: 'от 165 000 ₽ · 4–5 дней',
    calcId: 'ppf_full',
  },
  {
    id: 'camry_optics',
    img: 'assets/camry-lights.jpg',
    tag: 'TOYOTA CAMRY · ДО / ПОСЛЕ',
    short: 'Camry · Фары',
    sub: 'Сравнение',
    title: 'Toyota Camry — разница света До и После реставрации',
    desc: 'Слева — мутный жёлтый пластик, крадущий до 70% света. Справа — полностью восстановленная кристальная оптика.',
    est: 'от 6 000 ₽ · 2–3 часа',
    calcId: 'headlights',
  },
  {
    id: 'seats_clean',
    img: 'assets/seats-split.jpg',
    tag: 'ХИМЧИСТКА · ДО / ПОСЛЕ',
    short: 'Сиденья 50/50',
    sub: 'Химчистка',
    title: 'Глубокая химчистка сидений — сравнение вживую',
    desc: 'Удалили въевшиеся пятна, серый налёт и запахи безопасной химией Shine Systems без переувлажнения поролона.',
    est: 'от 12 000 ₽ · 4–6 часов',
    calcId: 'interior',
  },
  {
    id: 'bmw_m3',
    img: 'assets/bmw-m3.jpg',
    tag: 'BMW E46 M3 · ПОЛИРОВКА',
    short: 'BMW M3 E46',
    sub: 'Полировка + 9H',
    title: 'BMW M3 E46 Phoenix Yellow — глубокий глянец + керамика',
    desc: 'Бережная полировка легендарного купе с сохранением толщины заводского лака и нанесением керамического щита.',
    est: 'от 22 000 ₽ · 1–2 дня',
    calcId: 'polish_ceramic',
  },
  {
    id: 'gt86_gloss',
    img: 'assets/toyota-gt86.jpg',
    tag: 'TOYOTA GT86 · 9H ГЛЯНЕЦ',
    short: 'Toyota GT86',
    sub: 'Керамика 9H',
    title: 'Toyota GT86 — зеркальная глубина красного лака',
    desc: 'Убрали паутинку после моек, раскрыли насыщенный красный оттенок и закрепили гидрофобным составом.',
    est: 'от 22 000 ₽ · 1–2 дня',
    calcId: 'polish_ceramic',
  },
  {
    id: 'audi_s8',
    img: 'assets/audi-s8.jpg',
    tag: 'AUDI S8 V10 · ТОНИРОВКА',
    short: 'Audi S8 V10',
    sub: 'Тонировка',
    title: 'Audi S8 V10 — тонировка премиум-плёнкой и уход',
    desc: 'Ровная установка без засветов и пыли, защита салона от перегрева и ультрафиолета, соответствие ГОСТ.',
    est: 'от 6 500 ₽ · 2–3 часа',
    calcId: 'tint',
  },
];

const TARIFFS = [
  { id: 'ppf_risk', badge: 'ЗАЩИТА', title: 'Оклейка PPF · зоны риска', desc: 'Капот, передний бампер, крылья, фары, зеркала и пороги', price: 65000, hrs: 20, group: 'ppf' },
  { id: 'ppf_full', badge: 'МАКСИМУМ', title: 'Оклейка PPF · весь кузов / мат', desc: 'Полная защита глянцевым или матовым полиуретаном (как Zeekr 001)', price: 165000, hrs: 72, group: 'ppf' },
  { id: 'polish_ceramic', badge: 'ХИТ', title: 'Полировка кузова + керамика 9H', desc: 'Удаляем паутинку и матовость, даём глубокий зеркальный гидрофоб', price: 22000, hrs: 12 },
  { id: 'headlights', badge: 'ОПТИКА', title: 'Реставрация фар + броня PPF', desc: 'Шлифовка жёлтого налёта, полировка в хрусталь и защита плёнкой', price: 6000, hrs: 3 },
  { id: 'autoglass', badge: 'АВТОСТЁКЛА', title: 'Замена и установка автостекла', desc: 'Аккуратный демонтаж и вклейка лобового / бокового стекла с гарантией', price: 7500, hrs: 4 },
  { id: 'windshield_ppf', badge: 'ЗАЩИТА', title: 'Бронирование лобового стекла', desc: 'Спецплёнка против трассовых сколов, трещин и затирания щётками', price: 18000, hrs: 3 },
  { id: 'tint', badge: 'ГОСТ', title: 'Тонировка стёкол (атермал / ГОСТ)', desc: 'Защита от солнца и перегрева, ровная установка без заломов', price: 6500, hrs: 3 },
  { id: 'interior', badge: 'САЛОН', title: 'Глубокая химчистка салона', desc: 'Сиденья, потолок, пол, пластик и багажник составами Shine Systems', price: 12000, hrs: 6 },
];

const FAQ_ITEMS = [
  { q: 'Сколько держится эффект после реставрации фар?', a: 'После шлифовки и полировки мы обязательно закрываем фары полиуретановой плёнкой PPF — благодаря этому оптика остаётся прозрачной 5–7 лет и не желтеет снова.' },
  { q: 'Можно ли приехать сразу на замену лобового стекла и детейлинг?', a: 'Да, это наше главное преимущество в Зеленограде: за один визит можем поменять автостекло, забронировать его, затонировать авто и сделать полировку или химчистку.' },
  { q: 'Как узнать точную цену на мой автомобиль?', a: 'Пришлите пару фото авто или опишите задачу в наш Telegram @TochkaGlyantsa — ответим за 5–10 минут, назовём точную стоимость и предложим ближайшую дату.' },
  { q: 'Нужно ли записываться заранее перед приездом на проезд № 4807?', a: 'Да, работаем по предварительной записи ежедневно с 09:00 до 19:00, чтобы бокс и мастер были свободны именно под ваш автомобиль без ожидания.' },
  { q: 'Вы клеите матовую защитную плёнку на электромобили (Zeekr, Li, Tesla)?', a: 'Да, регулярно работаем с электромобилями и спорткарами — на первом экране и в галерее можно посмотреть наш реальный Zeekr 001 в матовом полиуретане.' },
];

/* ==================== STATE ==================== */
let currentPanel = 0;
let flashBusy = false;
let restoreValue = 92;
let glassCrackOn = false;
let nightRainOn = true;
let activeCaseId = 'headlight_split';
let classMult = 1.0;
let className = 'Седан / Хэтчбек';
const chosenIds = new Set(['polish_ceramic', 'headlights']);

const rub = (n) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' ₽';

/* ==================== 1. ARCTIC PRISM AMBIENT CANVAS ==================== */
function initPrismBg() {
  const c = document.getElementById('prismCanvas');
  if (!c) return;
  const ctx = c.getContext('2d');
  let w = 0, h = 0, dpr = 1;
  let mx = 0.5, my = 0.5, sx = 0.5, sy = 0.5;

  const nodes = Array.from({ length: 28 }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: 0.8 + Math.random() * 1.8,
    vy: -0.00014 - Math.random() * 0.0002,
    a: 0.14 + Math.random() * 0.36,
  }));

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    w = window.innerWidth;
    h = window.innerHeight;
    c.width = Math.floor(w * dpr);
    c.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  window.addEventListener('resize', resize);
  window.addEventListener('pointermove', (e) => {
    mx = e.clientX / Math.max(1, w);
    my = e.clientY / Math.max(1, h);
  }, { passive: true });
  resize();

  let t = 0;
  function frame() {
    t += 0.008;
    sx += (mx - sx) * 0.04;
    sy += (my - sy) * 0.04;
    ctx.clearRect(0, 0, w, h);

    // Subtle diagonal xenon prism refractions
    for (let i = 0; i < 3; i++) {
      const bx = w * (0.2 + i * 0.32) + (sx - 0.5) * 90;
      const grad = ctx.createLinearGradient(bx - 120, 0, bx + 180, h);
      grad.addColorStop(0, 'transparent');
      grad.addColorStop(0.5, i === 1 ? 'rgba(124, 216, 255, 0.075)' : 'rgba(46, 155, 255, 0.055)');
      grad.addColorStop(1, 'transparent');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(bx - 60, 0);
      ctx.lineTo(bx + 70, 0);
      ctx.lineTo(bx - 110, h);
      ctx.lineTo(bx - 240, h);
      ctx.closePath();
      ctx.fill();
    }

    for (const p of nodes) {
      p.y += p.vy;
      if (p.y < -0.02) { p.y = 1.02; p.x = Math.random(); }
      ctx.beginPath();
      ctx.arc(p.x * w, p.y * h, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(170, 232, 255, ${p.a})`;
      ctx.fill();
    }
    requestAnimationFrame(frame);
  }
  frame();
}

/* ==================== 2. NAVIGATION + XENON FLASH WIPE ==================== */
function goToPanel(nextIdx) {
  const idx = Math.max(0, Math.min(4, Number(nextIdx)));
  if (idx === currentPanel || flashBusy) return;
  flashBusy = true;

  const wipe = document.getElementById('xenonWipe');
  const panels = document.querySelectorAll('.panel');
  const capBtns = document.querySelectorAll('.cap-btn');
  const tickDots = document.querySelectorAll('.tick-dot');

  if (wipe) wipe.classList.add('is-flashing');

  setTimeout(() => {
    panels.forEach((p, i) => p.classList.toggle('is-active', i === idx));
    capBtns.forEach((b, i) => b.classList.toggle('is-active', i === idx));
    tickDots.forEach((d, i) => d.classList.toggle('is-active', i === idx));
    currentPanel = idx;

    if (idx === 1 && window.__resizeOptics) {
      requestAnimationFrame(() => window.__resizeOptics());
    }
  }, 135);

  setTimeout(() => {
    if (wipe) wipe.classList.remove('is-flashing');
    flashBusy = false;
  }, 380);
}

function initNavigation() {
  document.querySelectorAll('[data-go]').forEach((el) => {
    el.addEventListener('click', () => goToPanel(el.dataset.go));
  });

  window.addEventListener('keydown', (e) => {
    if (document.activeElement && document.activeElement.tagName === 'INPUT') return;
    if (e.key === 'ArrowRight' || e.key === 'PageDown') goToPanel(currentPanel + 1);
    if (e.key === 'ArrowLeft' || e.key === 'PageUp') goToPanel(currentPanel - 1);
  });
}

/* ==================== 3. HERO REAL GARAGE SWITCHER & PARALLAX ==================== */
function initHero() {
  const sec = document.querySelector('.panel-hero');
  const beam = document.getElementById('heroXenonBeam');
  const carImgs = [0, 1, 2, 3].map((i) => document.getElementById(`hCar${i}`));
  const nameEl = document.getElementById('heroCarName');
  const specEl = document.getElementById('heroCarSpec');

  if (sec) {
    sec.addEventListener('pointermove', (e) => {
      const r = sec.getBoundingClientRect();
      const nx = (e.clientX - r.left) / Math.max(1, r.width);
      const ny = (e.clientY - r.top) / Math.max(1, r.height);
      if (beam) {
        beam.style.background = `radial-gradient(circle 400px at ${nx * 100}% ${ny * 100}%, rgba(124, 216, 255, 0.28), rgba(46, 155, 255, 0.1) 46%, transparent 74%)`;
      }
      carImgs.forEach((im) => {
        if (im && im.classList.contains('is-shown')) {
          im.style.transform = `scale(1.03) translate(${(0.5 - nx) * 14}px, ${(0.5 - ny) * 10}px)`;
        }
      });
    });
  }

  document.querySelectorAll('[data-hero-car]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const i = Number(btn.dataset.heroCar) || 0;
      document.querySelectorAll('[data-hero-car]').forEach((b) => b.classList.toggle('is-active', b === btn));
      carImgs.forEach((im, idx) => { if (im) im.classList.toggle('is-shown', idx === i); });
      const info = HERO_CARS[i];
      if (info) {
        if (nameEl) nameEl.textContent = info.name;
        if (specEl) specEl.textContent = info.spec;
      }
    });
  });
}

/* ==================== 4. LIVE NIGHT-HIGHWAY HEADLIGHT & WINDSHIELD SIMULATOR ==================== */
function initOpticsSimulator() {
  const shell = document.getElementById('highwayShell');
  const canvas = document.getElementById('opticsCanvas');
  const slider = document.getElementById('headlightSlider');
  const lumenEl = document.getElementById('lumenVal');
  const distEl = document.getElementById('distVal');
  const clarityEl = document.getElementById('clarityVal');
  const pctLbl = document.getElementById('restorePctLabel');
  const btnCrack = document.getElementById('btnCrackToggle');
  const btnRain = document.getElementById('btnRainToggle');
  const btnAdd = document.getElementById('btnAddOpticsToCalc');

  if (!shell || !canvas) return;
  const ctx = canvas.getContext('2d');

  let W = 800, H = 480, dpr = 1;
  let scrollT = 0;

  const raindrops = Array.from({ length: 75 }, () => ({
    x: Math.random(),
    y: Math.random(),
    len: 10 + Math.random() * 18,
    spd: 0.012 + Math.random() * 0.016,
  }));

  function resize() {
    const r = shell.getBoundingClientRect();
    if (r.width < 10 || r.height < 10) return;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = r.width;
    H = r.height;
    canvas.width = Math.floor(W * dpr);
    canvas.height = Math.floor(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  window.__resizeOptics = resize;
  window.addEventListener('resize', resize);

  function updateReadouts() {
    const q = restoreValue / 100;
    const lumens = Math.round(380 + q * 2270);
    const meters = Math.round(31 + q * 89);
    if (lumenEl) lumenEl.textContent = `${lumens.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} лм`;
    if (distEl) distEl.textContent = `${meters} м`;

    if (clarityEl) {
      clarityEl.classList.remove('val-cyan', 'val-warn');
      if (glassCrackOn) {
        clarityEl.textContent = '⚠ Трещина стекла';
        clarityEl.classList.add('val-warn');
      } else if (q < 0.35) {
        clarityEl.textContent = 'Мутный жёлтый';
        clarityEl.classList.add('val-warn');
      } else if (q < 0.78) {
        clarityEl.textContent = 'Полировка (50%)';
        clarityEl.classList.add('val-cyan');
      } else {
        clarityEl.textContent = 'Кристалл + PPF';
        clarityEl.classList.add('val-cyan');
      }
    }

    if (pctLbl) {
      pctLbl.textContent = q < 0.25
        ? `${restoreValue}% — Мутные фары (опасно ночью)`
        : q < 0.75
          ? `${restoreValue}% — Частичное восстановление`
          : `${restoreValue}% — После реставрации (+${Math.round(q * 280)}%)`;
    }
  }

  function drawWindshieldCrack(c) {
    const cx = W * 0.62;
    const cy = H * 0.42;
    c.save();
    // Impact bullseye
    const g = c.createRadialGradient(cx, cy, 1, cx, cy, 24);
    g.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
    g.addColorStop(0.35, 'rgba(180, 232, 255, 0.5)');
    g.addColorStop(1, 'transparent');
    c.fillStyle = g;
    c.beginPath();
    c.arc(cx, cy, 24, 0, Math.PI * 2);
    c.fill();

    // Jagged spiderweb glass fracture lines
    const rays = [
      [[-4, -2], [-48, -28], [-98, -42], [-152, -74]],
      [[3, -4], [42, -36], [96, -58], [160, -88]],
      [[5, 2], [54, 18], [122, 52], [190, 96]],
      [[2, 6], [16, 48], [32, 108]],
      [[-3, 5], [-34, 44], [-86, 86], [-132, 118]],
      [[-6, 0], [-62, 6], [-116, 20]],
      [[0, -6], [-12, -52], [6, -98]],
    ];
    c.strokeStyle = 'rgba(232, 246, 255, 0.85)';
    c.lineWidth = 1.4;
    c.shadowColor = 'rgba(124, 216, 255, 0.8)';
    c.shadowBlur = 6;
    for (const pts of rays) {
      c.beginPath();
      c.moveTo(cx, cy);
      for (const [dx, dy] of pts) c.lineTo(cx + dx, cy + dy);
      c.stroke();
    }
    // Concentric stress rings
    c.lineWidth = 0.9;
    c.strokeStyle = 'rgba(210, 238, 255, 0.55)';
    for (const r of [14, 29, 48]) {
      c.beginPath();
      c.arc(cx, cy, r, 0.2, Math.PI * 1.75);
      c.stroke();
    }

    // Floating warning pill next to crack
    c.shadowBlur = 0;
    c.fillStyle = 'rgba(18, 12, 8, 0.86)';
    c.strokeStyle = 'rgba(255, 184, 77, 0.85)';
    c.lineWidth = 1;
    const bw = 248, bh = 30;
    const bx = Math.min(W - bw - 18, cx - 30);
    const by = cy - 48;
    c.beginPath();
    c.roundRect(bx, by, bw, bh, 8);
    c.fill();
    c.stroke();
    c.fillStyle = '#ffd591';
    c.font = '600 11px "JetBrains Mono", monospace';
    c.fillText('⚠ ТРЕЩИНА · ЗАМЕНА СТЕКЛА ЗА 1 ДЕНЬ', bx + 11, by + 19);
    c.restore();
  }

  function renderFrame() {
    scrollT += 0.028;
    if (W > 20 && H > 20 && currentPanel === 1) {
      const q = restoreValue / 100;
      const horizonY = H * 0.43;
      const vpX = W * 0.5;

      ctx.clearRect(0, 0, W, H);

      // 1. Midnight sky + subtle treeline
      const sky = ctx.createLinearGradient(0, 0, 0, horizonY);
      sky.addColorStop(0, '#02050c');
      sky.addColorStop(0.65, '#071226');
      sky.addColorStop(1, '#0c1c36');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, horizonY);

      // Distant pine forest treeline silhouette along М-11
      ctx.fillStyle = '#040811';
      ctx.beginPath();
      ctx.moveTo(0, horizonY);
      for (let x = 0; x <= W; x += 22) {
        const treeH = Math.abs(x - vpX) < W * 0.14 ? 4 : 10 + Math.sin(x * 0.07) * 9 + Math.cos(x * 0.19) * 5;
        ctx.lineTo(x, horizonY - treeH);
      }
      ctx.lineTo(W, horizonY);
      ctx.closePath();
      ctx.fill();

      // 2. Dark wet asphalt highway surface
      const roadBg = ctx.createLinearGradient(0, horizonY, 0, H);
      roadBg.addColorStop(0, '#04070e');
      roadBg.addColorStop(0.45, '#090e18');
      roadBg.addColorStop(1, '#0e1420');
      ctx.fillStyle = roadBg;
      ctx.fillRect(0, horizonY, W, H - horizonY);

      // Perspective asphalt polygon
      ctx.fillStyle = '#0c111b';
      ctx.beginPath();
      ctx.moveTo(vpX - W * 0.06, horizonY);
      ctx.lineTo(vpX + W * 0.06, horizonY);
      ctx.lineTo(W * 0.96, H);
      ctx.lineTo(W * 0.04, H);
      ctx.closePath();
      ctx.fill();

      // 3. DUAL HEADLIGHT PROJECTION BEAMS (interpolates murky yellow -> razor Arctic Xenon!)
      const rCol = Math.round(220 - q * 72); // 220 yellow -> 148 icy cyan-white
      const gCol = Math.round(170 + q * 62); // 170 -> 232
      const bCol = Math.round(55 + q * 200); // 55 -> 255
      const reachY = H - (H - horizonY) * (0.34 + q * 0.65);

      ctx.save();
      ctx.globalCompositeOperation = 'screen';

      // Left & right projector light cones with soft feathered volumetric edges
      const emitters = [W * 0.31, W * 0.69];
      for (const ex of emitters) {
        const spreadTop = W * (0.14 + q * 0.24);
        const coneG = ctx.createLinearGradient(ex, H * 0.88, vpX, reachY);
        coneG.addColorStop(0, `rgba(${rCol}, ${gCol}, ${bCol}, ${0.24 + q * 0.42})`);
        coneG.addColorStop(0.55, `rgba(${rCol}, ${gCol}, ${bCol}, ${0.12 + q * 0.24})`);
        coneG.addColorStop(1, 'transparent');

        ctx.save();
        ctx.filter = `blur(${Math.round(14 - q * 5)}px)`;
        ctx.fillStyle = coneG;
        ctx.beginPath();
        ctx.moveTo(ex - 26, H * 0.92);
        ctx.lineTo(ex + 26, H * 0.92);
        ctx.lineTo(vpX + spreadTop, reachY);
        ctx.lineTo(vpX - spreadTop, reachY);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      // Crisp ECE asymmetric LED beam cut-off hot-zone when restored!
      if (q > 0.35) {
        const hotG = ctx.createRadialGradient(vpX, horizonY + (H - horizonY) * 0.24, 16, vpX, horizonY + (H - horizonY) * 0.34, W * (0.28 + q * 0.16));
        hotG.addColorStop(0, `rgba(215, 245, 255, ${(q - 0.35) * 0.52})`);
        hotG.addColorStop(0.55, `rgba(74, 182, 255, ${(q - 0.35) * 0.22})`);
        hotG.addColorStop(1, 'transparent');
        ctx.fillStyle = hotG;
        ctx.fillRect(0, horizonY - 8, W, H - horizonY + 8);
      }

      // Ugly dirty yellow glare fog directly in front of driver when headlights are yellowed/oxidized!
      if (q < 0.65) {
        const fogAlpha = (0.65 - q) * 0.42;
        const hazeG = ctx.createRadialGradient(vpX, H * 0.72, 20, vpX, H * 0.65, W * 0.45);
        hazeG.addColorStop(0, `rgba(212, 164, 52, ${fogAlpha})`);
        hazeG.addColorStop(1, 'transparent');
        ctx.fillStyle = hazeG;
        ctx.fillRect(0, horizonY, W, H - horizonY);
      }
      ctx.restore();

      // 4. Illuminated highway shoulder lines & scrolling center dashes
      const lineAlpha = 0.22 + q * 0.72;
      ctx.strokeStyle = `rgba(${rCol + 25}, ${gCol + 18}, ${Math.min(255, bCol + 25)}, ${lineAlpha})`;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(vpX - W * 0.055, horizonY);
      ctx.lineTo(W * 0.08, H);
      ctx.moveTo(vpX + W * 0.055, horizonY);
      ctx.lineTo(W * 0.92, H);
      ctx.stroke();

      // Animated dashed center lane dividers
      ctx.fillStyle = `rgba(230, 245, 255, ${0.2 + q * 0.75})`;
      for (let d = 0; d < 8; d++) {
        const frac = ((d / 8) + scrollT * 0.18) % 1;
        const p1 = frac * frac;
        const p2 = Math.min(1, (frac + 0.065) * (frac + 0.065));
        const y1 = horizonY + p1 * (H - horizonY);
        const y2 = horizonY + p2 * (H - horizonY);
        const w1 = 1 + p1 * 7;
        const w2 = 1 + p2 * 9;
        // Fade out beyond headlight reach!
        if (y2 < reachY) continue;
        ctx.beginPath();
        ctx.moveTo(vpX - w1 / 2, y1);
        ctx.lineTo(vpX + w1 / 2, y1);
        ctx.lineTo(vpX + w2 / 2, y2);
        ctx.lineTo(vpX - w2 / 2, y2);
        ctx.closePath();
        ctx.fill();
      }

      // 5. Distant roadside reflective highway sign (`90 м`) — pops into crystal clarity as headlights restore!
      const signVis = Math.max(0.08, Math.pow(q, 1.35));
      const sx = vpX + W * 0.19;
      const sy = horizonY + (H - horizonY) * 0.14;
      ctx.save();
      ctx.globalAlpha = signVis;
      // Post
      ctx.strokeStyle = '#7e93ad';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(sx, sy + 56);
      ctx.stroke();
      // Reflective blue/white sign board
      ctx.fillStyle = '#0e4fa8';
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(sx - 44, sy - 26, 88, 30, 5);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.font = '700 10px "JetBrains Mono", monospace';
      ctx.fillText('ЗЕЛЕНОГРАД', sx - 35, sy - 7);
      ctx.restore();

      // 6. Distant reflective hazard marker / silhouette on left shoulder (`105 м`)
      const hazVis = Math.max(0.05, Math.pow(q, 1.55));
      const hx = vpX - W * 0.13;
      const hy = horizonY + (H - horizonY) * 0.18;
      ctx.save();
      ctx.globalAlpha = hazVis;
      ctx.fillStyle = '#ff6d4d';
      ctx.shadowColor = '#ff6d4d';
      ctx.shadowBlur = 12 * q;
      ctx.beginPath();
      ctx.moveTo(hx, hy - 18);
      ctx.lineTo(hx + 12, hy + 16);
      ctx.lineTo(hx - 12, hy + 16);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(hx - 6, hy - 2, 12, 4);
      ctx.fillRect(hx - 8, hy + 6, 16, 4);
      ctx.restore();

      // 7. Distance horizon ruler line (`110 м` / `35 м`)
      ctx.save();
      ctx.strokeStyle = `rgba(${rCol}, ${gCol}, ${bCol}, 0.55)`;
      ctx.setLineDash([5, 6]);
      ctx.beginPath();
      ctx.moveTo(vpX - W * 0.24, reachY);
      ctx.lineTo(vpX + W * 0.24, reachY);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = q > 0.45 ? '#8be0ff' : '#ffd591';
      ctx.font = '600 10.5px "JetBrains Mono", monospace';
      const distMeters = Math.round(31 + q * 89);
      ctx.fillText(`ГРАНИЦА СВЕТА · ${distMeters} м`, vpX - 66, Math.max(horizonY + 14, reachY - 7));
      ctx.restore();

      // 8. Rain streaks on night highway
      if (nightRainOn) {
        ctx.save();
        ctx.strokeStyle = `rgba(180, 224, 255, ${0.14 + q * 0.14})`;
        ctx.lineWidth = 1;
        for (const r of raindrops) {
          r.y += r.spd;
          r.x -= r.spd * 0.22;
          if (r.y > 1) { r.y = -0.05; r.x = Math.random() * 1.15; }
          if (r.x < -0.05) r.x = 1.05;
          const rx = r.x * W;
          const ry = r.y * H;
          ctx.beginPath();
          ctx.moveTo(rx, ry);
          ctx.lineTo(rx - 4, ry + r.len);
          ctx.stroke();
        }
        ctx.restore();
      }

      // 9. Optional windshield stone impact crack overlay
      if (glassCrackOn) drawWindshieldCrack(ctx);

      // 10. Sleek sculpted car hood silhouette framing bottom edge
      ctx.save();
      const hoodG = ctx.createLinearGradient(0, H * 0.82, 0, H);
      hoodG.addColorStop(0, '#0a111f');
      hoodG.addColorStop(1, '#020408');
      ctx.fillStyle = hoodG;
      ctx.beginPath();
      ctx.moveTo(0, H);
      ctx.lineTo(0, H * 0.87);
      ctx.quadraticCurveTo(W * 0.5, H * 0.77, W, H * 0.87);
      ctx.lineTo(W, H);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = `rgba(${rCol}, ${gCol}, ${bCol}, ${0.22 + q * 0.35})`;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(W * 0.06, H * 0.86);
      ctx.quadraticCurveTo(W * 0.5, H * 0.77, W * 0.94, H * 0.86);
      ctx.stroke();
      ctx.restore();
    }
    requestAnimationFrame(renderFrame);
  }
  renderFrame();

  if (slider) {
    slider.addEventListener('input', () => {
      restoreValue = Number(slider.value);
      updateReadouts();
    });
  }

  document.querySelectorAll('[data-hl]').forEach((btn) => {
    btn.addEventListener('click', () => {
      restoreValue = Number(btn.dataset.hl);
      if (slider) slider.value = restoreValue;
      updateReadouts();
    });
  });

  if (btnCrack) {
    btnCrack.addEventListener('click', () => {
      glassCrackOn = !glassCrackOn;
      btnCrack.classList.toggle('is-active', glassCrackOn);
      btnCrack.textContent = glassCrackOn ? '🪨 Трещина на лобовом: ВКЛ' : '🪨 Трещина на лобовом: ВЫКЛ';
      updateReadouts();
    });
  }

  if (btnRain) {
    btnRain.classList.toggle('is-active', nightRainOn);
    btnRain.addEventListener('click', () => {
      nightRainOn = !nightRainOn;
      btnRain.classList.toggle('is-active', nightRainOn);
      btnRain.textContent = nightRainOn ? '🌧 Ночной дождь: ВКЛ' : '🌧 Ночной дождь: ВЫКЛ';
    });
  }

  if (btnAdd) {
    btnAdd.addEventListener('click', () => {
      chosenIds.add('headlights');
      if (glassCrackOn) chosenIds.add('autoglass');
      renderCalc();
      goToPanel(3);
    });
  }

  updateReadouts();
}

/* ==================== 5. REAL CASES GALLERY + 2.4× OPTICAL LOUPE ==================== */
function initCasesGallery() {
  const grid = document.getElementById('casesGrid');
  const frame = document.getElementById('inspectorFrame');
  const img = document.getElementById('inspectorImg');
  const loupe = document.getElementById('inspectorLoupe');
  const tagEl = document.getElementById('caseTag');
  const titleEl = document.getElementById('caseTitle');
  const descEl = document.getElementById('caseDesc');
  const priceEl = document.getElementById('caseEstPrice');
  const btnToCalc = document.getElementById('btnCaseToCalc');

  function selectCase(id) {
    const item = CASES.find((c) => c.id === id) || CASES[0];
    activeCaseId = item.id;
    if (img) img.src = item.img;
    if (tagEl) tagEl.textContent = item.tag;
    if (titleEl) titleEl.textContent = item.title;
    if (descEl) descEl.textContent = item.desc;
    if (priceEl) priceEl.textContent = item.est;
    document.querySelectorAll('.case-thumb-btn').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.cid === item.id);
    });
  }

  if (grid) {
    grid.innerHTML = CASES.map((c) => `
      <button class="case-thumb-btn ${c.id === activeCaseId ? 'is-active' : ''}" data-cid="${c.id}">
        <img src="${c.img}" alt="${c.short}" />
        <div><strong>${c.short}</strong><small>${c.sub}</small></div>
      </button>
    `).join('');

    grid.querySelectorAll('.case-thumb-btn').forEach((btn) => {
      btn.addEventListener('click', () => selectCase(btn.dataset.cid));
    });
  }

  if (frame && img && loupe) {
    const zoom = 2.4;
    frame.addEventListener('pointerenter', () => {
      loupe.style.opacity = '1';
      loupe.style.backgroundImage = `url('${img.src}')`;
    });
    frame.addEventListener('pointerleave', () => {
      loupe.style.opacity = '0';
    });
    frame.addEventListener('pointermove', (e) => {
      const r = frame.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      const sz = 164;
      loupe.style.backgroundImage = `url('${img.src}')`;
      loupe.style.left = `${x - sz / 2}px`;
      loupe.style.top = `${y - sz / 2}px`;
      loupe.style.backgroundSize = `${r.width * zoom}px ${r.height * zoom}px`;
      loupe.style.backgroundPosition = `${-(x * zoom - sz / 2)}px ${-(y * zoom - sz / 2)}px`;
    });
  }

  if (btnToCalc) {
    btnToCalc.addEventListener('click', () => {
      const item = CASES.find((c) => c.id === activeCaseId);
      if (item && item.calcId) {
        if (item.calcId === 'ppf_full') chosenIds.delete('ppf_risk');
        if (item.calcId === 'ppf_risk') chosenIds.delete('ppf_full');
        chosenIds.add(item.calcId);
        renderCalc();
      }
      goToPanel(3);
    });
  }

  selectCase('headlight_split');
}

/* ==================== 6. CALCULATOR & @TochkaGlyantsa MESSAGE BUILDER ==================== */
function renderCalc() {
  const cards = document.getElementById('tariffCards');
  const list = document.getElementById('csList');
  const clsEl = document.getElementById('csClass');
  const discRow = document.getElementById('csDiscRow');
  const discEl = document.getElementById('csDisc');
  const totEl = document.getElementById('csTotal');
  const timeEl = document.getElementById('csTime');
  const comboEl = document.getElementById('comboTag');
  const preEl = document.getElementById('msgPreview');
  const tgBtn = document.getElementById('btnSendTg');
  const waBtn = document.getElementById('btnSendWa');
  const carIn = document.getElementById('carInput');

  if (cards) {
    cards.innerHTML = TARIFFS.map((t) => {
      const on = chosenIds.has(t.id);
      const pr = Math.round((t.price * classMult) / 500) * 500;
      const tm = t.hrs >= 24 ? `${Math.round(t.hrs / 24)} дн.` : `${t.hrs} ч.`;
      return `
        <button class="t-card ${on ? 'is-picked' : ''}" data-tid="${t.id}">
          <div>
            <div class="t-head"><span class="t-badge">${t.badge}</span><span class="t-check">✓</span></div>
            <div class="t-title">${t.title}</div>
            <div class="t-desc">${t.desc}</div>
          </div>
          <div class="t-foot"><span class="t-price">от ${rub(pr)}</span><span class="t-time">~${tm}</span></div>
        </button>
      `;
    }).join('');

    cards.querySelectorAll('[data-tid]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.tid;
        const item = TARIFFS.find((x) => x.id === id);
        if (chosenIds.has(id)) {
          chosenIds.delete(id);
        } else {
          if (item && item.group === 'ppf') {
            TARIFFS.filter((x) => x.group === 'ppf').forEach((x) => chosenIds.delete(x.id));
          }
          chosenIds.add(id);
        }
        renderCalc();
      });
    });
  }

  const picked = TARIFFS.filter((t) => chosenIds.has(t.id));
  let sub = 0, hrs = 0;

  if (list) {
    if (!picked.length) {
      list.innerHTML = `<div class="cs-item"><span>Выберите услуги слева</span><strong>0 ₽</strong></div>`;
    } else {
      list.innerHTML = picked.map((t) => {
        const pr = Math.round((t.price * classMult) / 500) * 500;
        sub += pr;
        hrs += t.hrs;
        return `<div class="cs-item"><span>${t.title}</span><strong>${rub(pr)}</strong></div>`;
      }).join('');
    }
  }

  const combo = picked.length >= 2;
  const disc = combo ? Math.round((sub * 0.1) / 100) * 100 : 0;
  const total = sub - disc;

  if (clsEl) clsEl.textContent = className;
  if (discRow) discRow.hidden = !combo;
  if (discEl) discEl.textContent = `−${rub(disc)}`;
  if (totEl) totEl.textContent = rub(total);
  if (comboEl) {
    comboEl.classList.toggle('is-active', combo);
    comboEl.textContent = combo ? 'Комбо −10% активно' : '−10% при выборе от 2 услуг';
  }
  if (timeEl) {
    timeEl.textContent = hrs === 0 ? '—' : hrs <= 10 ? `~${hrs} ч. (1 день)` : `${Math.max(1, Math.ceil(hrs / 16))}–${Math.ceil(hrs / 12) + 1} дн.`;
  }

  const carTxt = carIn && carIn.value.trim() ? carIn.value.trim() : 'не указан';
  const lines = picked.map((t) => `• ${t.title}`).join('\n') || '• Консультация по услугам';
  const msg =
    `Здравствуйте! Рассчитал услуги в «Точке Глянца» (Зеленоград):\n` +
    `Авто: ${carTxt} (${className})\n` +
    `${lines}\n` +
    `Ориентир: ${rub(total)}${combo ? ' (с комбо −10%)' : ''}. Подскажите свободные окна?`;

  if (preEl) preEl.textContent = msg;
  const enc = encodeURIComponent(msg);
  if (tgBtn) tgBtn.href = `https://t.me/TochkaGlyantsa?text=${enc}`;
  if (waBtn) waBtn.href = `https://wa.me/79161183055?text=${enc}`;
}

function initCalculator() {
  document.querySelectorAll('[data-mult]').forEach((btn) => {
    btn.addEventListener('click', () => {
      classMult = Number(btn.dataset.mult) || 1.0;
      className = btn.dataset.cls || 'Седан / Хэтчбек';
      document.querySelectorAll('[data-mult]').forEach((b) => b.classList.toggle('is-active', b === btn));
      renderCalc();
    });
  });

  const inp = document.getElementById('carInput');
  if (inp) inp.addEventListener('input', renderCalc);
  renderCalc();
}

/* ==================== 7. VISIT & FAQ ==================== */
function initVisit() {
  const faq = document.getElementById('faqPane');
  const why = document.getElementById('whyPane');

  if (faq) {
    faq.innerHTML = FAQ_ITEMS.map((item, i) => `
      <div class="fq-card ${i === 0 ? 'is-open' : ''}">
        <button class="fq-q"><span>${item.q}</span><span>+</span></button>
        <div class="fq-a">${item.a}</div>
      </div>
    `).join('');

    faq.querySelectorAll('.fq-q').forEach((btn) => {
      btn.addEventListener('click', () => {
        const card = btn.closest('.fq-card');
        if (card) card.classList.toggle('is-open');
      });
    });
  }

  document.querySelectorAll('[data-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const tab = btn.dataset.tab;
      document.querySelectorAll('[data-tab]').forEach((b) => b.classList.toggle('is-active', b === btn));
      if (why) why.hidden = tab !== 'why';
      if (faq) faq.hidden = tab !== 'faq';
    });
  });
}

/* ==================== BOOT ==================== */
document.addEventListener('DOMContentLoaded', () => {
  initPrismBg();
  initNavigation();
  initHero();
  initOpticsSimulator();
  initCasesGallery();
  initCalculator();
  initVisit();
});
