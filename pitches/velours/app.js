/* ==================== ВЕЛЮР v2 · ROYAL VELVET & CHROME CINEMA ==================== */

const HERO_SCENES = [
  { label: 'СЦЕНА 01 · ЗЕРКАЛЬНЫЙ ГЛЯНЕЦ 9H', m1: 'Керамика 9H', m2: '99.2 GU', m3: '1–3 года' },
  { label: 'СЦЕНА 02 · БРОНЕПЛЁНКА PPF', m1: 'PPF 200 мкм', m2: 'Антискол', m3: '5–7 лет' },
  { label: 'СЦЕНА 03 · ДЕТЕЙЛИНГ-УХОД', m1: '3-фазная мойка', m2: 'Гидрофоб', m3: 'Без риски' },
];

const MATERIALS = {
  velvet_bordeaux: {
    kicker: 'ФИРМЕННЫЙ ФИНИШ ВЕЛЮР',
    badge: 'БОРДОВЫЙ ВЕЛЮР · САТИН-МАТ',
    title: 'Бордовый Велюр Сатин',
    price: 'от 180 000 ₽',
    desc: 'Глубокий цвет тёмного бургунди с бархатным сатиновым бликом. Скрывает мелкую паутинку, меняет характер кузова и держит удары трассового гравия.',
    thick: '200 мкм',
    life: '5–7 лет',
    heal: 'Термо 60°C',
    time: '4–5 дней',
    calcId: 'ppf_full',
    // PBR colors
    cTop: '#9e1945',
    cMid: '#520822',
    cLow: '#19030c',
    specColor: 'rgba(255, 200, 218, 0.34)',
    specSharp: 0.42,
    underglow: 'rgba(212, 30, 83, 0.42)',
    caliper: '#f0cf95',
    mode: 'satin',
  },
  obsidian_ppf: {
    kicker: 'КРИСТАЛЬНАЯ БРОНЯ PPF',
    badge: 'ЧЁРНЫЙ ГЛЯНЕЦ · PPF 200 мкм',
    title: 'Прозрачный PPF 200 мкм',
    price: 'от 80 000 ₽',
    desc: 'Невидимая полиуретановая броня без шагрени и желтизны. Усиливает зеркальную глубину родного лака и самовосстанавливает царапины при нагреве.',
    thick: '200 мкм',
    life: '5–7 лет',
    heal: 'Термо 60°C',
    time: '2–4 дня',
    calcId: 'ppf_risk',
    cTop: '#313647',
    cMid: '#12151f',
    cLow: '#040508',
    specColor: 'rgba(255, 255, 255, 0.78)',
    specSharp: 0.92,
    underglow: 'rgba(240, 207, 149, 0.28)',
    caliper: '#e32645',
    mode: 'gloss',
  },
  forged_carbon: {
    kicker: '3D-СТАЙЛИНГ ЭЛЕМЕНТОВ',
    badge: 'КОВАНЫЙ КАРБОН · 3D-ФАКТУРА',
    title: 'Кованый Карбон 3D',
    price: 'от 25 000 ₽',
    desc: 'Оклейка капота, крыши, зеркал, диффузора или всего кузова премиальной фактурой кованого карбона с живым оптическим переливом под светом.',
    thick: '185 мкм',
    life: 'до 5 лет',
    heal: 'УФ-защита',
    time: '1–3 дня',
    calcId: 'vinyl_carbon',
    cTop: '#3d424f',
    cMid: '#1a1d24',
    cLow: '#090a0e',
    specColor: 'rgba(235, 240, 255, 0.45)',
    specSharp: 0.65,
    underglow: 'rgba(180, 195, 225, 0.25)',
    caliper: '#f0b840',
    mode: 'carbon',
  },
  british_emerald: {
    kicker: 'ЦВЕТНОЙ ПОЛИУРЕТАН',
    badge: 'БРИТАНСКИЙ ИЗУМРУД · ГЛЯНЕЦ',
    title: 'Изумрудный Полиуретан',
    price: 'от 180 000 ₽',
    desc: 'Благородный British Racing Green с мокрым зеркальным блеском и полной антигравийной защитой кузова на 5–7 лет.',
    thick: '195 мкм',
    life: '5–7 лет',
    heal: 'Термо 60°C',
    time: '4–6 дней',
    calcId: 'ppf_full',
    cTop: '#169c65',
    cMid: '#074a30',
    cLow: '#02170f',
    specColor: 'rgba(180, 255, 224, 0.68)',
    specSharp: 0.88,
    underglow: 'rgba(22, 180, 118, 0.36)',
    caliper: '#f0cf95',
    mode: 'gloss',
  },
  liquid_chrome: {
    kicker: 'ЭКСКЛЮЗИВНЫЙ СТАЙЛИНГ',
    badge: 'ЖИДКИЙ ХРОМ · ЗЕРКАЛО',
    title: 'Жидкий Чёрный Хром',
    price: 'от 180 000 ₽',
    desc: 'Эффект жидкого полированного металла с контрастным отражением неба и огней города. Максимальное внимание на дороге и в шоуруме.',
    thick: '170 мкм',
    life: '3–5 лет',
    heal: 'Стойкий топ',
    time: '5–6 дней',
    calcId: 'ppf_full',
    cTop: '#dfe7f5',
    cMid: '#4c576b',
    cLow: '#11151f',
    specColor: 'rgba(255, 255, 255, 0.95)',
    specSharp: 1.0,
    underglow: 'rgba(195, 215, 255, 0.36)',
    caliper: '#e32645',
    mode: 'chrome',
  },
  platinum_satin: {
    kicker: 'АРХИТЕКТУРНЫЙ МАТ',
    badge: 'ПЛАТИНА САТИН · ШЁЛКОВЫЙ МАТ',
    title: 'Матовый Полиуретан Платина',
    price: 'от 180 000 ₽',
    desc: 'Превращает стандартный глянец в дорогой заводской матовый титан-сатин, одновременно защищая ЛКП от сколов, веток и зимних реагентов.',
    thick: '200 мкм',
    life: '5–7 лет',
    heal: 'Термо 60°C',
    time: '4–5 дней',
    calcId: 'ppf_full',
    cTop: '#cfd7e6',
    cMid: '#768094',
    cLow: '#2b303b',
    specColor: 'rgba(255, 255, 255, 0.42)',
    specSharp: 0.35,
    underglow: 'rgba(220, 230, 250, 0.26)',
    caliper: '#d41e53',
    mode: 'satin',
  },
};

const CATALOG = {
  detailing: {
    kicker: 'КАТЕГОРИЯ 01 / 03',
    title: 'Детейлинг и технический уход',
    items: [
      { n: 'Консультация детейлера и диагностика', d: 'Подбор связки работ под состояние кузова и бюджет', p: 'Бесплатно' },
      { n: 'Химчистка салона с парогенераторами', d: 'Сиденья, потолок, ковры, пластик, воздуховоды · 3–8 ч', p: 'от 14 000 ₽' },
      { n: 'Химчистка тормозной системы', d: 'Суппорты, колёсные арки и внутренние полки дисков', p: 'от 6 500 ₽' },
      { n: 'Детейлинг моторного отсека', d: 'Безопасная диэлектрическая мойка и консервация', p: 'от 5 000 ₽' },
      { n: 'Детейлинг-полировка деталей авто', d: 'Локальное снятие потёртостей и восстановление блеска', p: 'от 4 500 ₽' },
      { n: 'Удаление сколов ЛКП', d: 'Локальная подкраска в цвет и выравнивание лака', p: 'от 2 500 ₽' },
      { n: 'Диагностика авто перед защитой', d: 'Осмотр ЛКП, оптики и зон риска под инспекционным светом', p: 'При визите' },
    ],
  },
  interior: {
    kicker: 'КАТЕГОРИЯ 02 / 03',
    title: 'Тюнинг и комфорт интерьера',
    items: [
      { n: 'Шумоизоляция и виброизоляция салона', d: 'Двери, арки, пол и багажник премиальными матами', p: 'от 35 000 ₽' },
      { n: 'Консервация и озонация интерьера', d: 'Защита кожи от износа и полное удаление запахов', p: 'от 5 500 ₽' },
      { n: 'Ремонт и перетяжка салона', d: 'Руль, подлокотники, дверные карты и реставрация кожи', p: 'По запросу' },
      { n: 'Установка обогрева руля и сидений', d: 'Скрытая интеграция под заводской дизайн интерьера', p: 'По запросу' },
    ],
  },
  exterior: {
    kicker: 'КАТЕГОРИЯ 03 / 03',
    title: 'Тюнинг и стайлинг экстерьера',
    items: [
      { n: 'Оклейка автовинилом, карбоном, хромом, PPF', d: 'Бронеплёнка до 7 лет — зоны риска или полный кузов', p: '80к / 180к ₽' },
      { n: 'Полировка авто и нанокерамика', d: 'Удаление паутинки и защита глянца на 1–3 года', p: '20 000 ₽' },
      { n: 'Защита лобового стекла и оптики', d: 'Бронирование от камней, пескоструя и помутнения', p: '25к / 10к ₽' },
      { n: 'Винилография и аэрография', d: 'Индивидуальный дизайн-проект и оклейка кузова', p: 'По макету' },
      { n: 'Удаление вмятин и царапин', d: 'Выправление геометрии кузова с сохранением ЛКП', p: 'от 4 000 ₽' },
      { n: 'Хромирование деталей и антихром', d: 'Стайлинг молдингов, решёток радиатора и шильдиков', p: 'от 18 000 ₽' },
      { n: 'Восстановление, покраска, реставрация', d: 'Локальная окраска и предпродажная подготовка', p: 'По осмотру' },
    ],
  },
};

const SERVICES = [
  { id: 'ppf_risk', tag: 'АКЦИЯ', title: 'Бронеплёнка PPF · зоны риска', desc: 'Капот, передние крылья, бампер, зеркала, фары, пороги', price: 80000, hrs: 24, group: 'ppf' },
  { id: 'ppf_full', tag: 'АКЦИЯ', title: 'Бронеплёнка PPF · полный кузов', desc: 'Полная защита всех окрашенных элементов, крыши и дверей', price: 180000, hrs: 72, group: 'ppf' },
  { id: 'polish_ceramic', tag: 'АКЦИЯ · ХИТ', title: 'Полировка + керамика (1–3 года)', desc: 'Снимаем паутинку и матовость, закрепляем 9H гидрофоб', price: 20000, hrs: 12 },
  { id: 'windshield', tag: 'АКЦИЯ', title: 'Защита лобового стекла', desc: 'Бронирование от сколов, камней и затирания дворниками', price: 25000, hrs: 4 },
  { id: 'optics', tag: 'АКЦИЯ', title: 'Защита оптики (фары + ПТФ)', desc: 'Полиуретан сохраняет прозрачность оптики до 7 лет', price: 10000, hrs: 2 },
  { id: 'interior_clean', tag: 'УХОД', title: 'Полная химчистка салона', desc: 'Сиденья, потолок, ковры, пластик, парогенератор и озонация', price: 14000, hrs: 6 },
  { id: 'brakes_clean', tag: 'СПЕЦУСЛУГА', title: 'Химчистка тормозной системы', desc: 'Очистка суппортов, колёсных арок и внутренних полок дисков', price: 6500, hrs: 3 },
  { id: 'tint_gost', tag: 'ГОСТ', title: 'Тонировка премиум-плёнкой', desc: '5% / 15% / 35% / 50% / 70% атермал — защита от перегрева', price: 8000, hrs: 3 },
  { id: 'vinyl_carbon', tag: 'СТАЙЛИНГ', title: 'Оклейка: карбон / винил элементов', desc: 'Крыша, зеркала, спойлер, диффузор или вставки салона', price: 25000, hrs: 8 },
  { id: 'antichrome', tag: 'СТАЙЛИНГ', title: 'Антихром / чёрный хром', desc: 'Оконные молдинги, решётка радиатора и декоративные акценты', price: 18000, hrs: 6 },
];

const FAQS = [
  { q: 'В чём разница между полной оклейкой и зонами риска?', a: 'Полная оклейка (180 000 ₽) защищает весь кузов, включая крышу, двери и задний бампер. Зоны риска (80 000 ₽) закрывают капот, крылья, бампер, зеркала, фары и пороги.' },
  { q: 'Насколько прочна полиуретановая плёнка?', a: 'Современный полиуретан держится 5–7 лет, не желтеет от УФ, гасит удары трассового гравия и затягивает мелкие царапины при нагреве.' },
  { q: 'Нужно ли полировать кузов перед нанесением керамики?', a: 'Да, полировка обязательна перед керамикой — она убирает паутинку и даёт максимальную адгезию. По акции комплекс «Полировка + керамика» стоит 20 000 ₽.' },
  { q: 'Что входит в химчистку салона и сколько она идёт?', a: 'Глубокая очистка сидений, потолка, ковров, пластика и воздуховодов безопасной автохимией и парогенераторами. Длительность — от 3 до 8 часов.' },
  { q: 'Можно ли приехать на одну конкретную услугу?', a: 'Конечно! Можно сделать одну позицию (например, оптику за 10 000 ₽ или химчистку тормозной системы) или собрать комплекс со скидкой −10%.' },
  { q: 'Как заехать в ваш бокс в ТЦ «М30»?', a: 'Мы находимся в тёплом паркинге ТЦ «М30» на −2 этаже (Боровское шоссе, 30А). Удобно оставить машину, сходить в ТЦ или дойти за 3 минуты до м. Новопеределкино.' },
];

/* ==================== GLOBAL STATE ==================== */
let activeScene = 0;
let wipeLock = false;
let activeMat = 'velvet_bordeaux';
let armorEnabled = true;
let antichromeOn = false;
let ledTunnelOn = true;
let calcMult = 1.0;
let calcClass = 'Седан / Купе';
const picked = new Set(['ppf_risk', 'polish_ceramic']);

const fmtRub = (v) => Math.round(v).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' ₽';

/* ==================== 1. AMBIENT SILK RIBBON CANVAS ==================== */
function initAmbientBg() {
  const c = document.getElementById('ambientCanvas');
  if (!c) return;
  const ctx = c.getContext('2d');
  let w = 0, h = 0, dpr = 1;
  let mx = 0.5, my = 0.5, sx = 0.5, sy = 0.5;

  const sparks = Array.from({ length: 30 }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: 0.7 + Math.random() * 1.6,
    vy: -0.00015 - Math.random() * 0.00022,
    a: 0.12 + Math.random() * 0.34,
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
  function tick() {
    t += 0.009;
    sx += (mx - sx) * 0.04;
    sy += (my - sy) * 0.04;
    ctx.clearRect(0, 0, w, h);

    for (let i = 0; i < 3; i++) {
      const y0 = h * (0.28 + i * 0.24) + (sy - 0.5) * 40;
      ctx.beginPath();
      for (let x = 0; x <= w; x += 50) {
        const nx = x / Math.max(1, w);
        const y = y0 + Math.sin(nx * 3.4 + t + i * 1.5) * 32 + Math.cos(nx * 6 - t * 0.6 + sx * 2) * 14;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = i === 1 ? 'rgba(240, 207, 149, 0.14)' : 'rgba(212, 30, 83, 0.15)';
      ctx.lineWidth = 1.1;
      ctx.stroke();
    }

    for (const p of sparks) {
      p.y += p.vy;
      if (p.y < -0.02) { p.y = 1.02; p.x = Math.random(); }
      ctx.beginPath();
      ctx.arc(p.x * w, p.y * h, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 232, 188, ${p.a})`;
      ctx.fill();
    }
    requestAnimationFrame(tick);
  }
  tick();
}

/* ==================== 2. NAVIGATION + CINEMA WIPE ==================== */
function switchScene(idx) {
  const target = Math.max(0, Math.min(4, Number(idx)));
  if (target === activeScene || wipeLock) return;
  wipeLock = true;

  const wipe = document.getElementById('cinemaWipe');
  const scenes = document.querySelectorAll('.scene');
  const railItems = document.querySelectorAll('.rail-item');
  const railGlow = document.getElementById('railGlow');

  if (wipe) wipe.classList.add('is-active');

  setTimeout(() => {
    scenes.forEach((el, i) => el.classList.toggle('is-active', i === target));
    railItems.forEach((btn, i) => btn.classList.toggle('is-active', i === target));
    if (railGlow) railGlow.style.top = `${target * 20}%`;
    activeScene = target;

    if (target === 1 && window.__resizeCarStudio) {
      requestAnimationFrame(() => window.__resizeCarStudio());
    }
    if (target === 2 && window.__initSwirlCanvas) {
      requestAnimationFrame(() => window.__initSwirlCanvas(false));
    }
  }, 145);

  setTimeout(() => {
    if (wipe) wipe.classList.remove('is-active');
    wipeLock = false;
  }, 400);
}

function initNav() {
  document.querySelectorAll('[data-go]').forEach((el) => {
    el.addEventListener('click', () => switchScene(el.dataset.go));
  });

  document.querySelectorAll('[data-quick-calc]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.quickCalc;
      if (id === 'ppf_risk') picked.delete('ppf_full');
      if (id === 'ppf_full') picked.delete('ppf_risk');
      picked.add(id);
      renderCalc();
      switchScene(3);
    });
  });

  window.addEventListener('keydown', (e) => {
    if (document.activeElement && document.activeElement.tagName === 'INPUT') return;
    if (e.key === 'ArrowRight' || e.key === 'PageDown') switchScene(activeScene + 1);
    if (e.key === 'ArrowLeft' || e.key === 'PageUp') switchScene(activeScene - 1);
  });
}

/* ==================== 3. HERO CINEMA PARALLAX + SPOTLIGHT ==================== */
function initHero() {
  const heroSec = document.querySelector('.scene-hero');
  const spot = document.getElementById('heroSpotlight');
  const emblem = document.getElementById('heroEmblem');
  const imgs = [
    document.getElementById('heroImg0'),
    document.getElementById('heroImg1'),
    document.getElementById('heroImg2'),
  ];

  if (heroSec) {
    heroSec.addEventListener('pointermove', (e) => {
      const r = heroSec.getBoundingClientRect();
      const nx = (e.clientX - r.left) / Math.max(1, r.width);
      const ny = (e.clientY - r.top) / Math.max(1, r.height);
      if (spot) {
        spot.style.background = `radial-gradient(circle 360px at ${nx * 100}% ${ny * 100}%, rgba(255, 234, 192, 0.34), rgba(212, 30, 83, 0.14) 44%, transparent 74%)`;
      }
      imgs.forEach((im) => {
        if (im && im.classList.contains('is-visible')) {
          im.style.transform = `scale(1.03) translate(${(0.5 - nx) * 14}px, ${(0.5 - ny) * 10}px)`;
        }
      });
      if (emblem) {
        emblem.style.transform = `perspective(600px) rotateY(${(nx - 0.5) * 10}deg) rotateX(${(0.5 - ny) * 8}deg)`;
      }
    });
  }

  document.querySelectorAll('[data-hero-scene]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.heroScene) || 0;
      const meta = HERO_SCENES[idx];
      document.querySelectorAll('[data-hero-scene]').forEach((b) => b.classList.toggle('is-active', b === btn));
      imgs.forEach((im, i) => {
        if (im) im.classList.toggle('is-visible', i === idx);
      });
      if (meta) {
        const l = document.getElementById('heroSceneLabel');
        const m1 = document.getElementById('heroMet1');
        const m2 = document.getElementById('heroMet2');
        const m3 = document.getElementById('heroMet3');
        if (l) l.textContent = meta.label;
        if (m1) m1.textContent = meta.m1;
        if (m2) m2.textContent = meta.m2;
        if (m3) m3.textContent = meta.m3;
      }
    });
  });
}

/* ==================== 4. 3D SHOWROOM GT SUPERCAR + GRAVEL ENGINE ==================== */
function initCarStudio() {
  const shell = document.getElementById('showroomShell');
  const canvas = document.getElementById('carStudioCanvas');
  if (!shell || !canvas) return;
  const ctx = canvas.getContext('2d');

  // Create crisp offscreen Forged Carbon marble-flake pattern once
  const carbonTile = document.createElement('canvas');
  carbonTile.width = 96;
  carbonTile.height = 96;
  const cctx = carbonTile.getContext('2d');
  cctx.fillStyle = '#111319';
  cctx.fillRect(0, 0, 96, 96);
  const flakes = [
    [6, 8, 22, 11, 0.3, '#2d323e'], [34, 4, 18, 9, -0.4, '#474f61'],
    [62, 12, 24, 10, 0.5, '#20242e'], [12, 32, 26, 12, -0.25, '#3b4252'],
    [48, 28, 20, 11, 0.65, '#191c24'], [72, 38, 18, 12, -0.5, '#4c5468'],
    [8, 60, 22, 10, 0.4, '#242934'], [36, 56, 26, 12, -0.3, '#333947'],
    [66, 66, 22, 11, 0.25, '#424a5c'], [20, 80, 24, 10, -0.6, '#1f232c'],
    [54, 82, 20, 9, 0.45, '#525b70'], [80, 84, 16, 10, -0.2, '#2a2f3b'],
  ];
  for (const [fx, fy, fw, fh, rot, col] of flakes) {
    cctx.save();
    cctx.translate(fx, fy);
    cctx.rotate(rot);
    cctx.fillStyle = col;
    cctx.beginPath();
    cctx.moveTo(-fw / 2, -fh / 3);
    cctx.lineTo(fw / 3, -fh / 2);
    cctx.lineTo(fw / 2, fh / 3);
    cctx.lineTo(-fw / 3, fh / 2);
    cctx.closePath();
    cctx.fill();
    cctx.restore();
  }
  const carbonPattern = ctx.createPattern(carbonTile, 'repeat');

  let W = 800, H = 480, dpr = 1;
  let lightX = 0.55, lightY = 0.3;
  let targetLX = 0.55, targetLY = 0.3;
  let time = 0;

  // Gravel impact state
  let projectiles = [];
  let shieldRings = [];
  let bareScratches = [];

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
  window.__resizeCarStudio = resize;
  window.addEventListener('resize', resize);

  shell.addEventListener('pointermove', (e) => {
    const r = shell.getBoundingClientRect();
    targetLX = Math.max(0.08, Math.min(0.92, (e.clientX - r.left) / Math.max(1, r.width)));
    targetLY = Math.max(0.08, Math.min(0.85, (e.clientY - r.top) / Math.max(1, r.height)));
  });

  // Helper: Trace exotic GT fastback coupe outer bodywork path in local car coords (-310..+310, y=0 is ground)
  function traceCarBody(c) {
    c.beginPath();
    // Rear diffuser / lower tail (-292, -48)
    c.moveTo(-292, -52);
    // Rear bumper sweep up to tail lip
    c.bezierCurveTo(-300, -76, -296, -104, -280, -116);
    // Active rear ducktail lip & fastback haunch
    c.bezierCurveTo(-266, -124, -222, -134, -184, -142);
    // Swooping coupe fastback roofline
    c.bezierCurveTo(-132, -180, -64, -196, 8, -194);
    // Windshield rake down to hood base
    c.bezierCurveTo(64, -192, 114, -162, 152, -138);
    // Long sculpted front hood descending to sharp nose
    c.bezierCurveTo(208, -132, 266, -118, 294, -92);
    // Aggressive front nose & LED splitter chin
    c.bezierCurveTo(306, -80, 308, -60, 298, -44);
    // Front lower splitter back toward front wheel arch
    c.lineTo(234, -40);
    // Front wheel arch cutout (center x=176, y=-54, r=52)
    c.arc(176, -54, 54, 0.22, Math.PI - 0.16, true);
    // Sculpted side skirt between axles
    c.lineTo(-116, -42);
    // Rear wheel arch cutout (center x=-172, y=-54, r=55)
    c.arc(-172, -54, 56, 0.18, Math.PI - 0.2, true);
    // Rear lower bumper
    c.lineTo(-278, -46);
    c.closePath();
  }

  function traceGreenhouse(c) {
    c.beginPath();
    c.moveTo(-150, -136);
    c.bezierCurveTo(-104, -172, -48, -184, 14, -182);
    c.bezierCurveTo(60, -180, 102, -155, 134, -134);
    c.bezierCurveTo(56, -128, -56, -128, -150, -136);
    c.closePath();
  }

  function drawWheel(c, wx, wy, radius, caliperCol, spin) {
    c.save();
    c.translate(wx, wy);

    // Outer tire
    const tireG = c.createRadialGradient(0, 0, radius * 0.62, 0, 0, radius);
    tireG.addColorStop(0, '#0c0d12');
    tireG.addColorStop(0.76, '#1a1c24');
    tireG.addColorStop(0.92, '#2a2d38');
    tireG.addColorStop(1, '#090a0e');
    c.fillStyle = tireG;
    c.beginPath();
    c.arc(0, 0, radius, 0, Math.PI * 2);
    c.fill();

    // Inner dark barrel
    const rimR = radius * 0.72;
    c.fillStyle = '#07080d';
    c.beginPath();
    c.arc(0, 0, rimR, 0, Math.PI * 2);
    c.fill();

    // Drilled carbon-ceramic brake rotor
    const discR = rimR * 0.78;
    const discG = c.createRadialGradient(0, 0, discR * 0.3, 0, 0, discR);
    discG.addColorStop(0, '#303440');
    discG.addColorStop(0.65, '#666d7e');
    discG.addColorStop(0.85, '#99a1b3');
    discG.addColorStop(1, '#3b404d');
    c.fillStyle = discG;
    c.beginPath();
    c.arc(0, 0, discR, 0, Math.PI * 2);
    c.fill();

    // High-performance painted brake caliper (highlights Velours brake detailing!)
    c.save();
    c.fillStyle = caliperCol;
    c.shadowColor = caliperCol;
    c.shadowBlur = 10;
    c.beginPath();
    c.arc(0, 0, discR * 0.94, -0.68, 0.55);
    c.arc(0, 0, discR * 0.58, 0.55, -0.68, true);
    c.closePath();
    c.fill();
    c.restore();

    // Forged Y-spoke alloy rim
    c.save();
    c.rotate(spin);
    const spokeCol = antichromeOn ? '#303440' : '#cfd6e5';
    c.strokeStyle = spokeCol;
    c.lineWidth = 2.4;
    for (let s = 0; s < 5; s++) {
      const ang = (s / 5) * Math.PI * 2;
      c.save();
      c.rotate(ang);
      c.beginPath();
      c.moveTo(0, 0);
      c.lineTo(rimR * 0.42, 0);
      c.lineTo(rimR * 0.96, -rimR * 0.24);
      c.moveTo(rimR * 0.42, 0);
      c.lineTo(rimR * 0.96, rimR * 0.24);
      c.stroke();
      c.restore();
    }
    // Outer forged lip
    c.strokeStyle = antichromeOn ? '#4c5261' : '#eef2fa';
    c.lineWidth = 2.6;
    c.beginPath();
    c.arc(0, 0, rimR, 0, Math.PI * 2);
    c.stroke();

    // Center lock nut
    c.fillStyle = '#151820';
    c.beginPath();
    c.arc(0, 0, 7.5, 0, Math.PI * 2);
    c.fill();
    c.strokeStyle = '#f0cf95';
    c.lineWidth = 1.5;
    c.stroke();
    c.restore();

    c.restore();
  }

  function renderCar(c, mat, isReflection) {
    c.save();

    // 1. Body fill with material shader
    traceCarBody(c);
    const bodyGrad = c.createLinearGradient(-300, -195, 300, -40);
    if (mat.mode === 'chrome') {
      const shift = (lightX - 0.5) * 0.22;
      bodyGrad.addColorStop(0, '#181d29');
      bodyGrad.addColorStop(Math.max(0.05, 0.22 + shift), '#eef3fc');
      bodyGrad.addColorStop(Math.max(0.15, 0.44 + shift), '#252c3b');
      bodyGrad.addColorStop(Math.min(0.88, 0.68 + shift), '#ffffff');
      bodyGrad.addColorStop(1, '#121620');
    } else {
      bodyGrad.addColorStop(0, mat.cLow);
      bodyGrad.addColorStop(0.28, mat.cMid);
      bodyGrad.addColorStop(0.56, mat.cTop);
      bodyGrad.addColorStop(0.84, mat.cMid);
      bodyGrad.addColorStop(1, mat.cLow);
    }
    c.fillStyle = bodyGrad;
    c.fill();

    // Clip all interior material reflections & damage strictly inside bodywork!
    c.save();
    traceCarBody(c);
    c.clip();

    // Forged Carbon texture strictly inside bodywork
    if (mat.mode === 'carbon' && carbonPattern) {
      c.save();
      c.globalAlpha = 0.72;
      c.fillStyle = carbonPattern;
      c.fillRect(-320, -210, 640, 210);
      c.restore();
    }

    // Dynamic cursor-driven overhead LED light-bar specular sweep across hood & roof
    const lx = (lightX - 0.5) * 440;
    const ly = -210 + lightY * 70;
    const specG = c.createRadialGradient(lx, ly + 40, 12, lx, ly + 40, mat.mode === 'satin' ? 280 : 210);
    specG.addColorStop(0, mat.specColor);
    specG.addColorStop(0.45, mat.mode === 'satin' ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.12)');
    specG.addColorStop(1, 'transparent');
    c.fillStyle = specG;
    c.fillRect(-320, -210, 640, 210);

    // Architectural LED light strip reflections gliding down body contour
    if (ledTunnelOn) {
      c.save();
      c.globalCompositeOperation = 'screen';
      for (let b = 0; b < 4; b++) {
        const bx = -240 + ((b * 165 + time * 42 + (lightX - 0.5) * 180) % 660);
        const lg = c.createLinearGradient(bx - 36, -195, bx + 28, -95);
        lg.addColorStop(0, 'transparent');
        lg.addColorStop(0.5, mat.mode === 'satin' ? 'rgba(255,244,220,0.12)' : 'rgba(255,248,232,0.28)');
        lg.addColorStop(1, 'transparent');
        c.fillStyle = lg;
        c.beginPath();
        c.moveTo(bx - 22, -200);
        c.lineTo(bx + 14, -200);
        c.lineTo(bx - 30, -80);
        c.lineTo(bx - 64, -80);
        c.closePath();
        c.fill();
      }
      c.restore();
    }

    // Sculpted shoulder crease line (Porsche/AMG haunch highlight)
    c.strokeStyle = mat.mode === 'satin' ? 'rgba(255,240,220,0.28)' : 'rgba(255,255,255,0.48)';
    c.lineWidth = 1.8;
    c.beginPath();
    c.moveTo(-278, -110);
    c.bezierCurveTo(-210, -130, -90, -118, 40, -120);
    c.bezierCurveTo(135, -121, 224, -110, 286, -86);
    c.stroke();

    // Sculpted lower rocker shadow & aero side vent
    c.fillStyle = 'rgba(0, 0, 0, 0.42)';
    c.beginPath();
    c.moveTo(-108, -68);
    c.bezierCurveTo(-18, -76, 60, -76, 118, -86);
    c.lineTo(108, -56);
    c.lineTo(-104, -52);
    c.closePath();
    c.fill();

    // Side door seam + flush handle
    c.strokeStyle = 'rgba(0, 0, 0, 0.45)';
    c.lineWidth = 1.2;
    c.beginPath();
    c.moveTo(-78, -130);
    c.bezierCurveTo(-84, -98, -76, -68, -64, -46);
    c.moveTo(106, -134);
    c.bezierCurveTo(102, -100, 108, -70, 114, -46);
    c.stroke();

    c.fillStyle = antichromeOn ? '#171920' : '#dfe5f2';
    c.fillRect(-52, -112, 24, 3.5);

    // Permanent paint scratches (ONLY when armor was OFF during gravel test!)
    if (!isReflection && bareScratches.length > 0) {
      for (const sc of bareScratches) {
        c.save();
        c.translate(sc.x, sc.y);
        c.rotate(sc.rot);
        c.fillStyle = 'rgba(18, 18, 22, 0.9)';
        c.beginPath();
        c.ellipse(0, 0, sc.r * 1.15, sc.r * 0.6, 0, 0, Math.PI * 2);
        c.fill();
        c.strokeStyle = 'rgba(245, 247, 255, 0.92)';
        c.lineWidth = 1.3;
        c.beginPath();
        c.moveTo(-sc.r * 1.9, -sc.r * 0.3);
        c.lineTo(sc.r * 1.6, sc.r * 0.4);
        c.moveTo(-sc.r * 0.5, -sc.r * 1.1);
        c.lineTo(sc.r * 0.9, sc.r * 1.0);
        c.stroke();
        c.restore();
      }
    }

    // Subtle shimmering PPF armor sheen edge when PPF is enabled
    if (armorEnabled && !isReflection) {
      c.strokeStyle = 'rgba(240, 207, 149, 0.42)';
      c.lineWidth = 2.2;
      traceCarBody(c);
      c.stroke();
    }

    c.restore(); // end body clip

    // 2. Tinted glass greenhouse + chrome/antichrome window trim
    traceGreenhouse(c);
    const glassG = c.createLinearGradient(-120, -190, 110, -125);
    glassG.addColorStop(0, '#070a12');
    glassG.addColorStop(0.45, '#1b2436');
    glassG.addColorStop(0.62, '#0c101a');
    glassG.addColorStop(1, '#263147');
    c.fillStyle = glassG;
    c.fill();

    // Window trim (chrome vs antichrome!)
    c.strokeStyle = antichromeOn ? '#151820' : '#e6ecf7';
    c.lineWidth = 2.6;
    c.stroke();

    // B-pillar inside greenhouse
    c.strokeStyle = 'rgba(6, 8, 12, 0.9)';
    c.lineWidth = 5;
    c.beginPath();
    c.moveTo(-36, -182);
    c.lineTo(-42, -130);
    c.stroke();

    // Side mirror cap
    c.fillStyle = mat.cTop;
    c.beginPath();
    c.ellipse(86, -137, 13, 6.5, -0.18, 0, Math.PI * 2);
    c.fill();
    c.strokeStyle = antichromeOn ? '#1c1f29' : 'rgba(255,255,255,0.45)';
    c.lineWidth = 1;
    c.stroke();

    // 3. Matrix LED Headlight + volumetric beam
    c.save();
    c.fillStyle = '#ffffff';
    c.shadowColor = '#b9dcff';
    c.shadowBlur = 18;
    c.beginPath();
    c.moveTo(246, -98);
    c.bezierCurveTo(268, -96, 286, -88, 294, -79);
    c.bezierCurveTo(278, -76, 260, -82, 246, -98);
    c.closePath();
    c.fill();

    if (!isReflection) {
      const beamG = c.createLinearGradient(290, -86, 480, -40);
      beamG.addColorStop(0, 'rgba(218, 238, 255, 0.28)');
      beamG.addColorStop(1, 'transparent');
      c.fillStyle = beamG;
      c.beginPath();
      c.moveTo(286, -90);
      c.lineTo(480, -130);
      c.lineTo(480, -12);
      c.lineTo(288, -72);
      c.closePath();
      c.fill();
    }
    c.restore();

    // 4. Sculpted Crimson LED Taillight blade
    c.save();
    c.fillStyle = '#ff224d';
    c.shadowColor = '#ff1944';
    c.shadowBlur = 18;
    c.beginPath();
    c.moveTo(-294, -104);
    c.lineTo(-258, -110);
    c.lineTo(-262, -101);
    c.lineTo(-296, -95);
    c.closePath();
    c.fill();
    c.restore();

    // 5. Forged Wheels & Calipers
    const spin = time * 0.25;
    drawWheel(c, -172, -52, 48, mat.caliper, spin);
    drawWheel(c, 176, -52, 47, mat.caliper, spin);

    c.restore();
  }

  function fireGravel() {
    const sc = Math.min(W / 760, H / 430) * 0.92;
    const cx = W * 0.49;
    const gy = H * 0.72;

    let hitCount = 0;
    for (let i = 0; i < 18; i++) {
      // Target points along the front bumper, hood, fender & door of the car!
      const localX = 30 + Math.random() * 255;
      const localY = -62 - Math.random() * 68;
      const tx = cx + localX * sc;
      const ty = gy + localY * sc;
      hitCount++;

      setTimeout(() => {
        projectiles.push({
          sx: tx + 180 + Math.random() * 90,
          sy: ty - 45 + (Math.random() - 0.5) * 40,
          tx,
          ty,
          localX,
          localY,
          p: 0,
          protectedAtFire: armorEnabled,
        });
      }, i * 38);
    }

    const banner = document.getElementById('impactBanner');
    const txt = document.getElementById('impactText');
    if (banner) {
      banner.classList.toggle('is-safe', armorEnabled);
      banner.classList.toggle('is-damaged', !armorEnabled);
    }
    if (txt) {
      txt.textContent = armorEnabled
        ? `Броня PPF 200 мкм отразила ${hitCount} ударов гравия · 0 сколов (термо-самоисцеление)`
        : `БЕЗ PPF: ${bareScratches.length + hitCount} сколов на капоте и бампере — перекрас ~45 000 ₽`;
    }
  }

  function loop() {
    time += 0.016;
    lightX += (targetLX - lightX) * 0.08;
    lightY += (targetLY - lightY) * 0.08;

    if (W > 20 && H > 20 && activeScene === 1) {
      const mat = MATERIALS[activeMat] || MATERIALS.velvet_bordeaux;
      ctx.clearRect(0, 0, W, H);

      // 1. Showroom backdrop gradient
      const bg = ctx.createRadialGradient(W * lightX, H * 0.25, 30, W * 0.5, H * 0.5, W * 0.78);
      bg.addColorStop(0, ledTunnelOn ? '#211427' : '#140812');
      bg.addColorStop(0.55, '#0b0610');
      bg.addColorStop(1, '#040206');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      // 2. Architectural perspective LED light tunnel arches
      const horizonY = H * 0.64;
      if (ledTunnelOn) {
        ctx.save();
        for (let a = 0; a < 5; a++) {
          const frac = 0.22 + a * 0.19;
          const archW = W * (0.28 + frac * 0.72);
          const archH = H * (0.24 + frac * 0.44);
          const ax = W * 0.5 + (lightX - 0.5) * (40 * frac);
          ctx.strokeStyle = a === 4 ? 'rgba(240, 207, 149, 0.36)' : `rgba(235, 240, 255, ${0.07 + a * 0.045})`;
          ctx.lineWidth = a === 4 ? 2.6 : 1.5;
          ctx.shadowColor = 'rgba(240, 207, 149, 0.55)';
          ctx.shadowBlur = a === 4 ? 14 : 6;
          ctx.beginPath();
          ctx.moveTo(ax - archW / 2, horizonY);
          ctx.lineTo(ax - archW / 2, horizonY - archH * 0.72);
          ctx.lineTo(ax - archW * 0.36, horizonY - archH);
          ctx.lineTo(ax + archW * 0.36, horizonY - archH);
          ctx.lineTo(ax + archW / 2, horizonY - archH * 0.72);
          ctx.lineTo(ax + archW / 2, horizonY);
          ctx.stroke();
        }
        ctx.restore();
      }

      // 3. Wet reflective marble showroom floor
      const floorG = ctx.createLinearGradient(0, horizonY, 0, H);
      floorG.addColorStop(0, '#0e0814');
      floorG.addColorStop(0.35, '#08050b');
      floorG.addColorStop(1, '#030205');
      ctx.fillStyle = floorG;
      ctx.fillRect(0, horizonY, W, H - horizonY);

      // Horizon accent glow line
      const hlG = ctx.createLinearGradient(0, horizonY, W, horizonY);
      hlG.addColorStop(0, 'transparent');
      hlG.addColorStop(0.5, mat.underglow);
      hlG.addColorStop(1, 'transparent');
      ctx.fillStyle = hlG;
      ctx.fillRect(0, horizonY - 1, W, 2);

      // Car transform coordinates
      const sc = Math.min(W / 760, H / 430) * 0.92;
      const cx = W * 0.49;
      const gy = H * 0.72;

      // 4. Colored showroom underglow pool beneath car
      const ug = ctx.createRadialGradient(cx, gy + 4, 15, cx, gy + 4, 310 * sc);
      ug.addColorStop(0, mat.underglow);
      ug.addColorStop(0.6, 'rgba(10, 5, 14, 0.45)');
      ug.addColorStop(1, 'transparent');
      ctx.fillStyle = ug;
      ctx.beginPath();
      ctx.ellipse(cx, gy + 6, 330 * sc, 36 * sc, 0, 0, Math.PI * 2);
      ctx.fill();

      // 5. Real inverted mirror reflection on the glossy showroom floor
      ctx.save();
      ctx.translate(cx, gy + 4);
      ctx.scale(sc, -sc * 0.46);
      ctx.globalAlpha = 0.24;
      renderCar(ctx, mat, true);
      ctx.restore();

      // Contact shadow directly beneath tires & chassis
      ctx.fillStyle = 'rgba(0, 0, 0, 0.86)';
      ctx.beginPath();
      ctx.ellipse(cx, gy - 2, 295 * sc, 15 * sc, 0, 0, Math.PI * 2);
      ctx.fill();

      // 6. Main 3D-lit GT Supercar
      ctx.save();
      ctx.translate(cx, gy);
      ctx.scale(sc, sc);
      renderCar(ctx, mat, false);
      ctx.restore();

      // 7. Flying gravel projectiles & ricochet self-healing waves
      for (let i = projectiles.length - 1; i >= 0; i--) {
        const pr = projectiles[i];
        pr.p += 0.14;
        const px = pr.sx + (pr.tx - pr.sx) * Math.min(1, pr.p);
        const py = pr.sy + (pr.ty - pr.sy) * Math.min(1, pr.p);

        ctx.save();
        ctx.strokeStyle = 'rgba(255, 232, 185, 0.95)';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(px + 22, py - 5);
        ctx.lineTo(px, py);
        ctx.stroke();
        ctx.restore();

        if (pr.p >= 1) {
          if (pr.protectedAtFire) {
            shieldRings.push({ x: pr.tx, y: pr.ty, life: 1.0 });
          } else {
            bareScratches.push({
              x: pr.localX,
              y: pr.localY,
              r: 3.2 + Math.random() * 3.2,
              rot: Math.random() * Math.PI,
            });
          }
          projectiles.splice(i, 1);
        }
      }

      for (let i = shieldRings.length - 1; i >= 0; i--) {
        const rg = shieldRings[i];
        rg.life -= 0.018;
        if (rg.life <= 0) { shieldRings.splice(i, 1); continue; }
        const rad = (1 - rg.life) * 34 + 4;
        ctx.save();
        ctx.beginPath();
        ctx.arc(rg.x, rg.y, rad, 0, Math.PI * 2);
        ctx.strokeStyle = rg.life > 0.45
          ? `rgba(255, 230, 175, ${rg.life})`
          : `rgba(75, 232, 156, ${rg.life * 1.4})`;
        ctx.lineWidth = 2.2;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(rg.x, rg.y, Math.max(1, rg.life * 5), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 245, 215, ${rg.life})`;
        ctx.fill();
        ctx.restore();
      }
    }
    requestAnimationFrame(loop);
  }
  loop();

  // Wire material buttons & toggles
  function selectMaterial(key) {
    const m = MATERIALS[key];
    if (!m) return;
    activeMat = key;
    document.querySelectorAll('.mat-pill').forEach((b) => b.classList.toggle('is-active', b.dataset.mat === key));
    const setTxt = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    setTxt('studioFinishBadge', m.badge);
    setTxt('matKicker', m.kicker);
    setTxt('matTitle', m.title);
    setTxt('matPrice', m.price);
    setTxt('matDesc', m.desc);
    setTxt('matThick', m.thick);
    setTxt('matLife', m.life);
    setTxt('matHeal', m.heal);
    setTxt('matTime', m.time);
  }

  document.querySelectorAll('.mat-pill').forEach((btn) => {
    btn.addEventListener('click', () => selectMaterial(btn.dataset.mat));
  });

  const tArmor = document.getElementById('toggleArmor');
  if (tArmor) {
    tArmor.addEventListener('click', () => {
      armorEnabled = !armorEnabled;
      tArmor.classList.toggle('is-active', armorEnabled);
      tArmor.textContent = armorEnabled ? '🛡 Броня PPF: ВКЛ' : '⚠ Без плёнки (голый лак)';
    });
  }

  const tAnti = document.getElementById('toggleAntichrome');
  if (tAnti) {
    tAnti.addEventListener('click', () => {
      antichromeOn = !antichromeOn;
      tAnti.classList.toggle('is-active', antichromeOn);
      tAnti.textContent = antichromeOn ? '✦ Антихром: ВКЛ' : '✦ Антихром';
    });
  }

  const tLed = document.getElementById('toggleLights');
  if (tLed) {
    tLed.addEventListener('click', () => {
      ledTunnelOn = !ledTunnelOn;
      tLed.classList.toggle('is-active', ledTunnelOn);
      tLed.textContent = ledTunnelOn ? '⚡ LED-туннель' : '⚡ Сумерки';
    });
  }

  const btnFire = document.getElementById('btnFireGravel');
  if (btnFire) btnFire.addEventListener('click', fireGravel);

  const btnReset = document.getElementById('btnHealReset');
  if (btnReset) {
    btnReset.addEventListener('click', () => {
      bareScratches = [];
      shieldRings = [];
      projectiles = [];
      const banner = document.getElementById('impactBanner');
      const txt = document.getElementById('impactText');
      if (banner) { banner.classList.remove('is-safe', 'is-damaged'); }
      if (txt) txt.textContent = 'Кузов очищен · нажмите «Выстрел гравием 160 км/ч» с бронёй или без неё';
    });
  }

  const btnUse = document.getElementById('btnUseMaterial');
  if (btnUse) {
    btnUse.addEventListener('click', () => {
      const m = MATERIALS[activeMat];
      if (m && m.calcId) {
        if (m.calcId === 'ppf_risk') picked.delete('ppf_full');
        if (m.calcId === 'ppf_full') picked.delete('ppf_risk');
        picked.add(m.calcId);
        if (antichromeOn) picked.add('antichrome');
        renderCalc();
      }
      switchScene(3);
    });
  }

  selectMaterial('velvet_bordeaux');
}

/* ==================== 5. STAGE 03: INTERACTIVE ROTARY POLISHER + CATALOG ==================== */
function initPolisherAndCatalog() {
  const stage = document.getElementById('polisherStage');
  const canvas = document.getElementById('swirlCanvas');
  const glossEl = document.getElementById('glossReadout');
  const pctEl = document.getElementById('polishPct');
  const msgEl = document.getElementById('polishMsg');

  let initialized = false;
  let pw = 0, ph = 0;
  const GRID = 18;
  let cells = new Uint8Array(GRID * GRID);
  let clearedCount = 0;

  function drawSwirlLayer(forceReset) {
    if (!stage || !canvas) return;
    const r = stage.getBoundingClientRect();
    if (r.width < 10 || r.height < 10) return;
    if (initialized && !forceReset && Math.abs(r.width - pw) < 8) return;

    pw = Math.floor(r.width);
    ph = Math.floor(r.height);
    canvas.width = pw;
    canvas.height = ph;
    const ctx = canvas.getContext('2d');

    cells = new Uint8Array(GRID * GRID);
    clearedCount = 0;

    // Oxidized matte road-haze veil
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = 'rgba(28, 24, 30, 0.78)';
    ctx.fillRect(0, 0, pw, ph);

    // Dense holographic car-wash spiderweb swirls & fine scratches
    ctx.strokeStyle = 'rgba(225, 220, 232, 0.24)';
    ctx.lineWidth = 1;
    for (let i = 0; i < 65; i++) {
      const cx = Math.random() * pw;
      const cy = Math.random() * ph;
      const rad = 18 + Math.random() * 54;
      ctx.beginPath();
      ctx.arc(cx, cy, rad, Math.random() * Math.PI, Math.random() * Math.PI + 2.4);
      ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(245, 240, 250, 0.16)';
    for (let j = 0; j < 90; j++) {
      const x1 = Math.random() * pw;
      const y1 = Math.random() * ph;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x1 + (Math.random() - 0.5) * 90, y1 + (Math.random() - 0.5) * 40);
      ctx.stroke();
    }

    updatePolishHud();
    initialized = true;
  }

  function updatePolishHud() {
    const pct = Math.min(100, Math.round((clearedCount / (GRID * GRID * 0.72)) * 100));
    const gu = (42 + (pct / 100) * 57.4).toFixed(1);
    if (glossEl) glossEl.textContent = `${gu} GU`;
    if (pctEl) pctEl.textContent = `${pct}%`;
    if (msgEl) {
      msgEl.textContent = pct >= 70
        ? 'Идеальный зеркальный глянец 99 GU! Кузов готов к нанесению керамики.'
        : 'Снимите матовую паутинку и восстановите глубину цвета на 1–3 года';
    }
  }

  function buffAt(clientX, clientY) {
    if (!canvas || !stage) return;
    if (!initialized) drawSwirlLayer(true);
    const r = stage.getBoundingClientRect();
    const x = clientX - r.left;
    const y = clientY - r.top;
    const ctx = canvas.getContext('2d');

    ctx.save();
    ctx.globalCompositeOperation = 'destination-out';
    const rad = 52;
    const g = ctx.createRadialGradient(x, y, 8, x, y, rad);
    g.addColorStop(0, 'rgba(0,0,0,1)');
    g.addColorStop(0.65, 'rgba(0,0,0,0.85)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, rad, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Mark grid cells polished
    const gx = Math.floor((x / Math.max(1, pw)) * GRID);
    const gy = Math.floor((y / Math.max(1, ph)) * GRID);
    for (let dx = -1; dx <= 1; dx++) {
      for (let dy = -1; dy <= 1; dy++) {
        const nx = gx + dx, ny = gy + dy;
        if (nx >= 0 && nx < GRID && ny >= 0 && ny < GRID) {
          const idx = ny * GRID + nx;
          if (!cells[idx]) {
            cells[idx] = 1;
            clearedCount++;
          }
        }
      }
    }
    updatePolishHud();
  }

  window.__initSwirlCanvas = drawSwirlLayer;

  const padCursor = document.getElementById('polishCursor');
  if (stage) {
    stage.addEventListener('pointerenter', () => {
      if (padCursor) padCursor.style.opacity = '1';
    });
    stage.addEventListener('pointerleave', () => {
      if (padCursor) padCursor.style.opacity = '0';
    });
    stage.addEventListener('pointermove', (e) => {
      if (padCursor) {
        const r = stage.getBoundingClientRect();
        padCursor.style.left = `${e.clientX - r.left}px`;
        padCursor.style.top = `${e.clientY - r.top}px`;
        padCursor.style.opacity = '1';
      }
      buffAt(e.clientX, e.clientY);
    });
    stage.addEventListener('pointerdown', (e) => buffAt(e.clientX, e.clientY));
  }

  const resetBtn = document.getElementById('btnResetPolish');
  if (resetBtn) {
    resetBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      drawSwirlLayer(true);
    });
  }

  // Catalog switching
  function renderCat(key) {
    const data = CATALOG[key];
    if (!data) return;
    const k = document.getElementById('catKicker');
    const t = document.getElementById('catTitle');
    const ul = document.getElementById('catList');
    if (k) k.textContent = data.kicker;
    if (t) t.textContent = data.title;
    if (ul) {
      ul.innerHTML = data.items.map((it) => `
        <li class="cat-row">
          <div class="cat-row-l"><strong>${it.n}</strong><span>${it.d}</span></div>
          <span class="cat-price">${it.p}</span>
        </li>
      `).join('');
    }
    document.querySelectorAll('[data-cat]').forEach((b) => b.classList.toggle('is-active', b.dataset.cat === key));
  }

  document.querySelectorAll('[data-cat]').forEach((btn) => {
    btn.addEventListener('click', () => renderCat(btn.dataset.cat));
  });
  renderCat('detailing');
}

/* ==================== 6. STAGE 04: CALCULATOR + LIVE WHATSAPP PREVIEW ==================== */
function renderCalc() {
  const grid = document.getElementById('servicesGrid');
  const selEl = document.getElementById('ckSelected');
  const clsEl = document.getElementById('ckClass');
  const dRow = document.getElementById('ckDiscRow');
  const dVal = document.getElementById('ckDisc');
  const totEl = document.getElementById('ckTotal');
  const timeEl = document.getElementById('ckTime');
  const comboEl = document.getElementById('comboPill');
  const preEl = document.getElementById('waPreviewText');
  const waBtn = document.getElementById('btnSendWa');
  const carField = document.getElementById('carModelField');

  if (grid) {
    grid.innerHTML = SERVICES.map((s) => {
      const on = picked.has(s.id);
      const pr = Math.round((s.price * calcMult) / 500) * 500;
      const tm = s.hrs >= 24 ? `${Math.round(s.hrs / 24)} дн.` : `${s.hrs} ч.`;
      return `
        <button class="srv-card ${on ? 'is-on' : ''}" data-srv="${s.id}">
          <div>
            <div class="srv-top"><span class="srv-tag">${s.tag}</span><span class="srv-chk">✓</span></div>
            <div class="srv-title">${s.title}</div>
            <div class="srv-desc">${s.desc}</div>
          </div>
          <div class="srv-bot"><span class="srv-price">${fmtRub(pr)}</span><span class="srv-hrs">~${tm}</span></div>
        </button>
      `;
    }).join('');

    grid.querySelectorAll('[data-srv]').forEach((card) => {
      card.addEventListener('click', () => {
        const id = card.dataset.srv;
        const s = SERVICES.find((x) => x.id === id);
        if (picked.has(id)) {
          picked.delete(id);
        } else {
          if (s && s.group === 'ppf') {
            SERVICES.filter((x) => x.group === 'ppf').forEach((x) => picked.delete(x.id));
          }
          picked.add(id);
        }
        renderCalc();
      });
    });
  }

  const activeList = SERVICES.filter((s) => picked.has(s.id));
  let sub = 0, hrs = 0;

  if (selEl) {
    if (!activeList.length) {
      selEl.innerHTML = `<div class="ck-line"><span>Выберите услуги слева</span><strong>0 ₽</strong></div>`;
    } else {
      selEl.innerHTML = activeList.map((s) => {
        const pr = Math.round((s.price * calcMult) / 500) * 500;
        sub += pr;
        hrs += s.hrs;
        return `<div class="ck-line"><span>${s.title}</span><strong>${fmtRub(pr)}</strong></div>`;
      }).join('');
    }
  }

  const combo = activeList.length >= 2;
  const disc = combo ? Math.round((sub * 0.1) / 100) * 100 : 0;
  const total = sub - disc;

  if (clsEl) clsEl.textContent = calcClass;
  if (dRow) dRow.hidden = !combo;
  if (dVal) dVal.textContent = `−${fmtRub(disc)}`;
  if (totEl) totEl.textContent = fmtRub(total);
  if (comboEl) {
    comboEl.classList.toggle('is-on', combo);
    comboEl.textContent = combo ? 'Скидка −10% активна' : 'Комбо −10% от 2 услуг';
  }
  if (timeEl) {
    timeEl.textContent = hrs === 0 ? '—' : hrs <= 10 ? `~${hrs} ч. (1 день)` : `${Math.max(1, Math.ceil(hrs / 18))}–${Math.ceil(hrs / 14) + 1} дн.`;
  }

  const carTxt = carField && carField.value.trim() ? carField.value.trim() : 'не указан';
  const itemsTxt = activeList.map((s) => `• ${s.title}`).join('\n') || '• Консультация детейлера';
  const msg =
    `Здравствуйте! Собрал комплекс на сайте «Велюр» (ТЦ М30):\n` +
    `Авто: ${carTxt} (${calcClass})\n` +
    `${itemsTxt}\n` +
    `Итого: ${fmtRub(total)}${combo ? ' (комбо −10%)' : ''}. Подскажите ближайшие окна?`;

  if (preEl) preEl.textContent = msg;
  if (waBtn) waBtn.href = `https://wa.me/79309004826?text=${encodeURIComponent(msg)}`;
}

function initCalc() {
  document.querySelectorAll('[data-mult]').forEach((btn) => {
    btn.addEventListener('click', () => {
      calcMult = Number(btn.dataset.mult) || 1.0;
      calcClass = btn.dataset.cls || 'Седан / Купе';
      document.querySelectorAll('[data-mult]').forEach((b) => b.classList.toggle('is-active', b === btn));
      renderCalc();
    });
  });
  const cf = document.getElementById('carModelField');
  if (cf) cf.addEventListener('input', renderCalc);
  renderCalc();
}

/* ==================== 7. STAGE 05: REVIEWS & FAQ ==================== */
function initVisit() {
  const faq = document.getElementById('faqWall');
  const rev = document.getElementById('reviewsWall');

  if (faq) {
    faq.innerHTML = FAQS.map((f, i) => `
      <div class="fq-item ${i === 0 ? 'is-open' : ''}">
        <button class="fq-btn"><span>${f.q}</span><span>+</span></button>
        <div class="fq-body">${f.a}</div>
      </div>
    `).join('');
    faq.querySelectorAll('.fq-btn').forEach((b) => {
      b.addEventListener('click', () => {
        const it = b.closest('.fq-item');
        if (it) it.classList.toggle('is-open');
      });
    });
  }

  document.querySelectorAll('[data-vtab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const tab = btn.dataset.vtab;
      document.querySelectorAll('[data-vtab]').forEach((b) => b.classList.toggle('is-active', b === btn));
      if (rev) rev.hidden = tab !== 'reviews';
      if (faq) faq.hidden = tab !== 'faq';
    });
  });
}

/* ==================== BOOT ==================== */
document.addEventListener('DOMContentLoaded', () => {
  initAmbientBg();
  initNav();
  initHero();
  initCarStudio();
  initPolisherAndCatalog();
  initCalc();
  initVisit();
});
