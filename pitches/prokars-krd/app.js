/* ==========================================================================
   PROCAR'S (ПроКарс) v3 — Interactive Motorsport Garage, Live OBD-II Scope,
   Tachometer Engine, Performance Configurator & Telegram Bot
   ========================================================================== */

(function () {
  'use strict';

  const HERO_MODES = {
    ecu: {
      rpm: '4 800',
      unit: 'RPM · OBD-II SCAN',
      angle: 20,
      dashOffset: 76,
      tag: 'РЕЖИМ 01 · СКАНЕР VAG / OBD-II',
      title: 'Чтение блоков ABS, EBD, EBA, HDC и ДВС',
      desc: 'Находим скрытые ошибки и первопричину сбоя, а не просто гасим Check Engine.',
      targetNode: 'ecu'
    },
    chassis: {
      rpm: '5 900',
      unit: 'RPM · ПОСТ 4.2 Т',
      angle: 42,
      dashOffset: 46,
      tag: 'РЕЖИМ 02 · АКЦИЯ ПРИ ТО',
      title: 'Диагностика ходовой за 0 ₽ на подъёмнике',
      desc: 'Полная дефектовка подвески, сайлентблоков и рулевого бесплатно при прохождении ТО.',
      targetNode: 'chassis'
    },
    radiator: {
      rpm: '6 750',
      unit: 'RPM · COOLING PRO',
      angle: 64,
      dashOffset: 24,
      tag: 'РЕЖИМ 03 · ЗАЩИТА ОТ ПЕРЕГРЕВА',
      title: 'Мойка радиаторов со снятием от 4 000 ₽',
      desc: 'Бережно вымываем пух, реагенты и грязь между сотами ДВС и кондиционера.',
      targetNode: 'radiator'
    },
    align: {
      rpm: '5 200',
      unit: 'RPM · 3D СТЕНД',
      angle: 30,
      dashOffset: 62,
      tag: 'РЕЖИМ 04 · НОВЫЙ 3D СТЕНД',
      title: '3D развал-схождение от 1 400 ₽',
      desc: 'Точная геометрия углов колёс после ремонта ходовой или сезонной смены шин.',
      targetNode: 'chassis'
    }
  };

  const DIAG_DATA = {
    ecu: {
      code: 'OBD-II / ABS, EBD, EBA, HDC',
      time: '30–40 мин',
      title: 'Компьютерная диагностика двигателя и ЭБУ',
      summary: 'Подключаем мультимарочный сканер, считываем коды всех электронных блоков и параметры в реальном времени — находим точную первопричину, а не просто «стираем ошибку».',
      photo: 'assets/hero-bay.jpg',
      photoTag: 'РЕАЛЬНЫЙ БОКС PROCAR\'S',
      photoCap: 'VW Golf R и мультибрендовая диагностика на 4 подъёмниках',
      steps: [
        'Чтение ошибок ЭБУ двигателя, АКПП, ABS, EBD, EBA, HDC и подушек безопасности',
        'Проверка live-данных датчиков, давления наддува, смеси и пропусков зажигания',
        'Письменный список рекомендаций и точная смета до начала ремонта'
      ],
      bonus: 'Реальный отзыв клиента PROCAR\'S: устранили комплекс ошибок ABS, EBD, EBA и HDC за один визит.',
      price: 'от 500 ₽',
      serviceId: 'diag-ecu',
      channel: 'CH-1: ECU / ABS WHEEL SENSORS · LIVE STREAM',
      waveFreq: 0.045,
      waveAmp: 46,
      dialsBad: {
        temp: ['94 °C', 58, false],
        codes: ['4 ERR', 88, true],
        align: ['+0°02\'', 35, false],
        ac: ['6.2 °C', 52, false]
      },
      dialsGood: {
        temp: ['90 °C', 52],
        codes: ['0 ERR', 12],
        align: ['0°00\'', 18],
        ac: ['5.8 °C', 48]
      }
    },
    radiator: {
      code: 'ОХЛАЖДЕНИЕ / МОЙКА РАДИАТОРОВ',
      time: '1.5–2.5 ч',
      title: 'Устранение течей антифриза и мойка радиаторов',
      summary: 'Опрессовываем систему охлаждения, устраняем течи патрубков и термостата. При перегреве снимаем кассету радиаторов и промываем забитые соты без замятия ламелей.',
      photo: 'assets/post-radiator.jpg',
      photoTag: 'ПРОМЫВКА НА ПОСТУ PROCAR\'S',
      photoCap: 'Бережная очистка сот алюминиевого радиатора от пуха и грязи',
      steps: [
        'Опрессовка контура под давлением для точного поиска микроутечек антифриза',
        'Демонтаж кассеты и промывка радиаторов ДВС и кондиционера',
        'Замена охлаждающей жидкости и удаление воздушных пробок'
      ],
      bonus: 'Спасает мотор и АКПП от перегрева в краснодарских летних пробках.',
      price: 'от 4 000 ₽',
      serviceId: 'radiator-wash',
      channel: 'CH-2: COOLANT TEMP & RADIATOR FLOW · LIVE',
      waveFreq: 0.062,
      waveAmp: 52,
      dialsBad: {
        temp: ['112 °C', 96, true],
        codes: ['P0217', 74, true],
        align: ['+0°01\'', 28, false],
        ac: ['11.4 °C', 78, true]
      },
      dialsGood: {
        temp: ['90 °C', 50],
        codes: ['0 ERR', 10],
        align: ['0°00\'', 18],
        ac: ['5.4 °C', 44]
      }
    },
    chassis: {
      code: 'ПОДВЕСКА / 3D РАЗВАЛ-СХОЖДЕНИЕ',
      time: '40–60 мин',
      title: 'Дефектовка ходовой и 3D развал-схождение',
      summary: 'Проверяем рычаги, шаровые, сайлентблоки, стойки и рулевые наконечники на подъёмнике. После замены деталей выставляем углы на новом 3D стенде.',
      photo: 'assets/post-chassis.jpg',
      photoTag: 'АКЦИЯ PROCAR\'S',
      photoCap: 'Диагностика ходовой — 0 ₽ при прохождении планового ТО',
      steps: [
        'Детальный осмотр подвески на подъёмнике Ravaglioli с показом износа владельцу',
        'Подбор запчастей в наличии и под заказ в день визита',
        'Регулировка развала и схождения на новом 3D оборудовании'
      ],
      bonus: 'Диагностика ходовой полностью бесплатно (0 ₽) при прохождении ТО в PROCAR\'S.',
      price: '0 ₽ при ТО / 1 400 ₽ 3D',
      serviceId: 'chassis-3d',
      channel: 'CH-3: 3D ALIGNMENT & SUSPENSION AXIS',
      waveFreq: 0.036,
      waveAmp: 42,
      dialsBad: {
        temp: ['90 °C', 50, false],
        codes: ['OK', 16, false],
        align: ['+0°48\'', 92, true],
        ac: ['6.0 °C', 48, false]
      },
      dialsGood: {
        temp: ['90 °C', 50],
        codes: ['0 ERR', 10],
        align: ['0°00\'', 16],
        ac: ['5.8 °C', 46]
      }
    },
    ac: {
      code: 'КЛИМАТ / ФРЕОН R134a',
      time: '45–60 мин',
      title: 'Заправка и проверка автокондиционера',
      summary: 'Проводим вакуумацию магистрали, проверяем контур на герметичность, добавляем компрессорное масло и заправляем точный объём фреона по заводской норме.',
      photo: 'assets/post-radiator.jpg',
      photoTag: 'КЛИМАТ И ОХЛАЖДЕНИЕ',
      photoCap: 'Эффективность охлаждения вырастает до 40% в паре с мойкой радиаторов',
      steps: [
        'Откачка старого хладагента и вакуумный тест контура на утечки',
        'Добавление свежего масла и заправка фреона строго по весу',
        'Контрольный замер температуры потока из дефлекторов салона'
      ],
      bonus: 'Рекомендуем совместить с промывкой радиаторов перед жарой.',
      price: 'от 2 500 ₽',
      serviceId: 'ac-refill',
      channel: 'CH-4: A/C COMPRESSOR PRESSURE · R134a',
      waveFreq: 0.028,
      waveAmp: 36,
      dialsBad: {
        temp: ['93 °C', 56, false],
        codes: ['LOW P', 66, true],
        align: ['0°01\'', 24, false],
        ac: ['18.5 °C', 94, true]
      },
      dialsGood: {
        temp: ['90 °C', 50],
        codes: ['0 ERR', 10],
        align: ['0°00\'', 18],
        ac: ['5.2 °C', 40]
      }
    },
    brakes: {
      code: 'ТОРМОЗА / СУППОРТЫ И ABS',
      time: '30–50 мин',
      title: 'Диагностика тормозной системы и датчиков ABS',
      summary: 'Измеряем остаток дисков и колодок, проверяем ход направляющих суппортов, тормозные шланги и проводку колёсных датчиков скорости ABS/ESP.',
      photo: 'assets/hero-bay.jpg',
      photoTag: 'ПОСТ 1 · ТОРМОЗНАЯ СИСТЕМА',
      photoCap: 'Проверка дисков, суппортов и магистралей на подъёмнике',
      steps: [
        'Замер толщины тормозных дисков, колодок и биения ступицы',
        'Ревизия направляющих суппортов, пыльников и герметичности контура',
        'Тест датчиков ABS/ESP на сканере и подбор комплекта по VIN'
      ],
      bonus: 'Колодки, диски и ремкомплекты подбираем сразу в боксе без переплат.',
      price: 'от 500 ₽',
      serviceId: 'diag-brakes',
      channel: 'CH-5: BRAKE LINE & ABS PULSE MONITOR',
      waveFreq: 0.052,
      waveAmp: 48,
      dialsBad: {
        temp: ['91 °C', 52, false],
        codes: ['C1201', 82, true],
        align: ['+0°03\'', 32, false],
        ac: ['6.0 °C', 48, false]
      },
      dialsGood: {
        temp: ['90 °C', 50],
        codes: ['0 ERR', 10],
        align: ['0°00\'', 16],
        ac: ['5.8 °C', 46]
      }
    },
    prebuy: {
      code: 'ПРЕДПОКУПНАЯ ЭКСПЕРТИЗА',
      time: '60–90 мин',
      title: 'Комплексная проверка автомобиля перед покупкой',
      summary: 'Поднимаем машину на подъёмнике и читаем все блоки сканером до сделки — вы точно знаете реальное состояние и сумму вложений для уверенного торга.',
      photo: 'assets/hero-bay.jpg',
      photoTag: 'ЭКСПЕРТИЗА ДО ПОКУПКИ',
      photoCap: 'Осмотр двигателя, КПП, днища и всех электронных систем',
      steps: [
        'Компьютерное чтение всех блоков, скрытых ошибок и параметров пробега',
        'Осмотр двигателя и КПП на течи, оценка подвески и тормозов на подъёмнике',
        'Расчёт сметы необходимых работ после покупки в рублях'
      ],
      bonus: 'Окупается на первом же торге или спасает от покупки проблемного авто.',
      price: 'от 2 000 ₽',
      serviceId: 'prebuy-check',
      channel: 'CH-6: FULL VEHICLE PRE-PURCHASE TELEMETRY',
      waveFreq: 0.038,
      waveAmp: 40,
      dialsBad: {
        temp: ['98 °C', 68, true],
        codes: ['3 ERR', 76, true],
        align: ['+0°24\'', 72, true],
        ac: ['12.0 °C', 70, true]
      },
      dialsGood: {
        temp: ['90 °C', 50],
        codes: ['ОТЧЁТ', 16],
        align: ['ПРОВЕРЕН', 22],
        ac: ['НОРМА', 38]
      }
    }
  };

  const SERVICES = [
    { id: 'to-oil', cat: 'to', name: 'Замена масла ДВС + фильтр', desc: 'Слив, замена фильтра, сброс интервала (включает акцию ходовой 0 ₽)', price: 800, isTO: true },
    { id: 'to-gearbox', cat: 'to', name: 'Замена масла в КПП / АКПП / DSG', desc: 'Частичная или полная замена масла трансмиссии по регламенту', price: 1500, isTO: true },
    { id: 'to-coolant', cat: 'to', name: 'Замена антифриза', desc: 'Замена с проверкой герметичности контура и прокачкой', price: 1300, isTO: true },
    { id: 'to-gur', cat: 'to', name: 'Замена масла ГУР', desc: 'Промывка бачка и замещение жидкости гидроусилителя', price: 1000 },
    { id: 'to-injectors', cat: 'to', name: 'Промывка топливных форсунок', desc: 'Ровный холостой ход, чистый факел распыла, меньше расход', price: 2500 },
    { id: 'diag-chassis', cat: 'diag', name: 'Диагностика ходовой на подъёмнике', desc: 'Дефектовка подвески и рулевого — 0 ₽ при прохождении ТО!', price: 500, freeWithTO: true },
    { id: 'diag-ecu', cat: 'diag', name: 'Компьютерная диагностика ЭБУ', desc: 'Чтение ошибок ДВС, АКПП, ABS, EBD, EBA, HDC и live-данных', price: 500 },
    { id: 'diag-brakes', cat: 'diag', name: 'Диагностика тормозной системы', desc: 'Диски, колодки, суппорты, шланги и датчики ABS', price: 500 },
    { id: 'prebuy-check', cat: 'diag', name: 'Проверка авто перед покупкой', desc: 'Сканер всех блоков + осмотр агрегатов и ходовой на подъёмнике', price: 2000 },
    { id: 'chassis-3d', cat: 'chassis', name: '3D развал-схождение', desc: 'Точная настройка углов колёс на современном 3D стенде', price: 1400 },
    { id: 'radiator-wash', cat: 'chassis', name: 'Мойка радиаторов со снятием', desc: 'Очистка сот ДВС и кондиционера от пуха и грязи', price: 4000 },
    { id: 'ac-refill', cat: 'chassis', name: 'Заправка автокондиционера', desc: 'Вакуумация, проверка на утечки, масло и фреон R134a', price: 2500 }
  ];

  const BOT_SCRIPTS = {
    to: {
      user: 'ТО + ходовая 0 ₽',
      reply: 'Отлично! При плановом ТО осмотр ходовой на подъёмнике идёт за 0 ₽.\n\nСвободные окна на ул. Средней, 57:\n• Завтра — 10:00, 14:30\n• Послезавтра — 09:30, 16:00\n\nНапишите марку авто — подберём масло и фильтры заранее к вашему приезду.'
    },
    align: {
      user: '3D развал-схождение',
      reply: '3D развал-схождение в PROCAR\'S — от 1 400 ₽ (35–45 минут).\n\nПеред регулировкой проверим люфты в наконечниках и сайлентблоках, чтобы резину не ело. Записать вас на удобное время?'
    },
    status: {
      user: 'Статус авто №742',
      reply: 'Заказ-наряд №742 (VW Tiguan · Пост 2):\n\n✓ Опрессовка контура охлаждения\n✓ Замена патрубка и антифриза\n✓ Сброс и контроль ошибок ЭБУ\n\nМашина готова к выдаче! Итого по смете: 3 800 ₽. Ждём вас до 19:00.'
    },
    remind: {
      user: 'Напомнить о масле',
      reply: 'Напоминание активировано.\n\nЧерез 6 месяцев или +8 000 км бот напомнит о следующем ТО и сразу предложит окно без очереди с бесплатной проверкой ходовой.'
    }
  };

  const state = {
    activeScreen: 'bay',
    activeMode: 'ecu',
    activeNode: 'ecu',
    diagFixed: false,
    activeCat: 'all',
    selectedIds: new Set(['to-oil', 'diag-chassis']),
    carModel: '',
    preferredDay: 'Сегодня',
    mapLoaded: false
  };

  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasGSAP = () => typeof window.gsap !== 'undefined' && !prefersReduced;
  const fmtRub = (n) => `${n.toLocaleString('ru-RU')} ₽`;

  const navTabs = Array.from(document.querySelectorAll('.hud-tab'));
  const navPill = document.getElementById('navPill');
  const navOrderCount = document.getElementById('navOrderCount');
  const screens = Array.from(document.querySelectorAll('.screen'));
  const turboWipe = document.getElementById('turboWipe');
  const turboStreak = document.getElementById('turboStreak');
  const toastEl = document.getElementById('toast');

  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    if (hasGSAP()) {
      window.gsap.killTweensOf(toastEl);
      window.gsap.fromTo(toastEl, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.22, ease: 'power2.out' });
    }
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      if (hasGSAP()) {
        window.gsap.to(toastEl, { opacity: 0, y: 8, duration: 0.18, onComplete: () => { toastEl.hidden = true; } });
      } else {
        toastEl.hidden = true;
      }
    }, 2800);
  }

  // Sliding Red Racing Pill in Header Nav
  function moveNavPill(tabEl, animate = true) {
    if (!navPill || !tabEl) return;
    const x = tabEl.offsetLeft;
    const w = tabEl.offsetWidth;
    if (animate && hasGSAP()) {
      window.gsap.to(navPill, { x, width: w, duration: 0.34, ease: 'power3.out' });
    } else {
      navPill.style.transform = `translateX(${x}px)`;
      navPill.style.width = `${w}px`;
    }
  }

  function switchScreen(targetId, animateWipe = true) {
    if (!targetId || targetId === state.activeScreen) return;
    const targetScreen = document.querySelector(`.screen[data-screen="${targetId}"]`);
    if (!targetScreen) return;

    const applySwitch = () => {
      state.activeScreen = targetId;
      screens.forEach((s) => s.classList.toggle('is-active', s === targetScreen));
      navTabs.forEach((tab) => {
        const active = tab.dataset.tab === targetId;
        tab.classList.toggle('is-active', active);
        if (active) {
          tab.setAttribute('aria-current', 'page');
          moveNavPill(tab, true);
        } else {
          tab.removeAttribute('aria-current');
        }
      });

      if (hasGSAP()) {
        window.gsap.fromTo(
          targetScreen,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.28, ease: 'power2.out', clearProps: 'transform,opacity' }
        );
      }
    };

    if (animateWipe && hasGSAP() && turboWipe && turboStreak) {
      const tl = window.gsap.timeline();
      tl.set(turboWipe, { opacity: 1 })
        .fromTo(turboStreak, { scaleX: 0.05, opacity: 1 }, { scaleX: 1.05, duration: 0.16, ease: 'power2.in' })
        .add(applySwitch)
        .to(turboStreak, { scaleX: 1.2, opacity: 0, duration: 0.16, ease: 'power2.out' })
        .to(turboWipe, { opacity: 0, duration: 0.14 }, '-=0.14');
    } else {
      applySwitch();
    }
  }

  // =========================================================================
  // Ambient Floating Metallic Embers Background Canvas
  // =========================================================================
  (function initEmbers() {
    const canvas = document.getElementById('emberCanvas');
    if (!canvas || prefersReduced) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0;
    let h = 0;
    const particles = [];

    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    for (let i = 0; i < 36; i++) {
      particles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.8 + 0.6,
        vx: (Math.random() - 0.35) * 0.45,
        vy: -(Math.random() * 0.45 + 0.15),
        red: Math.random() > 0.4,
        alpha: Math.random() * 0.55 + 0.15
      });
    }

    function tick() {
      ctx.clearRect(0, 0, w, h);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
        if (p.x > w + 10) p.x = -10;
        if (p.x < -10) p.x = w + 10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.red
          ? `rgba(255, 46, 66, ${p.alpha})`
          : `rgba(96, 165, 250, ${p.alpha})`;
        ctx.fill();
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  })();

  // =========================================================================
  // SCREEN 1: Live Tachometer Gauge & Interactive Bay Hotspots
  // =========================================================================
  const tachNeedle = document.getElementById('tachNeedle');
  const tachArc = document.getElementById('tachArc');
  const tachRpm = document.getElementById('tachRpm');
  const tachUnit = document.getElementById('tachUnit');
  const heroModeTag = document.getElementById('heroModeTag');
  const heroModeTitle = document.getElementById('heroModeTitle');
  const heroModeDesc = document.getElementById('heroModeDesc');
  const modePills = Array.from(document.querySelectorAll('.mode-pill'));
  const bayPins = Array.from(document.querySelectorAll('.bay-pin'));

  function setHeroMode(modeId) {
    const m = HERO_MODES[modeId];
    if (!m) return;
    state.activeMode = modeId;

    modePills.forEach((b) => b.classList.toggle('is-active', b.dataset.mode === modeId));
    bayPins.forEach((p) => p.classList.toggle('is-active', p.dataset.mode === modeId));

    if (tachRpm) tachRpm.textContent = m.rpm;
    if (tachUnit) tachUnit.textContent = m.unit;
    if (heroModeTag) heroModeTag.textContent = m.tag;
    if (heroModeTitle) heroModeTitle.textContent = m.title;
    if (heroModeDesc) heroModeDesc.textContent = m.desc;

    if (hasGSAP()) {
      if (tachNeedle) {
        window.gsap.to(tachNeedle, {
          attr: { transform: `rotate(${m.angle} 90 98)` },
          duration: 0.55,
          ease: 'back.out(1.7)'
        });
      }
      if (tachArc) {
        window.gsap.to(tachArc, {
          attr: { 'stroke-dashoffset': m.dashOffset },
          duration: 0.5,
          ease: 'power2.out'
        });
      }
    } else {
      if (tachNeedle) tachNeedle.setAttribute('transform', `rotate(${m.angle} 90 98)`);
      if (tachArc) tachArc.setAttribute('stroke-dashoffset', String(m.dashOffset));
    }
  }

  modePills.forEach((btn) => {
    btn.addEventListener('click', () => setHeroMode(btn.dataset.mode));
  });

  bayPins.forEach((pin) => {
    pin.addEventListener('click', () => setHeroMode(pin.dataset.mode));
  });

  // Bottom Pit-Wall Promo Shortcuts
  const promoChassisBtn = document.getElementById('promoChassisBtn');
  if (promoChassisBtn) {
    promoChassisBtn.addEventListener('click', () => {
      state.selectedIds.add('to-oil');
      state.selectedIds.add('diag-chassis');
      renderServices();
      renderTicket();
      switchScreen('price');
      showToast('Акция активирована: ТО + диагностика ходовой за 0 ₽');
    });
  }

  const promoRadiatorBtn = document.getElementById('promoRadiatorBtn');
  if (promoRadiatorBtn) {
    promoRadiatorBtn.addEventListener('click', () => {
      state.selectedIds.add('radiator-wash');
      renderServices();
      renderTicket();
      switchScreen('price');
      showToast('Мойка радиаторов добавлена в заказ-наряд');
    });
  }

  // =========================================================================
  // SCREEN 2: Live 60fps OBD-II Oscilloscope & 4-Dial Telemetry Simulator
  // =========================================================================
  const symBtns = Array.from(document.querySelectorAll('.sym-btn'));
  const cockpitState = document.getElementById('cockpitState');
  const stateLabel = document.getElementById('stateLabel');
  const scopeChannel = document.getElementById('scopeChannel');
  const scopeAlert = document.getElementById('scopeAlert');
  const scopeBeam = document.getElementById('scopeBeam');
  const runFixBtn = document.getElementById('runFixBtn');

  const diagCode = document.getElementById('diagCode');
  const diagTime = document.getElementById('diagTime');
  const diagTitle = document.getElementById('diagTitle');
  const diagSummary = document.getElementById('diagSummary');
  const diagPhoto = document.getElementById('diagPhoto');
  const diagPhotoTag = document.getElementById('diagPhotoTag');
  const diagPhotoCap = document.getElementById('diagPhotoCap');
  const diagSteps = document.getElementById('diagSteps');
  const diagBonus = document.getElementById('diagBonus');
  const diagPrice = document.getElementById('diagPrice');
  const diagAddOrderBtn = document.getElementById('diagAddOrderBtn');

  function updateDial(cardId, valId, fillId, valText, pct, mode) {
    const card = document.getElementById(cardId);
    const val = document.getElementById(valId);
    const fill = document.getElementById(fillId);
    if (val) val.textContent = valText;
    if (fill) fill.style.width = `${pct}%`;
    if (card) {
      card.classList.toggle('is-alert', mode === 'alert');
      card.classList.toggle('is-fixed', mode === 'fixed');
    }
  }

  function applyDiagDials(nodeId, fixed) {
    const d = DIAG_DATA[nodeId];
    if (!d) return;
    if (fixed) {
      updateDial('dialTempCard', 'dialTemp', 'dialTempFill', d.dialsGood.temp[0], d.dialsGood.temp[1], 'fixed');
      updateDial('dialCodesCard', 'dialCodes', 'dialCodesFill', d.dialsGood.codes[0], d.dialsGood.codes[1], 'fixed');
      updateDial('dialAlignCard', 'dialAlign', 'dialAlignFill', d.dialsGood.align[0], d.dialsGood.align[1], 'fixed');
      updateDial('dialAcCard', 'dialAc', 'dialAcFill', d.dialsGood.ac[0], d.dialsGood.ac[1], 'fixed');
      if (cockpitState) cockpitState.classList.add('is-ok');
      if (stateLabel) stateLabel.textContent = 'ВСЕ СИСТЕМЫ В НОРМЕ · ПРОТОКОЛ PROCAR\'S';
      if (scopeAlert) {
        scopeAlert.textContent = 'SYSTEMS OK · 0 FAULTS';
        scopeAlert.className = 'is-ok';
      }
    } else {
      updateDial('dialTempCard', 'dialTemp', 'dialTempFill', d.dialsBad.temp[0], d.dialsBad.temp[1], d.dialsBad.temp[2] ? 'alert' : 'norm');
      updateDial('dialCodesCard', 'dialCodes', 'dialCodesFill', d.dialsBad.codes[0], d.dialsBad.codes[1], d.dialsBad.codes[2] ? 'alert' : 'norm');
      updateDial('dialAlignCard', 'dialAlign', 'dialAlignFill', d.dialsBad.align[0], d.dialsBad.align[1], d.dialsBad.align[2] ? 'alert' : 'norm');
      updateDial('dialAcCard', 'dialAc', 'dialAcFill', d.dialsBad.ac[0], d.dialsBad.ac[1], d.dialsBad.ac[2] ? 'alert' : 'norm');
      if (cockpitState) cockpitState.classList.remove('is-ok');
      if (stateLabel) stateLabel.textContent = 'ОБНАРУЖЕН СИМПТОМ · ЖДЁТ ПРОВЕРКИ';
      if (scopeAlert) {
        scopeAlert.textContent = 'FAULT DETECTED';
        scopeAlert.className = 'is-warn';
      }
    }
  }

  function selectDiag(nodeId) {
    const d = DIAG_DATA[nodeId];
    if (!d) return;
    state.activeNode = nodeId;
    state.diagFixed = false;

    symBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.node === nodeId));

    if (scopeChannel) scopeChannel.textContent = d.channel;
    if (diagCode) diagCode.textContent = d.code;
    if (diagTime) diagTime.textContent = d.time;
    if (diagTitle) diagTitle.textContent = d.title;
    if (diagSummary) diagSummary.textContent = d.summary;
    if (diagPhoto) diagPhoto.src = d.photo;
    if (diagPhotoTag) diagPhotoTag.textContent = d.photoTag;
    if (diagPhotoCap) diagPhotoCap.textContent = d.photoCap;
    if (diagBonus) diagBonus.textContent = d.bonus;
    if (diagPrice) diagPrice.textContent = d.price;
    if (diagSteps) diagSteps.innerHTML = d.steps.map((s) => `<li>${s}</li>`).join('');

    applyDiagDials(nodeId, false);

    if (hasGSAP()) {
      window.gsap.fromTo(
        '#protocolPanel .proto-title, #protocolPanel .proto-desc, #protocolPanel .proto-steps li',
        { opacity: 0, y: 8 },
        { opacity: 1, y: 0, duration: 0.25, stagger: 0.035, ease: 'power2.out', clearProps: 'transform,opacity' }
      );
    }
  }

  symBtns.forEach((btn) => {
    btn.addEventListener('click', () => selectDiag(btn.dataset.node));
  });

  if (runFixBtn) {
    runFixBtn.addEventListener('click', () => {
      const finishFix = () => {
        state.diagFixed = true;
        applyDiagDials(state.activeNode, true);
        showToast('Протокол PROCAR\'S завершён: все показатели в заводской норме');
      };

      if (hasGSAP() && scopeBeam) {
        window.gsap.killTweensOf(scopeBeam);
        window.gsap.fromTo(
          scopeBeam,
          { xPercent: 0, opacity: 1 },
          {
            xPercent: 780,
            duration: 0.58,
            ease: 'power2.inOut',
            onComplete: () => {
              window.gsap.set(scopeBeam, { opacity: 0, xPercent: 0 });
              finishFix();
            }
          }
        );
      } else {
        finishFix();
      }
    });
  }

  if (diagAddOrderBtn) {
    diagAddOrderBtn.addEventListener('click', () => {
      const d = DIAG_DATA[state.activeNode];
      if (!d) return;
      state.selectedIds.add(d.serviceId);
      renderServices();
      renderTicket();
      showToast(`Добавлено в заказ-наряд: ${d.title}`);
    });
  }

  // Live 60fps Oscilloscope Waveform Renderer
  (function initScopeCanvas() {
    const canvas = document.getElementById('scopeCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let phase = 0;

    function drawFrame() {
      const cw = canvas.width;
      const ch = canvas.height;
      ctx.clearRect(0, 0, cw, ch);

      // Subtle scope reference grid
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.055)';
      ctx.lineWidth = 1;
      for (let x = 0; x <= cw; x += 38) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, ch); ctx.stroke();
      }
      for (let y = 0; y <= ch; y += 34) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(cw, y); ctx.stroke();
      }

      // Centerline
      ctx.strokeStyle = 'rgba(59, 130, 246, 0.25)';
      ctx.beginPath(); ctx.moveTo(0, ch / 2); ctx.lineTo(cw, ch / 2); ctx.stroke();

      const d = DIAG_DATA[state.activeNode] || DIAG_DATA.ecu;
      const fixed = state.diagFixed;
      const freq = fixed ? 0.028 : d.waveFreq;
      const amp = fixed ? 26 : d.waveAmp;

      // Secondary ghost harmonic
      ctx.beginPath();
      for (let x = 0; x <= cw; x += 4) {
        const y = ch / 2 + Math.sin(x * freq * 0.7 - phase * 0.8) * (amp * 0.45);
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = fixed ? 'rgba(59, 130, 246, 0.35)' : 'rgba(245, 158, 11, 0.32)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Primary live telemetry waveform
      ctx.beginPath();
      for (let x = 0; x <= cw; x += 3) {
        const jitter = fixed ? 0 : Math.sin(x * 0.21 + phase * 3.2) * 11 * Math.sin(x * 0.015 + phase);
        const y = ch / 2 + Math.sin(x * freq + phase) * amp + jitter;
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = fixed ? '#10B981' : '#FF2E42';
      ctx.lineWidth = 2.4;
      ctx.shadowBlur = 14;
      ctx.shadowColor = fixed ? 'rgba(16, 185, 129, 0.75)' : 'rgba(255, 46, 66, 0.75)';
      ctx.stroke();
      ctx.shadowBlur = 0;

      if (!prefersReduced) {
        phase += fixed ? 0.045 : 0.085;
        requestAnimationFrame(drawFrame);
      }
    }
    requestAnimationFrame(drawFrame);
  })();

  // =========================================================================
  // SCREEN 3: Performance Configurator & Live Order Ticket
  // =========================================================================
  const serviceGrid = document.getElementById('serviceGrid');
  const catBtns = Array.from(document.querySelectorAll('.cat-btn'));
  const ticketItems = document.getElementById('ticketItems');
  const ticketBonus = document.getElementById('ticketBonus');
  const orderTotal = document.getElementById('orderTotal');
  const carInput = document.getElementById('carInput');
  const carChips = Array.from(document.querySelectorAll('.t-chip'));
  const dayBtns = Array.from(document.querySelectorAll('.day-btn'));
  const clearOrderBtn = document.getElementById('clearOrderBtn');
  const quickAddRadiatorBtn = document.getElementById('quickAddRadiatorBtn');
  const sendWhatsAppBtn = document.getElementById('sendWhatsAppBtn');
  const sendTelegramBtn = document.getElementById('sendTelegramBtn');

  function hasTO() {
    return SERVICES.some((s) => s.isTO && state.selectedIds.has(s.id));
  }

  function effPrice(s) {
    return (s.freeWithTO && hasTO()) ? 0 : s.price;
  }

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
      const freeNow = Boolean(s.freeWithTO && toOn);
      const cls = `srv-tile${picked ? ' is-picked' : ''}${picked && freeNow ? ' is-free-promo' : ''}`;
      const priceHtml = freeNow
        ? `<span class="srv-old mono">${fmtRub(s.price)}</span><span class="srv-price mono is-emerald">0 ₽ АКЦИЯ</span>`
        : `<span class="srv-price mono">от ${fmtRub(s.price)}</span>`;

      return `
        <button type="button" class="${cls}" data-service="${s.id}" role="listitem" aria-pressed="${picked}">
          <div class="srv-top">
            <span class="srv-name">${s.name}</span>
            <span class="srv-check" aria-hidden="true">${picked ? '✓' : ''}</span>
          </div>
          <span class="srv-desc">${s.desc}</span>
          <div class="srv-foot">${priceHtml}</div>
        </button>
      `;
    }).join('');
  }

  function renderTicket() {
    const chosen = SERVICES.filter((s) => state.selectedIds.has(s.id));
    const freeApplied = hasTO() && state.selectedIds.has('diag-chassis');

    if (navOrderCount) {
      navOrderCount.textContent = String(chosen.length);
      navOrderCount.hidden = chosen.length === 0;
    }

    if (ticketItems) {
      if (!chosen.length) {
        ticketItems.innerHTML = '<li class="ticket-empty">Нажмите на нужные работы слева — сразу посчитаем ориентир.</li>';
      } else {
        ticketItems.innerHTML = chosen.map((s) => {
          const p = effPrice(s);
          return `<li class="ticket-item"><span>${s.name}</span><strong class="mono">${p === 0 ? '0 ₽ (акция)' : `от ${fmtRub(p)}`}</strong></li>`;
        }).join('');
      }
    }

    if (ticketBonus) ticketBonus.hidden = !freeApplied;

    const total = chosen.reduce((acc, s) => acc + effPrice(s), 0);
    if (orderTotal) orderTotal.textContent = total > 0 ? `от ${fmtRub(total)}` : 'по запросу';

    if (sendWhatsAppBtn) {
      sendWhatsAppBtn.href = `https://wa.me/79184401118?text=${encodeURIComponent(buildOrderText())}`;
    }
  }

  if (serviceGrid) {
    serviceGrid.addEventListener('click', (e) => {
      const tile = e.target.closest('.srv-tile');
      if (!tile) return;
      const id = tile.dataset.service;
      if (state.selectedIds.has(id)) state.selectedIds.delete(id);
      else state.selectedIds.add(id);
      renderServices();
      renderTicket();
    });
  }

  catBtns.forEach((b) => {
    b.addEventListener('click', () => {
      state.activeCat = b.dataset.cat;
      catBtns.forEach((x) => x.classList.toggle('is-active', x === b));
      renderServices();
    });
  });

  if (carInput) {
    carInput.addEventListener('input', () => {
      state.carModel = carInput.value;
      renderTicket();
    });
  }

  carChips.forEach((c) => {
    c.addEventListener('click', () => {
      state.carModel = c.dataset.car || '';
      if (carInput) carInput.value = state.carModel;
      renderTicket();
    });
  });

  dayBtns.forEach((b) => {
    b.addEventListener('click', () => {
      state.preferredDay = b.dataset.day || 'Сегодня';
      dayBtns.forEach((x) => x.classList.toggle('is-active', x === b));
      renderTicket();
    });
  });

  if (clearOrderBtn) {
    clearOrderBtn.addEventListener('click', () => {
      state.selectedIds.clear();
      renderServices();
      renderTicket();
    });
  }

  if (quickAddRadiatorBtn) {
    quickAddRadiatorBtn.addEventListener('click', () => {
      state.selectedIds.add('radiator-wash');
      renderServices();
      renderTicket();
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
  // SCREEN 4: Live Telegram Service Bot & On-Demand Yandex Map
  // =========================================================================
  const tgFeed = document.getElementById('tgFeed');
  const tgPad = document.getElementById('tgPad');

  function pushTg(text, role) {
    if (!tgFeed) return;
    const now = new Date();
    const tm = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    const b = document.createElement('div');
    b.className = `tg-bubble ${role === 'user' ? 'is-user' : 'is-bot'}`;
    b.textContent = text;
    const t = document.createElement('span');
    t.className = 'tg-t mono';
    t.textContent = tm;
    b.appendChild(t);
    tgFeed.appendChild(b);
    tgFeed.scrollTop = tgFeed.scrollHeight;
    if (hasGSAP()) {
      window.gsap.fromTo(b, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.22, ease: 'power2.out', clearProps: 'transform,opacity' });
    }
  }

  if (tgPad) {
    tgPad.addEventListener('click', (e) => {
      const btn = e.target.closest('.tg-btn');
      if (!btn) return;
      const script = BOT_SCRIPTS[btn.dataset.bot];
      if (!script) return;
      pushTg(script.user, 'user');
      setTimeout(() => pushTg(script.reply, 'bot'), 220);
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
  // Global Navigation & Entrance Choreography
  // =========================================================================
  navTabs.forEach((tab) => tab.addEventListener('click', () => switchScreen(tab.dataset.tab, true)));
  document.querySelectorAll('[data-go]').forEach((el) => {
    el.addEventListener('click', () => switchScreen(el.dataset.go, true));
  });

  window.addEventListener('resize', () => {
    const activeTab = document.querySelector('.hud-tab.is-active');
    moveNavPill(activeTab, false);
  });

  // Hydrate initial state
  setHeroMode('ecu');
  selectDiag('ecu');
  renderServices();
  renderTicket();

  const startTab = document.querySelector('.hud-tab.is-active');
  requestAnimationFrame(() => moveNavPill(startTab, false));

  // Cohesive One-Shot GSAP Motorsport Entrance
  if (hasGSAP()) {
    const tl = window.gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.from('.js-hero', {
      y: 22,
      opacity: 0,
      duration: 0.56,
      stagger: 0.08,
      clearProps: 'transform,opacity'
    }).from(
      '.bay-pin',
      {
        scale: 0.72,
        opacity: 0,
        duration: 0.42,
        stagger: 0.1,
        ease: 'back.out(1.6)',
        clearProps: 'transform,opacity'
      },
      0.28
    );
  }
})();
