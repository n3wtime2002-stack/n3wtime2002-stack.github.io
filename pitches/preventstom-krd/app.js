/* ==========================================================================
   PREVENT.STOM — Swiss Bio-Medical Preventive Dentistry Interactive Engine
   Vertical Index Rail · 5-Axis Preventive Bio-Radar Canvas · Clinical Dossiers
   Accordion Pricing Plan Estimator · Lubimovo Map · Floating Assistant · GSAP
   ========================================================================== */

(() => {
  'use strict';

  const WA_BASE = 'https://wa.me/79898217700';
  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     1. Toast & Clipboard Helpers
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toastEl.hidden = true; }, 3400);
  }

  function copyQuietly(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
  }

  /* ------------------------------------------------------------------------
     2. Swiss Left Vertical Index Rail Progress & Active Section Sync
     ------------------------------------------------------------------------ */
  const railFill = document.getElementById('railProgressFill');
  const railLinks = Array.from(document.querySelectorAll('#railSteps .rail-step'));
  const railTargets = railLinks.map((a) => document.getElementById(a.dataset.sec)).filter(Boolean);

  function syncRail() {
    const scrollTop = window.scrollY || 0;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const pct = Math.min(100, Math.max(8, (scrollTop / maxScroll) * 100));
    if (railFill) railFill.style.height = `${pct.toFixed(1)}%`;

    const probe = scrollTop + window.innerHeight * 0.36;
    let activeId = railTargets[0] ? railTargets[0].id : 'prevent-hero';
    for (let i = 0; i < railTargets.length; i++) {
      if (railTargets[i].offsetTop <= probe) activeId = railTargets[i].id;
    }
    railLinks.forEach((a) => a.classList.toggle('is-active', a.dataset.sec === activeId));
  }
  window.addEventListener('scroll', syncRail, { passive: true });
  syncRail();

  /* ------------------------------------------------------------------------
     3. BLOCK 2: 5-Axis Preventive Bio-Matrix Radar (<canvas>) + Doctor Match
     ------------------------------------------------------------------------ */
  const SLIDER_LABELS = {
    sEnamel: ['Нет реакции', 'Редко', 'На ледяное', 'Чувствительна', 'Сильная реакция'],
    sGums:   ['Идеально', 'Спокойно', 'Дискомфорт', 'Чувствительны', 'Кровоточивость'],
    sTmj:    ['Без симптомов', 'Редко', 'Напряжение', 'Усталость ВНЧС', 'Щелчки / скрежет'],
    sHygiene:['До 3 мес', '3–6 мес', '6–12 мес', '1–1.5 года', 'Более 1.5 лет'],
    sNutri:  ['В норме', 'Почти норма', 'Давно сдавал', 'Не проверял(а)', 'Есть дефициты']
  };

  const sEnamel = document.getElementById('sEnamel');
  const sGums = document.getElementById('sGums');
  const sTmj = document.getElementById('sTmj');
  const sHygiene = document.getElementById('sHygiene');
  const sNutri = document.getElementById('sNutri');

  const oEnamel = document.getElementById('oEnamel');
  const oGums = document.getElementById('oGums');
  const oTmj = document.getElementById('oTmj');
  const oHygiene = document.getElementById('oHygiene');
  const oNutri = document.getElementById('oNutri');

  const bioRadarCanvas = document.getElementById('bioRadarCanvas');
  const bioScoreNum = document.getElementById('bioScoreNum');
  const bioScoreZone = document.getElementById('bioScoreZone');
  const bioFocusBadge = document.getElementById('bioFocusBadge');
  const bioVerdictTitle = document.getElementById('bioVerdictTitle');
  const bioVerdictDesc = document.getElementById('bioVerdictDesc');
  const bioStepsList = document.getElementById('bioStepsList');
  const bioDocPhoto = document.getElementById('bioDocPhoto');
  const bioDocName = document.getElementById('bioDocName');
  const bioDocRole = document.getElementById('bioDocRole');
  const bioWaBtn = document.getElementById('bioWaBtn');
  const bioTgBtn = document.getElementById('bioTgBtn');

  // Animated values for smooth canvas pentagon interpolation
  let currentAxes = [0.8, 0.6, 0.6, 0.6, 0.4];
  let targetAxes = [0.8, 0.6, 0.6, 0.6, 0.4];
  let bioShareMsg = '';

  function drawBioRadar() {
    if (!bioRadarCanvas) return;
    const ctx = bioRadarCanvas.getContext('2d');
    if (!ctx) return;

    const size = 380;
    const cx = size / 2;
    const cy = size / 2 + 6;
    const maxR = 118;
    const axisLabels = ['Эмаль', 'Дёсны', 'Прикус ВНЧС', 'Гигиена', 'Нутриенты'];

    ctx.clearRect(0, 0, size, size);

    // Draw 4 concentric pentagons (Swiss precision grid)
    for (let ring = 1; ring <= 4; ring++) {
      const r = (maxR / 4) * ring;
      ctx.beginPath();
      for (let i = 0; i < 5; i++) {
        const ang = -Math.PI / 2 + (i * Math.PI * 2) / 5;
        const x = cx + Math.cos(ang) * r;
        const y = cy + Math.sin(ang) * r;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.strokeStyle = ring === 4 ? 'rgba(35, 44, 29, 0.24)' : 'rgba(35, 44, 29, 0.11)';
      ctx.lineWidth = ring === 4 ? 1.4 : 1;
      ctx.stroke();
    }

    // Draw radial axes and crisp labels
    ctx.font = '600 11px "IBM Plex Mono", monospace';
    ctx.fillStyle = '#3B4730';
    for (let i = 0; i < 5; i++) {
      const ang = -Math.PI / 2 + (i * Math.PI * 2) / 5;
      const x = cx + Math.cos(ang) * maxR;
      const y = cy + Math.sin(ang) * maxR;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(x, y);
      ctx.strokeStyle = 'rgba(35, 44, 29, 0.12)';
      ctx.lineWidth = 1;
      ctx.stroke();

      const lx = cx + Math.cos(ang) * (maxR + 28);
      const ly = cy + Math.sin(ang) * (maxR + 24);
      ctx.textAlign = Math.abs(Math.cos(ang)) < 0.2 ? 'center' : Math.cos(ang) > 0 ? 'left' : 'right';
      ctx.textBaseline = 'middle';
      ctx.fillText(axisLabels[i], lx, ly);
    }

    // Draw live health protection polygon
    ctx.beginPath();
    for (let i = 0; i < 5; i++) {
      const ang = -Math.PI / 2 + (i * Math.PI * 2) / 5;
      const val = Math.max(0.18, currentAxes[i]);
      const x = cx + Math.cos(ang) * (maxR * val);
      const y = cy + Math.sin(ang) * (maxR * val);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    const grad = ctx.createRadialGradient(cx, cy, 10, cx, cy, maxR);
    grad.addColorStop(0, 'rgba(110, 135, 95, 0.45)');
    grad.addColorStop(1, 'rgba(168, 84, 53, 0.28)');
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.strokeStyle = '#3B4730';
    ctx.lineWidth = 2.4;
    ctx.stroke();

    // Draw glowing vertex dots
    for (let i = 0; i < 5; i++) {
      const ang = -Math.PI / 2 + (i * Math.PI * 2) / 5;
      const val = Math.max(0.18, currentAxes[i]);
      const x = cx + Math.cos(ang) * (maxR * val);
      const y = cy + Math.sin(ang) * (maxR * val);
      ctx.beginPath();
      ctx.arc(x, y, 5, 0, Math.PI * 2);
      ctx.fillStyle = val < 0.5 ? '#A85435' : '#232C1D';
      ctx.fill();
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 2;
      ctx.stroke();
    }
  }

  let radarRaf = null;
  function animateRadar() {
    let moving = false;
    for (let i = 0; i < 5; i++) {
      const diff = targetAxes[i] - currentAxes[i];
      if (Math.abs(diff) > 0.004) {
        currentAxes[i] += diff * 0.16;
        moving = true;
      } else {
        currentAxes[i] = targetAxes[i];
      }
    }
    drawBioRadar();
    if (moving) {
      radarRaf = requestAnimationFrame(animateRadar);
    } else {
      radarRaf = null;
    }
  }

  function evaluateBioMatrix() {
    const vE = Number(sEnamel ? sEnamel.value : 2);
    const vG = Number(sGums ? sGums.value : 3);
    const vT = Number(sTmj ? sTmj.value : 3);
    const vH = Number(sHygiene ? sHygiene.value : 3);
    const vN = Number(sNutri ? sNutri.value : 4);

    if (oEnamel) oEnamel.textContent = SLIDER_LABELS.sEnamel[vE - 1];
    if (oGums) oGums.textContent = SLIDER_LABELS.sGums[vG - 1];
    if (oTmj) oTmj.textContent = SLIDER_LABELS.sTmj[vT - 1];
    if (oHygiene) oHygiene.textContent = SLIDER_LABELS.sHygiene[vH - 1];
    if (oNutri) oNutri.textContent = SLIDER_LABELS.sNutri[vN - 1];

    // Higher health protection when slider value is lower (1 = 100%, 5 = 20%)
    targetAxes = [vE, vG, vT, vH, vN].map((v) => 1.2 - v * 0.2);
    const score = Math.round((targetAxes.reduce((a, b) => a + b, 0) / 5) * 100);

    if (bioScoreNum) bioScoreNum.textContent = `${score}%`;
    if (bioScoreZone) {
      if (score >= 78) bioScoreZone.textContent = 'Отличная база — достаточно профилактики раз в полгода';
      else if (score >= 54) bioScoreZone.textContent = 'Зона внимания — лучше предупредить сейчас без сложного лечения';
      else bioScoreZone.textContent = 'Высокая нагрузка — нужен комплексный превентивный план';
    }

    // Choose tailored protocol and specialist based on dominant risk factors
    let badge = 'ПРИОРИТЕТ: ПРЕВЕНТИВНАЯ ПРОФИЛАКТИКА';
    let title = 'Бережный чек-ап и реминерализация';
    let desc = 'Отличная отправная точка: мягкая комплексная профгигиена, проверка эмали и персональный план сохранения здоровья зубов на 12 месяцев вперёд.';
    let steps = [
      ['01', 'Первичный осмотр врача и фотопротокол (от 0 ₽ по акции)'],
      ['02', 'Комплексная профгигиена и реминерализация эмали'],
      ['03', 'Подбор домашнего ухода без агрессивных абразивов']
    ];
    let doc = {
      photo: 'assets/doc-ekaterina.jpg',
      name: 'Жукова Екатерина Сергеевна',
      role: 'Ортопед · терапевт · нутрициолог (19 лет)'
    };

    if (vT >= 4 && vT >= vE) {
      badge = 'ПРИОРИТЕТ: ГНАТОЛОГИЯ И ПРИКУС ВНЧС';
      title = 'Диагностика сустава с лицевой дугой';
      desc = 'Напряжение челюсти и щелчки со временем приводят к стираемости эмали и сколам. Проверим биомеханику прикуса и защитим сустав без лишних вмешательств.';
      steps = [
        ['01', 'Осмотр ортопеда-гнатолога и снятие параметров лицевой дугой'],
        ['02', 'Прицельная диагностика на цифровом аппарате PORT-X II'],
        ['03', 'План разгрузки сустава и укрепления эмали (нутри-поддержка)']
      ];
    } else if (vE >= 4 && vG >= 4) {
      badge = 'ПРИОРИТЕТ: ВОССТАНОВЛЕНИЕ И ЗАЩИТА';
      title = 'Диагностика скрытого кариеса и дёсен';
      desc = 'Повышенная чувствительность вместе с реакцией дёсен часто указывает на поддесневой налёт или ранний кариес. Чем раньше посмотреть на PORT-X II — тем бережнее лечение.';
      steps = [
        ['01', 'Цифровой снимок PORT-X II прямо в кресле за 2 секунды'],
        ['02', 'Деликатная санация и лечение с точностью DTE DPEX III'],
        ['03', 'Укрепляющая терапия дёсен + план превентивной поддержки']
      ];
      doc = {
        photo: 'assets/doc-mikhail.jpg',
        name: 'Семыкин Михаил Владимирович',
        role: 'Хирург · имплантолог · ортопед (20+ лет)'
      };
    } else if (vN >= 4 || vH >= 4) {
      badge = 'ПРИОРИТЕТ: ПРЕВЕНЦИЯ + НУТРИЦИОЛОГИЯ';
      title = 'Комплексный превентивный старт';
      desc = 'Дефициты витаминов D3, K2, кальция и магния напрямую ослабляют эмаль и дёсны. Объединим бережную профгигиену и разбор нутриентов, чтобы устранить саму причину проблем.';
      steps = [
        ['01', 'Первичный осмотр + оценка состояния эмали и дёсен'],
        ['02', 'Ультразвуковая профгигиена и реминерализация'],
        ['03', 'Консультация стоматолога-нутрициолога по дефицитам']
      ];
    }

    if (bioFocusBadge) bioFocusBadge.textContent = badge;
    if (bioVerdictTitle) bioVerdictTitle.textContent = title;
    if (bioVerdictDesc) bioVerdictDesc.textContent = desc;
    if (bioStepsList) {
      bioStepsList.innerHTML = steps.map(([n, t]) => `<div><b>${n}</b><span>${t}</span></div>`).join('');
    }
    if (bioDocPhoto) bioDocPhoto.src = doc.photo;
    if (bioDocName) bioDocName.textContent = doc.name;
    if (bioDocRole) bioDocRole.textContent = doc.role;

    bioShareMsg =
      `Здравствуйте! Прошёл(ла) превентивный био-чек на сайте «Превентстом»:\n` +
      `• Индекс защиты: ${score}%\n` +
      `• Рекомендуемый маршрут: ${title}\n` +
      `• Врач: ${doc.name}\n` +
      `Подскажите ближайшие свободные окна на первичный приём (мкр. Любимово, 2)?`;

    if (bioWaBtn) bioWaBtn.href = `${WA_BASE}?text=${encodeURIComponent(bioShareMsg)}`;

    if (prefersReduced) {
      currentAxes = targetAxes.slice();
      drawBioRadar();
    } else if (!radarRaf) {
      radarRaf = requestAnimationFrame(animateRadar);
    }
  }

  [sEnamel, sGums, sTmj, sHygiene, sNutri].forEach((el) => {
    if (el) el.addEventListener('input', evaluateBioMatrix);
  });

  if (bioTgBtn) {
    bioTgBtn.addEventListener('click', () => {
      copyQuietly(bioShareMsg);
      showToast('Результат био-чека скопирован — вставьте его в чат @preventstom');
    });
  }

  evaluateBioMatrix();

  /* ------------------------------------------------------------------------
     4. BLOCK 3: Deep Moss Clinical Dossiers (4 Real Equipment Protocols)
     ------------------------------------------------------------------------ */
  const DOSSIERS = {
    facebow: {
      img: 'assets/doc-facebow.jpg',
      badge: 'ПРОТОКОЛ 01 / ГНАТОЛОГИЯ',
      code: 'BIOMECHANICS · ARTICULATOR CALIBRATION',
      title: 'Лицевая дуга и точная диагностика прикуса',
      lead: 'Перед установкой коронок, виниров или комплексной реабилитацией мы снимаем индивидуальные параметры положения челюстей лицевой дугой — чтобы новые реставрации не перегружали сустав ВНЧС и ощущались как родные зубы.',
      specs: [
        ['ЗАЩИТА СУСТАВА ВНЧС', 'Исключает щелчки, сколы керамики и головные боли от завышения прикуса'],
        ['ИНДИВИДУАЛЬНАЯ ОСЬ', 'Точный перенос анатомии в артикулятор для идеального смыкания'],
        ['СРОК СЛУЖБЫ', 'Увеличивает ресурс коронок и виниров до 15–20+ лет'],
        ['КОМФОРТ', 'Безболезненная 5-минутная настройка прямо в кресле']
      ],
      wa: 'Здравствуйте! Интересует диагностика прикуса с лицевой дугой и консультация ортопеда в Превентстом.'
    },
    portx: {
      img: 'assets/xray-portx.jpg',
      badge: 'ПРОТОКОЛ 02 / ЦИФРОВОЙ РЕНТГЕН',
      code: 'PORT-X II · LOW-DOSE CHAIRSIDE IMAGING',
      title: 'Портативный рентген PORT-X II прямо в кресле',
      lead: 'Вам не нужно вставать из кресла и идти в отдельный рентген-кабинет. Компактный цифровой аппарат PORT-X II делает чёткий прицельный снимок за 2 секунды со сверхнизкой лучевой нагрузкой.',
      specs: [
        ['МИНИМАЛЬНАЯ ДОЗА', 'Безопасен для контрольных снимков на этапах лечения каналов'],
        ['СРАЗУ НА ЭКРАНЕ', 'Врач показывает снимок на мониторе и наглядно объясняет каждый зуб'],
        ['СКРЫТЫЙ КАРИЕС', 'Выявляет очаги между зубами до появления боли'],
        ['ЭКОНОМИЯ ВРЕМЕНИ', 'Диагностика и контроль качества за 1 визит']
      ],
      wa: 'Здравствуйте! Хочу записаться на диагностику и цифровой снимок в Превентстом (Любимово, 2).'
    },
    apex: {
      img: 'assets/endo-apex.jpg',
      badge: 'ПРОТОКОЛ 03 / ЭНДОДОНТИЯ',
      code: 'DTE DPEX III · PRECISION ROOT CANAL',
      title: 'Цифровой апекслокатор DTE DPEX III',
      lead: 'Сохраняем живые и сложные зубы, которые в других местах предлагают удалить. Электронный апекслокатор с высокой точностью определяет верхушку корневого канала до десятых долей миллиметра.',
      specs: [
        ['ТОЧНОСТЬ ДО 0.1 ММ', 'Исключает недопломбировку и повторное воспаление'],
        ['БЕРЕЖНОЕ ЛЕЧЕНИЕ', 'Сохраняем максимум собственных здоровых тканей зуба'],
        ['БЕЗ БОЛИ', 'Современная компьютерная и местная анестезия без дискомфорта'],
        ['ПРОЗРАЧНЫЙ КОНТРОЛЬ', 'Обязательная проверка герметичности канала']
      ],
      wa: 'Здравствуйте! Хочу записаться на бережное лечение зуба / каналов в клинику Превентстом.'
    },
    nutri: {
      img: 'assets/doc-ekaterina.jpg',
      badge: 'ПРОТОКОЛ 04 / ПРЕВЕНТИВНАЯ МЕДИЦИНА',
      code: 'INTEGRATIVE NUTRITION · ANTI-STRESS CARE',
      title: 'Интегративная нутрициология и приём без страха',
      lead: 'Здоровье эмали и дёсен напрямую зависит от уровня витамина D3, кальция, магния и микробиома. В «Превентстом» врач-нутрициолог помогает устранить дефициты изнутри, а спокойная аромаподдержка убирает тревогу перед креслом.',
      specs: [
        ['ЛЕЧИМ ПРИЧИНУ', 'Останавливаем рецидивы кариеса и воспаления дёсен изнутри'],
        ['СЕМЕЙНЫЙ ФОРМАТ', 'Спокойная, светлая клиника — приходят взрослые и дети'],
        ['АРОМАПОДДЕРЖКА', 'Натуральные эфирные масла вместо резкого больничного запаха'],
        ['ЧЕСТНЫЙ ПЛАН', 'Никакого навязывания лишних процедур — только необходимое']
      ],
      wa: 'Здравствуйте! Интересует превентивный приём и консультация стоматолога-нутрициолога в Превентстом.'
    }
  };

  const dsImg = document.getElementById('dsImg');
  const dsBadge = document.getElementById('dsBadge');
  const dsCode = document.getElementById('dsCode');
  const dsTitle = document.getElementById('dsTitle');
  const dsLead = document.getElementById('dsLead');
  const dsSpecs = document.getElementById('dsSpecs');
  const dsWaBtn = document.getElementById('dsWaBtn');
  const dossierStage = document.getElementById('dossierStage');

  function showDossier(key, animate) {
    const d = DOSSIERS[key];
    if (!d) return;

    document.querySelectorAll('#dossierTabs .d-tab').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.doc === key);
    });

    if (dsImg) { dsImg.src = d.img; dsImg.alt = d.title; }
    if (dsBadge) dsBadge.textContent = d.badge;
    if (dsCode) dsCode.textContent = d.code;
    if (dsTitle) dsTitle.textContent = d.title;
    if (dsLead) dsLead.textContent = d.lead;
    if (dsSpecs) {
      dsSpecs.innerHTML = d.specs.map(([k, v]) => `<li><strong>${k}</strong>${v}</li>`).join('');
    }
    if (dsWaBtn) dsWaBtn.href = `${WA_BASE}?text=${encodeURIComponent(d.wa)}`;

    if (animate && dossierStage && window.gsap && !prefersReduced) {
      window.gsap.fromTo(dossierStage, { opacity: 0.72, y: 10 }, { opacity: 1, y: 0, duration: 0.42, ease: 'power2.out' });
    }
  }

  document.querySelectorAll('#dossierTabs .d-tab').forEach((btn) => {
    btn.addEventListener('click', () => showDossier(btn.dataset.doc, true));
  });
  showDossier('facebow', false);

  /* ------------------------------------------------------------------------
     5. BLOCK 4: Swiss Clinical Accordion Pricing Ledger + Plan Slip Estimator
     ------------------------------------------------------------------------ */
  const PRICING_FOLDERS = [
    {
      num: '01',
      name: 'Диагностика и превентивный чек-ап',
      open: true,
      items: [
        { id: 'consult', title: 'Первичная консультация и осмотр врача', note: 'По акции клиники · составление понятного плана', price: 0, label: 'от 0 ₽' },
        { id: 'portx_shot', title: 'Прицельный цифровой снимок PORT-X II', note: 'Прямо в кресле за 2 секунды', price: 600, label: 'от 600 ₽' },
        { id: 'nutri_plan', title: 'Превентивный разбор с врачом-нутрициологом', note: 'Оценка дефицитов, влияющих на эмаль и дёсны', price: 2500, label: 'от 2 500 ₽' }
      ]
    },
    {
      num: '02',
      name: 'Профессиональная гигиена и профилактика',
      open: true,
      items: [
        { id: 'hygiene_base', title: 'Ультразвуковая чистка полости рта', note: 'Бережное удаление налёта и зубного камня', price: 3000, label: 'от 3 000 ₽' },
        { id: 'hygiene_full', title: 'Комплексная профгигиена + реминерализация', note: 'Полная защита эмали и профилактика кариеса', price: 6000, label: 'от 6 000 ₽' }
      ]
    },
    {
      num: '03',
      name: 'Бережная терапия и восстановление зубов',
      open: false,
      items: [
        { id: 'caries', title: 'Лечение кариеса (в зависимости от сложности)', note: 'Сохранение живых тканей под бережной анестезией', price: 3500, label: 'от 1 700 – 3 500 ₽' },
        { id: 'filling', title: 'Эстетическая фотополимерная реставрация (пломба)', note: 'Точный подбор оттенка и анатомии бугров', price: 5000, label: 'от 5 000 ₽' },
        { id: 'pulpitis', title: 'Лечение пульпита / периодонтита (DTE DPEX III)', note: 'Высокоточная эндодонтия и герметизация каналов', price: 10500, label: 'от 10 500 ₽' }
      ]
    },
    {
      num: '04',
      name: 'Ортопедия, безметалловые коронки и виниры',
      open: false,
      items: [
        { id: 'mk_crown', title: 'Металлокерамическая коронка', note: 'Прочное и надёжное восстановление жевательных зубов', price: 16000, label: 'от 16 000 ₽' },
        { id: 'zirc_crown', title: 'Безметалловая коронка из диоксида циркония', note: 'Идеальная эстетика, биосовместимость и прочность', price: 18000, label: 'от 18 000 ₽' },
        { id: 'veneer', title: 'Цельнокерамический винир (с учётом прикуса)', note: 'Естественная полупрозрачность и калибровка лицевой дугой', price: 25000, label: 'от 25 000 ₽' }
      ]
    },
    {
      num: '05',
      name: 'Бережная хирургия, имплантация и ортодонтия',
      open: false,
      items: [
        { id: 'extract', title: 'Атравматичное удаление зуба без боли', note: 'Аккуратная работа хирурга и быстрое заживление', price: 3500, label: 'от 3 500 ₽' },
        { id: 'implant_plan', title: 'Консультация по имплантации (Семыкин М.В.)', note: 'Стаж 20+ лет · расчёт оптимальной системы импланта', price: 0, label: 'по плану' },
        { id: 'ortho_plan', title: 'Исправление прикуса: брекеты или элайнеры', note: 'Индивидуальный расчёт сроков и этапов', price: 0, label: 'по плану' }
      ]
    }
  ];

  const ALL_ITEMS = {};
  PRICING_FOLDERS.forEach((f) => f.items.forEach((it) => { ALL_ITEMS[it.id] = it; }));

  const accordionEl = document.getElementById('accordionFolders');
  const psItemsEl = document.getElementById('psItems');
  const psTotalEl = document.getElementById('psTotal');
  const psWaBtn = document.getElementById('psWaBtn');
  const psTgBtn = document.getElementById('psTgBtn');

  const selectedIds = new Set(['consult', 'hygiene_full']);
  let planShareMsg = '';

  function formatRub(n) {
    return `${n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} ₽`;
  }

  function syncPlanSlip() {
    const picked = Array.from(selectedIds).map((id) => ALL_ITEMS[id]).filter(Boolean);
    const total = picked.reduce((acc, it) => acc + it.price, 0);

    if (psItemsEl) {
      if (!picked.length) {
        psItemsEl.innerHTML = '<p class="ps-empty">Отметьте галочкой любые процедуры в списке слева — здесь появится понятный расчёт.</p>';
      } else {
        psItemsEl.innerHTML = picked
          .map((it) => `<div class="ps-line"><span>${it.title}</span><b>${it.label}</b></div>`)
          .join('');
      }
    }
    if (psTotalEl) psTotalEl.textContent = formatRub(total);

    const lines = picked.length
      ? picked.map((it) => `• ${it.title} (${it.label})`).join('\n')
      : '• Первичная консультация и составление плана';

    planShareMsg =
      `Здравствуйте! Собрал(а) предварительный план на сайте «Превентстом»:\n${lines}\n` +
      `Ориентир по сайту: от ${formatRub(total)}.\nПодскажите, пожалуйста, свободное время для записи (мкр. Любимово, 2)?`;

    if (psWaBtn) psWaBtn.href = `${WA_BASE}?text=${encodeURIComponent(planShareMsg)}`;
  }

  if (accordionEl) {
    accordionEl.innerHTML = PRICING_FOLDERS.map((f, idx) => `
      <div class="acc-folder ${f.open ? 'is-open' : ''}" data-folder="${idx}">
        <button type="button" class="acc-trigger" aria-expanded="${f.open ? 'true' : 'false'}">
          <span class="acc-left"><span class="acc-num">${f.num}</span><strong>${f.name}</strong></span>
          <span class="acc-plus">+</span>
        </button>
        <div class="acc-body">
          ${f.items.map((it) => `
            <label class="price-item">
              <span class="pi-check">
                <input type="checkbox" data-item-id="${it.id}" ${selectedIds.has(it.id) ? 'checked' : ''}>
                <span><strong>${it.title}</strong><small>${it.note}</small></span>
              </span>
              <span class="pi-val">${it.label}</span>
            </label>
          `).join('')}
        </div>
      </div>
    `).join('');

    accordionEl.querySelectorAll('.acc-trigger').forEach((btn) => {
      btn.addEventListener('click', () => {
        const folder = btn.closest('.acc-folder');
        if (!folder) return;
        const isOpen = folder.classList.toggle('is-open');
        btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      });
    });

    accordionEl.querySelectorAll('input[data-item-id]').forEach((cb) => {
      cb.addEventListener('change', () => {
        const id = cb.dataset.itemId;
        if (cb.checked) selectedIds.add(id);
        else selectedIds.delete(id);
        syncPlanSlip();
      });
    });
  }

  if (psTgBtn) {
    psTgBtn.addEventListener('click', () => {
      copyQuietly(planShareMsg);
      showToast('План скопирован — просто вставьте его в @preventstom');
    });
  }

  syncPlanSlip();

  /* ------------------------------------------------------------------------
     6. On-Demand Yandex Map (мкр. Любимово, 2)
     ------------------------------------------------------------------------ */
  const openMapBtn = document.getElementById('openMapBtn');
  const lcMapWrap = document.getElementById('lcMapWrap');
  const lubimovoMapFrame = document.getElementById('lubimovoMapFrame');

  if (openMapBtn && lcMapWrap && lubimovoMapFrame) {
    openMapBtn.addEventListener('click', () => {
      const willOpen = lcMapWrap.hidden;
      if (willOpen && !lubimovoMapFrame.src && lubimovoMapFrame.dataset.src) {
        lubimovoMapFrame.src = lubimovoMapFrame.dataset.src;
      }
      lcMapWrap.hidden = !willOpen;
      openMapBtn.textContent = willOpen ? 'Скрыть Яндекс Карту' : 'Открыть Яндекс Карту';
    });
  }

  /* ------------------------------------------------------------------------
     7. Floating Scandinavian Assistant Bot Demo (@preventstom)
     ------------------------------------------------------------------------ */
  const assistFab = document.getElementById('assistFab');
  const assistPanel = document.getElementById('assistPanel');
  const assistClose = document.getElementById('assistClose');
  const assistFeed = document.getElementById('assistFeed');
  const assistKeys = document.getElementById('assistKeys');

  function toggleAssist(force) {
    if (!assistPanel) return;
    const nextHidden = typeof force === 'boolean' ? !force : !assistPanel.hidden;
    assistPanel.hidden = nextHidden;
  }

  if (assistFab) assistFab.addEventListener('click', () => toggleAssist());
  if (assistClose) assistClose.addEventListener('click', () => toggleAssist(false));

  const BOT_SCRIPTS = {
    consult: {
      q: 'Бесплатный первичный осмотр',
      a: '🌿 Первичный осмотр и составление прозрачного плана лечения сейчас доступны от 0 ₽ по акции.\nБлижайшие свободные окна в мкр. Любимово, 2: завтра 11:30, 15:00 и 18:30.\nНаписать в WhatsApp +7 (989) 821-77-00, чтобы закрепить время?'
    },
    hygiene: {
      q: 'Профгигиена и реминерализация',
      a: '✨ Ультразвуковая чистка — от 3 000 ₽, полный превентивный комплекс с реминерализацией эмали — от 6 000 ₽.\nЗанимает 45–60 минут, без боли и с подбором домашнего ухода.'
    },
    ekaterina: {
      q: 'К Жуковой Е.С. (нутрициолог)',
      a: '👩‍⚕️ Жукова Екатерина Сергеевна (стаж 19 лет) — ортопед, терапевт и интегративный нутрициолог.\nПроводит диагностику прикуса с лицевой дугой и подбирает превентивную поддержку эмали и дёсен. Записать на ближайший приём?'
    },
    mikhail: {
      q: 'К Семыкину М.В. (имплантация)',
      a: '🩺 Семыкин Михаил Владимирович (стаж 20+ лет) — ведущий хирург-имплантолог и ортопед.\nПроводит атравматичное удаление без боли и имплантацию с прогнозируемым результатом. Оставить заявку в @preventstom или WhatsApp?'
    }
  };

  function nowStr() {
    const d = new Date();
    return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  }

  let botBusy = false;
  if (assistKeys && assistFeed) {
    assistKeys.querySelectorAll('.ap-key').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (botBusy) return;
        const sc = BOT_SCRIPTS[btn.dataset.cmd];
        if (!sc) return;
        botBusy = true;

        const u = document.createElement('div');
        u.className = 'ap-msg is-user';
        u.innerHTML = `${sc.q}<em>${nowStr()}</em>`;
        assistFeed.appendChild(u);
        assistFeed.scrollTop = assistFeed.scrollHeight;

        setTimeout(() => {
          const b = document.createElement('div');
          b.className = 'ap-msg is-bot';
          b.innerHTML = `${sc.a.replace(/\n/g, '<br>')}<em>${nowStr()}</em>`;
          assistFeed.appendChild(b);
          assistFeed.scrollTop = assistFeed.scrollHeight;
          botBusy = false;
        }, 480);
      });
    });
  }

  /* ------------------------------------------------------------------------
     8. GSAP 3.12 + ScrollTrigger Crisp Swiss Motion
     ------------------------------------------------------------------------ */
  function initMotion() {
    if (prefersReduced || !window.gsap) return;
    const gsap = window.gsap;
    if (window.ScrollTrigger) gsap.registerPlugin(window.ScrollTrigger);

    gsap.from('.js-in', {
      y: 22,
      opacity: 0,
      duration: 0.78,
      stagger: 0.08,
      ease: 'power3.out',
      clearProps: 'transform,opacity'
    });

    if (window.ScrollTrigger) {
      document.querySelectorAll('.js-reveal').forEach((el) => {
        gsap.from(el, {
          y: 28,
          opacity: 0,
          duration: 0.78,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: el, start: 'top 86%', once: true }
        });
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initMotion);
  } else {
    initMotion();
  }
})();
