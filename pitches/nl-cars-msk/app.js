/* ==================== NL-CARS (NEW LIFE) · PPF & DETAILING MOSCOW ==================== */

const ANGLES = {
  stealth: { img: 'assets/stealth-front.jpg', title: 'Stealth LED · Броня PPF 200 мкм и Антихром' },
  bmw:     { img: 'assets/bmw-g30-front.jpg', title: 'BMW G30 (реальный бокс NL-CARS) · Полировка, PPF и Антихром' },
  matte:   { img: 'assets/matte-ppf-split.jpg', title: 'Сатиновый матовый полиуретан PPF · реальная оклейка в NL-CARS' },
};

const LAB_MODES = {
  matte: {
    img:       'assets/matte-ppf-split.jpg',
    beforeLbl: 'ДО · ОТКРЫТЫЙ ЛАК, СКОЛЫ, ПАУТИНКА',
    afterLbl:  'ПОСЛЕ NL-CARS · МАТОВЫЙ PPF 200 МКМ',
    metric:    'Толщина: 200 µm · STEK / NAR',
    tag:       'ПРОТОКОЛ NL-CARS · МАТОВЫЙ И ЦВЕТНОЙ PPF',
    title:     'Заводской сатиновый мат и броня от сколов',
    desc:      'Переводим глянцевый кузов в премиальный матовый полиуретан без пузырей, складок и видимых стыков. Плёнка сама затягивает мелкие царапины от нагрева и защищает от гравия и реагентов.',
    steps: [
      '01 · Деликатная 3-фазная подготовка кузова и аккуратный арматурный разбор',
      '02 · Укладка полиуретана STEK / NAR 200 мкм с подворотом всех краёв и рёбер',
      '03 · Инспекция под светом 6500K, сушка в боксе и письменная гарантия',
    ],
    longevity: '5–10 лет + гарантия NL-Cars',
    calcId: 'matte_color_ppf',
    beforeFilter: 'saturate(0.45) contrast(0.84) brightness(0.72) sepia(0.18)',
  },
  headlight: {
    img:       'assets/headlight-ppf.jpg',
    beforeLbl: 'ДО · МУТНАЯ, ПОЖЕЛТЕВШАЯ, ОТПЕСКОСТРУЕННАЯ ФАРА',
    afterLbl:  'ПОСЛЕ NL-CARS · ШЛИФОВКА + БРОНЬ PPF',
    metric:    'Свет: +92% яркости · Защита от камней',
    tag:       'ПРОТОКОЛ NL-CARS · РЕСТАВРАЦИЯ И БРОНЬ ФАР',
    title:     'Возвращаем оптике вид новой машины',
    desc:      'Полная многоступенчатая шлифовка мутных фар, полировка до кристальной прозрачности и немедленная оклейка защитным полиуретаном — оптика больше не желтеет и не бьётся гравием.',
    steps: [
      '01 · Вышлифовка старого окисленного лака и глубокого пескоструя',
      '02 · Финишная полировка поликарбоната до 100% прозрачности',
      '03 · Оклейка оптическим полиуретаном STEK без искажения светового пучка',
    ],
    longevity: 'до 5–7 лет кристальной оптики',
    calcId: 'headlight_restore',
    beforeFilter: 'saturate(0.38) contrast(0.78) brightness(0.72) sepia(0.45) blur(1.4px)',
  },
  hydro: {
    img:       'assets/bmw-g30-angle.jpg',
    beforeLbl: 'ДО · ГРЯЗЕВАЯ ПЛЁНКА И СЛАБЫЙ СХОД ВОДЫ',
    afterLbl:  'ПОСЛЕ NL-CARS · КЕРАМИКА ПОВЕРХ PPF · 115°',
    metric:    'Гидрофоб: 115° · Глянец 99 GU',
    tag:       'ПРОТОКОЛ NL-CARS · КЕРАМИКА НА PPF И АНТИХРОМ',
    title:     'Бешеный гидрофоб поверх плёнки и зеркало',
    desc:      'Наносим специализированный керамический состав прямо поверх полиуретановой плёнки и закрываем хром в чёрный глянец — вода, реагенты и битум буквально скатываются с кузова.',
    steps: [
      '01 · Обезжиривание кузова или свежеоклеенной плёнки PPF',
      '02 · Нанесение эластичной керамики для полиуретана и защита антихрома',
      '03 · Инфракрасная кристаллизация — мощный капельный эффект и антистатик',
    ],
    longevity: 'до 24 месяцев активного гидрофоба',
    calcId: 'ceramic_on_ppf',
    beforeFilter: 'saturate(0.56) contrast(0.84) brightness(0.74) blur(0.9px)',
  },
  polish: {
    img:       'assets/bmw-g30-front.jpg',
    beforeLbl: 'ДО · ПРИТЁРТОСТИ, ЦАРАПИНЫ, ГОЛОГРАММЫ',
    afterLbl:  'ПОСЛЕ NL-CARS · ГЛУБОКАЯ ПОЛИРОВКА БЕЗ СЛЕДА',
    metric:    'Удаление риски: до 98% · 99 GU',
    tag:       'ПРОТОКОЛ NL-CARS · ВОССТАНОВИТЕЛЬНАЯ ПОЛИРОВКА',
    title:     'Убираем притёртости и паутинку без перекраса',
    desc:      'Точечно убираем парковочные притёртости, следы чужих дверей и паутинку после моек с замером толщины лака — возвращаем глубину цвета без потери родного ЛКП.',
    steps: [
      '01 · Замер ЛКП толщиномером и глубокая очистка от битума и металла',
      '02 · Многоступенчатая восстановительная полировка ротором и эксцентриком',
      '03 · Финишная антиголограммная доводка и консервация керамикой',
    ],
    longevity: 'заводская глубина цвета и блеск',
    calcId: 'scuff_remove',
    beforeFilter: 'saturate(0.42) contrast(0.82) brightness(0.68) sepia(0.22)',
  },
};

const CLASSES = ['Седан / Купе', 'Бизнес-класс', 'Кроссовер', 'Внедорожник / Премиум'];

const SERVICES = [
  // 6 Core Services (100% aligned with NL-Cars Moscow verified specialization)
  { id: 'zones', type: 'core', tag: 'ХИТ · PPF', name: 'Оклейка зон риска (PPF)', desc: 'Капот, передний бампер, фары, крылья, зеркала, стойки и полоса крыши', prices: [40000, 48000, 55000, 65000], isFrom: true, group: 'ppf_pkg' },
  { id: 'complex_ppf', type: 'core', tag: 'КОМПЛЕКС · NAR / STEK', name: 'Комплексная защита авто (PPF + опции)', desc: 'Ударная зона PPF + зоны под ручками, пороги, погрузка и антидождь', prices: [65000, 75000, 85000, 98000], isFrom: true, group: 'ppf_pkg' },
  { id: 'full_ppf', type: 'core', tag: 'МАКСИМУМ · 200 МКМ', name: 'Полная оклейка кузова в полиуретан PPF', desc: '100% броня всего кузова плёнкой STEK / NAR с аккуратным подворотом', prices: [165000, 185000, 210000, 240000], isFrom: true, group: 'ppf_pkg' },
  { id: 'matte_color_ppf', type: 'core', tag: 'СТАЙЛИНГ + БРОНЯ', name: 'Матовый / Цветной полиуретан PPF', desc: 'Полная смена цвета или перевод глянца в дорогой сатиновый мат 200 мкм', prices: [185000, 205000, 230000, 260000], isFrom: true, group: 'ppf_pkg' },
  { id: 'antichrome_cer', type: 'core', tag: 'BLACK-OUT', name: 'Антихром + Керамика кузова', desc: 'Полный чёрный антихром молдингов/решётки и защитный керамический слой', prices: [25000, 29000, 33000, 38000], isFrom: true },
  { id: 'polish_interior', type: 'core', tag: 'ДЕТЕЙЛИНГ', name: 'Полировка кузова + Химчистка салона', desc: 'Восстановительная полировка без голограмм и глубокая химчистка интерьера', prices: [28000, 32000, 36000, 42000], isFrom: true },

  // 10 Precision Add-Ons (Verbatim from NL-Cars services & real reviews)
  { id: 'optics_glass', type: 'addon', tag: 'ОПТИКА · ХИТ', name: 'Бронирование фар полиуретаном', desc: 'Защита передней и задней оптики от камней и пескоструя', prices: [7000, 8000, 9000, 10000], isFrom: true },
  { id: 'headlight_restore', type: 'addon', tag: 'ОПТИКА', name: 'Шлифовка, полировка и бронь фар', desc: 'Полное восстановление мутных фар + оклейка PPF как в отзывах', prices: [11000, 12000, 13000, 14000], isFrom: true },
  { id: 'windshield_ppf', type: 'addon', tag: 'СТЁКЛА · ХИТ', name: 'Бронирование лобового стекла', desc: 'Защитная бронеплёнка от сколов, трещин и затёртостей дворниками', prices: [16000, 18000, 20000, 22000], isFrom: true },
  { id: 'panorama_ppf', type: 'addon', tag: 'СТЁКЛА', name: 'Бронирование панорамной крыши', desc: 'Защита дорогой стеклянной панорамы от прилетевших камней', prices: [14000, 16000, 18000, 20000], isFrom: true },
  { id: 'antichrome_only', type: 'addon', tag: 'СТАЙЛИНГ', name: 'Полный антихром (оклейка / покраска)', desc: 'Оконные молдинги, решётка радиатора, рейлинги и шильдики в чёрный глянец', prices: [15000, 18000, 21000, 25000], isFrom: true },
  { id: 'ceramic_on_ppf', type: 'addon', tag: 'ГИДРОФОБ · ХИТ', name: 'Керамика поверх плёнки PPF', desc: 'Усиливает гидрофоб, блеск и упрощает мойку оклеенного автомобиля', prices: [14000, 16000, 18000, 20000], isFrom: true },
  { id: 'interior_ppf', type: 'addon', tag: 'ИНТЕРЬЕР', name: 'Бронь глянца и экранов салона PPF', desc: 'Защита чёрного рояльного лака, консоли и дисплеев от царапин', prices: [9000, 11000, 13000, 15000], isFrom: true },
  { id: 'scuff_remove', type: 'addon', tag: 'ЛОКАЛЬНО', name: 'Полировка притёртостей и царапин', desc: 'Локальное удаление притёртостей двери или бампера без следа', prices: [4000, 4500, 5000, 6000], isFrom: true },
  { id: 'dry_clean_only', type: 'addon', tag: 'САЛОН', name: 'Детейлинг-химчистка салона', desc: 'Кожа, алькантара, текстиль, потолок и деликатная консервация', prices: [14000, 16000, 18000, 21000], isFrom: true },
  { id: 'stek_upgrade', type: 'addon', tag: 'МАТЕРИАЛ', name: 'Апгрейд на премиум STEK DYNOshield', desc: 'Корейский полиуретан премиум-серии с усиленным верхним top-coat слоем', prices: [18000, 22000, 25000, 30000], isFrom: true },
];

const HERO_HOTSPOTS = [
  {
    tag: 'ЗОНА 01 · ОПТИКА И ЛОБОВОЕ',
    price: 'от 7 000 ₽',
    title: 'Реставрация и бронирование фар + лобового стекла',
    desc: 'Шлифовка мутной оптики до заводской прозрачности и оклейка бронеплёнкой без пузырей и заломов.',
    calcId: 'headlight_restore',
  },
  {
    tag: 'ЗОНА 02 · КАПОТ И ЗОНЫ РИСКА PPF',
    price: 'от 40 000 ₽',
    title: 'Полиуретановая броня STEK / NAR 200 мкм',
    desc: 'Защита капота, бампера, крыльев, стоек и зеркал от камней, трассы и московских реагентов.',
    calcId: 'zones',
  },
  {
    tag: 'ЗОНА 03 · РЕШЁТКА И АНТИХРОМ',
    price: 'от 15 000 ₽',
    title: 'Полный Black-Out антихром элементов',
    desc: 'Аккуратная оклейка решётки, оконных молдингов и вставок в глубокий чёрный глянец или сатин.',
    calcId: 'antichrome_only',
  },
  {
    tag: 'ЗОНА 04 · ПОЛНЫЙ МАТОВЫЙ PPF + КЕРАМИКА',
    price: 'от 165 000 ₽',
    title: 'Полная оклейка кузова с подворотом + керамика на PPF',
    desc: 'Прозрачный глянец, сатиновый мат или смена цвета с гарантией и идеальной подгонкой по стыкам.',
    calcId: 'full_ppf',
  },
];

/* ==================== STATE ==================== */
let curScreen = 0;
let wipeBusy = false;
let heroMood = 'volt';
let activeLab = 'matte';
let splitPct = 48;
let activeCls = 0;
let activeFilter = 'all';
let promoFirst10 = true;
const pickedIds = new Set(['complex_ppf', 'antichrome_only']);

const fmt = (n) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' ₽';

/* ==================== 1. NAVIGATION + VOLT LASER WIPE ==================== */
function goToScreen(next) {
  const idx = Math.max(0, Math.min(4, Number(next)));
  if (idx === curScreen || wipeBusy) return;
  wipeBusy = true;

  const wipe = document.getElementById('voltWipe');
  const screens = document.querySelectorAll('.screen');
  const tabs = document.querySelectorAll('.c-tab');

  if (wipe) wipe.classList.add('is-on');

  setTimeout(() => {
    screens.forEach((s, i) => s.classList.toggle('is-active', i === idx));
    tabs.forEach((t, i) => t.classList.toggle('is-active', i === idx));
    curScreen = idx;

    if (idx === 0 && window.__resizeHeroFx) requestAnimationFrame(() => window.__resizeHeroFx());
    if (idx === 1 && window.__resizeLabFx) requestAnimationFrame(() => window.__resizeLabFx());
  }, 125);

  setTimeout(() => {
    if (wipe) wipe.classList.remove('is-on');
    wipeBusy = false;
  }, 360);
}

function initNav() {
  document.querySelectorAll('[data-go]').forEach((el) => {
    el.addEventListener('click', () => goToScreen(el.dataset.go));
  });

  // Hero tariff tiles jump directly into Calculator with package pre-selected!
  document.querySelectorAll('[data-jump-pkg]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.jumpPkg;
      SERVICES.filter((x) => x.group === 'ppf_pkg').forEach((x) => pickedIds.delete(x.id));
      if (id) pickedIds.add(id);
      renderServicesMap();
      renderCalculator();
      goToScreen(3);
    });
  });

  document.querySelectorAll('[data-jump-promo]').forEach((btn) => {
    btn.addEventListener('click', () => {
      promoFirst10 = true;
      const pt = document.getElementById('promo10Btn');
      if (pt) { pt.classList.add('is-on'); pt.setAttribute('aria-pressed', 'true'); }
      renderCalculator();
      goToScreen(3);
    });
  });

  window.addEventListener('keydown', (e) => {
    if (document.activeElement && document.activeElement.tagName === 'INPUT') return;
    if (e.key === 'ArrowRight' || e.key === 'PageDown') goToScreen(curScreen + 1);
    if (e.key === 'ArrowLeft' || e.key === 'PageUp') goToScreen(curScreen - 1);
  });
}

/* ==================== 2. OPEN STEALTH PPF SHOWROOM & HEX VOLT LED TUNNEL ==================== */
function initHeroShowroom() {
  const heroSec = document.querySelector('.screen-hero');
  const stage = document.getElementById('heroStage');
  const blendWrap = document.getElementById('carBlendWrap');
  const img = document.getElementById('heroCarImg');
  const mirror = document.getElementById('heroCarMirror');
  const flares = document.getElementById('carLedFlares');
  const canvas = document.getElementById('heroFxCanvas');

  let mx = 0.65, my = 0.45, sx = 0.65, sy = 0.45;
  let activeHs = 0;

  function triggerWelcomeFlash() {
    if (!flares) return;
    flares.classList.remove('is-flashing');
    void flares.offsetWidth;
    flares.classList.add('is-flashing');
  }

  if (heroSec) {
    heroSec.addEventListener('pointermove', (e) => {
      const r = heroSec.getBoundingClientRect();
      mx = (e.clientX - r.left) / Math.max(1, r.width);
      my = (e.clientY - r.top) / Math.max(1, r.height);
      const dx = (mx - 0.5) * -18;
      const dy = (my - 0.5) * -10;
      const rotY = (mx - 0.5) * 6;
      if (blendWrap) blendWrap.style.transform = `perspective(900px) rotateY(${rotY}deg) translate(${dx}px, ${dy}px) scale(1.02)`;
      if (mirror) mirror.style.transform = `translate(${dx}px, 0)`;
    });
    heroSec.addEventListener('pointerleave', () => {
      if (blendWrap) blendWrap.style.transform = 'none';
      if (mirror) mirror.style.transform = 'none';
    });
  }

  if (stage) {
    stage.addEventListener('click', (e) => {
      if (e.target.closest('.z-dot-btn')) return;
      triggerWelcomeFlash();
    });
  }

  const btnFlash = document.getElementById('btnWelcomeLights');
  if (btnFlash) btnFlash.addEventListener('click', triggerWelcomeFlash);

  function setHotspot(i) {
    activeHs = i;
    const h = HERO_HOTSPOTS[i] || HERO_HOTSPOTS[0];
    document.querySelectorAll('.z-dot-btn').forEach((b, idx) => b.classList.toggle('is-active', idx === i));
    const setT = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    setT('hsTag', h.tag);
    setT('hsPrice', h.price);
    setT('hsTitle', h.title);
    setT('hsDesc', h.desc);
  }

  document.querySelectorAll('.z-dot-btn').forEach((btn) => {
    const idx = Number(btn.dataset.hs);
    btn.addEventListener('mouseenter', () => setHotspot(idx));
    btn.addEventListener('click', () => {
      setHotspot(idx);
      triggerWelcomeFlash();
    });
  });

  const btnHsAdd = document.getElementById('btnHsAdd');
  if (btnHsAdd) {
    btnHsAdd.addEventListener('click', () => {
      const h = HERO_HOTSPOTS[activeHs];
      if (h && h.calcId) {
        const svc = SERVICES.find((s) => s.id === h.calcId);
        if (svc && svc.group === 'ppf_pkg') {
          SERVICES.filter((x) => x.group === 'ppf_pkg').forEach((x) => pickedIds.delete(x.id));
        }
        pickedIds.add(h.calcId);
      }
      renderServicesMap();
      renderCalculator();
      goToScreen(3);
    });
  }
  setHotspot(0);

  document.querySelectorAll('.st-pill[data-mood]').forEach((btn) => {
    btn.addEventListener('click', () => {
      heroMood = btn.dataset.mood || 'volt';
      if (stage) stage.dataset.mood = heroMood;
      if (heroSec) heroSec.dataset.mood = heroMood;
      document.querySelectorAll('.st-pill[data-mood]').forEach((b) => b.classList.toggle('is-active', b === btn));
      if (heroMood === 'led') triggerWelcomeFlash();
    });
  });

  document.querySelectorAll('.st-pill[data-angle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.angle;
      const a = ANGLES[key];
      if (!a) return;
      document.querySelectorAll('.st-pill[data-angle]').forEach((b) => b.classList.toggle('is-active', b === btn));
      if (stage) stage.dataset.angle = key;
      if (img) {
        img.style.opacity = '0.18';
        setTimeout(() => {
          img.src = a.img;
          if (mirror) mirror.src = a.img;
          img.style.opacity = '1';
          if (key !== 'matte') triggerWelcomeFlash();
        }, 140);
      }
    });
  });

  // Full-bleed architectural STEK Volt LED Tunnel + wet concrete floor + hydrophobic rain/particles
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let W = 1280, H = 800, dpr = 1;
    const rain = Array.from({ length: 84 }, () => ({
      x: Math.random(),
      y: Math.random(),
      len: 18 + Math.random() * 28,
      spd: 0.017 + Math.random() * 0.022,
    }));
    const sparks = Array.from({ length: 48 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 1 + Math.random() * 2.1,
      vx: -0.0002 - Math.random() * 0.00035,
      vy: -0.00025 + (Math.random() - 0.5) * 0.0003,
      a: 0.2 + Math.random() * 0.45,
    }));

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = Math.floor(W * dpr);
      canvas.height = Math.floor(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    window.__resizeHeroFx = resize;
    window.addEventListener('resize', resize);
    resize();

    let t = 0;
    function draw() {
      t += 0.014;
      sx += (mx - sx) * 0.06;
      sy += (my - sy) * 0.06;

      if (curScreen === 0 && W > 20 && H > 20) {
        ctx.clearRect(0, 0, W, H);
        const vpX = W * 0.68 + (sx - 0.5) * 56;
        const floorY = H * 0.67;
        const isLed = heroMood === 'led';
        const isRain = heroMood === 'rain';
        const archCol = isLed ? 'rgba(232, 244, 255,' : isRain ? 'rgba(56, 189, 248,' : 'rgba(200, 255, 46,';

        // 1. Hexagonal PPF Bay LED Light Arches
        ctx.save();
        for (let a = 0; a < 5; a++) {
          const frac = 0.22 + a * 0.2;
          const aw = W * (0.24 + frac * 0.56);
          const ah = H * (0.2 + frac * 0.42);
          const alpha = (isLed ? 0.14 : 0.09) + a * (isLed ? 0.08 : 0.06);
          ctx.strokeStyle = `${archCol} ${alpha})`;
          ctx.lineWidth = a === 4 ? 2.8 : 1.4;
          ctx.shadowColor = isLed ? 'rgba(220,242,255,0.85)' : isRain ? 'rgba(56,189,248,0.85)' : 'rgba(200,255,46,0.85)';
          ctx.shadowBlur = a === 4 ? 18 : 8;
          ctx.beginPath();
          ctx.moveTo(vpX - aw / 2, floorY);
          ctx.lineTo(vpX - aw / 2, floorY - ah * 0.66);
          ctx.lineTo(vpX - aw * 0.34, floorY - ah);
          ctx.lineTo(vpX + aw * 0.34, floorY - ah);
          ctx.lineTo(vpX + aw / 2, floorY - ah * 0.66);
          ctx.lineTo(vpX + aw / 2, floorY);
          ctx.stroke();
        }
        ctx.restore();

        // 2. Volumetric overhead beam
        const beamG = ctx.createRadialGradient(vpX, floorY - H * 0.26, 16, vpX, floorY - H * 0.1, W * 0.36);
        beamG.addColorStop(0, isLed ? 'rgba(240, 248, 255, 0.22)' : isRain ? 'rgba(56, 189, 248, 0.18)' : 'rgba(200, 255, 46, 0.16)');
        beamG.addColorStop(0.55, isLed ? 'rgba(200, 224, 255, 0.05)' : 'rgba(200, 255, 46, 0.04)');
        beamG.addColorStop(1, 'transparent');
        ctx.fillStyle = beamG;
        ctx.fillRect(0, 0, W, H);

        // 3. Wet studio floor + horizon laser line
        const fg = ctx.createLinearGradient(0, floorY, 0, H);
        fg.addColorStop(0, isLed ? 'rgba(20, 26, 36, 0.7)' : 'rgba(13, 19, 14, 0.74)');
        fg.addColorStop(1, 'rgba(6, 8, 11, 0.96)');
        ctx.fillStyle = fg;
        ctx.fillRect(0, floorY, W, H - floorY);

        const hl = ctx.createLinearGradient(vpX - W * 0.42, floorY, vpX + W * 0.42, floorY);
        hl.addColorStop(0, 'transparent');
        hl.addColorStop(0.5, isLed ? 'rgba(240, 248, 255, 0.8)' : isRain ? 'rgba(56, 189, 248, 0.82)' : 'rgba(200, 255, 46, 0.82)');
        hl.addColorStop(1, 'transparent');
        ctx.fillStyle = hl;
        ctx.fillRect(0, floorY - 1, W, 2);

        ctx.strokeStyle = `${archCol} 0.12)`;
        ctx.lineWidth = 1;
        for (let l = -4; l <= 4; l++) {
          ctx.beginPath();
          ctx.moveTo(vpX + l * 46, floorY);
          ctx.lineTo(vpX + l * 215, H);
          ctx.stroke();
        }

        // 4. Particles or Hydrophobic Rainfall
        if (isRain) {
          ctx.strokeStyle = 'rgba(155, 225, 255, 0.42)';
          ctx.lineWidth = 1.25;
          for (const d of rain) {
            d.y += d.spd;
            d.x -= d.spd * 0.18;
            if (d.y > 1) { d.y = -0.05; d.x = Math.random() * 1.15; }
            if (d.x < -0.05) d.x = 1.05;
            const rx = d.x * W, ry = d.y * H;
            ctx.beginPath();
            ctx.moveTo(rx, ry);
            ctx.lineTo(rx - 4, ry + d.len);
            ctx.stroke();
          }
        } else {
          for (const s of sparks) {
            s.x += s.vx;
            s.y += s.vy + Math.sin(t + s.x * 8) * 0.0001;
            if (s.x < -0.02) s.x = 1.02;
            if (s.y < -0.02) s.y = 1.02;
            if (s.y > 1.02) s.y = -0.02;
            ctx.beginPath();
            ctx.arc(s.x * W, s.y * H, s.r, 0, Math.PI * 2);
            ctx.fillStyle = isLed ? `rgba(235, 245, 255, ${s.a})` : `rgba(200, 255, 46, ${s.a * 0.85})`;
            ctx.fill();
          }
        }
      }
      requestAnimationFrame(draw);
    }
    draw();
  }
}

/* ==================== 3. BEFORE / AFTER OPTICAL PPF LAB ==================== */
function initBeforeAfterLab() {
  const stage = document.getElementById('labStage');
  const clip = document.getElementById('labBeforeClip');
  const div = document.getElementById('labDivider');
  const imgAfter = document.getElementById('labImgAfter');
  const imgBefore = document.getElementById('labImgBefore');
  const canvas = document.getElementById('labFxCanvas');
  if (!stage || !clip || !div) return;

  let W = 800, H = 480, dpr = 1;
  let dragging = false;

  function syncBeforeImageWidth() {
    const r = stage.getBoundingClientRect();
    if (r.width > 10 && imgBefore) {
      imgBefore.style.width = `${r.width}px`;
    }
  }

  function setSplit(pct) {
    splitPct = Math.max(8, Math.min(92, pct));
    clip.style.width = `${splitPct}%`;
    div.style.left = `${splitPct}%`;
  }

  function updateFromPointer(e) {
    const r = stage.getBoundingClientRect();
    const pct = ((e.clientX - r.left) / Math.max(1, r.width)) * 100;
    setSplit(pct);
  }

  stage.addEventListener('pointerdown', (e) => {
    dragging = true;
    updateFromPointer(e);
  });
  window.addEventListener('pointermove', (e) => {
    if (dragging) updateFromPointer(e);
  });
  window.addEventListener('pointerup', () => { dragging = false; });

  function applyLabMode(key) {
    activeLab = key;
    const m = LAB_MODES[key] || LAB_MODES.matte;
    document.querySelectorAll('[data-lab]').forEach((b) => b.classList.toggle('is-active', b.dataset.lab === key));
    const setT = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    setT('labBeforeLbl', m.beforeLbl);
    setT('labAfterLbl', m.afterLbl);
    setT('labMetricBadge', m.metric);
    setT('labSideTag', m.tag);
    setT('labSideTitle', m.title);
    setT('labSideDesc', m.desc);
    setT('labLongevity', m.longevity);

    if (imgAfter && m.img) imgAfter.src = m.img;
    if (imgBefore && m.img) {
      imgBefore.src = m.img;
      imgBefore.style.filter = m.beforeFilter;
    }

    const list = document.getElementById('labStepsList');
    if (list) {
      list.innerHTML = m.steps.map((s) => {
        const [num, ...rest] = s.split(' · ');
        return `<div class="ls-item"><b>${num}</b><span>${rest.join(' · ')}</span></div>`;
      }).join('');
    }
  }

  document.querySelectorAll('[data-lab]').forEach((btn) => {
    btn.addEventListener('click', () => applyLabMode(btn.dataset.lab));
  });

  const toCalc = document.getElementById('btnLabToCalc');
  if (toCalc) {
    toCalc.addEventListener('click', () => {
      const m = LAB_MODES[activeLab];
      if (m && m.calcId) {
        const svc = SERVICES.find((s) => s.id === m.calcId);
        if (svc && svc.group === 'ppf_pkg') {
          SERVICES.filter((x) => x.group === 'ppf_pkg').forEach((x) => pickedIds.delete(x.id));
        }
        pickedIds.add(m.calcId);
      }
      renderServicesMap();
      renderCalculator();
      goToScreen(3);
    });
  }

  if (canvas) {
    const ctx = canvas.getContext('2d');
    const drops = Array.from({ length: 58 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 2 + Math.random() * 3.2,
      vy: 0.005 + Math.random() * 0.009,
    }));
    const chips = Array.from({ length: 42 }, () => ({
      x: Math.random() * 0.9,
      y: 0.2 + Math.random() * 0.72,
      r: 1.5 + Math.random() * 3.2,
    }));

    function resize() {
      const r = stage.getBoundingClientRect();
      if (r.width < 10 || r.height < 10) return;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      W = r.width;
      H = r.height;
      canvas.width = Math.floor(W * dpr);
      canvas.height = Math.floor(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      syncBeforeImageWidth();
    }
    window.__resizeLabFx = resize;
    window.addEventListener('resize', resize);

    let t = 0;
    function draw() {
      t += 0.02;
      if (curScreen === 1 && W > 20 && H > 20) {
        ctx.clearRect(0, 0, W, H);
        const divX = (splitPct / 100) * W;

        if (activeLab === 'hydro') {
          for (const d of drops) {
            d.y += d.vy;
            if (d.y > 1) { d.y = -0.02; d.x = Math.random(); }
            const px = d.x * W, py = d.y * H;
            if (px > divX + 4) {
              const bg = ctx.createRadialGradient(px - d.r * 0.32, py - d.r * 0.32, 0.4, px, py, d.r);
              bg.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
              bg.addColorStop(0.55, 'rgba(180, 232, 255, 0.56)');
              bg.addColorStop(1, 'rgba(200, 255, 46, 0.14)');
              ctx.beginPath();
              ctx.arc(px, py, d.r, 0, Math.PI * 2);
              ctx.fillStyle = bg;
              ctx.fill();
              ctx.strokeStyle = 'rgba(255, 255, 255, 0.72)';
              ctx.lineWidth = 0.65;
              ctx.stroke();
            } else if (px < divX - 6) {
              const sg = ctx.createRadialGradient(px, py, 2, px, py, 22);
              sg.addColorStop(0, 'rgba(190, 210, 230, 0.18)');
              sg.addColorStop(0.6, 'rgba(155, 178, 204, 0.08)');
              sg.addColorStop(1, 'transparent');
              ctx.save();
              ctx.translate(px, py);
              ctx.scale(0.65, 1.85);
              ctx.beginPath();
              ctx.arc(0, 0, 22, 0, Math.PI * 2);
              ctx.fillStyle = sg;
              ctx.fill();
              ctx.restore();
            }
          }
        } else if (activeLab === 'polish') {
          for (const sp of chips) {
            const px = sp.x * W, py = sp.y * H;
            if (px < divX - 6) {
              ctx.beginPath();
              ctx.moveTo(px - sp.r * 2.4, py - sp.r);
              ctx.lineTo(px + sp.r * 2.4, py + sp.r * 0.6);
              ctx.strokeStyle = 'rgba(225, 232, 240, 0.35)';
              ctx.lineWidth = 0.9;
              ctx.stroke();
            }
          }
        } else {
          ctx.save();
          ctx.beginPath();
          ctx.rect(divX, 0, W - divX, H);
          ctx.clip();
          const sx = divX + ((t * 140) % (W - divX + 260)) - 130;
          const sg = ctx.createLinearGradient(sx - 65, 0, sx + 65, H);
          sg.addColorStop(0, 'transparent');
          sg.addColorStop(0.5, 'rgba(200, 255, 46, 0.12)');
          sg.addColorStop(1, 'transparent');
          ctx.fillStyle = sg;
          ctx.fillRect(divX, 0, W - divX, H);
          ctx.restore();
        }
      }
      requestAnimationFrame(draw);
    }
    draw();
  }

  applyLabMode('matte');
  setSplit(48);
}

/* ==================== 4. SERVICES MAP (6 CORE + 10 ADDONS) ==================== */
function renderServicesMap() {
  document.querySelectorAll('[data-quick-add]').forEach((card) => {
    const id = card.dataset.quickAdd;
    card.classList.toggle('is-picked', pickedIds.has(id));
  });

  const grid = document.getElementById('addonsChipGrid');
  if (!grid) return;
  const addons = SERVICES.filter((s) => s.type === 'addon');
  grid.innerHTML = addons.map((a) => `
    <button class="ad-chip ${pickedIds.has(a.id) ? 'is-sel' : ''}" data-ad="${a.id}">
      ${pickedIds.has(a.id) ? '✓ ' : '+ '}${a.name}
    </button>
  `).join('');

  grid.querySelectorAll('[data-ad]').forEach((btn) => {
    const svc = addons.find((x) => x.id === btn.dataset.ad);
    if (!svc) return;
    btn.addEventListener('mouseenter', () => showAddonInfo(svc));
    btn.addEventListener('click', () => {
      if (pickedIds.has(svc.id)) pickedIds.delete(svc.id);
      else pickedIds.add(svc.id);
      showAddonInfo(svc);
      renderServicesMap();
      renderCalculator();
    });
  });
}

function showAddonInfo(svc) {
  const t = document.getElementById('adDetailTag');
  const p = document.getElementById('adDetailText');
  if (t) t.textContent = `${svc.name.toUpperCase()} · ${svc.isFrom ? 'ОТ ' : ''}${fmt(svc.prices[activeCls])}`;
  if (p) p.textContent = svc.desc + (pickedIds.has(svc.id) ? ' — уже добавлено в ваш расчёт!' : ' — нажмите, чтобы добавить в расчёт.');
}

function initServicesMap() {
  document.querySelectorAll('[data-quick-add]').forEach((card) => {
    card.addEventListener('click', () => {
      const id = card.dataset.quickAdd;
      const item = SERVICES.find((x) => x.id === id);
      if (pickedIds.has(id)) {
        pickedIds.delete(id);
      } else {
        if (item && item.group === 'ppf_pkg') {
          SERVICES.filter((x) => x.group === 'ppf_pkg').forEach((x) => pickedIds.delete(x.id));
        }
        pickedIds.add(id);
      }
      renderServicesMap();
      renderCalculator();
    });
  });
  renderServicesMap();
}

/* ==================== 5. 4-CLASS CALCULATOR + −10% FIRST-WRAP PROMO ==================== */
function renderCalculator() {
  const grid = document.getElementById('calcGrid');
  const itemsEl = document.getElementById('btItems');
  const clsTag = document.getElementById('btClsTag');
  const cntEl = document.getElementById('btCount');
  const promoRow = document.getElementById('btPromoRow');
  const saveEl = document.getElementById('btSave');
  const totEl = document.getElementById('btTotal');
  const preEl = document.getElementById('nlMsgPreview');
  const tgBtn = document.getElementById('nlTgBtn');
  const waBtn = document.getElementById('nlWaBtn');
  const carIn = document.getElementById('nlCarInput');

  if (grid) {
    const list = activeFilter === 'all' ? SERVICES : SERVICES.filter((s) => s.type === activeFilter);
    grid.innerHTML = list.map((s) => {
      const on = pickedIds.has(s.id);
      const pr = s.prices[activeCls];
      return `
        <button class="svc-card ${on ? 'is-sel' : ''}" data-sid="${s.id}">
          <div>
            <div class="sc-top"><span class="sc-cat">${s.tag}</span><span class="sc-chk">✓</span></div>
            <div class="sc-name">${s.name}</div>
            <div class="sc-desc">${s.desc}</div>
          </div>
          <div class="sc-price">${s.isFrom ? 'от ' : ''}${fmt(pr)}</div>
        </button>
      `;
    }).join('');

    grid.querySelectorAll('[data-sid]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.sid;
        const item = SERVICES.find((x) => x.id === id);
        if (pickedIds.has(id)) {
          pickedIds.delete(id);
        } else {
          if (item && item.group === 'ppf_pkg') {
            SERVICES.filter((x) => x.group === 'ppf_pkg').forEach((x) => pickedIds.delete(x.id));
          }
          pickedIds.add(id);
        }
        renderServicesMap();
        renderCalculator();
      });
    });
  }

  const chosen = SERVICES.filter((s) => pickedIds.has(s.id));
  let sum = 0;
  let hasFrom = false;
  if (itemsEl) {
    if (!chosen.length) {
      itemsEl.innerHTML = `<div class="bti-row"><span>Выберите пакет или опции слева</span><strong>0 ₽</strong></div>`;
    } else {
      itemsEl.innerHTML = chosen.map((s) => {
        const pr = s.prices[activeCls];
        sum += pr;
        if (s.isFrom) hasFrom = true;
        return `<div class="bti-row"><span>${s.name}</span><strong>${s.isFrom ? 'от ' : ''}${fmt(pr)}</strong></div>`;
      }).join('');
    }
  }

  const discount = promoFirst10 ? Math.round(sum * 0.1) : 0;
  const finalSum = Math.max(0, sum - discount);

  if (clsTag) clsTag.textContent = CLASSES[activeCls];
  if (cntEl) cntEl.textContent = String(chosen.length);
  if (promoRow) promoRow.style.display = promoFirst10 && discount > 0 ? 'flex' : 'none';
  if (saveEl) saveEl.textContent = `−${fmt(discount)}`;
  if (totEl) totEl.textContent = `${hasFrom && finalSum > 0 ? 'от ' : ''}${fmt(finalSum)}`;

  const carTxt = carIn && carIn.value.trim() ? carIn.value.trim() : 'подскажите свободное окно';
  const lines = chosen.map((c) => `• ${c.name}`).join('\n') || '• Нужна консультация мастера по оклейке PPF';
  const promoTxt = promoFirst10 && discount > 0 ? ' (со скидкой −10% на первую оклейку)' : '';
  const msg =
    `Сергей, здравствуйте! Заявка с сайта NL-CARS (Зубарев пер., 15к2):\n` +
    `Класс: ${CLASSES[activeCls]} · Авто: ${carTxt}\n` +
    `${lines}\n` +
    `Ориентир: ${hasFrom && finalSum > 0 ? 'от ' : ''}${fmt(finalSum)}${promoTxt}. Подскажите по материалу STEK/NAR и датам?`;

  if (preEl) preEl.textContent = msg;
  const enc = encodeURIComponent(msg);
  if (tgBtn) tgBtn.href = `https://t.me/Nl_cars?text=${enc}`;
  if (waBtn) waBtn.href = `https://wa.me/79017556145?text=${enc}`;
}

function initCalculator() {
  document.querySelectorAll('[data-cls]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCls = Number(btn.dataset.cls) || 0;
      document.querySelectorAll('[data-cls]').forEach((b) => b.classList.toggle('is-active', b === btn));
      renderCalculator();
    });
  });

  document.querySelectorAll('[data-f]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.f;
      document.querySelectorAll('[data-f]').forEach((b) => b.classList.toggle('is-active', b === btn));
      renderCalculator();
    });
  });

  const promoBtn = document.getElementById('promo10Btn');
  if (promoBtn) {
    promoBtn.addEventListener('click', () => {
      promoFirst10 = !promoFirst10;
      promoBtn.classList.toggle('is-on', promoFirst10);
      promoBtn.setAttribute('aria-pressed', String(promoFirst10));
      renderCalculator();
    });
  }

  const inp = document.getElementById('nlCarInput');
  if (inp) inp.addEventListener('input', renderCalculator);

  renderCalculator();
}

/* ==================== 6. LIVE INTERACTIVE TELEGRAM-BOT DEMO FOR NL-CARS ==================== */
function initNlBot() {
  const chat = document.getElementById('nlBotChat');
  if (!chat) return;

  const REPLIES = {
    ppf: {
      user: '🛡️ Расчёт PPF (4 класса)',
      bot: 'Добро пожаловать в NL-CARS (Москва, Зубарев пер., 15к2) 🛡️\n\nОриентир по полиуретановой бронеплёнке:\n• Зоны риска (капот/бампер/фары/крылья) — от 40 000 ₽\n• Комплексная защита — от 65 000 ₽\n• Полная оклейка кузова PPF — от 165 000 ₽\n\nКлиент отправляет марку авто — и заявка с расчётом сразу падает лично Сергею в Telegram!',
    },
    films: {
      user: '🎞️ STEK vs NAR + Мат',
      bot: 'Работаем только с проверенным полиуретаном (опыт с 2013 года):\n• STEK (Корея) — топовый гидрофоб и самовосстановление царапин\n• NAR PPF — лучший баланс цены и толщины 200 мкм\n• Сатиновый матовый и цветной полиуретан — эффект заводского мата без стыков 🔥',
    },
    stage: {
      user: '📸 Статус авто в боксе',
      bot: '✅ Фотоотчёт из бокса NL-CARS · BMW M5 (Заказ №314):\n\n1. 3-фазная подготовка и разбор — готово ✓\n2. Укладка матового PPF с подворотом краёв — готово ✓\n3. Инспекция под светом 6500K и выдержка — идёт сейчас\n\nБот сам шлёт клиенту фото этапов и уведомление «Автомобиль готов к выдаче!» 🚘',
    },
    promo: {
      user: '🎁 Скидка −10% на 1-ю',
      bot: '🎉 За вами закреплена скидка −10% на первую оклейку в NL-CARS!\n\nНапишите Сергею (@Nl_cars) или нажмите кнопку «Записаться» — подберём плёнку STEK/NAR и закрепим удобный день в боксе на м. Алексеевская (ежедневно 09:00–23:00).',
    },
  };

  function pushMsg(text, who) {
    const d = document.createElement('div');
    d.className = `bb-msg ${who}`;
    d.textContent = text;
    chat.appendChild(d);
    chat.scrollTop = chat.scrollHeight;
  }

  pushMsg('Привет! Это живой прототип Telegram-бота для студии NL-CARS (Зубарев пер., 15к2) 🚘\n\nОн 24/7 считает оклейку PPF (STEK/NAR), закрепляет скидку −10% и отправляет клиентам фотоотчёт этапов из бокса. Потыкайте кнопки ниже 👇', 'bot');

  document.querySelectorAll('[data-bb]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const r = REPLIES[btn.dataset.bb];
      if (!r) return;
      pushMsg(r.user, 'user');
      setTimeout(() => pushMsg(r.bot, 'bot'), 200);
    });
  });
}

/* ==================== BOOT ==================== */
document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initHeroShowroom();
  initBeforeAfterLab();
  initServicesMap();
  initCalculator();
  initNlBot();
});
