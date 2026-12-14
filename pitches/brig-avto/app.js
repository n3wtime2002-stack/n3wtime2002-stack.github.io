/* ==================== BRIG AVTO DETAILING · КРАСНОДАР ==================== */

const ANGLES = {
  rs7: { img: 'assets/audi-rs7-front.jpg', title: 'Audi RS7 · Полировка, Керамика 9H и Антидождь' },
  rs5: { img: 'assets/audi-rs5-quarter.jpg', title: 'Audi RS5 · Глубокий блеск, Кварц и Химчистка дисков' },
  a8:  { img: 'assets/audi-a8-front.jpg', title: 'Audi A8 · Предпродажная подготовка и защита оптики' },
};

const MOODS = {
  rs:   'БОКС BRIG AVTO · RS-ПОДСВЕТКА И ЗЕРКАЛЬНЫЙ ГЛЯНЕЦ',
  led:  'РЕЖИМ ИНСПЕКЦИИ · ФАРЫ LED И КОНТРОЛЬ ЛАКА 6500K',
  rain: 'ТЕСТ АНТИДОЖДЯ И КВАРЦА · КАПЛИ СЛЕТАЮТ НА ХОДУ',
};

const LAB_MODES = {
  ceramic: {
    beforeLbl: 'ДО · ПАУТИНКА, РИСКА, ТУСКЛЫЙ ЛАК',
    afterLbl:  'ПОСЛЕ BRIG AVTO · ПОЛИРОВКА + КЕРАМИКА 9H',
    metric:    'Блеск: 44 → 99 GU',
    tag:       'ПРОТОКОЛ BRIG AVTO · ПОЛИРОВКА + КЕРАМИКА',
    title:     'Зеркальный мокрый глянец и броня от химии',
    desc:      'Убираем паутинку и следы потоковых моек, возвращаем чёрному цвету глубину и закрываем лак керамикой — кузов дольше остаётся чистым и не выгорает под солнцем Краснодара.',
    steps: [
      '01 · Деликатная 3-фазная очистка, снятие битума и водного камня',
      '02 · Многоступенчатая восстановительная полировка без голограмм',
      '03 · Нанесение керамического состава и инфракрасная выдержка',
    ],
    longevity: 'до 12–24 месяцев',
    calcId: 'polish_ceramic',
    beforeFilter: 'saturate(0.45) contrast(0.84) brightness(0.72) sepia(0.18)',
  },
  rain: {
    beforeLbl: 'ДО · СПЛОШНАЯ ВОДЯНАЯ ПЛЁНКА НА СТЕКЛЕ',
    afterLbl:  'ПОСЛЕ BRIG AVTO · АНТИДОЖДЬ + КВАРЦЕВОЕ ПОКРЫТИЕ',
    metric:    'Угол смачивания: 112° · Гидрофоб',
    tag:       'ПРОТОКОЛ BRIG AVTO · АНТИДОЖДЬ + КВАРЦ',
    title:     'Кристальный обзор в ливень и капельный эффект',
    desc:      'Вода на скорости 60+ км/ч сама срывается со стекла, а кварцевое покрытие на кузове отталкивает дорожную грязь и реагенты.',
    steps: [
      '01 · Глубокая очистка стёкол от водного камня и жировой плёнки',
      '02 · Нанесение гидрофобного состава «Антидождь» на полусферу',
      '03 · Закрепление кузова кварцевым покрытием для глянца и защиты',
    ],
    longevity: 'до 6–9 месяцев',
    calcId: 'antidoge',
    beforeFilter: 'saturate(0.6) contrast(0.86) brightness(0.78) blur(1.2px)',
  },
  bitumen: {
    beforeLbl: 'ДО · БИТУМ, СМОЛА ДЕРЕВЬЕВ И ВОДНЫЙ КАМЕНЬ',
    afterLbl:  'ПОСЛЕ BRIG AVTO · ИДЕАЛЬНО ЧИСТЫЙ ЛАК',
    metric:    'Очистка: 100% без царапин',
    tag:       'ПРОТОКОЛ BRIG AVTO · УДАЛЕНИЕ БИТУМА И КАМНЯ',
    title:     'Безопасное снятие клея, смолы, битума и пятен',
    desc:      'Южные деревья, свежий асфальт и жёсткая вода оставляют въевшиеся точки — удаляем их безопасными составами без абразивов и пятен на хроме.',
    steps: [
      '01 · Деликатное растворение битумных точек, смолы и клея',
      '02 · Кислотная нейтрализация водного камня со стёкол и ЛКП',
      '03 · Финишная консервация жидким или твёрдым воском',
    ],
    longevity: 'мгновенный эффект за 1 визит',
    calcId: 'bitumen',
    beforeFilter: 'saturate(0.42) contrast(0.88) brightness(0.68) sepia(0.32)',
  },
  wash3: {
    beforeLbl: 'ДО · ДОРОЖНАЯ ПЛЁНКА И НАГАР НА ДИСКАХ',
    afterLbl:  'ПОСЛЕ BRIG AVTO · КОМПЛЕКСНАЯ 3-ФАЗНАЯ МОЙКА',
    metric:    'Комплекс: от 1 500 ₽',
    tag:       'ПРОТОКОЛ BRIG AVTO · ТРЁХФАЗНАЯ МОЙКА + ДИСКИ',
    title:     'Бережная 3-фазная мойка, диски и идеальный салон',
    desc:      'Продуваем каждую ручку и зеркало, чистим тормозной налёт с дисков, обрабатываем пластик, кожу и дарим свежесть в салоне.',
    steps: [
      '01 · Бесконтактная активная пена + ручная фаза с крупной губкой',
      '02 · Химчистка дисков, премиальное чернение резины и уборка салона',
      '03 · Защитная третья фаза (воск / кварц) и продувка до последней капли',
    ],
    longevity: 'чистота и блеск после каждой мойки',
    calcId: 'wash_3phase',
    beforeFilter: 'saturate(0.55) contrast(0.85) brightness(0.75) sepia(0.16)',
  },
};

/* Exact 4 Classes straight from BRIG AVTO Banner 1 */
const CLASSES = ['Седан', 'Кроссовер', 'Джип / минивэн', 'Внедорожник'];

/* Exact 6 Core + 11 Additional Services straight from BRIG AVTO Banners 1 & 2 */
const SERVICES = [
  // 6 Core Services (Banner 1 & Banner 2)
  { id: 'wash_3phase', type: 'core', tag: 'КОМПЛЕКС · ХИТ', name: 'Комплексная трёхфазная мойка', desc: '3 фазы, салон, стёкла, чернение резины, продувка стыков', prices: [1500, 2000, 2500, 3000], isFrom: true, group: 'complex' },
  { id: 'wash_2phase', type: 'core', tag: 'ОСНОВНАЯ', name: 'Двухфазная мойка кузова', desc: 'Бережная бесконтактная и ручная мойка без микроцарапин', prices: [1100, 1400, 1700, 2000], isFrom: true, group: 'complex' },
  { id: 'polish_ceramic', type: 'core', tag: 'ОСНОВНАЯ · VIP', name: 'Полировка и Керамика', desc: 'Восстановительная полировка кузова + стойкая керамика', prices: [18000, 22000, 25000, 28000], isFrom: true },
  { id: 'dry_clean', type: 'core', tag: 'ОСНОВНАЯ', name: 'Глубокая химчистка салона', desc: 'Кожа, ткань, потолок, пол, багажник и антибактериальная обработка', prices: [9000, 11000, 13000, 15000], isFrom: true },
  { id: 'presale', type: 'core', tag: 'ОСНОВНАЯ', name: 'Предпродажная подготовка', desc: 'Комплексное обновление кузова/салона + светлый фото-бокс', prices: [7500, 9000, 10500, 12000], isFrom: true },
  { id: 'ppf_protect', type: 'core', tag: 'ЗАЩИТА', name: 'Полировка без керамики', desc: 'Возвращение глубокого блеска, удаление паутинки и голограмм', prices: [10000, 12000, 14000, 16000], isFrom: true },

  // 11 Additional Services (Verbatim from Banner 2!)
  { id: 'liq_wax', type: 'addon', tag: 'ДОП. УСЛУГА', name: 'Жидкий воск', desc: 'Быстрый гидрофоб и лёгкий блеск после мойки', prices: [300, 350, 400, 450] },
  { id: 'hard_wax', type: 'addon', tag: 'ДОП. УСЛУГА', name: 'Твёрдый воск', desc: 'Глубокий насыщенный блеск и защита лака до 6 месяцев', prices: [1200, 1400, 1600, 1800] },
  { id: 'quartz', type: 'addon', tag: 'ДОП. УСЛУГА · ХИТ', name: 'Кварцевое покрытие', desc: 'Выраженный капельный гидрофоб и антистатик на 6–8 моек', prices: [600, 700, 800, 900] },
  { id: 'plastic_pol', type: 'addon', tag: 'ДОП. УСЛУГА', name: 'Полироль пластика', desc: 'Матовый ухоженный вид салонного пластика с антистатиком', prices: [350, 400, 450, 500] },
  { id: 'leather_cond', type: 'addon', tag: 'ДОП. УСЛУГА', name: 'Кондиционер кожи', desc: 'Питает кожу сидений, защищает от пересыхания и трещин', prices: [600, 700, 800, 900] },
  { id: 'engine_wash', type: 'addon', tag: 'ДОП. УСЛУГА', name: 'Мойка двигателя', desc: 'Деликатная очистка подкапотного пространства и консервация', prices: [2500, 2500, 2800, 3000] },
  { id: 'antidoge', type: 'addon', tag: 'ДОП. УСЛУГА · ХИТ', name: 'Антидождь', desc: 'Гидрофобное покрытие стёкол — идеальный обзор в дождь', prices: [1500, 1700, 1900, 2100] },
  { id: 'wheel_clean', type: 'addon', tag: 'ДОП. УСЛУГА', name: 'Химчистка дисков', desc: 'Глубокое снятие тормозной пыли, колодочного нагара и ржавчины', prices: [800, 900, 1000, 1200] },
  { id: 'dry_fog', type: 'addon', tag: 'ДОП. УСЛУГА', name: 'Сухой туман', desc: 'Полное удаление запаха табака, сырости и свежесть в салоне', prices: [1000, 1100, 1200, 1400] },
  { id: 'bitumen', type: 'addon', tag: 'ДОП. УСЛУГА', name: 'Удаление клея, смолы, битумных пятен', desc: 'Безопасная очистка кузова без повреждения лака и хрома', prices: [800, 1000, 1200, 1400], isFrom: true },
  { id: 'water_stone', type: 'addon', tag: 'ДОП. УСЛУГА', name: 'Удаление водного камня', desc: 'Снятие известкового налёта со стёкол и кузова', prices: [1200, 1500, 1800, 2000], isFrom: true },
];

/* ==================== STATE ==================== */
let curScreen = 0;
let wipeBusy = false;
let heroMood = 'rs';
let activeLab = 'ceramic';
let splitPct = 48;
let activeCls = 0;
let activeFilter = 'all';
const pickedIds = new Set(['wash_3phase', 'quartz']);

const fmt = (n) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' ₽';

/* ==================== 1. NAVIGATION + LED HEADLIGHT WIPE ==================== */
function goToScreen(next) {
  const idx = Math.max(0, Math.min(4, Number(next)));
  if (idx === curScreen || wipeBusy) return;
  wipeBusy = true;

  const wipe = document.getElementById('ledWipe');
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

  // Hero 4-class complex tiles jump directly into Calculator pre-set to that class!
  document.querySelectorAll('[data-jump-cls]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCls = Number(btn.dataset.jumpCls) || 0;
      document.querySelectorAll('[data-cls]').forEach((b) => b.classList.toggle('is-active', Number(b.dataset.cls) === activeCls));
      pickedIds.add('wash_3phase');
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

const HERO_HOTSPOTS = [
  {
    tag: 'ЗОНА 01 · ОПТИКА И СТЁКЛА',
    price: 'от 1 200 ₽',
    title: 'Антидождь + Удаление водного камня',
    desc: 'Кристальный обзор в ливень и идеальная прозрачность фар и лобового стекла без известковых пятен.',
    calcId: 'antidoge',
  },
  {
    tag: 'ЗОНА 02 · КАПОТ И ЧЁРНЫЙ ЛАК',
    price: 'от 18 000 ₽',
    title: 'Восстановительная полировка + Керамика 9H',
    desc: 'Убираем паутинку и риску, возвращаем глубокий мокрый блеск и защищаем ЛКП керамикой до 24 месяцев.',
    calcId: 'polish_ceramic',
  },
  {
    tag: 'ЗОНА 03 · РЕШЁТКА RS И БАМПЕР',
    price: 'от 1 500 ₽',
    title: '3-фазная мойка + Удаление битума и смолы',
    desc: 'Деликатная бесконтактная и ручная фаза, безопасное снятие битума, клея и смолы без повреждения хрома.',
    calcId: 'wash_3phase',
  },
  {
    tag: 'ЗОНА 04 · ДИСКИ, САЛОН И ВОЗДУХ',
    price: 'от 800 ₽',
    title: 'Химчистка дисков, салона и Сухой туман',
    desc: 'Снятие тормозного нагара, глубокая химчистка, кондиционер кожи, полироль пластика и аромат сухого тумана.',
    calcId: 'wheel_clean',
  },
];

/* ==================== 2. FULL-BLEED OPEN AUDI RS SHOWROOM & LED TUNNEL CANVAS ==================== */
function initHeroShowroom() {
  const heroSec = document.querySelector('.screen-hero');
  const stage = document.getElementById('heroStage');
  const blendWrap = document.getElementById('audiBlendWrap');
  const img = document.getElementById('heroAudiImg');
  const mirror = document.getElementById('heroAudiMirror');
  const flares = document.getElementById('audiLedFlares');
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
      if (h && h.calcId) pickedIds.add(h.calcId);
      renderServicesMap();
      renderCalculator();
      goToScreen(3);
    });
  }
  setHotspot(0);

  document.querySelectorAll('[data-mood]').forEach((btn) => {
    btn.addEventListener('click', () => {
      heroMood = btn.dataset.mood || 'rs';
      if (stage) stage.dataset.mood = heroMood;
      if (heroSec) heroSec.dataset.mood = heroMood;
      document.querySelectorAll('[data-mood]').forEach((b) => b.classList.toggle('is-active', b === btn));
      if (heroMood === 'led') triggerWelcomeFlash();
    });
  });

  document.querySelectorAll('[data-angle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const a = ANGLES[btn.dataset.angle];
      if (!a) return;
      document.querySelectorAll('[data-angle]').forEach((b) => b.classList.toggle('is-active', b === btn));
      if (img) {
        img.style.opacity = '0.18';
        setTimeout(() => {
          img.src = a.img;
          if (mirror) mirror.src = a.img;
          img.style.opacity = '1';
          triggerWelcomeFlash();
        }, 140);
      }
    });
  });

  // Full-bleed architectural Audi Sport LED tunnel + wet reflective concrete floor + sparks/rain!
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
      a: 0.22 + Math.random() * 0.48,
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
        const archCol = isLed ? 'rgba(232, 244, 255,' : isRain ? 'rgba(105, 206, 255,' : 'rgba(230, 28, 44,';

        // 1. Perspective Audi Sport Hexagonal LED Bay Arches spanning the entire viewport!
        ctx.save();
        for (let a = 0; a < 5; a++) {
          const frac = 0.22 + a * 0.2;
          const aw = W * (0.24 + frac * 0.56);
          const ah = H * (0.2 + frac * 0.42);
          const alpha = (isLed ? 0.14 : 0.1) + a * (isLed ? 0.08 : 0.065);
          ctx.strokeStyle = `${archCol} ${alpha})`;
          ctx.lineWidth = a === 4 ? 3 : 1.5;
          ctx.shadowColor = isLed ? 'rgba(220,242,255,0.85)' : isRain ? 'rgba(92,200,255,0.8)' : 'rgba(227,24,38,0.9)';
          ctx.shadowBlur = a === 4 ? 20 : 9;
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

        // 2. Volumetric overhead studio beam onto the Audi hood
        const beamG = ctx.createRadialGradient(vpX, floorY - H * 0.26, 16, vpX, floorY - H * 0.1, W * 0.36);
        beamG.addColorStop(0, isLed ? 'rgba(240, 248, 255, 0.24)' : isRain ? 'rgba(105, 206, 255, 0.18)' : 'rgba(245, 42, 58, 0.22)');
        beamG.addColorStop(0.55, isLed ? 'rgba(200, 224, 255, 0.06)' : 'rgba(227, 24, 38, 0.06)');
        beamG.addColorStop(1, 'transparent');
        ctx.fillStyle = beamG;
        ctx.fillRect(0, 0, W, H);

        // 3. Wet polished concrete garage floor + perspective light reflections
        const fg = ctx.createLinearGradient(0, floorY, 0, H);
        fg.addColorStop(0, isLed ? 'rgba(22, 27, 38, 0.7)' : 'rgba(22, 9, 13, 0.72)');
        fg.addColorStop(1, 'rgba(6, 7, 10, 0.95)');
        ctx.fillStyle = fg;
        ctx.fillRect(0, floorY, W, H - floorY);

        // Glowing horizon laser strip beneath the car
        const hl = ctx.createLinearGradient(vpX - W * 0.42, floorY, vpX + W * 0.42, floorY);
        hl.addColorStop(0, 'transparent');
        hl.addColorStop(0.5, isLed ? 'rgba(240, 248, 255, 0.78)' : isRain ? 'rgba(110, 210, 255, 0.75)' : 'rgba(255, 44, 62, 0.85)');
        hl.addColorStop(1, 'transparent');
        ctx.fillStyle = hl;
        ctx.fillRect(0, floorY - 1, W, 2);

        ctx.strokeStyle = `${archCol} 0.13)`;
        ctx.lineWidth = 1;
        for (let l = -4; l <= 4; l++) {
          ctx.beginPath();
          ctx.moveTo(vpX + l * 46, floorY);
          ctx.lineTo(vpX + l * 215, H);
          ctx.stroke();
        }

        // 4. Atmospheric embers OR full-bleed rainfall in rain mode
        if (isRain) {
          ctx.strokeStyle = 'rgba(180, 230, 255, 0.4)';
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
            ctx.fillStyle = isLed ? `rgba(235, 245, 255, ${s.a})` : `rgba(255, 76, 92, ${s.a})`;
            ctx.fill();
          }
        }
      }
      requestAnimationFrame(draw);
    }
    draw();
  }
}

/* ==================== 3. BEFORE / AFTER OPTICAL LAB ON AUDI RS7 ==================== */
function initBeforeAfterLab() {
  const stage = document.getElementById('labStage');
  const clip = document.getElementById('labBeforeClip');
  const div = document.getElementById('labDivider');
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
    const m = LAB_MODES[key] || LAB_MODES.ceramic;
    document.querySelectorAll('[data-lab]').forEach((b) => b.classList.toggle('is-active', b.dataset.lab === key));
    const setT = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    setT('labBeforeLbl', m.beforeLbl);
    setT('labAfterLbl', m.afterLbl);
    setT('labMetricBadge', m.metric);
    setT('labSideTag', m.tag);
    setT('labSideTitle', m.title);
    setT('labSideDesc', m.desc);
    setT('labLongevity', m.longevity);

    if (imgBefore) imgBefore.style.filter = m.beforeFilter;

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
      if (m && m.calcId) pickedIds.add(m.calcId);
      renderCalculator();
      goToScreen(3);
    });
  }

  // Live overlay FX on Before/After halves (rain beads on right vs smudge on left, bitumen spots on left, ceramic shine on right)
  if (canvas) {
    const ctx = canvas.getContext('2d');
    const drops = Array.from({ length: 58 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 2 + Math.random() * 3.2,
      vy: 0.005 + Math.random() * 0.009,
    }));
    const spots = Array.from({ length: 48 }, () => ({
      x: Math.random() * 0.9,
      y: 0.2 + Math.random() * 0.72,
      r: 2 + Math.random() * 5,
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

        if (activeLab === 'rain') {
          // Right side: crisp spherical fast-rolling hydrophobic beads!
          for (const d of drops) {
            d.y += d.vy;
            if (d.y > 1) { d.y = -0.02; d.x = Math.random(); }
            const px = d.x * W, py = d.y * H;
            if (px > divX + 4) {
              const bg = ctx.createRadialGradient(px - d.r * 0.32, py - d.r * 0.32, 0.4, px, py, d.r);
              bg.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
              bg.addColorStop(0.55, 'rgba(185, 228, 255, 0.55)');
              bg.addColorStop(1, 'rgba(227, 24, 38, 0.12)');
              ctx.beginPath();
              ctx.arc(px, py, d.r, 0, Math.PI * 2);
              ctx.fillStyle = bg;
              ctx.fill();
              ctx.strokeStyle = 'rgba(255, 255, 255, 0.72)';
              ctx.lineWidth = 0.65;
              ctx.stroke();
            } else if (px < divX - 6) {
              // Left untreated side: organic translucent watery film smear (zero hard boxes!)
              const sg = ctx.createRadialGradient(px, py, 2, px, py, 22);
              sg.addColorStop(0, 'rgba(195, 212, 232, 0.18)');
              sg.addColorStop(0.6, 'rgba(160, 182, 206, 0.08)');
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
        } else if (activeLab === 'bitumen') {
          // Left side: dark tar/water-stone speckles clipped strictly left of divider
          for (const sp of spots) {
            const px = sp.x * W, py = sp.y * H;
            if (px < divX - 6) {
              ctx.beginPath();
              ctx.arc(px, py, sp.r, 0, Math.PI * 2);
              ctx.fillStyle = 'rgba(30, 24, 20, 0.58)';
              ctx.fill();
              ctx.strokeStyle = 'rgba(210, 200, 185, 0.25)';
              ctx.lineWidth = 0.8;
              ctx.stroke();
            }
          }
        } else {
          // Ceramic / 3-phase: specular light sheen sweeping ONLY across the polished right half!
          ctx.save();
          ctx.beginPath();
          ctx.rect(divX, 0, W - divX, H);
          ctx.clip();
          const sx = divX + ((t * 140) % (W - divX + 260)) - 130;
          const sg = ctx.createLinearGradient(sx - 65, 0, sx + 65, H);
          sg.addColorStop(0, 'transparent');
          sg.addColorStop(0.5, 'rgba(255, 255, 255, 0.13)');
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

  applyLabMode('ceramic');
  setSplit(48);
}

/* ==================== 4. SERVICES MAP (6 CORE + 11 ADDONS) ==================== */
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
      if (pickedIds.has(id)) pickedIds.delete(id);
      else pickedIds.add(id);
      renderServicesMap();
      renderCalculator();
    });
  });
  renderServicesMap();
}

/* ==================== 5. 4-CLASS CALCULATOR ==================== */
function renderCalculator() {
  const grid = document.getElementById('calcGrid');
  const itemsEl = document.getElementById('btItems');
  const clsTag = document.getElementById('btClsTag');
  const cntEl = document.getElementById('btCount');
  const totEl = document.getElementById('btTotal');
  const preEl = document.getElementById('brigMsgPreview');
  const tgBtn = document.getElementById('brigTgBtn');
  const waBtn = document.getElementById('brigWaBtn');
  const carIn = document.getElementById('brigCarInput');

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
          if (item && item.group === 'complex') {
            SERVICES.filter((x) => x.group === 'complex').forEach((x) => pickedIds.delete(x.id));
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
      itemsEl.innerHTML = `<div class="bti-row"><span>Выберите услуги слева</span><strong>0 ₽</strong></div>`;
    } else {
      itemsEl.innerHTML = chosen.map((s) => {
        const pr = s.prices[activeCls];
        sum += pr;
        if (s.isFrom) hasFrom = true;
        return `<div class="bti-row"><span>${s.name}</span><strong>${s.isFrom ? 'от ' : ''}${fmt(pr)}</strong></div>`;
      }).join('');
    }
  }

  if (clsTag) clsTag.textContent = CLASSES[activeCls];
  if (cntEl) cntEl.textContent = String(chosen.length);
  if (totEl) totEl.textContent = `${hasFrom ? 'от ' : ''}${fmt(sum)}`;

  const carTxt = carIn && carIn.value.trim() ? carIn.value.trim() : 'подскажите ближайший бокс';
  const lines = chosen.map((c) => `• ${c.name}`).join('\n') || '• Нужна консультация мастера';
  const msg =
    `Здравствуйте! Хочу записаться в BRIG AVTO DETAILING (Красных Партизан, 1К):\n` +
    `Класс: ${CLASSES[activeCls]} · Авто / время: ${carTxt}\n` +
    `${lines}\n` +
    `Ориентир: ${hasFrom ? 'от ' : ''}${fmt(sum)}. Есть свободное окно?`;

  if (preEl) preEl.textContent = msg;
  const enc = encodeURIComponent(msg);
  if (tgBtn) tgBtn.href = `https://t.me/+79892112488?text=${enc}`;
  if (waBtn) waBtn.href = `https://wa.me/79892112488?text=${enc}`;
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

  const inp = document.getElementById('brigCarInput');
  if (inp) inp.addEventListener('input', renderCalculator);

  renderCalculator();
}

/* ==================== 6. LIVE INTERACTIVE TELEGRAM-BOT DEMO FOR BRIG AVTO ==================== */
function initBrigBot() {
  const chat = document.getElementById('brigBotChat');
  if (!chat) return;

  const REPLIES = {
    complex: {
      user: '🚘 Комплекс (4 класса)',
      bot: 'Добро пожаловать в BRIG AVTO DETAILING! Ваш автомобиль в надежных руках 🤝\n\nАктуальные комплексы:\n• Седан — от 1 500 ₽\n• Кроссовер — от 2 000 ₽\n• Джип / минивэн — от 2 500 ₽\n• Внедорожник — от 3 000 ₽\n\nКлиент выбирает класс и допы (кварц, антидождь, сухой туман) в 2 клика — заявка сразу падает администратору!',
    },
    ceramic: {
      user: '💎 Полировка / Керамика',
      bot: 'Отлично! Пришлите сюда 2 фото кузова или марку авто — мастер BRIG AVTO рассчитает полировку, керамику или химчистку и закрепит за вами удобный бокс на ул. Красных Партизан, 1К 🔥',
    },
    slots: {
      user: '📅 Свободные боксы',
      bot: 'Свободные окна на сегодня (10:00 – 22:00):\n• Бокс №1 (Мойка / Кварц): 15:30 · 18:00 · 20:00\n• Бокс №2 (Полировка / Химчистка): завтра 10:00\n\nБез звонков и ожидания — бот сам бронирует время и напоминает клиенту за 2 часа!',
    },
    ready: {
      user: '🔔 Пуш «Авто готово!»',
      bot: '✅ Ваш автомобиль готов в BRIG AVTO DETAILING!\n\nВыполнено: 3-фазная мойка + Кварцевое покрытие + Антидождь.\nЖдём вас на ул. Красных Партизан, 1К (работаем до 22:00). Кофе уже ждёт в зоне отдыха ☕️',
    },
  };

  function pushMsg(text, who) {
    const d = document.createElement('div');
    d.className = `bb-msg ${who}`;
    d.textContent = text;
    chat.appendChild(d);
    chat.scrollTop = chat.scrollHeight;
  }

  pushMsg('Привет! Это живой прототип Telegram-бота для BRIG AVTO DETAILING 🚘\n\nОн принимает заявки 24/7, считает 4 класса авто, бронирует боксы и шлёт клиенту уведомление о готовности. Потыкайте кнопки ниже 👇', 'bot');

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
  initBrigBot();
});
