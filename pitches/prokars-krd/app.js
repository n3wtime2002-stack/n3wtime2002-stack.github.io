/* ==========================================================================
   PROCAR'S (ПроКарс) — Interactive Diagnostic Workbench, Order Sheet & Bot
   Uses GSAP 3.12 with gsap.matchMedia() & graceful fallback if offline
   ========================================================================== */

(function () {
  'use strict';

  const LIFTS = {
    lift1: {
      code: 'ПОСТ 1 / RAVAGLIOLI 4200 КГ',
      title: 'VW Golf R — диагностика ЭБУ и ходовой части',
      desc: 'Компьютерное чтение блоков VAG, проверка подвески на люфты и тормозных магистралей.',
      price: 'от 500 ₽',
      targetNode: 'ecu'
    },
    lift2: {
      code: 'ПОСТ 2 / 4 ПОДЪЁМНИКА + 3D СТЕНД',
      title: 'Подъёмник Ravaglioli 4.2 т — ходовая и 3D развал',
      desc: 'Дефектовка подвески на подъёмнике бесплатно при ТО, точная регулировка углов колёс.',
      price: '0 ₽ при ТО',
      targetNode: 'chassis'
    },
    lift3: {
      code: 'ПОСТ 3 / ПЛАНОВОЕ ТО И ОХЛАЖДЕНИЕ',
      title: 'Toyota Land Cruiser 200 — ТО, антифриз и радиаторы',
      desc: 'Замена масла ДВС, АКПП, поиск утечек антифриза и бережная мойка радиаторов со снятием.',
      price: 'от 800 ₽',
      targetNode: 'radiator'
    }
  };

  const DIAG_NODES = {
    ecu: {
      code: 'OBD-II / ABS, EBD, EBA, HDC',
      time: '30–40 мин',
      title: 'Компьютерная диагностика двигателя и ЭБУ',
      summary: 'Подключаем мультимарочный сканер, считываем коды всех электронных блоков и параметры в реальном времени — не просто «сбрасываем ошибку», а находим первопричину.',
      steps: [
        'Чтение ошибок ЭБУ двигателя, АКПП, ABS, EBD, EBA, HDC и подушек безопасности',
        'Проверка live-данных датчиков, топливных коррекций, наддува и пропусков зажигания',
        'Точный перечень рекомендаций и смета ремонта без навязывания лишних работ'
      ],
      price: 'от 500 ₽',
      bonus: 'Реальный кейс из отзывов PROCAR\'S: устранили комплекс ошибок ABS, EBD, EBA и HDC за один визит.',
      serviceId: 'diag-ecu',
      visual: null
    },
    chassis: {
      code: 'ПОДЪЁМНИК / СТЕНД 3D РАЗВАЛА',
      time: '40–60 мин',
      title: 'Диагностика ходовой части и 3D развал-схождение',
      summary: 'Проверяем сайлентблоки, шаровые опоры, рулевые наконечники, стойки и ступичные подшипники. После замены узлов выставляем углы колёс на новом 3D стенде.',
      steps: [
        'Осмотр подвески и рулевого управления на подъёмнике с показом износа владельцу',
        'Подбор качественных аналогов или оригинала прямо со склада в день визита',
        'Точная регулировка схождения и развала на современном 3D оборудовании'
      ],
      price: '0 ₽ при ТО / 1 400 ₽ 3D',
      bonus: 'Акция PROCAR\'S: диагностика ходовой полностью бесплатно при прохождении планового ТО.',
      serviceId: 'chassis-3d',
      visual: {
        src: 'assets/post-chassis.jpg',
        cap: 'Акция: бесплатная диагностика ходовой части при прохождении ТО'
      }
    },
    radiator: {
      code: 'СИСТЕМА ОХЛАЖДЕНИЯ / АНТИФРИЗ',
      time: '1.5–2.5 ч',
      title: 'Поиск течей антифриза и мойка радиаторов',
      summary: 'Устраняем течи патрубков, помпы и термостата. При перегреве в пробках снимаем кассету радиаторов и аккуратно вымываем грязь между сотами ДВС и кондиционера.',
      steps: [
        'Опрессовка контура охлаждения под давлением для точного поиска микроутечек',
        'Демонтаж и бережная промывка сот без замятия алюминиевых ламелей',
        'Аппаратная замена антифриза с удалением воздушных пробок из системы'
      ],
      price: 'от 4 000 ₽',
      bonus: 'Спасает АКПП и двигатель от перегрева в летних краснодарских пробках.',
      serviceId: 'radiator-wash',
      visual: {
        src: 'assets/post-radiator.jpg',
        cap: 'Реальная промывка радиатора на посту в автосервисе PROCAR\'S'
      }
    },
    brakes: {
      code: 'ТОРМОЗНАЯ СИСТЕМА / ДАТЧИКИ ABS',
      time: '30–50 мин',
      title: 'Диагностика тормозов, суппортов и датчиков ABS',
      summary: 'Проверяем толщину дисков и колодок, состояние тормозной жидкости, направляющих суппортов и проводки колёсных датчиков скорости.',
      steps: [
        'Измерение остатка дисков и колодок, проверка равномерности износа по осям',
        'Диагностика направляющих суппортов, пыльников и герметичности шлангов',
        'Проверка блоков ABS/ESP и датчиков скорости при ошибках на приборной панели'
      ],
      price: 'от 500 ₽',
      bonus: 'Необходимые колодки, диски и ремкомплекты подбираем под VIN-код авто.',
      serviceId: 'diag-brakes',
      visual: null
    },
    ac: {
      code: 'КЛИМАТ-КОНТРОЛЬ / ФРЕОН R134a',
      time: '45–60 мин',
      title: 'Проверка герметичности и заправка кондиционера',
      summary: 'Вакуумируем магистраль, проверяем систему на утечки, обновляем компрессорное масло и заправляем точный объём хладагента по заводской таблице.',
      steps: [
        'Откачка старого фреона и вакуумация контура с тестом на падение давления',
        'Добавление свежего компрессорного масла и точная дозировка хладагента',
        'Замер температуры воздуха на выходе из дефлекторов в салоне'
      ],
      price: 'от 2 500 ₽',
      bonus: 'Рекомендуем совместить с мойкой радиаторов — климат начнёт холодить на 30–40% эффективнее.',
      serviceId: 'ac-refill',
      visual: null
    },
    prebuy: {
      code: 'ПРЕДПОКУПНАЯ ЭКСПЕРТИЗА АВТО',
      time: '60–90 мин',
      title: 'Комплексная проверка автомобиля перед покупкой',
      summary: 'Полный осмотр выбранной машины на подъёмнике и сканером до передачи денег продавцу — оцениваем реальные вложения и даём аргументы для торга.',
      steps: [
        'Полная компьютерная диагностика всех блоков, проверка пробега и скрытых ошибок',
        'Подъёмник: осмотр двигателя и КПП на течи, оценка подвески, тормозов и днища',
        'Итоговый расчёт необходимых вложений после покупки в рублях'
      ],
      price: 'от 2 000 ₽',
      bonus: 'Часто экономит покупателю от 30 000 до 150 000 ₽ на торге или спасает от проблемного авто.',
      serviceId: 'prebuy-check',
      visual: null
    }
  };

  const SERVICES = [
    {
      id: 'to-oil',
      cat: 'to',
      name: 'Замена масла в двигателе + фильтр',
      desc: 'Слив, замена масляного фильтра, сброс сервисного интервала',
      price: 800,
      isTO: true
    },
    {
      id: 'to-gearbox',
      cat: 'to',
      name: 'Замена масла в КПП (АКПП / МКПП / DSG)',
      desc: 'Частичная или полная замена трансмиссионной жидкости по регламенту',
      price: 1500,
      isTO: true
    },
    {
      id: 'to-coolant',
      cat: 'to',
      name: 'Замена охлаждающей жидкости (антифриз)',
      desc: 'Замена с проверкой плотности, герметичности и прокачкой системы',
      price: 1300,
      isTO: true
    },
    {
      id: 'to-gur',
      cat: 'to',
      name: 'Замена масла гидроусилителя руля (ГУР)',
      desc: 'Промывка бачка и замещение старой жидкости свежим составом',
      price: 1000,
      isTO: false
    },
    {
      id: 'to-injectors',
      cat: 'to',
      name: 'Промывка топливных форсунок',
      desc: 'Восстановление факела распыла, ровный холостой ход и снижение расхода',
      price: 2500,
      isTO: false
    },
    {
      id: 'diag-chassis',
      cat: 'diag',
      name: 'Диагностика ходовой на подъёмнике',
      desc: 'Полная дефектовка подвески и рулевого. 0 ₽ при прохождении ТО!',
      price: 500,
      freeWithTO: true
    },
    {
      id: 'diag-ecu',
      cat: 'diag',
      name: 'Компьютерная диагностика ЭБУ (ABS, EBD, EBA, HDC)',
      desc: 'Чтение всех электронных систем и анализ live-параметров',
      price: 500
    },
    {
      id: 'diag-brakes',
      cat: 'diag',
      name: 'Диагностика тормозной системы',
      desc: 'Диски, колодки, суппорты, герметичность магистралей',
      price: 500
    },
    {
      id: 'prebuy-check',
      cat: 'diag',
      name: 'Проверка автомобиля перед покупкой',
      desc: 'Сканер всех блоков + осмотр ходовой и агрегатов на подъёмнике',
      price: 2000
    },
    {
      id: 'chassis-3d',
      cat: 'chassis',
      name: '3D развал-схождение на новом стенде',
      desc: 'Точная геометрия углов колёс после ремонта подвески или смены резины',
      price: 1400
    },
    {
      id: 'radiator-wash',
      cat: 'chassis',
      name: 'Мойка радиаторов со снятием',
      desc: 'Очистка сот радиаторов охлаждения и кондиционера от пуха и грязи',
      price: 4000
    },
    {
      id: 'ac-refill',
      cat: 'chassis',
      name: 'Заправка и диагностика автокондиционера',
      desc: 'Вакуумация, проверка на утечки, масло и фреон по норме завода',
      price: 2500
    }
  ];

  const BOT_SCRIPTS = {
    to: {
      user: 'Запись на ТО + ходовая 0 ₽',
      reply: 'Отлично! При плановом ТО диагностика ходовой идёт за 0 ₽.\n\nБлижайшие окна на ул. Средней, 57:\n• Завтра — 10:00, 14:30\n• Послезавтра — 09:30, 16:00\n\nНапишите марку авто и удобное время — сразу закрепим подъёмник и подберём масло/фильтры.'
    },
    align: {
      user: '3D развал-схождение',
      reply: '3D развал-схождение в PROCAR\'S — от 1 400 ₽ (время работы 35–45 минут).\n\nПеред регулировкой мастер проверит люфты в наконечниках и сайлентблоках, чтобы геометрия не ушла через неделю. Записать на завтра?'
    },
    status: {
      user: 'Статус авто в боксе №742',
      reply: 'Заказ-наряд №742 (VW Tiguan, пост №2):\n\n[Выполнено] Опрессовка контура охлаждения\n[Выполнено] Замена патрубка и антифриза\n[Выполнено] Сброс и проверка ошибок ЭБУ\n\nАвтомобиль готов к выдаче. Итог по смете: 3 800 ₽. Ждём вас до 19:00!'
    },
    remind: {
      user: 'Напоминание о замене масла',
      reply: 'Напоминание включено.\n\nБот автоматически пришлёт уведомление через 6 месяцев или при пробеге +8 000 км с приоритетной записью на подъёмник и бесплатной проверкой ходовой.'
    }
  };

  // Application State
  const state = {
    activeScreen: 'bay',
    activeLift: 'lift1',
    activeNode: 'ecu',
    activeCat: 'all',
    selectedIds: new Set(['to-oil', 'diag-chassis']),
    carModel: '',
    preferredDay: 'Сегодня',
    mapLoaded: false
  };

  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasGSAP = () => typeof window.gsap !== 'undefined' && !prefersReducedMotion;

  // DOM References
  const navTabs = Array.from(document.querySelectorAll('.nav-tab'));
  const navIndicator = document.getElementById('navIndicator');
  const navOrderCount = document.getElementById('navOrderCount');
  const screens = Array.from(document.querySelectorAll('.screen'));
  const toastEl = document.getElementById('toast');

  const formatRub = (n) => `${n.toLocaleString('ru-RU')} ₽`;

  let toastTimer = null;
  function showToast(text) {
    if (!toastEl) return;
    toastEl.textContent = text;
    toastEl.hidden = false;
    if (hasGSAP()) {
      window.gsap.killTweensOf(toastEl);
      window.gsap.fromTo(toastEl, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.24, ease: 'power2.out' });
    }
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      if (hasGSAP()) {
        window.gsap.to(toastEl, {
          opacity: 0,
          y: 8,
          duration: 0.2,
          onComplete: () => { toastEl.hidden = true; }
        });
      } else {
        toastEl.hidden = true;
      }
    }, 2800);
  }

  // Animated Crimson Nav Underline Indicator
  function positionNavIndicator(tabEl, animate = true) {
    if (!navIndicator || !tabEl) return;
    const x = tabEl.offsetLeft;
    const w = tabEl.offsetWidth;
    if (animate && hasGSAP()) {
      window.gsap.to(navIndicator, { x, width: w, duration: 0.3, ease: 'power3.out' });
    } else {
      navIndicator.style.transform = `translateX(${x}px)`;
      navIndicator.style.width = `${w}px`;
    }
  }

  function switchScreen(targetId) {
    if (!targetId) return;
    const targetScreen = document.querySelector(`.screen[data-screen="${targetId}"]`);
    if (!targetScreen) return;

    state.activeScreen = targetId;

    screens.forEach((s) => {
      const active = s === targetScreen;
      s.classList.toggle('is-active', active);
    });

    navTabs.forEach((tab) => {
      const active = tab.dataset.tab === targetId;
      tab.classList.toggle('is-active', active);
      if (active) {
        tab.setAttribute('aria-current', 'page');
        positionNavIndicator(tab, true);
      } else {
        tab.removeAttribute('aria-current');
      }
    });

    // Subtle GPU-only GSAP entrance for incoming screen
    if (hasGSAP()) {
      window.gsap.fromTo(
        targetScreen,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.28, ease: 'power2.out', clearProps: 'transform,opacity' }
      );
    }
  }

  // On-demand Yandex Map mount so Screen 4 renders at 0ms without blocking
  const loadYandexMapBtn = document.getElementById('loadYandexMapBtn');
  if (loadYandexMapBtn) {
    loadYandexMapBtn.addEventListener('click', () => {
      const iframe = document.getElementById('yandexMapFrame');
      const blueprint = document.getElementById('mapBlueprint');
      if (iframe && iframe.dataset.src && !state.mapLoaded) {
        iframe.src = iframe.dataset.src;
        iframe.hidden = false;
        if (blueprint) blueprint.hidden = true;
        state.mapLoaded = true;
      }
    });
  }

  // =========================================================================
  // Screen 1: Interactive Lifts Over Real Hero Bay Photo
  // =========================================================================
  const liftPins = Array.from(document.querySelectorAll('.lift-pin'));
  const liftCodeEl = document.getElementById('liftCode');
  const liftTitleEl = document.getElementById('liftTitle');
  const liftDescEl = document.getElementById('liftDesc');
  const liftPriceEl = document.getElementById('liftPrice');
  const liftActionBtn = document.getElementById('liftActionBtn');
  const telemetryBox = document.getElementById('bayTelemetry');

  function selectLift(liftId) {
    const info = LIFTS[liftId];
    if (!info) return;
    state.activeLift = liftId;
    liftPins.forEach((p) => p.classList.toggle('is-selected', p.dataset.lift === liftId));

    if (liftCodeEl) liftCodeEl.textContent = info.code;
    if (liftTitleEl) liftTitleEl.textContent = info.title;
    if (liftDescEl) liftDescEl.textContent = info.desc;
    if (liftPriceEl) liftPriceEl.textContent = info.price;

    if (hasGSAP() && telemetryBox) {
      window.gsap.fromTo(
        telemetryBox.querySelectorAll('.telemetry-main > *'),
        { opacity: 0, y: 6 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.04, ease: 'power2.out', clearProps: 'transform,opacity' }
      );
    }
  }

  liftPins.forEach((pin) => {
    pin.addEventListener('click', () => selectLift(pin.dataset.lift));
  });

  if (liftActionBtn) {
    liftActionBtn.addEventListener('click', () => {
      const info = LIFTS[state.activeLift];
      switchScreen('diag');
      selectDiagNode(info ? info.targetNode : 'ecu', true);
    });
  }

  // Promo buttons on Screen 1
  const promoChassisBtn = document.getElementById('promoChassisBtn');
  if (promoChassisBtn) {
    promoChassisBtn.addEventListener('click', () => {
      state.selectedIds.add('to-oil');
      state.selectedIds.add('diag-chassis');
      renderLedger();
      renderOrderSheet();
      switchScreen('price');
      showToast('Акция активирована: ТО + диагностика ходовой за 0 ₽');
    });
  }

  const promoRadiatorBtn = document.getElementById('promoRadiatorBtn');
  if (promoRadiatorBtn) {
    promoRadiatorBtn.addEventListener('click', () => {
      state.selectedIds.add('radiator-wash');
      renderLedger();
      renderOrderSheet();
      switchScreen('price');
      showToast('Мойка радиаторов добавлена в заказ-наряд');
    });
  }

  // =========================================================================
  // Screen 2: Interactive Technical Blueprint Diagnostic Workbench
  // =========================================================================
  const nodeBtns = Array.from(document.querySelectorAll('.node-btn'));
  const symptomChips = Array.from(document.querySelectorAll('.symptom-chip'));
  const scanBeam = document.getElementById('scanBeam');
  const diagScanStatus = document.getElementById('diagScanStatus');
  const diagCodeEl = document.getElementById('diagCode');
  const diagTimeEl = document.getElementById('diagTime');
  const diagTitleEl = document.getElementById('diagTitle');
  const diagSummaryEl = document.getElementById('diagSummary');
  const diagStepsEl = document.getElementById('diagSteps');
  const diagPriceEl = document.getElementById('diagPrice');
  const diagBonusTextEl = document.getElementById('diagBonusText');
  const diagVisualEl = document.getElementById('diagVisual');
  const diagVisualImg = document.getElementById('diagVisualImg');
  const diagVisualCap = document.getElementById('diagVisualCap');
  const diagAddOrderBtn = document.getElementById('diagAddOrderBtn');
  const diagReportPane = document.getElementById('diagReportPane');

  function runScanAnimation() {
    if (!scanBeam || !diagScanStatus) return;
    diagScanStatus.textContent = 'СКАНИРОВАНИЕ УЗЛА...';
    diagScanStatus.classList.add('is-scanning');

    if (hasGSAP()) {
      window.gsap.killTweensOf(scanBeam);
      window.gsap.fromTo(
        scanBeam,
        { xPercent: 0, opacity: 1 },
        {
          xPercent: 860,
          opacity: 0.9,
          duration: 0.52,
          ease: 'power2.inOut',
          onComplete: () => {
            window.gsap.set(scanBeam, { opacity: 0, xPercent: 0 });
            diagScanStatus.textContent = 'ПРОТОКОЛ СФОРМИРОВАН';
            diagScanStatus.classList.remove('is-scanning');
          }
        }
      );
    } else {
      setTimeout(() => {
        diagScanStatus.textContent = 'ПРОТОКОЛ СФОРМИРОВАН';
        diagScanStatus.classList.remove('is-scanning');
      }, 250);
    }
  }

  function selectDiagNode(nodeId, withScan = true) {
    const data = DIAG_NODES[nodeId];
    if (!data) return;
    state.activeNode = nodeId;

    nodeBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.node === nodeId));
    symptomChips.forEach((c) => c.classList.toggle('is-active', c.dataset.symptom === nodeId));

    if (diagCodeEl) diagCodeEl.textContent = data.code;
    if (diagTimeEl) diagTimeEl.textContent = data.time;
    if (diagTitleEl) diagTitleEl.textContent = data.title;
    if (diagSummaryEl) diagSummaryEl.textContent = data.summary;
    if (diagPriceEl) diagPriceEl.textContent = data.price;
    if (diagBonusTextEl) diagBonusTextEl.textContent = data.bonus;

    if (diagStepsEl) {
      diagStepsEl.innerHTML = data.steps.map((step) => `<li>${step}</li>`).join('');
    }

    if (diagVisualEl && diagVisualImg && diagVisualCap) {
      if (data.visual) {
        diagVisualImg.src = data.visual.src;
        diagVisualCap.textContent = data.visual.cap;
        diagVisualEl.hidden = false;
      } else {
        diagVisualEl.hidden = true;
      }
    }

    if (withScan) {
      runScanAnimation();
      if (hasGSAP() && diagReportPane) {
        window.gsap.fromTo(
          diagReportPane.querySelectorAll('.report-title, .report-summary, .report-steps li'),
          { opacity: 0, y: 8 },
          { opacity: 1, y: 0, duration: 0.25, stagger: 0.035, ease: 'power2.out', clearProps: 'transform,opacity' }
        );
      }
    }
  }

  nodeBtns.forEach((btn) => {
    btn.addEventListener('click', () => selectDiagNode(btn.dataset.node, true));
  });

  symptomChips.forEach((chip) => {
    chip.addEventListener('click', () => selectDiagNode(chip.dataset.symptom, true));
  });

  if (diagAddOrderBtn) {
    diagAddOrderBtn.addEventListener('click', () => {
      const data = DIAG_NODES[state.activeNode];
      if (!data) return;
      state.selectedIds.add(data.serviceId);
      renderLedger();
      renderOrderSheet();
      showToast(`Добавлено в заказ-наряд: ${data.title}`);
    });
  }

  // =========================================================================
  // Screen 3: Architectural Price Ledger & Live Order Sheet
  // =========================================================================
  const ledgerListEl = document.getElementById('ledgerList');
  const filterBtns = Array.from(document.querySelectorAll('.filter-btn'));
  const sheetItemsEl = document.getElementById('sheetItems');
  const sheetPromoAlert = document.getElementById('sheetPromoAlert');
  const orderTotalEl = document.getElementById('orderTotal');
  const carInput = document.getElementById('carInput');
  const carChips = Array.from(document.querySelectorAll('.car-chip'));
  const dayPills = Array.from(document.querySelectorAll('.day-pill'));
  const clearOrderBtn = document.getElementById('clearOrderBtn');
  const quickAddRadiatorBtn = document.getElementById('quickAddRadiatorBtn');
  const sendWhatsAppBtn = document.getElementById('sendWhatsAppBtn');
  const sendTelegramBtn = document.getElementById('sendTelegramBtn');

  function hasAnyTOSelected() {
    return SERVICES.some((s) => s.isTO && state.selectedIds.has(s.id));
  }

  function getEffectivePrice(service) {
    if (service.freeWithTO && hasAnyTOSelected()) {
      return 0;
    }
    return service.price;
  }

  function buildOrderMessage() {
    const chosen = SERVICES.filter((s) => state.selectedIds.has(s.id));
    const lines = ['Здравствуйте! Заявка с сайта PROCAR\'S (ул. Средняя, 57):'];
    if (state.carModel.trim()) {
      lines.push(`Автомобиль: ${state.carModel.trim()}`);
    }
    lines.push(`Удобный день: ${state.preferredDay}`);
    if (chosen.length) {
      lines.push('Работы:');
      let sum = 0;
      chosen.forEach((s) => {
        const eff = getEffectivePrice(s);
        sum += eff;
        lines.push(`- ${s.name}: ${eff === 0 ? '0 ₽ (акция при ТО)' : `от ${formatRub(eff)}`}`);
      });
      lines.push(`Ориентир по работам: от ${formatRub(sum)}`);
    } else {
      lines.push('Нужна консультация мастера и запись на диагностику.');
    }
    return lines.join('\n');
  }

  function renderLedger() {
    if (!ledgerListEl) return;
    const toActive = hasAnyTOSelected();
    const visible = state.activeCat === 'all'
      ? SERVICES
      : SERVICES.filter((s) => s.cat === state.activeCat);

    ledgerListEl.innerHTML = visible.map((s) => {
      const checked = state.selectedIds.has(s.id);
      const isFreeNow = Boolean(s.freeWithTO && toActive);
      const priceHtml = isFreeNow
        ? `<span class="ledger-old mono">${formatRub(s.price)}</span><span class="ledger-price mono is-free">0 ₽ (акция)</span>`
        : `<span class="ledger-price mono">от ${formatRub(s.price)}</span>`;

      return `
        <button type="button" class="ledger-row${checked ? ' is-checked' : ''}" data-service="${s.id}" role="listitem" aria-pressed="${checked}">
          <span class="check-box" aria-hidden="true">
            ${checked ? '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M20 6L9 17l-5-5"/></svg>' : ''}
          </span>
          <span class="ledger-info">
            <span class="ledger-name">${s.name}</span>
            <span class="ledger-desc">${s.desc}</span>
          </span>
          <span class="ledger-price-col">${priceHtml}</span>
        </button>
      `;
    }).join('');
  }

  function renderOrderSheet() {
    const chosen = SERVICES.filter((s) => state.selectedIds.has(s.id));
    const toActive = hasAnyTOSelected();
    const chassisFreeApplied = toActive && state.selectedIds.has('diag-chassis');

    if (navOrderCount) {
      navOrderCount.textContent = String(chosen.length);
      navOrderCount.hidden = chosen.length === 0;
    }

    if (sheetItemsEl) {
      if (chosen.length === 0) {
        sheetItemsEl.innerHTML = '<li class="sheet-item-empty">Выберите работы в списке слева — мы сразу покажем ориентир суммы.</li>';
      } else {
        sheetItemsEl.innerHTML = chosen.map((s) => {
          const eff = getEffectivePrice(s);
          const priceLabel = eff === 0 ? '0 ₽ (акция)' : `от ${formatRub(eff)}`;
          return `
            <li class="sheet-item">
              <span>${s.name}</span>
              <strong class="mono">${priceLabel}</strong>
            </li>
          `;
        }).join('');
      }
    }

    if (sheetPromoAlert) {
      sheetPromoAlert.hidden = !chassisFreeApplied;
    }

    const total = chosen.reduce((acc, s) => acc + getEffectivePrice(s), 0);
    if (orderTotalEl) {
      orderTotalEl.textContent = total > 0 ? `от ${formatRub(total)}` : 'по запросу';
    }

    if (sendWhatsAppBtn) {
      const msg = encodeURIComponent(buildOrderMessage());
      sendWhatsAppBtn.href = `https://wa.me/79184401118?text=${msg}`;
    }
  }

  if (ledgerListEl) {
    ledgerListEl.addEventListener('click', (e) => {
      const row = e.target.closest('.ledger-row');
      if (!row) return;
      const id = row.dataset.service;
      if (state.selectedIds.has(id)) {
        state.selectedIds.delete(id);
      } else {
        state.selectedIds.add(id);
      }
      renderLedger();
      renderOrderSheet();
    });
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeCat = btn.dataset.cat;
      filterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      renderLedger();
    });
  });

  if (carInput) {
    carInput.addEventListener('input', () => {
      state.carModel = carInput.value;
      renderOrderSheet();
    });
  }

  carChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      state.carModel = chip.dataset.car || '';
      if (carInput) carInput.value = state.carModel;
      renderOrderSheet();
    });
  });

  dayPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      state.preferredDay = pill.dataset.day || 'Сегодня';
      dayPills.forEach((p) => p.classList.toggle('is-active', p === pill));
      renderOrderSheet();
    });
  });

  if (clearOrderBtn) {
    clearOrderBtn.addEventListener('click', () => {
      state.selectedIds.clear();
      renderLedger();
      renderOrderSheet();
    });
  }

  if (quickAddRadiatorBtn) {
    quickAddRadiatorBtn.addEventListener('click', () => {
      state.selectedIds.add('radiator-wash');
      renderLedger();
      renderOrderSheet();
      showToast('Мойка радиаторов добавлена в заказ-наряд');
    });
  }

  if (sendTelegramBtn) {
    sendTelegramBtn.addEventListener('click', () => {
      const text = buildOrderMessage();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).catch(() => {});
      }
      showToast('Заказ-наряд скопирован — вставьте его в открытый чат Telegram');
    });
  }

  // =========================================================================
  // Screen 4: Interactive Telegram Service Bot Demo
  // =========================================================================
  const tgMessagesEl = document.getElementById('tgMessages');
  const tgKeyboardEl = document.getElementById('tgKeyboard');

  function appendTgMsg(text, role) {
    if (!tgMessagesEl) return;
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');

    const el = document.createElement('div');
    el.className = `tg-msg ${role === 'user' ? 'is-user' : 'is-bot'}`;
    el.textContent = text;
    const timeEl = document.createElement('span');
    timeEl.className = 'tg-time';
    timeEl.textContent = `${hh}:${mm}`;
    el.appendChild(timeEl);
    tgMessagesEl.appendChild(el);
    tgMessagesEl.scrollTop = tgMessagesEl.scrollHeight;

    if (hasGSAP()) {
      window.gsap.fromTo(el, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.22, ease: 'power2.out', clearProps: 'transform,opacity' });
    }
  }

  if (tgKeyboardEl) {
    tgKeyboardEl.addEventListener('click', (e) => {
      const key = e.target.closest('.tg-key');
      if (!key) return;
      const script = BOT_SCRIPTS[key.dataset.bot];
      if (!script) return;
      appendTgMsg(script.user, 'user');
      setTimeout(() => appendTgMsg(script.reply, 'bot'), 220);
    });
  }

  // =========================================================================
  // Global Navigation Triggers & Initial GSAP Entrance Choreography
  // =========================================================================
  navTabs.forEach((tab) => {
    tab.addEventListener('click', () => switchScreen(tab.dataset.tab));
  });

  document.querySelectorAll('[data-go]').forEach((el) => {
    el.addEventListener('click', () => switchScreen(el.dataset.go));
  });

  window.addEventListener('resize', () => {
    const activeTab = document.querySelector('.nav-tab.is-active');
    positionNavIndicator(activeTab, false);
  });

  // Initial Hydrate
  renderLedger();
  renderOrderSheet();
  selectDiagNode('ecu', false);

  const initialTab = document.querySelector('.nav-tab.is-active');
  requestAnimationFrame(() => positionNavIndicator(initialTab, false));

  // Cohesive One-Shot Entrance Choreography via gsap.matchMedia()
  if (typeof window.gsap !== 'undefined') {
    const mm = window.gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const tl = window.gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.from('.js-hero-reveal', {
        y: 18,
        opacity: 0,
        duration: 0.56,
        stagger: 0.075,
        clearProps: 'transform,opacity'
      })
        .from(
          '.js-hero-stage .bay-photo',
          {
            scale: 1.05,
            duration: 0.9,
            ease: 'power2.out',
            clearProps: 'transform'
          },
          0.08
        )
        .from(
          '.lift-pin',
          {
            scale: 0.72,
            opacity: 0,
            duration: 0.42,
            stagger: 0.09,
            ease: 'back.out(1.6)',
            clearProps: 'transform,opacity'
          },
          0.35
        );
    });
  }
})();
