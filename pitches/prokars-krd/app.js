/* ==========================================================================
   PROCAR'S (ПроКарс) v5 — KINETIC PADDOCK INTERACTIVE ENGINE
   GSAP 3.12 + ScrollTrigger, Hold-to-Rev Turbo Boost, 3D Tilt & Magnetic UI,
   60fps OBD-II Oscilloscope + 4 Radial Gauges, Thermal Drag Curtain & Bot
   ========================================================================== */

(function () {
  'use strict';

  const DIAG_DATA = {
    ecu: {
      code: 'OBD-II · ABS / EBD / EBA / HDC',
      time: '30–40 МИН',
      title: 'Компьютерная диагностика двигателя и ЭБУ',
      desc: 'Подключаем мультимарочный сканер, считываем коды всех электронных блоков и параметры в реальном времени — находим точную первопричину, а не просто «гасим чек».',
      img: 'assets/hero-bay.jpg',
      cap: 'БОКС PROCAR\'S · VAG / TOYOTA / KIA',
      steps: [
        'Чтение ошибок ЭБУ двигателя, АКПП, ABS, EBD, EBA, HDC и подушек',
        'Контроль live-параметров датчиков, наддува, смеси и пропусков зажигания',
        'Письменный список рекомендаций и честная смета до начала ремонта'
      ],
      caseTxt: 'Реальный кейс PROCAR\'S: устранили пакет ошибок ABS, EBD, EBA и HDC за один визит.',
      price: 'от 500 ₽',
      serviceId: 'diag-ecu',
      channel: 'CH-1 · ECU / ABS, EBD, EBA, HDC',
      freq: 0.048,
      amp: 46,
      bad: { temp: ['94°C', 94, false], err: ['4 ERR', 28, true], align: ['+0°02\'', 140, false], ac: ['6.0°C', 110, false] },
      good: { temp: ['90°C', 108], err: ['0 ERR', 202], align: ['0°00\'', 192], ac: ['5.6°C', 118] }
    },
    radiator: {
      code: 'ОХЛАЖДЕНИЕ · МОЙКА РАДИАТОРОВ',
      time: '1.5–2.5 Ч',
      title: 'Устранение течей антифриза и мойка радиаторов',
      desc: 'Опрессовываем систему под давлением, устраняем течи патрубков и помпы. При перегреве снимаем кассету и бережно вымываем забитые соты без замятия ламелей.',
      img: 'assets/post-radiator.jpg',
      cap: 'ПРОМЫВКА РАДИАТОРА НА ПОСТУ PROCAR\'S',
      steps: [
        'Опрессовка контура охлаждения для поиска микроутечек антифриза',
        'Демонтаж и бережная мойка радиаторов ДВС и кондиционера',
        'Замена охлаждающей жидкости и удаление воздушных пробок'
      ],
      caseTxt: 'Спасает двигатель и АКПП от перегрева в летних краснодарских пробках.',
      price: 'от 4 000 ₽',
      serviceId: 'radiator-wash',
      channel: 'CH-2 · COOLANT TEMP & RADIATOR FLOW',
      freq: 0.064,
      amp: 54,
      bad: { temp: ['112°C', 18, true], err: ['P0217', 58, true], align: ['+0°01\'', 150, false], ac: ['12.4°C', 48, true] },
      good: { temp: ['90°C', 108], err: ['0 ERR', 202], align: ['0°00\'', 192], ac: ['5.2°C', 124] }
    },
    chassis: {
      code: 'ПОДВЕСКА · СТЕНД 3D РАЗВАЛА',
      time: '40–60 МИН',
      title: 'Диагностика ходовой и 3D развал-схождение',
      desc: 'Детально проверяем рычаги, сайлентблоки, шаровые и рулевые наконечники на подъёмнике. После замены деталей выставляем углы колёс на новом 3D стенде.',
      img: 'assets/post-chassis.jpg',
      cap: 'АКЦИЯ PROCAR\'S · ХОДОВАЯ 0 ₽ ПРИ ТО',
      steps: [
        'Осмотр подвески на подъёмнике Ravaglioli с показом износа владельцу',
        'Подбор качественных запчастей в наличии и под заказ в день визита',
        'Точная регулировка схождения и развала на новом 3D оборудовании'
      ],
      caseTxt: 'Диагностика ходовой — 0 ₽ (бесплатно) при прохождении планового ТО.',
      price: '0 ₽ при ТО / 1 400 ₽',
      serviceId: 'chassis-3d',
      channel: 'CH-3 · 3D ALIGNMENT & SUSPENSION GEOMETRY',
      freq: 0.036,
      amp: 42,
      bad: { temp: ['90°C', 108, false], err: ['OK', 198, false], align: ['+0°48\'', 24, true], ac: ['5.8°C', 114, false] },
      good: { temp: ['90°C', 108], err: ['0 ERR', 202], align: ['0°00\'', 194], ac: ['5.8°C', 116] }
    },
    ac: {
      code: 'КЛИМАТ · ФРЕОН R134a',
      time: '45–60 МИН',
      title: 'Проверка герметичности и заправка кондиционера',
      desc: 'Вакуумируем магистраль, проверяем на утечки, обновляем компрессорное масло и заправляем точный объём хладагента строго по заводской норме.',
      img: 'assets/post-radiator.jpg',
      cap: 'КЛИМАТ-КОНТРОЛЬ И ЗАПРАВКА R134a',
      steps: [
        'Откачка старого фреона и вакуумный тест контура на герметичность',
        'Добавление компрессорного масла и точная дозировка хладагента',
        'Замер температуры воздуха на выходе из дефлекторов в салоне'
      ],
      caseTxt: 'В паре с мойкой радиаторов климат охлаждает салон на 30–40% быстрее.',
      price: 'от 2 500 ₽',
      serviceId: 'ac-refill',
      channel: 'CH-4 · A/C COMPRESSOR PRESSURE R134a',
      freq: 0.03,
      amp: 36,
      bad: { temp: ['93°C', 98, false], err: ['LOW P', 72, true], align: ['0°01\'', 160, false], ac: ['18.5°C', 20, true] },
      good: { temp: ['90°C', 108], err: ['0 ERR', 202], align: ['0°00\'', 192], ac: ['5.2°C', 124] }
    },
    brakes: {
      code: 'ТОРМОЗА · СУППОРТЫ И ABS',
      time: '30–50 МИН',
      title: 'Диагностика тормозной системы и датчиков ABS',
      desc: 'Измеряем толщину дисков и колодок, проверяем направляющие суппортов, тормозные шланги и проводку колёсных датчиков ABS/ESP.',
      img: 'assets/hero-bay.jpg',
      cap: 'ПОСТ 1 · ПРОВЕРКА ТОРМОЗНОЙ СИСТЕМЫ',
      steps: [
        'Замер остатка дисков, колодок и проверка биения ступицы',
        'Ревизия суппортов, пыльников и герметичности магистралей',
        'Тест датчиков ABS/ESP на сканере и подбор комплекта по VIN'
      ],
      caseTxt: 'Подбираем оригинальные и проверенные комплекты колодок и дисков прямо в боксе.',
      price: 'от 500 ₽',
      serviceId: 'diag-brakes',
      channel: 'CH-5 · BRAKE LINE & ABS SENSOR MONITOR',
      freq: 0.054,
      amp: 48,
      bad: { temp: ['91°C', 104, false], err: ['C1201', 38, true], align: ['+0°03\'', 142, false], ac: ['5.9°C', 112, false] },
      good: { temp: ['90°C', 108], err: ['0 ERR', 202], align: ['0°00\'', 192], ac: ['5.8°C', 116] }
    },
    prebuy: {
      code: 'ПРЕДПОКУПНАЯ ЭКСПЕРТИЗА',
      time: '60–90 МИН',
      title: 'Комплексная проверка авто перед покупкой',
      desc: 'Поднимаем автомобиль на подъёмнике и читаем все электронные блоки сканером до сделки — вы получаете точный список вложений и аргументы для торга.',
      img: 'assets/hero-bay.jpg',
      cap: 'ЭКСПЕРТИЗА АВТОМОБИЛЯ ДО ПОКУПКИ',
      steps: [
        'Компьютерное чтение всех блоков, скрытых ошибок и параметров пробега',
        'Осмотр ДВС, КПП, днища, ходовой и тормозов на подъёмнике',
        'Подробный расчёт необходимых вложений после покупки в рублях'
      ],
      caseTxt: 'Часто экономит от 30 000 до 150 000 ₽ на торге или спасает от проблемной машины.',
      price: 'от 2 000 ₽',
      serviceId: 'prebuy-check',
      channel: 'CH-6 · FULL PRE-PURCHASE TELEMETRY',
      freq: 0.04,
      amp: 40,
      bad: { temp: ['98°C', 74, true], err: ['3 ERR', 52, true], align: ['+0°24\'', 60, true], ac: ['12.0°C', 62, true] },
      good: { temp: ['90°C', 108], err: ['ОТЧЁТ', 196], align: ['ОК', 192], ac: ['НОРМА', 124] }
    }
  };

  const SERVICES = [
    { id: 'to-oil', cat: 'to', name: 'Замена масла ДВС + фильтр', desc: 'Слив, замена фильтра, сброс интервала (включает акцию ходовой 0 ₽)', price: 800, isTO: true },
    { id: 'to-gearbox', cat: 'to', name: 'Замена масла в КПП / АКПП / DSG', desc: 'Частичная или полная замена трансмиссионной жидкости', price: 1500, isTO: true },
    { id: 'to-coolant', cat: 'to', name: 'Замена антифриза', desc: 'Замена с проверкой герметичности и удалением воздушных пробок', price: 1300, isTO: true },
    { id: 'to-gur', cat: 'to', name: 'Замена масла ГУР', desc: 'Промывка бачка и замещение старой жидкости гидроусилителя', price: 1000 },
    { id: 'to-injectors', cat: 'to', name: 'Промывка топливных форсунок', desc: 'Ровный холостой ход, чистый факел распыла и экономия топлива', price: 2500 },
    { id: 'diag-chassis', cat: 'diag', name: 'Диагностика ходовой на подъёмнике', desc: 'Полная дефектовка подвески — 0 ₽ при прохождении ТО!', price: 500, freeWithTO: true },
    { id: 'diag-ecu', cat: 'diag', name: 'Компьютерная диагностика ЭБУ', desc: 'Чтение ошибок ДВС, АКПП, ABS, EBD, EBA, HDC и live-данных', price: 500 },
    { id: 'diag-brakes', cat: 'diag', name: 'Диагностика тормозной системы', desc: 'Диски, колодки, суппорты, шланги и датчики ABS', price: 500 },
    { id: 'prebuy-check', cat: 'diag', name: 'Проверка авто перед покупкой', desc: 'Сканер всех блоков + осмотр агрегатов и подвески на подъёмнике', price: 2000 },
    { id: 'chassis-3d', cat: 'chassis', name: '3D развал-схождение', desc: 'Точная геометрия углов колёс на современном 3D стенде', price: 1400 },
    { id: 'radiator-wash', cat: 'chassis', name: 'Мойка радиаторов со снятием', desc: 'Бережная очистка сот ДВС и кондиционера от пуха и грязи', price: 4000 },
    { id: 'ac-refill', cat: 'chassis', name: 'Заправка автокондиционера', desc: 'Вакуумация, проверка герметичности, масло и фреон R134a', price: 2500 }
  ];

  const BOT_SCRIPTS = {
    to: {
      user: 'ТО + ходовая 0 ₽',
      reply: 'Отлично! При прохождении ТО осмотр ходовой идёт за 0 ₽.\n\nБлижайшие окна на ул. Средней, 57:\n• Завтра — 10:00, 14:30\n• Послезавтра — 09:30, 16:00\n\nНапишите марку авто — заранее подберём масло и фильтры.'
    },
    align: {
      user: '3D развал-схождение',
      reply: '3D развал-схождение в PROCAR\'S — от 1 400 ₽ (35–45 мин).\n\nПеред регулировкой проверим люфты в наконечниках и сайлентблоках, чтобы резину не подъедало. Записать вас?'
    },
    status: {
      user: 'Статус авто №742',
      reply: 'Заказ-наряд №742 (VW Tiguan · Пост 2):\n\n✓ Опрессовка контура охлаждения\n✓ Замена патрубка и антифриза\n✓ Сброс и контроль ошибок ЭБУ\n\nМашина готова к выдаче! Итого: 3 800 ₽. Ждём вас до 19:00.'
    },
    remind: {
      user: 'Напомнить о масле',
      reply: 'Напоминание включено.\n\nЧерез 6 месяцев или +8 000 км бот напомнит о замене масла и откроет приоритетное окно без очереди с бесплатной проверкой ходовой.'
    }
  };

  const state = {
    activeNode: 'ecu',
    diagFixed: false,
    activeCat: 'all',
    selectedIds: new Set(['to-oil', 'diag-chassis']),
    carModel: '',
    preferredDay: 'Сегодня',
    mapLoaded: false,
    revving: false,
    rpm: 2400,
    targetRpm: 2400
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
      window.gsap.fromTo(toastEl, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.24, ease: 'power2.out' });
    }
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      if (hasGSAP()) {
        window.gsap.to(toastEl, { opacity: 0, y: 10, duration: 0.18, onComplete: () => { toastEl.hidden = true; } });
      } else {
        toastEl.hidden = true;
      }
    }, 2800);
  }

  // =========================================================================
  // 1. Cinema Bar Scroll State, Vertical Rail & Active Dock Sync
  // =========================================================================
  const cinemaBar = document.getElementById('cinemaBar');
  const railFill = document.getElementById('railFill');
  const railPct = document.getElementById('railPct');
  const dockLinks = Array.from(document.querySelectorAll('.dock-link'));
  const sections = ['hero', 'metrics', 'obd', 'configurator', 'thermal', 'hub']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  function onScroll() {
    const y = window.scrollY || window.pageYOffset;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const pct = Math.min(100, Math.max(0, Math.round((y / maxScroll) * 100)));

    if (cinemaBar) cinemaBar.classList.toggle('is-scrolled', y > 40);
    if (railFill) railFill.style.height = `${pct}%`;
    if (railPct) railPct.textContent = `${String(pct).padStart(2, '0')}%`;

    let current = 'hero';
    for (const sec of sections) {
      if (sec.getBoundingClientRect().top <= window.innerHeight * 0.42) {
        current = sec.id;
      }
    }
    dockLinks.forEach((a) => a.classList.toggle('is-active', a.dataset.sec === current));
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // =========================================================================
  // 2. Hero Canvas Sparks + Hold-to-Rev Turbo Boost Pedal + 3D Mouse Parallax
  // =========================================================================
  const boostRpmVal = document.getElementById('boostRpmVal');
  const boostBarVal = document.getElementById('boostBarVal');
  const boostBars = Array.from(document.querySelectorAll('#boostBars span'));
  const revPedalBtn = document.getElementById('revPedalBtn');

  function setRev(active) {
    state.revving = active;
    state.targetRpm = active ? 7150 : 2400;
    document.body.classList.toggle('is-revving', active);
  }

  if (revPedalBtn) {
    revPedalBtn.addEventListener('pointerdown', () => setRev(true));
    window.addEventListener('pointerup', () => setRev(false));
    revPedalBtn.addEventListener('pointerleave', () => { if (state.revving) setRev(false); });
    revPedalBtn.addEventListener('click', () => {
      setRev(true);
      setTimeout(() => setRev(false), 900);
    });
  }

  function updateBoostLoop() {
    const jitter = state.revving ? (Math.random() - 0.5) * 140 : (Math.random() - 0.5) * 35;
    state.rpm += (state.targetRpm - state.rpm) * (state.revving ? 0.14 : 0.08);
    const shown = Math.max(900, Math.round(state.rpm + jitter));
    const bar = (0.3 + ((shown - 900) / 6400) * 1.6).toFixed(1);

    if (boostRpmVal) boostRpmVal.textContent = shown.toLocaleString('ru-RU');
    if (boostBarVal) boostBarVal.textContent = `${bar} BAR`;

    const ratio = Math.min(1, Math.max(0, (shown - 800) / 6400));
    const litCount = Math.round(ratio * boostBars.length);
    boostBars.forEach((b, idx) => {
      const hPct = 24 + (idx / boostBars.length) * 76;
      b.style.height = idx < litCount ? `${hPct}%` : '18%';
      b.className = '';
      if (idx < litCount) {
        if (idx >= 15) b.classList.add('is-lit-red');
        else if (idx >= 10) b.classList.add('is-lit-amber');
        else b.classList.add('is-lit-blue');
      }
    });

    if (!prefersReduced) requestAnimationFrame(updateBoostLoop);
  }
  requestAnimationFrame(updateBoostLoop);

  // Hero Canvas Flying Speed Sparks (Accelerates when Revving!)
  (function initHeroCanvas() {
    const canvas = document.getElementById('heroCanvas');
    if (!canvas || prefersReduced) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0;
    let h = 0;
    function resize() {
      w = canvas.width = canvas.offsetWidth || window.innerWidth;
      h = canvas.height = canvas.offsetHeight || window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    const sparks = Array.from({ length: 42 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      len: Math.random() * 18 + 6,
      vx: Math.random() * 1.4 + 0.5,
      vy: (Math.random() - 0.5) * 0.4,
      red: Math.random() > 0.45,
      a: Math.random() * 0.5 + 0.2
    }));

    function draw() {
      ctx.clearRect(0, 0, w, h);
      const speedMult = state.revving ? 7.5 : 1;
      for (const s of sparks) {
        s.x += s.vx * speedMult;
        s.y += s.vy * speedMult;
        if (s.x > w + 40) { s.x = -30; s.y = Math.random() * h; }
        if (s.y < -20) s.y = h + 20;
        if (s.y > h + 20) s.y = -20;

        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(s.x - s.len * (state.revving ? 2.4 : 1), s.y - s.vy * 4);
        ctx.strokeStyle = s.red ? `rgba(255, 51, 71, ${s.a})` : `rgba(56, 189, 248, ${s.a})`;
        ctx.lineWidth = state.revving ? 2 : 1.3;
        ctx.stroke();
      }
      requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  })();

  // Mouse Parallax on Hero Backdrop & Hex Lift Pins
  const heroParallax = document.getElementById('heroParallax');
  const heroSec = document.getElementById('hero');
  if (heroSec && heroParallax && !prefersReduced) {
    heroSec.addEventListener('mousemove', (e) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      if (hasGSAP()) {
        window.gsap.to(heroParallax, { x: -nx * 14, y: -ny * 10, duration: 0.8, ease: 'power2.out' });
      }
    });
  }

  document.querySelectorAll('.hex-pin').forEach((pin) => {
    pin.addEventListener('click', () => {
      document.querySelectorAll('.hex-pin').forEach((p) => p.classList.toggle('is-active', p === pin));
      setRev(true);
      setTimeout(() => setRev(false), 650);
    });
  });

  // =========================================================================
  // 3. Magnetic Buttons & 3D Perspective Tilt Cards
  // =========================================================================
  if (!prefersReduced) {
    document.querySelectorAll('[data-magnetic]').forEach((el) => {
      el.addEventListener('mousemove', (e) => {
        const r = el.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) * 0.18;
        const dy = (e.clientY - (r.top + r.height / 2)) * 0.18;
        el.style.transform = `translate(${dx}px, ${dy}px)`;
      });
      el.addEventListener('mouseleave', () => {
        el.style.transform = '';
      });
    });

    document.querySelectorAll('[data-tilt]').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(900px) rotateX(${(-py * 6).toFixed(2)}deg) rotateY(${(px * 6).toFixed(2)}deg) translateY(-3px)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  // =========================================================================
  // 4. Interactive OBD-II Oscilloscope & 4 Animated Radial Gauges
  // =========================================================================
  const symPills = Array.from(document.querySelectorAll('.sym-pill'));
  const obdStatusPill = document.getElementById('obdStatusPill');
  const obdStatusTxt = document.getElementById('obdStatusTxt');
  const scopeChannel = document.getElementById('scopeChannel');
  const scopeState = document.getElementById('scopeState');
  const scopeLaser = document.getElementById('scopeLaser');
  const runProtocolBtn = document.getElementById('runProtocolBtn');
  const addDiagToOrderBtn = document.getElementById('addDiagToOrderBtn');

  function setRadial(cardId, arcId, valId, text, offset, status) {
    const card = document.getElementById(cardId);
    const arc = document.getElementById(arcId);
    const val = document.getElementById(valId);
    if (val) val.textContent = text;
    if (arc) arc.setAttribute('stroke-dashoffset', String(offset));
    if (card) {
      card.classList.toggle('is-alert', status === 'alert');
      card.classList.toggle('is-ok', status === 'ok');
    }
  }

  function applyGauges(nodeId, fixed) {
    const d = DIAG_DATA[nodeId];
    if (!d) return;
    if (fixed) {
      setRadial('radTemp', 'arcTemp', 'valTemp', d.good.temp[0], d.good.temp[1], 'ok');
      setRadial('radErr', 'arcErr', 'valErr', d.good.err[0], d.good.err[1], 'ok');
      setRadial('radAlign', 'arcAlign', 'valAlign', d.good.align[0], d.good.align[1], 'ok');
      setRadial('radAc', 'arcAc', 'valAc', d.good.ac[0], d.good.ac[1], 'ok');
      if (obdStatusPill) obdStatusPill.classList.add('is-ok');
      if (obdStatusTxt) obdStatusTxt.textContent = 'ВСЕ СИСТЕМЫ В НОРМЕ · ПРОТОКОЛ PROCAR\'S';
      if (scopeState) { scopeState.textContent = 'SYSTEMS OK · 0 FAULTS'; scopeState.className = 'st-ok'; }
    } else {
      setRadial('radTemp', 'arcTemp', 'valTemp', d.bad.temp[0], d.bad.temp[1], d.bad.temp[2] ? 'alert' : 'norm');
      setRadial('radErr', 'arcErr', 'valErr', d.bad.err[0], d.bad.err[1], d.bad.err[2] ? 'alert' : 'norm');
      setRadial('radAlign', 'arcAlign', 'valAlign', d.bad.align[0], d.bad.align[1], d.bad.align[2] ? 'alert' : 'norm');
      setRadial('radAc', 'arcAc', 'valAc', d.bad.ac[0], d.bad.ac[1], d.bad.ac[2] ? 'alert' : 'norm');
      if (obdStatusPill) obdStatusPill.classList.remove('is-ok');
      if (obdStatusTxt) obdStatusTxt.textContent = 'ОБНАРУЖЕН СБОЙ · ТРЕБУЕТСЯ ПРОТОКОЛ';
      if (scopeState) { scopeState.textContent = 'FAULT DETECTED'; scopeState.className = 'st-bad'; }
    }
  }

  function selectDiag(nodeId) {
    const d = DIAG_DATA[nodeId];
    if (!d) return;
    state.activeNode = nodeId;
    state.diagFixed = false;

    symPills.forEach((p) => p.classList.toggle('is-active', p.dataset.node === nodeId));
    if (scopeChannel) scopeChannel.textContent = d.channel;
    document.getElementById('repCode').textContent = d.code;
    document.getElementById('repTime').textContent = d.time;
    document.getElementById('repTitle').textContent = d.title;
    document.getElementById('repDesc').textContent = d.desc;
    document.getElementById('repImg').src = d.img;
    document.getElementById('repCap').textContent = d.cap;
    document.getElementById('repCase').textContent = d.caseTxt;
    document.getElementById('repPrice').textContent = d.price;
    document.getElementById('repSteps').innerHTML = d.steps.map((s) => `<li>${s}</li>`).join('');

    applyGauges(nodeId, false);
    if (hasGSAP()) {
      window.gsap.fromTo('#obdReport .rep-title, #obdReport .rep-desc, #obdReport .rep-list li',
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.28, stagger: 0.04, ease: 'power2.out', clearProps: 'transform,opacity' }
      );
    }
  }

  symPills.forEach((p) => p.addEventListener('click', () => selectDiag(p.dataset.node)));

  if (runProtocolBtn) {
    runProtocolBtn.addEventListener('click', () => {
      const done = () => {
        state.diagFixed = true;
        applyGauges(state.activeNode, true);
        showToast('Протокол PROCAR\'S выполнен: все 4 параметра в заводской норме');
      };
      if (hasGSAP() && scopeLaser) {
        window.gsap.killTweensOf(scopeLaser);
        window.gsap.fromTo(scopeLaser, { xPercent: 0, opacity: 1 }, {
          xPercent: 720,
          duration: 0.6,
          ease: 'power2.inOut',
          onComplete: () => {
            window.gsap.set(scopeLaser, { opacity: 0, xPercent: 0 });
            done();
          }
        });
      } else {
        done();
      }
    });
  }

  if (addDiagToOrderBtn) {
    addDiagToOrderBtn.addEventListener('click', () => {
      const d = DIAG_DATA[state.activeNode];
      if (!d) return;
      state.selectedIds.add(d.serviceId);
      renderServices();
      renderTicket();
      showToast(`Добавлено в заказ-наряд: ${d.title}`);
    });
  }

  // 60fps Live Oscilloscope Canvas
  (function initScope() {
    const canvas = document.getElementById('scopeCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let phase = 0;

    function tick() {
      const cw = canvas.width;
      const ch = canvas.height;
      ctx.clearRect(0, 0, cw, ch);

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
      ctx.lineWidth = 1;
      for (let x = 0; x <= cw; x += 38) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, ch); ctx.stroke(); }
      for (let y = 0; y <= ch; y += 32) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(cw, y); ctx.stroke(); }

      const d = DIAG_DATA[state.activeNode] || DIAG_DATA.ecu;
      const ok = state.diagFixed;
      const freq = ok ? 0.026 : d.freq;
      const amp = ok ? 24 : d.amp;

      // Secondary cobalt trace
      ctx.beginPath();
      for (let x = 0; x <= cw; x += 4) {
        const y = ch / 2 + Math.sin(x * freq * 0.65 - phase * 0.85) * (amp * 0.45);
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.38)';
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // Main telemetry curve
      ctx.beginPath();
      for (let x = 0; x <= cw; x += 3) {
        const noise = ok ? 0 : Math.sin(x * 0.22 + phase * 3.2) * 12 * Math.sin(x * 0.014 + phase);
        const y = ch / 2 + Math.sin(x * freq + phase) * amp + noise;
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = ok ? '#22C55E' : '#FF3347';
      ctx.lineWidth = 2.6;
      ctx.shadowBlur = 14;
      ctx.shadowColor = ok ? 'rgba(34, 197, 94, 0.8)' : 'rgba(255, 51, 71, 0.85)';
      ctx.stroke();
      ctx.shadowBlur = 0;

      if (!prefersReduced) {
        phase += ok ? 0.045 : 0.09;
        requestAnimationFrame(tick);
      }
    }
    requestAnimationFrame(tick);
  })();

  // =========================================================================
  // 5. Brushed Titanium-Silver Service Configurator & Sticky Carbon Ticket
  // =========================================================================
  const serviceGrid = document.getElementById('serviceGrid');
  const filterPills = Array.from(document.querySelectorAll('.f-pill'));
  const ticketItems = document.getElementById('ticketItems');
  const ticketBonus = document.getElementById('ticketBonus');
  const orderTotal = document.getElementById('orderTotal');
  const dockOrderCount = document.getElementById('dockOrderCount');
  const carInput = document.getElementById('carInput');
  const sendWhatsAppBtn = document.getElementById('sendWhatsAppBtn');
  const sendTelegramBtn = document.getElementById('sendTelegramBtn');

  const hasTO = () => SERVICES.some((s) => s.isTO && state.selectedIds.has(s.id));
  const effPrice = (s) => (s.freeWithTO && hasTO() ? 0 : s.price);

  function buildOrderText() {
    const chosen = SERVICES.filter((s) => state.selectedIds.has(s.id));
    const lines = ['Здравствуйте! Заказ-наряд с сайта PROCAR\'S (ул. Средняя, 57):'];
    if (state.carModel.trim()) lines.push(`Автомобиль: ${state.carModel.trim()}`);
    lines.push(`Удобный день: ${state.preferredDay}`);
    if (chosen.length) {
      lines.push('Работы:');
      let sum = 0;
      chosen.forEach((s) => {
        const p = effPrice(s);
        sum += p;
        lines.push(`- ${s.name}: ${p === 0 ? '0 ₽ (акция при ТО)' : `от ${fmtRub(p)}`}`);
      });
      lines.push(`Ориентир работ: от ${fmtRub(sum)}`);
    } else {
      lines.push('Нужна консультация мастера и запись в бокс.');
    }
    return lines.join('\n');
  }

  function renderServices() {
    if (!serviceGrid) return;
    const toOn = hasTO();
    const list = state.activeCat === 'all' ? SERVICES : SERVICES.filter((s) => s.cat === state.activeCat);

    serviceGrid.innerHTML = list.map((s) => {
      const picked = state.selectedIds.has(s.id);
      const isFree = Boolean(s.freeWithTO && toOn);
      const cls = `metal-card${picked ? ' is-picked' : ''}${picked && isFree ? ' is-promo-free' : ''}`;
      const priceHtml = isFree
        ? `<span class="mc-old mono">${fmtRub(s.price)}</span><span class="mc-price mono is-free">0 ₽ АКЦИЯ</span>`
        : `<span class="mc-price mono">от ${fmtRub(s.price)}</span>`;

      return `
        <button type="button" class="${cls}" data-service="${s.id}" role="listitem" aria-pressed="${picked}">
          <div class="mc-top">
            <span class="mc-name">${s.name}</span>
            <span class="mc-box" aria-hidden="true">${picked ? '✓' : ''}</span>
          </div>
          <span class="mc-desc">${s.desc}</span>
          <div class="mc-price-row">${priceHtml}</div>
        </button>
      `;
    }).join('');
  }

  function renderTicket() {
    const chosen = SERVICES.filter((s) => state.selectedIds.has(s.id));
    const freeApplied = hasTO() && state.selectedIds.has('diag-chassis');

    if (dockOrderCount) {
      dockOrderCount.textContent = String(chosen.length);
      dockOrderCount.hidden = chosen.length === 0;
    }

    if (ticketItems) {
      ticketItems.innerHTML = chosen.length
        ? chosen.map((s) => {
            const p = effPrice(s);
            return `<li class="tk-item"><span>${s.name}</span><strong class="mono">${p === 0 ? '0 ₽ (акция)' : `от ${fmtRub(p)}`}</strong></li>`;
          }).join('')
        : '<li class="tk-empty">Выберите работы слева — сразу посчитаем ориентир сметы.</li>';
    }

    if (ticketBonus) {
      const wasHidden = ticketBonus.hidden;
      ticketBonus.hidden = !freeApplied;
      if (wasHidden && freeApplied && hasGSAP()) {
        window.gsap.fromTo(ticketBonus, { scale: 0.9, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.35, ease: 'back.out(1.8)' });
      }
    }

    const total = chosen.reduce((acc, s) => acc + effPrice(s), 0);
    if (orderTotal) orderTotal.textContent = total > 0 ? `от ${fmtRub(total)}` : 'по запросу';
    if (sendWhatsAppBtn) sendWhatsAppBtn.href = `https://wa.me/79184401118?text=${encodeURIComponent(buildOrderText())}`;
  }

  if (serviceGrid) {
    serviceGrid.addEventListener('click', (e) => {
      const card = e.target.closest('.metal-card');
      if (!card) return;
      const id = card.dataset.service;
      if (state.selectedIds.has(id)) state.selectedIds.delete(id);
      else state.selectedIds.add(id);
      renderServices();
      renderTicket();
    });
  }

  filterPills.forEach((p) => {
    p.addEventListener('click', () => {
      state.activeCat = p.dataset.cat;
      filterPills.forEach((x) => x.classList.toggle('is-active', x === p));
      renderServices();
    });
  });

  if (carInput) {
    carInput.addEventListener('input', () => {
      state.carModel = carInput.value;
      renderTicket();
    });
  }

  document.querySelectorAll('.tk-chip').forEach((c) => {
    c.addEventListener('click', () => {
      state.carModel = c.dataset.car || '';
      if (carInput) carInput.value = state.carModel;
      renderTicket();
    });
  });

  document.querySelectorAll('.day-chip').forEach((d) => {
    d.addEventListener('click', () => {
      state.preferredDay = d.dataset.day || 'Сегодня';
      document.querySelectorAll('.day-chip').forEach((x) => x.classList.toggle('is-active', x === d));
      renderTicket();
    });
  });

  const clearOrderBtn = document.getElementById('clearOrderBtn');
  if (clearOrderBtn) {
    clearOrderBtn.addEventListener('click', () => {
      state.selectedIds.clear();
      renderServices();
      renderTicket();
    });
  }

  const bentoPromoBtn = document.getElementById('bentoPromoBtn');
  if (bentoPromoBtn) {
    bentoPromoBtn.addEventListener('click', () => {
      state.selectedIds.add('to-oil');
      state.selectedIds.add('diag-chassis');
      renderServices();
      renderTicket();
      document.getElementById('configurator')?.scrollIntoView({ behavior: 'smooth' });
      showToast('Акция активирована: ТО + диагностика ходовой за 0 ₽');
    });
  }

  const thermalAddBtn = document.getElementById('thermalAddBtn');
  if (thermalAddBtn) {
    thermalAddBtn.addEventListener('click', () => {
      state.selectedIds.add('radiator-wash');
      renderServices();
      renderTicket();
      document.getElementById('configurator')?.scrollIntoView({ behavior: 'smooth' });
      showToast('Мойка радиаторов добавлена в заказ-наряд');
    });
  }

  if (sendTelegramBtn) {
    sendTelegramBtn.addEventListener('click', () => {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(buildOrderText()).catch(() => {});
      }
      showToast('Заказ-наряд скопирован — вставьте его в чат Telegram');
    });
  }

  // =========================================================================
  // 6. Interactive Thermal Radiator Drag Curtain (Before / After)
  // =========================================================================
  const thermalRange = document.getElementById('thermalRange');
  const thermalBefore = document.getElementById('thermalBefore');
  const thermalDivider = document.getElementById('thermalDivider');

  function setThermalPos(val) {
    const pct = Math.min(92, Math.max(8, Number(val)));
    if (thermalBefore) thermalBefore.style.clipPath = `inset(0 ${100 - pct}% 0 0)`;
    if (thermalDivider) thermalDivider.style.left = `${pct}%`;
  }

  if (thermalRange) {
    thermalRange.addEventListener('input', () => setThermalPos(thermalRange.value));
    setThermalPos(50);
  }

  // =========================================================================
  // 7. Live Telegram Bot with Typing Indicator + On-Demand Yandex Map
  // =========================================================================
  const tgFeed = document.getElementById('tgFeed');
  const tgPad = document.getElementById('tgPad');

  function addBotBubble(text, role) {
    if (!tgFeed) return null;
    const now = new Date();
    const tm = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    const el = document.createElement('div');
    el.className = `msg-bub ${role === 'user' ? 'is-user' : 'is-bot'}`;
    el.textContent = text;
    const em = document.createElement('em');
    em.className = 'mono';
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
      const btn = e.target.closest('.pk-btn');
      if (!btn) return;
      const script = BOT_SCRIPTS[btn.dataset.bot];
      if (!script) return;
      addBotBubble(script.user, 'user');
      const typing = addBotBubble('печатает •••', 'bot');
      setTimeout(() => {
        if (typing && typing.parentNode) typing.parentNode.removeChild(typing);
        addBotBubble(script.reply, 'bot');
      }, 420);
    });
  }

  const loadYandexMapBtn = document.getElementById('loadYandexMapBtn');
  if (loadYandexMapBtn) {
    loadYandexMapBtn.addEventListener('click', () => {
      const iframe = document.getElementById('yandexMapFrame');
      const bp = document.getElementById('radarBlueprint');
      if (iframe && iframe.dataset.src && !state.mapLoaded) {
        iframe.src = iframe.dataset.src;
        iframe.hidden = false;
        if (bp) bp.hidden = true;
        state.mapLoaded = true;
      }
    });
  }

  // =========================================================================
  // 8. GSAP 3.12 + ScrollTrigger Kinetic Choreography
  // =========================================================================
  selectDiag('ecu');
  renderServices();
  renderTicket();

  if (hasGSAP()) {
    const gsap = window.gsap;
    if (typeof window.ScrollTrigger !== 'undefined') {
      gsap.registerPlugin(window.ScrollTrigger);
    }

    // Hero Entrance Choreography
    const htl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    htl.from('.js-h-in', {
      y: 28,
      opacity: 0,
      duration: 0.68,
      stagger: 0.1,
      clearProps: 'transform,opacity'
    }).from('.hex-pin', {
      scale: 0.65,
      opacity: 0,
      duration: 0.5,
      stagger: 0.12,
      ease: 'back.out(1.7)',
      clearProps: 'transform,opacity'
    }, 0.35);

    if (typeof window.ScrollTrigger !== 'undefined') {
      // Scrubbed Giant Background Watermarks
      gsap.to('#heroWatermark', {
        xPercent: -18,
        ease: 'none',
        scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: 0.8 }
      });

      gsap.to('#obdWatermark', {
        xPercent: 16,
        ease: 'none',
        scrollTrigger: { trigger: '#obd', start: 'top bottom', end: 'bottom top', scrub: 0.8 }
      });

      // Scroll-Triggered Section & Card Reveals
      document.querySelectorAll('.js-reveal').forEach((el) => {
        gsap.from(el, {
          y: 34,
          opacity: 0,
          duration: 0.72,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true
          }
        });
      });

      // Rolling Numeric Counters
      document.querySelectorAll('[data-count]').forEach((numEl) => {
        const target = parseFloat(numEl.dataset.count || '0');
        const decimals = parseInt(numEl.dataset.decimals || '0', 10);
        const suffix = numEl.dataset.suffix || '';
        if (target <= 0) return;

        const counter = { val: 0 };
        gsap.to(counter, {
          val: target,
          duration: 1.4,
          ease: 'power2.out',
          scrollTrigger: { trigger: numEl, start: 'top 88%', once: true },
          onUpdate: () => {
            numEl.textContent = `${counter.val.toFixed(decimals)}${suffix}`;
          }
        });
      });
    }
  }
})();
