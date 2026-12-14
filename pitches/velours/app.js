/* ==================== ВЕЛЮР · АВТОЦЕНТР УХОДА И ЗАЩИТЫ ==================== */

const SCENES = {
  ppf: {
    img: 'assets/ppf-mercedes.jpg',
    coat: 'PPF 200 мкм',
    gloss: '98.4 GU',
    life: '5–7 лет',
  },
  ceramic: {
    img: 'assets/bugatti-studio.jpg',
    coat: 'Полировка + 9H',
    gloss: '99.1 GU',
    life: '1–3 года',
  },
  wash: {
    img: 'assets/wash-detail.jpg',
    coat: '3-фазный уход',
    gloss: 'Гидрофоб',
    life: 'Деликатно',
  },
};

const FINISHES = {
  ppf_clear: {
    badge: 'PPF ГЛЯНЕЦ · 200 мкм',
    name: 'Антигравийная плёнка PPF 200 мкм',
    price: 'от 80 000 ₽',
    desc: 'Кристально прозрачный полиуретан без шагрени и желтизны. Самозатягивает мелкие царапины под теплом, держит удары трассового гравия и пескоструя.',
    warranty: '5–7 лет',
    heal: 'Термо 60°C',
    time: '2–4 дня',
    calcId: 'ppf_risk',
  },
  velvet_bordeaux: {
    badge: 'БОРДОВЫЙ ВЕЛЮР · САТИН',
    name: 'Оклейка «Бордовый Велюр» Сатин',
    price: 'от 180 000 ₽',
    desc: 'Глубокий благородный оттенок тёмного бургунди с шелковистым сатиновым переливом. Подчёркивает грани кузова и полностью защищает родное ЛКП.',
    warranty: '5–7 лет',
    heal: 'Антискол',
    time: '4–6 дней',
    calcId: 'ppf_full',
  },
  forged_carbon: {
    badge: 'КОВАНЫЙ КАРБОН · 3D',
    name: 'Стайлинг «Кованый Карбон»',
    price: 'от 25 000 ₽',
    desc: 'Текстурированная оклейка капота, крыши, зеркал, диффузора или элементов салона под кованый карбон с глубоким оптическим переливом.',
    warranty: 'до 5 лет',
    heal: 'УФ-защита',
    time: '1–2 дня',
    calcId: 'vinyl_carbon',
  },
  emerald_gloss: {
    badge: 'БРИТАНСКИЙ ИЗУМРУД · ГЛЯНЕЦ',
    name: 'Цветной полиуретан «Изумруд»',
    price: 'от 180 000 ₽',
    desc: 'Насыщенный глубокий цвет British Racing Green с зеркальной глубиной лака и защитными свойствами полноценной бронеплёнки.',
    warranty: '5–7 лет',
    heal: 'Термо 60°C',
    time: '4–6 дней',
    calcId: 'ppf_full',
  },
  black_chrome: {
    badge: 'ЧЁРНЫЙ ХРОМ · АНТИХРОМ',
    name: 'Антихром и чёрный хром деталей',
    price: 'от 18 000 ₽',
    desc: 'Убираем заводской серебристый хром с молдингов, решётки радиатора и шильдиков в жидкий чёрный хром или глубокий чёрный глянец.',
    warranty: '3–5 лет',
    heal: 'Стойкость',
    time: '1 день',
    calcId: 'antichrome',
  },
  platinum_satin: {
    badge: 'ПЛАТИНА САТИН · МАТ',
    name: 'Матовый полиуретан «Платина»',
    price: 'от 180 000 ₽',
    desc: 'Превращает стандартный глянец в дорогой заводской матовый сатин, одновременно бронируя кузов от реагентов, веток и камней.',
    warranty: '5–7 лет',
    heal: 'Термо 60°C',
    time: '4–5 дней',
    calcId: 'ppf_full',
  },
};

const STUDIO_CARS = {
  bugatti: 'assets/bugatti-studio.jpg',
  mercedes: 'assets/ppf-mercedes.jpg',
};

const PILLARS = {
  detailing: {
    kicker: 'НАПРАВЛЕНИЕ 01 / 03',
    title: 'Детейлинг и технический уход',
    lead: 'Комплексная забота о кузове, подкапотном пространстве и ходовых узлах безопасными составами.',
    items: [
      { name: 'Консультация детейлера и диагностика ЛКП', note: 'Подбор связки работ под состояние кузова и бюджет', tag: 'Бесплатно' },
      { name: 'Химчистка салона с парогенераторами', note: 'Сиденья, потолок, ковры, пластик, воздуховоды · 3–8 ч', tag: 'от 14 000 ₽' },
      { name: 'Химчистка тормозной системы', note: 'Глубокая очистка суппортов, арок и полок дисков', tag: 'от 6 500 ₽' },
      { name: 'Детейлинг моторного отсека', note: 'Безопасная диэлектрическая мойка и консервация пластика', tag: 'от 5 000 ₽' },
      { name: 'Детейлинг-полировка деталей авто', note: 'Восстановление глянца и удаление локальных потёртостей', tag: 'от 4 500 ₽' },
      { name: 'Удаление сколов ЛКП', note: 'Локальная подкраска в цвет кузова и выравнивание лака', tag: 'от 2 500 ₽' },
      { name: 'Комплексная диагностика перед защитой', note: 'Оценка дефектов кузова и оптики перед оклейкой', tag: 'При визите' },
    ],
  },
  interior: {
    kicker: 'НАПРАВЛЕНИЕ 02 / 03',
    title: 'Тюнинг и комфорт интерьера',
    lead: 'Тишина в движении, свежий воздух без запахов и восстановление кожи, алькантары и пластика.',
    items: [
      { name: 'Шумоизоляция и виброизоляция салона', note: 'Двери, арки, пол и багажник премиальными матами', tag: 'от 35 000 ₽' },
      { name: 'Консервация и озонация интерьера', note: 'Защита кожи от износа и полное удаление запахов', tag: 'от 5 500 ₽' },
      { name: 'Ремонт и перетяжка элементов салона', note: 'Руль, подлокотники, вставки карт дверей и сиденья', tag: 'Индивидуально' },
      { name: 'Установка обогрева руля и сидений', note: 'Аккуратная скрытая интеграция под заводской интерьер', tag: 'По запросу' },
    ],
  },
  exterior: {
    kicker: 'НАПРАВЛЕНИЕ 03 / 03',
    title: 'Тюнинг и стайлинг экстерьера',
    lead: 'От невидимой полиуретановой брони до кардинальной смены цвета и реставрации кузова.',
    items: [
      { name: 'Оклейка автовинилом, карбоном, хромом, плёнкой', note: 'Бронеплёнка PPF до 7 лет · зоны риска или весь кузов', tag: 'от 80 000 ₽' },
      { name: 'Полировка авто и нанокерамическое покрытие', note: 'Зеркальная глубина цвета и гидрофоб на 1–3 года', tag: '20 000 ₽' },
      { name: 'Защита лобового стекла и оптики', note: 'Спасает от трещин, пескоструя и помутнения фар', tag: '10 000 / 25 000 ₽' },
      { name: 'Винилография и аэрография', note: 'Индивидуальные ливреи и дизайн-проекты под заказ', tag: 'По макету' },
      { name: 'Удаление вмятин и царапин', note: 'Аккуратное выправление геометрии с сохранением ЛКП', tag: 'от 4 000 ₽' },
      { name: 'Хромирование деталей и антихром', note: 'Стайлинг молдингов, решёток и наружных акцентов', tag: 'от 18 000 ₽' },
      { name: 'Восстановление, покраска и реставрация', note: 'Локальный ремонт и предпродажная подготовка', tag: 'По осмотру' },
    ],
  },
};

const TARIFFS = [
  {
    id: 'ppf_risk',
    badge: 'АКЦИЯ',
    title: 'Бронеплёнка PPF · зоны риска',
    desc: 'Капот, передние крылья, бампер, зеркала, фары и пороги',
    price: 80000,
    hours: 24,
    group: 'ppf',
  },
  {
    id: 'ppf_full',
    badge: 'АКЦИЯ',
    title: 'Бронеплёнка PPF · полный кузов',
    desc: 'Тотальная защита всех окрашенных деталей, крыши и дверей',
    price: 180000,
    hours: 72,
    group: 'ppf',
  },
  {
    id: 'polish_ceramic',
    badge: 'АКЦИЯ · ХИТ',
    title: 'Полировка + керамика (1–3 года)',
    desc: 'Убираем царапины и матовость, закрепляем гидрофобный глянец',
    price: 20000,
    hours: 12,
  },
  {
    id: 'windshield',
    badge: 'АКЦИЯ',
    title: 'Защита лобового стекла',
    desc: 'Бронирование от сколов, камней и затирания дворниками',
    price: 25000,
    hours: 4,
  },
  {
    id: 'optics',
    badge: 'АКЦИЯ',
    title: 'Защита оптики (фары + ПТФ)',
    desc: 'Полиуретан сохраняет прозрачность фар до 7 лет',
    price: 10000,
    hours: 2,
  },
  {
    id: 'interior_clean',
    badge: 'УХОД',
    title: 'Полная химчистка салона',
    desc: 'Сиденья, потолок, ковры, пластик, парогенератор и озонация',
    price: 14000,
    hours: 6,
  },
  {
    id: 'brakes_clean',
    badge: 'СПЕЦУСЛУГА',
    title: 'Химчистка тормозной системы',
    desc: 'Очистка суппортов, колёсных арок и внутренних полок дисков',
    price: 6500,
    hours: 3,
  },
  {
    id: 'tint_gost',
    badge: 'СТАЙЛИНГ',
    title: 'Тонировка премиум-плёнкой ГОСТ',
    desc: '5% / 15% / 35% / 50% / 70% атермал — защита от перегрева',
    price: 8000,
    hours: 3,
  },
  {
    id: 'vinyl_carbon',
    badge: 'СТАЙЛИНГ',
    title: 'Оклейка элементов: карбон / винил',
    desc: 'Крыша, зеркала, спойлер, диффузор или вставки салона',
    price: 25000,
    hours: 8,
  },
  {
    id: 'antichrome',
    badge: 'СТАЙЛИНГ',
    title: 'Антихром / чёрный хром',
    desc: 'Оконные молдинги, решётка радиатора и декоративные накладки',
    price: 18000,
    hours: 6,
  },
];

const FAQ_LIST = [
  {
    q: 'В чём разница между полной оклейкой и зонами риска?',
    a: 'Полная оклейка (180 000 ₽) защищает весь кузов, включая крышу, двери и задний бампер. Зоны риска (80 000 ₽) — самые уязвимые части: капот, передние крылья, бампер, зеркала, фары и пороги.',
  },
  {
    q: 'Насколько прочна полиуретановая плёнка?',
    a: 'Современные полиуретановые плёнки служат 5–7 лет, не желтеют на солнце, держат удары гравия и затягивают мелкие царапины при нагреве.',
  },
  {
    q: 'Нужно ли полировать кузов перед нанесением керамики?',
    a: 'Да, полировка перед керамикой обязательна — она убирает паутинку и улучшает адгезию состава, чтобы зеркальный глянец и гидрофоб держались 1–3 года. По акции комплекс «Полировка + керамика» стоит 20 000 ₽.',
  },
  {
    q: 'Что входит в химчистку салона и сколько она занимает?',
    a: 'Глубокая очистка сидений, потолка, ковров, пластика и воздуховодов безопасной автохимией с парогенераторами. Занимает от 3 до 8 часов в зависимости от состояния.',
  },
  {
    q: 'Можно заказать только одну услугу или собрать комплекс?',
    a: 'Конечно! Вы можете приехать даже на одну процедуру — например, защиту оптики за 10 000 ₽ или химчистку тормозной системы — либо собрать комплекс со скидкой 10%.',
  },
  {
    q: 'Как удобно заехать в бокс в ТЦ «М30»?',
    a: 'Мы находимся в тёплом паркинге ТЦ «М30» на −2 этаже (Москва, Боровское шоссе, 30А). Можно оставить авто и спокойно прогуляться по ТЦ или за 3 минуты дойти до метро «Новопеределкино».',
  },
];

/* ==================== STATE ==================== */
let currentStage = 0;
let isTransitioning = false;
let currentFinish = 'ppf_clear';
let curtainPercent = 52;
let carClassMult = 1.0;
let carClassName = 'Седан / Купе';
const selectedTariffs = new Set(['ppf_risk', 'polish_ceramic']);

/* ==================== FORMATTERS ==================== */
function formatRub(val) {
  return Math.round(val).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' ₽';
}

/* ==================== 1. LIQUID VELVET SILK CANVAS ==================== */
function initVelvetCanvas() {
  const canvas = document.getElementById('velvetCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let w = 0, h = 0, dpr = 1;
  let mouseX = 0.5, mouseY = 0.5;
  let smoothX = 0.5, smoothY = 0.5;

  const motes = Array.from({ length: 34 }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: 0.8 + Math.random() * 1.9,
    vx: (Math.random() - 0.5) * 0.00018,
    vy: -0.00012 - Math.random() * 0.00022,
    alpha: 0.14 + Math.random() * 0.36,
  }));

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  window.addEventListener('resize', resize);
  window.addEventListener('pointermove', (e) => {
    mouseX = e.clientX / Math.max(1, w);
    mouseY = e.clientY / Math.max(1, h);
  }, { passive: true });

  resize();

  let t = 0;
  function draw() {
    t += 0.0085;
    smoothX += (mouseX - smoothX) * 0.04;
    smoothY += (mouseY - smoothY) * 0.04;

    ctx.clearRect(0, 0, w, h);

    // 4 flowing crushed-velvet ribbon drapes
    for (let i = 0; i < 4; i++) {
      ctx.beginPath();
      const baseY = h * (0.22 + i * 0.21) + (smoothY - 0.5) * (35 + i * 14);
      ctx.moveTo(0, h);
      for (let x = 0; x <= w; x += 48) {
        const nx = x / Math.max(1, w);
        const wave =
          Math.sin(nx * 3.1 + t * (0.7 + i * 0.18) + i * 1.4) * (34 + i * 8) +
          Math.cos(nx * 5.2 - t * 0.55 + smoothX * 2.2) * 18;
        ctx.lineTo(x, baseY + wave);
      }
      ctx.lineTo(w, h);
      ctx.closePath();

      const grad = ctx.createLinearGradient(0, baseY - 60, w, baseY + 180);
      if (i % 2 === 0) {
        grad.addColorStop(0, 'rgba(143, 29, 64, 0.11)');
        grad.addColorStop(0.5, 'rgba(201, 42, 88, 0.07)');
        grad.addColorStop(1, 'rgba(229, 198, 142, 0.045)');
      } else {
        grad.addColorStop(0, 'rgba(229, 198, 142, 0.055)');
        grad.addColorStop(0.5, 'rgba(110, 18, 48, 0.09)');
        grad.addColorStop(1, 'rgba(18, 6, 12, 0.02)');
      }
      ctx.fillStyle = grad;
      ctx.fill();

      // Fine champagne silk crest line
      ctx.beginPath();
      for (let x = 0; x <= w; x += 48) {
        const nx = x / Math.max(1, w);
        const wave =
          Math.sin(nx * 3.1 + t * (0.7 + i * 0.18) + i * 1.4) * (34 + i * 8) +
          Math.cos(nx * 5.2 - t * 0.55 + smoothX * 2.2) * 18;
        if (x === 0) ctx.moveTo(x, baseY + wave);
        else ctx.lineTo(x, baseY + wave);
      }
      ctx.strokeStyle = i === 1 ? 'rgba(229, 198, 142, 0.17)' : 'rgba(201, 42, 88, 0.14)';
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // Floating champagne dust motes
    for (const m of motes) {
      m.x += m.vx + (smoothX - 0.5) * 0.00012;
      m.y += m.vy;
      if (m.y < -0.02) { m.y = 1.02; m.x = Math.random(); }
      if (m.x < -0.02) m.x = 1.02;
      if (m.x > 1.02) m.x = -0.02;

      ctx.beginPath();
      ctx.arc(m.x * w, m.y * h, m.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(247, 223, 178, ${m.alpha})`;
      ctx.fill();
    }

    requestAnimationFrame(draw);
  }
  draw();
}

/* ==================== 2. STAGE NAVIGATION & VELVET IRIS TRANSITION ==================== */
function goToStage(nextIdx) {
  const idx = Math.max(0, Math.min(4, Number(nextIdx)));
  if (idx === currentStage || isTransitioning) return;
  isTransitioning = true;

  const iris = document.getElementById('irisTransition');
  const stages = document.querySelectorAll('.stage');
  const railBtns = document.querySelectorAll('.rail-btn');
  const indicator = document.getElementById('railIndicator');

  if (iris) iris.classList.add('is-sweeping');

  setTimeout(() => {
    stages.forEach((s, i) => s.classList.toggle('is-active', i === idx));
    railBtns.forEach((b, i) => b.classList.toggle('is-active', i === idx));
    if (indicator) indicator.style.top = `${idx * 20}%`;
    currentStage = idx;

    // Resize gravel canvas cleanly after display:flex layout on Stage 02
    if (idx === 1 && window.__resizeGravelCanvas) {
      requestAnimationFrame(() => window.__resizeGravelCanvas());
    }
  }, 155);

  setTimeout(() => {
    if (iris) iris.classList.remove('is-sweeping');
    isTransitioning = false;
  }, 430);
}

function initNavigation() {
  document.querySelectorAll('[data-go]').forEach((el) => {
    el.addEventListener('click', () => goToStage(el.dataset.go));
  });

  document.querySelectorAll('[data-jump-service]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.jumpService;
      if (id === 'ppf_risk') selectedTariffs.delete('ppf_full');
      if (id === 'ppf_full') selectedTariffs.delete('ppf_risk');
      selectedTariffs.add(id);
      renderCalculator();
      goToStage(3);
    });
  });

  window.addEventListener('keydown', (e) => {
    if (document.activeElement && document.activeElement.tagName === 'INPUT') return;
    if (e.key === 'ArrowRight' || e.key === 'PageDown') goToStage(currentStage + 1);
    if (e.key === 'ArrowLeft' || e.key === 'PageUp') goToStage(currentStage - 1);
  });
}

/* ==================== 3. HERO STAGE SCENES & SPECULAR LIGHT ==================== */
function initHeroStage() {
  const card = document.getElementById('heroStageCard');
  const spec = document.getElementById('heroSpecular');
  const img = document.getElementById('heroStageImg');
  const telCoat = document.getElementById('heroTelCoat');
  const telGloss = document.getElementById('heroTelGloss');
  const telLife = document.getElementById('heroTelLife');

  if (card && spec) {
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      const px = ((e.clientX - r.left) / r.width) * 100;
      const py = ((e.clientY - r.top) / r.height) * 100;
      spec.style.background = `radial-gradient(circle 240px at ${px}% ${py}%, rgba(247, 223, 178, 0.34), rgba(201, 42, 88, 0.12) 48%, transparent 74%)`;
    });
  }

  document.querySelectorAll('.scene-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.scene;
      const sc = SCENES[key];
      if (!sc) return;
      document.querySelectorAll('.scene-pill').forEach((b) => b.classList.toggle('is-active', b === btn));
      if (img) {
        img.style.opacity = '0.35';
        setTimeout(() => {
          img.src = sc.img;
          img.style.opacity = '1';
        }, 140);
      }
      if (telCoat) telCoat.textContent = sc.coat;
      if (telGloss) telGloss.textContent = sc.gloss;
      if (telLife) telLife.textContent = sc.life;
    });
  });
}

/* ==================== 4. FILM CONFIGURATOR & GRAVEL SELF-HEALING PHYSICS ==================== */
function initFilmStudio() {
  const viewport = document.getElementById('filmViewport');
  const coatedLayer = document.getElementById('filmCoatedLayer');
  const curtainLine = document.getElementById('curtainLine');
  const slider = document.getElementById('curtainSlider');
  const pctLabel = document.getElementById('curtainPct');
  const badgeRight = document.getElementById('activeFinishBadge');
  const baseImg = document.getElementById('filmBaseImg');
  const coatedImg = document.getElementById('filmCoatedImg');
  const statusPill = document.getElementById('gravelStatus');
  const statusText = document.getElementById('gravelStatusText');

  const specName = document.getElementById('specName');
  const specPrice = document.getElementById('specPrice');
  const specDesc = document.getElementById('specDesc');
  const specWarranty = document.getElementById('specWarranty');
  const specHeal = document.getElementById('specHeal');
  const specTime = document.getElementById('specTime');

  function applyCurtain(pct) {
    curtainPercent = Math.max(8, Math.min(92, pct));
    if (coatedLayer) coatedLayer.style.clipPath = `inset(0 0 0 ${curtainPercent}%)`;
    if (curtainLine) curtainLine.style.left = `${curtainPercent}%`;
    if (slider) slider.value = Math.round(curtainPercent);
    if (pctLabel) pctLabel.textContent = `${Math.round(curtainPercent)}%`;
  }

  function applyFinish(key) {
    const f = FINISHES[key];
    if (!f) return;
    currentFinish = key;
    if (coatedLayer) coatedLayer.dataset.finish = key;
    if (badgeRight) badgeRight.textContent = f.badge;
    if (specName) specName.textContent = f.name;
    if (specPrice) specPrice.textContent = f.price;
    if (specDesc) specDesc.textContent = f.desc;
    if (specWarranty) specWarranty.textContent = f.warranty;
    if (specHeal) specHeal.textContent = f.heal;
    if (specTime) specTime.textContent = f.time;

    document.querySelectorAll('.swatch-card').forEach((card) => {
      card.classList.toggle('is-active', card.dataset.finish === key);
    });
  }

  // Dragging directly across the studio viewport
  let dragging = false;
  function updateFromPointer(clientX) {
    if (!viewport) return;
    const rect = viewport.getBoundingClientRect();
    const pct = ((clientX - rect.left) / Math.max(1, rect.width)) * 100;
    applyCurtain(pct);
  }

  if (viewport) {
    viewport.addEventListener('pointerdown', (e) => {
      dragging = true;
      viewport.setPointerCapture(e.pointerId);
      updateFromPointer(e.clientX);
    });
    viewport.addEventListener('pointermove', (e) => {
      if (dragging) updateFromPointer(e.clientX);
    });
    viewport.addEventListener('pointerup', () => { dragging = false; });
    viewport.addEventListener('pointercancel', () => { dragging = false; });
  }

  if (slider) {
    slider.addEventListener('input', () => applyCurtain(Number(slider.value)));
  }

  document.querySelectorAll('.swatch-card').forEach((btn) => {
    btn.addEventListener('click', () => applyFinish(btn.dataset.finish));
  });

  document.querySelectorAll('[data-studio-car]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const src = STUDIO_CARS[btn.dataset.studioCar];
      if (!src) return;
      document.querySelectorAll('[data-studio-car]').forEach((b) => b.classList.toggle('is-active', b === btn));
      if (baseImg) baseImg.src = src;
      if (coatedImg) coatedImg.src = src;
    });
  });

  const addBtn = document.getElementById('btnAddFinishToCalc');
  if (addBtn) {
    addBtn.addEventListener('click', () => {
      const f = FINISHES[currentFinish];
      if (f && f.calcId) {
        if (f.calcId === 'ppf_risk') selectedTariffs.delete('ppf_full');
        if (f.calcId === 'ppf_full') selectedTariffs.delete('ppf_risk');
        selectedTariffs.add(f.calcId);
        renderCalculator();
      }
      goToStage(3);
    });
  }

  // === GRAVEL IMPACT & THERMAL SELF-HEAL CANVAS ===
  const canvas = document.getElementById('gravelCanvas');
  const ctx = canvas ? canvas.getContext('2d') : null;
  let cw = 0, ch = 0;
  let permanentChips = [];
  let healingImpacts = [];
  let flyingSparks = [];

  function resizeGravel() {
    if (!canvas || !viewport) return;
    const rect = viewport.getBoundingClientRect();
    cw = Math.max(1, Math.floor(rect.width));
    ch = Math.max(1, Math.floor(rect.height));
    canvas.width = cw;
    canvas.height = ch;
  }
  window.__resizeGravelCanvas = resizeGravel;
  window.addEventListener('resize', resizeGravel);
  resizeGravel();

  function launchGravelBurst() {
    resizeGravel();
    const splitX = (curtainPercent / 100) * cw;
    let leftHits = 0;
    let rightHits = 0;

    for (let i = 0; i < 18; i++) {
      const tx = cw * (0.08 + Math.random() * 0.84);
      const ty = ch * (0.18 + Math.random() * 0.66);
      const isProtected = tx >= splitX;
      if (isProtected) rightHits++;
      else leftHits++;

      const delay = i * 32;
      setTimeout(() => {
        // Flying gravel streak
        flyingSparks.push({
          x: tx - 90 - Math.random() * 50,
          y: ty - 40 - Math.random() * 35,
          tx,
          ty,
          progress: 0,
          isProtected,
        });
      }, delay);
    }

    if (statusPill) statusPill.classList.add('is-healing');
    if (statusText) {
      statusText.textContent = `Удар гравием: слева ${permanentChips.length + leftHits} сколов ЛКП · справа 0 сколов (PPF самовосстанавливается)`;
    }
  }

  function drawGravelFrame() {
    if (ctx && cw > 0 && ch > 0) {
      ctx.clearRect(0, 0, cw, ch);

      // 1. Permanent jagged paint chips on unprotected left side
      for (const c of permanentChips) {
        ctx.save();
        ctx.translate(c.x, c.y);
        ctx.rotate(c.rot);
        // Dark exposed primer center
        ctx.fillStyle = 'rgba(20, 18, 22, 0.86)';
        ctx.beginPath();
        ctx.ellipse(0, 0, c.r * 1.15, c.r * 0.72, 0, 0, Math.PI * 2);
        ctx.fill();
        // Jagged white chipped clearcoat rim
        ctx.strokeStyle = 'rgba(245, 245, 250, 0.92)';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(-c.r * 1.7, -c.r * 0.3);
        ctx.lineTo(-c.r * 0.4, -c.r * 1.1);
        ctx.lineTo(c.r * 1.4, -c.r * 0.5);
        ctx.lineTo(c.r * 1.8, c.r * 0.6);
        ctx.lineTo(-c.r * 0.7, c.r * 1.1);
        ctx.closePath();
        ctx.stroke();
        ctx.restore();
      }

      // 2. Flying gravel projectiles
      for (let i = flyingSparks.length - 1; i >= 0; i--) {
        const s = flyingSparks[i];
        s.progress += 0.16;
        const curX = s.x + (s.tx - s.x) * Math.min(1, s.progress);
        const curY = s.y + (s.ty - s.y) * Math.min(1, s.progress);

        ctx.strokeStyle = 'rgba(255, 232, 188, 0.9)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(curX - 16, curY - 7);
        ctx.lineTo(curX, curY);
        ctx.stroke();

        if (s.progress >= 1) {
          if (s.isProtected) {
            healingImpacts.push({ x: s.tx, y: s.ty, life: 1.0 });
          } else {
            permanentChips.push({
              x: s.tx,
              y: s.ty,
              r: 3.4 + Math.random() * 3.8,
              rot: Math.random() * Math.PI,
            });
          }
          flyingSparks.splice(i, 1);
        }
      }

      // 3. Thermal self-healing golden-emerald ripples on protected side
      for (let i = healingImpacts.length - 1; i >= 0; i--) {
        const h = healingImpacts[i];
        h.life -= 0.014;
        if (h.life <= 0) {
          healingImpacts.splice(i, 1);
          continue;
        }
        const radius = (1 - h.life) * 34 + 5;
        ctx.beginPath();
        ctx.arc(h.x, h.y, radius, 0, Math.PI * 2);
        ctx.strokeStyle = h.life > 0.45
          ? `rgba(247, 223, 178, ${h.life * 0.95})`
          : `rgba(76, 227, 158, ${h.life * 1.4})`;
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(h.x, h.y, Math.max(1, h.life * 5), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 244, 214, ${h.life})`;
        ctx.fill();
      }
    }
    requestAnimationFrame(drawGravelFrame);
  }
  drawGravelFrame();

  const btnTest = document.getElementById('btnGravelTest');
  const btnReset = document.getElementById('btnResetChips');
  if (btnTest) btnTest.addEventListener('click', launchGravelBurst);
  if (btnReset) {
    btnReset.addEventListener('click', () => {
      permanentChips = [];
      healingImpacts = [];
      flyingSparks = [];
      if (statusPill) statusPill.classList.remove('is-healing');
      if (statusText) statusText.textContent = 'Потяните шторку или запустите тест гравием 140 км/ч';
    });
  }

  applyCurtain(52);
  applyFinish('ppf_clear');
}

/* ==================== 5. STAGE 03: OPTICAL LOUPE + SERVICE LEDGER ==================== */
function initCraftStage() {
  const card = document.getElementById('loupeCard');
  const img = document.getElementById('loupeImg');
  const lens = document.getElementById('loupeLens');

  if (card && img && lens) {
    const zoom = 2.2;
    card.addEventListener('pointerenter', () => {
      lens.style.opacity = '1';
      lens.style.backgroundImage = `url('${img.src}')`;
    });
    card.addEventListener('pointerleave', () => {
      lens.style.opacity = '0';
    });
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      const lw = 146;
      lens.style.left = `${x - lw / 2}px`;
      lens.style.top = `${y - lw / 2}px`;
      lens.style.backgroundSize = `${r.width * zoom}px ${r.height * zoom}px`;
      lens.style.backgroundPosition = `${-(x * zoom - lw / 2)}px ${-(y * zoom - lw / 2)}px`;
    });
  }

  function renderPillar(key) {
    const p = PILLARS[key];
    if (!p) return;
    const kicker = document.getElementById('pillarKicker');
    const title = document.getElementById('pillarTitle');
    const lead = document.getElementById('pillarLead');
    const ledger = document.getElementById('serviceLedger');
    if (kicker) kicker.textContent = p.kicker;
    if (title) title.textContent = p.title;
    if (lead) lead.textContent = p.lead;
    if (ledger) {
      ledger.innerHTML = p.items.map((it) => `
        <li class="ledger-item">
          <div class="ledger-left">
            <span class="ledger-name">${it.name}</span>
            <span class="ledger-note">${it.note}</span>
          </div>
          <span class="ledger-tag">${it.tag}</span>
        </li>
      `).join('');
    }
    document.querySelectorAll('[data-pillar]').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.pillar === key);
    });
  }

  document.querySelectorAll('[data-pillar]').forEach((btn) => {
    btn.addEventListener('click', () => renderPillar(btn.dataset.pillar));
  });

  renderPillar('detailing');
}

/* ==================== 6. STAGE 04: CALCULATOR & DOSSIER ==================== */
function renderCalculator() {
  const grid = document.getElementById('tariffGrid');
  const list = document.getElementById('dossierList');
  const classLabel = document.getElementById('calcClassLabel');
  const discountRow = document.getElementById('discountRow');
  const discountEl = document.getElementById('calcDiscount');
  const totalEl = document.getElementById('calcTotal');
  const durationEl = document.getElementById('calcDuration');
  const comboBadge = document.getElementById('comboBadge');
  const waBtn = document.getElementById('sendWaBtn');
  const tgBtn = document.getElementById('sendTgBtn');
  const carInput = document.getElementById('carModelInput');

  if (grid) {
    grid.innerHTML = TARIFFS.map((t) => {
      const active = selectedTariffs.has(t.id);
      const scaledPrice = Math.round((t.price * carClassMult) / 500) * 500;
      const timeStr = t.hours >= 24 ? `${Math.round(t.hours / 24)} дн.` : `${t.hours} ч.`;
      return `
        <button class="tariff-card ${active ? 'is-selected' : ''}" data-tariff="${t.id}">
          <div>
            <div class="tariff-top">
              <span class="tariff-badge">${t.badge}</span>
              <span class="tariff-check">✓</span>
            </div>
            <div class="tariff-title">${t.title}</div>
            <div class="tariff-desc">${t.desc}</div>
          </div>
          <div class="tariff-bottom">
            <span class="tariff-price">${formatRub(scaledPrice)}</span>
            <span class="tariff-time">~${timeStr}</span>
          </div>
        </button>
      `;
    }).join('');

    grid.querySelectorAll('[data-tariff]').forEach((card) => {
      card.addEventListener('click', () => {
        const id = card.dataset.tariff;
        const item = TARIFFS.find((x) => x.id === id);
        if (selectedTariffs.has(id)) {
          selectedTariffs.delete(id);
        } else {
          if (item && item.group === 'ppf') {
            TARIFFS.filter((x) => x.group === 'ppf').forEach((x) => selectedTariffs.delete(x.id));
          }
          selectedTariffs.add(id);
        }
        renderCalculator();
      });
    });
  }

  const chosen = TARIFFS.filter((t) => selectedTariffs.has(t.id));
  let subtotal = 0;
  let totalHours = 0;

  if (list) {
    if (chosen.length === 0) {
      list.innerHTML = `<div class="dossier-item"><span>Выберите одну или несколько услуг слева</span><strong>0 ₽</strong></div>`;
    } else {
      list.innerHTML = chosen.map((t) => {
        const p = Math.round((t.price * carClassMult) / 500) * 500;
        subtotal += p;
        totalHours += t.hours;
        return `<div class="dossier-item"><span>${t.title}</span><strong>${formatRub(p)}</strong></div>`;
      }).join('');
    }
  }

  const hasCombo = chosen.length >= 2;
  const discount = hasCombo ? Math.round((subtotal * 0.1) / 100) * 100 : 0;
  const grandTotal = subtotal - discount;

  if (classLabel) classLabel.textContent = carClassName;
  if (discountRow) discountRow.hidden = !hasCombo;
  if (discountEl) discountEl.textContent = `−${formatRub(discount)}`;
  if (totalEl) totalEl.textContent = formatRub(grandTotal);
  if (comboBadge) {
    comboBadge.classList.toggle('is-active', hasCombo);
    comboBadge.textContent = hasCombo ? 'Активирована скидка −10%' : 'Комбо −10% от 2 услуг';
  }
  if (durationEl) {
    if (totalHours === 0) durationEl.textContent = '—';
    else if (totalHours <= 10) durationEl.textContent = `~${totalHours} часов (1 день)`;
    else durationEl.textContent = `${Math.max(1, Math.ceil(totalHours / 18))}–${Math.ceil(totalHours / 14) + 1} дн.`;
  }

  const carTxt = carInput && carInput.value.trim() ? carInput.value.trim() : 'не указан';
  const lines = chosen.map((t) => `• ${t.title}`).join('\n') || '• Консультация детейлера';
  const msg =
    `Здравствуйте! Рассчитал смету на сайте Автоцентра «Велюр» (ТЦ М30):\n` +
    `Авто: ${carTxt} (${carClassName})\n` +
    `Услуги:\n${lines}\n` +
    `Предварительный итог: ${formatRub(grandTotal)}${hasCombo ? ' (с комбо −10%)' : ''}.\n` +
    `Подскажите ближайшие свободные окна для записи?`;

  const encoded = encodeURIComponent(msg);
  if (waBtn) waBtn.href = `https://wa.me/79309004826?text=${encoded}`;
  if (tgBtn) tgBtn.href = `https://t.me/+79309004826`;
}

function initCalculatorControls() {
  document.querySelectorAll('.class-chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      carClassMult = Number(btn.dataset.mult) || 1.0;
      carClassName = btn.dataset.className || 'Седан / Купе';
      document.querySelectorAll('.class-chip').forEach((b) => b.classList.toggle('is-active', b === btn));
      renderCalculator();
    });
  });

  const carInput = document.getElementById('carModelInput');
  if (carInput) carInput.addEventListener('input', renderCalculator);

  renderCalculator();
}

/* ==================== 7. STAGE 05: REVIEWS & FAQ ==================== */
function initVisitStage() {
  const faqPanel = document.getElementById('faqPanel');
  const reviewsPanel = document.getElementById('reviewsPanel');

  if (faqPanel) {
    faqPanel.innerHTML = FAQ_LIST.map((item, i) => `
      <div class="faq-item ${i === 0 ? 'is-open' : ''}">
        <button class="faq-q"><span>${item.q}</span><span>+</span></button>
        <div class="faq-a">${item.a}</div>
      </div>
    `).join('');

    faqPanel.querySelectorAll('.faq-q').forEach((btn) => {
      btn.addEventListener('click', () => {
        const parent = btn.closest('.faq-item');
        if (parent) parent.classList.toggle('is-open');
      });
    });
  }

  document.querySelectorAll('[data-info-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const tab = btn.dataset.infoTab;
      document.querySelectorAll('[data-info-tab]').forEach((b) => b.classList.toggle('is-active', b === btn));
      if (reviewsPanel) reviewsPanel.hidden = tab !== 'reviews';
      if (faqPanel) faqPanel.hidden = tab !== 'faq';
    });
  });
}

/* ==================== BOOT ==================== */
document.addEventListener('DOMContentLoaded', () => {
  initVelvetCanvas();
  initNavigation();
  initHeroStage();
  initFilmStudio();
  initCraftStage();
  initCalculatorControls();
  initVisitStage();
});
