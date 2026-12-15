/* ==========================================================================
   DUBAI DENT — Interactive Smile Atelier, VITA Shade Engine, 4-Room Tour,
   Doctor Pre-Fill, Smile Plan Builder, Telegram Care Bot & GSAP ScrollTrigger
   ========================================================================== */

(function () {
  'use strict';

  const SHADES = {
    A3: { label: 'A3 · Натуральный тёплый', top: '#FAF1DD', mid: '#F0DFBF', bot: '#D9C096' },
    A2: { label: 'A2 · Классический натуральный', top: '#FDF7EA', mid: '#F5E9D3', bot: '#E2CFB0' },
    A1: { label: 'A1 · Жемчужный светлый', top: '#FFFDF8', mid: '#FAF3E6', bot: '#EAE0CC' },
    BL3: { label: 'BL3 · Голливудский естественный', top: '#FFFFFF', mid: '#FBF7EE', bot: '#EDE2CF' },
    BL1: { label: 'BL1 · Дубайский ультра-белый', top: '#FFFFFF', mid: '#F7FAFF', bot: '#E4EEFA' }
  };

  const ZONES = {
    veneers: {
      archTitle: 'Зона улыбки · Виниры E-Max',
      archSub: 'Идеальная форма и естественная прозрачность эмали',
      tag: 'ЭСТЕТИКА И ОРТОПЕДИЯ',
      duration: '1–2 визита',
      title: 'Керамические виниры E-Max и коронки из циркония',
      desc: 'Восстанавливаем естественную прозрачность эмали и идеальную геометрию улыбки. Точная подгонка, гарантия на работу и бесплатная коррекция всех нюансов.',
      points: [
        'Подбор естественного оттенка по шкале VITA без эффекта «фаянса»',
        'Точное моделирование будущей улыбки до начала обточки',
        'Гарантия клиники: все нюансы и коррекции решаем бесплатно'
      ],
      doctor: 'Исмаилов Фархад Закирович / Музюкин Юрий Сергеевич',
      price: 'от 22 000 ₽',
      planId: 'veneers-emax'
    },
    molar: {
      archTitle: 'Жевательные зубы · Спасение каналов',
      archSub: 'Лечение кариеса, пульпита и сложных каналов без боли',
      tag: 'ТЕРАПИЯ И ЭНДОДОНТИЯ',
      duration: '45–60 мин',
      title: 'Лечение кариеса и спасение безнадёжных зубов',
      desc: 'Бережно лечим глубокий кариес, пульпит и перелечиваем сложные каналы. В реальных отзывах клиники — спасение зуба ребёнка с извлечением сломанного инструмента из канала после другой клиники.',
      points: [
        'Комфортная анестезия: пациенты не чувствуют даже момента укола',
        'Точная реставрация жевательных бугров под прикус пациента',
        'Портативный рентген-контроль прямо в кресле за 5 секунд'
      ],
      doctor: 'Исмаилов Фархад Закирович / Ярослава Сергеевна',
      price: 'от 4 500 ₽',
      planId: 'caries-treat'
    },
    implant: {
      archTitle: 'Восстановление зуба · Имплант Dentium',
      archSub: 'Надёжный имплантат + безметалловая циркониевая коронка',
      tag: 'ИМПЛАНТОЛОГИЯ ПОД КЛЮЧ',
      duration: 'Индивидуальный план',
      title: 'Имплантация Dentium и протезирование под ключ',
      desc: 'Восстанавливаем один зуб или весь зубной ряд с высокой приживаемостью. Подбираем проверенные системы Dentium и прочные коронки из диоксида циркония.',
      points: [
        'Детальная диагностика и бесплатная первичная консультация имплантолога',
        'Фиксированная смета «под ключ» без скрытых доплат по ходу лечения',
        'Гарантия и внимательное сопровождение до полной адаптации'
      ],
      doctor: 'Музюкин Юрий Сергеевич',
      price: 'от 35 000 ₽',
      planId: 'implant-dentium'
    },
    wisdom: {
      archTitle: 'Зубы мудрости · Безболезненное удаление',
      archSub: 'Атравматичная хирургия за 10–15 минут без отёков',
      tag: 'ХИРУРГИЯ БЕЗ СТРАХА',
      duration: '15–30 мин',
      title: 'Атравматичное удаление зубов мудрости («восьмёрок»)',
      desc: 'Удаление любой сложности у хирурга со стажем 20+ лет. Пациенты пишут, что думали врач только осматривает зуб после анестезии, а зуб уже был аккуратно удалён.',
      points: [
        'Бережная анестезия и быстрая работа без травмирования соседних тканей',
        'Понятная памятка восстановления и контроль самочувствия после приёма',
        'Минимум дискомфорта даже при сложных ретинированных «восьмёрках»'
      ],
      doctor: 'Исмаилов Фархад Закирович',
      price: 'от 5 500 ₽',
      planId: 'wisdom-remove'
    },
    hygiene: {
      archTitle: 'Профгигиена · Бережно без укола',
      archSub: 'Снятие налёта, полировка + профессиональная щётка в подарок',
      tag: 'ПРОФИЛАКТИКА И СИЯНИЕ',
      duration: '40–50 мин',
      title: 'Бережная профессиональная гигиена полости рта',
      desc: 'Мягкое удаление зубного камня и пигментированного налёта: по отзывам пациентов, чистка проходит настолько деликатно, что впервые за 15 лет не требуется обезболивание.',
      points: [
        'Осветление эмали на 1–2 тона за счёт бережного снятия налёта',
        'Индивидуальный разбор домашнего ухода с гигиенистом',
        'Приятный бонус клиники — профессиональная зубная щётка в подарок'
      ],
      doctor: 'Ярослава Сергеевна',
      price: 'от 4 500 ₽',
      planId: 'hygiene-pro'
    },
    kids: {
      archTitle: 'Детский приём · Лечение без слёз',
      archSub: 'Адаптация после страха, мультфильмы и чуткий доктор',
      tag: 'ДЕТСКАЯ СТОМАТОЛОГИЯ',
      duration: '30–45 мин',
      title: 'Детское лечение кариеса и пульпита без страха',
      desc: 'Чуткий подход, которому доверяют мамы ГМР: даже дети, которые раньше боялись зайти в кабинет после негативного опыта, спокойно лечат пульпит и с радостью возвращаются на осмотр.',
      points: [
        'Мягкое знакомство с врачом в игровой форме без давления и спешки',
        'Любимые мультфильмы на экране прямо перед глазами ребёнка',
        'Бережное лечение молочных и постоянных зубов по адекватным ценам'
      ],
      doctor: 'Ярослава Сергеевна',
      price: 'от 3 900 ₽',
      planId: 'kids-care'
    }
  };

  const ROOMS = {
    cab1: {
      num: '01 / 04',
      img: 'assets/cabinet-main.jpg',
      chip: 'Установка Mercury · Портативный рентген · ТВ',
      title: 'Основной терапевтический и хирургический кабинет',
      desc: 'Новые бесшумные установки Mercury с анатомическим креслом, портативный прицельный рентген прямо у кресла (не нужно ходить по коридорам) и большой экран, чтобы снять напряжение во время приёма.',
      h1: ['Без боли', 'Современная компьютерная и аппликационная анестезия'],
      h2: ['Стерильность 100%', 'Инструменты вскрываются в крафт-пакетах при пациенте']
    },
    sterile: {
      num: '02 / 04',
      img: 'assets/sterile.jpg',
      chip: 'ЦСО · Автоклав Woson класс B · Мраморная зона',
      title: 'Собственная стерилизационная комната (класс B)',
      desc: 'Безопасность пациента — наш главный стандарт. Каждый инструмент проходит многоступенчатую ультразвуковую очистку, герметичную запайку и вакуумное автоклавирование класса B на оборудовании Woson.',
      h1: ['Автоклав Woson B', 'Вакуумная стерилизация внутренних полостей наконечников'],
      h2: ['Крафт-контроль', 'Индикатор стерильности на каждом индивидуальном пакете']
    },
    lounge: {
      num: '03 / 04',
      img: 'assets/lounge.jpg',
      chip: 'Лаунж-зона · Заботливый администратор · Чай и кофе',
      title: 'Уютная зона ожидания без «больничного» запаха',
      desc: 'Спокойная атмосфера с мягким бархатным диваном, аромадиффузором и внимательным администратором. Вы заходите в клинику, как в бутик, а не в шумную поликлинику — и сразу расслабляетесь.',
      h1: ['Приём точно по времени', 'Никаких очередей в коридоре — ценим ваше расписание'],
      h2: ['Семейный комфорт', 'Удобно приходить с детьми, парковка прямо у входа']
    },
    cab2: {
      num: '04 / 04',
      img: 'assets/cabinet-2.jpg',
      chip: 'Кабинет №2 · Ортопедия, протезирование и детский приём',
      title: 'Просторный кабинет ортопедии и семейного приёма',
      desc: 'Светлый изолированный кабинет с мягкой эргономичной установкой, ТВ-экраном для мультфильмов на детском приёме и полным набором для точного снятия слепков, коронок и виниров.',
      h1: ['Детский комфорт', 'Ребёнок смотрит любимые мультфильмы, пока доктор работает'],
      h2: ['Гарантия качества', 'Официальная гарантия и бесплатная коррекция всех нюансов']
    }
  };

  const PLAN_ITEMS = [
    { id: 'consult-free', aud: 'both', name: 'Первичная консультация и план лечения', desc: 'Осмотр, диагностика, разбор вариантов и точная смета', price: 0 },
    { id: 'hygiene-pro', aud: 'adult', name: 'Профессиональная гигиена + щётка в подарок', desc: 'Бережное снятие камня и налёта без боли и обезболивания', price: 4500 },
    { id: 'caries-treat', aud: 'adult', name: 'Лечение кариеса без боли', desc: 'Комфортная анестезия и эстетическая пломба в цвет эмали', price: 4500 },
    { id: 'endo-save', aud: 'adult', name: 'Сложное лечение каналов / спасение зуба', desc: 'Перелечивание, извлечение инородных тел и сохранение корня', price: 8500 },
    { id: 'wisdom-remove', aud: 'adult', name: 'Атравматичное удаление зуба мудрости', desc: 'Хирург со стажем 20+ лет — быстро и незаметно для пациента', price: 5500 },
    { id: 'implant-dentium', aud: 'adult', name: 'Имплантация под ключ (Dentium)', desc: 'Надёжный имплантат с полным сопровождением ортопеда', price: 35000 },
    { id: 'veneers-emax', aud: 'adult', name: 'Циркониевая коронка / винир E-Max', desc: 'Естественная эстетика по шкале VITA и официальная гарантия', price: 22000 },
    { id: 'kids-care', aud: 'kids', name: 'Детское лечение кариеса / пульпита', desc: 'Бережная адаптация без слёз и мультфильмы у Ярославы Сергеевны', price: 3900 },
    { id: 'kids-hygiene', aud: 'kids', name: 'Детская бережная профгигиена', desc: 'Мягкая чистка молочных зубов и обучение правильной чистке', price: 2900 }
  ];

  const BOT_SCRIPTS = {
    consult: {
      user: 'Бесплатная консультация 0 ₽',
      reply: 'С радостью запишем вас на бесплатный первичный осмотр в DUBAI DENT (ул. Валерия Гассия, 4/7к3).\n\nБлижайшие свободные окна:\n• Завтра — 10:30, 15:00, 18:30\n• Послезавтра — 09:30, 13:00\n\nНапишите удобное время — сразу закрепим кабинет за вами.'
    },
    farhad: {
      user: 'Запись к Фархаду Закировичу',
      reply: 'Исмаилов Фархад Закирович (стаж 20+ лет) принимает по лечению сложных каналов, безболезненному удалению зубов мудрости и протезированию.\n\nПодсказать ближайшее окно на этой неделе?'
    },
    kids: {
      user: 'Детский приём без страха',
      reply: 'Ярослава Сергеевна мягко адаптирует ребёнка в игровой форме — с мультфильмами на экране и без спешки.\n\nНапишите возраст ребёнка и что беспокоит, чтобы мы выделили комфортный запас времени.'
    },
    hygiene: {
      user: 'Напомнить о гигиене через 6 мес',
      reply: 'Напоминание включено.\n\nЧерез 6 месяцев я бережно напомню о профилактической чистке (и напомню забрать новую профессиональную щётку в подарок на приёме).'
    }
  };

  const state = {
    activeZone: 'veneers',
    activeShade: 'BL3',
    activeRoom: 'cab1',
    activeAud: 'all',
    selectedIds: new Set(['consult-free', 'hygiene-pro']),
    doctor: 'любой свободный специалист',
    patientName: '',
    preferredTime: 'Утро (09:00–13:00)',
    mapLoaded: false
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
      window.gsap.fromTo(toastEl, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.24, ease: 'power2.out' });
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

  // =========================================================================
  // 1. Header Scroll State & Left Diamond Rail Sync
  // =========================================================================
  const headerEl = document.getElementById('boutiqueHeader');
  const dDots = Array.from(document.querySelectorAll('.d-dot'));
  const secList = ['atelier', 'smile-lab', 'rooms', 'doctors', 'plan', 'reviews-hub']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  function onScroll() {
    const y = window.scrollY || window.pageYOffset;
    if (headerEl) headerEl.classList.toggle('is-scrolled', y > 36);
    let current = 'atelier';
    for (const s of secList) {
      if (s.getBoundingClientRect().top <= window.innerHeight * 0.44) current = s.id;
    }
    dDots.forEach((d) => d.classList.toggle('is-active', d.dataset.sec === current));
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // =========================================================================
  // 2. Floating Champagne Gold Dust Motes Canvas on Hero
  // =========================================================================
  (function initGoldDust() {
    const canvas = document.getElementById('goldDustCanvas');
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

    const motes = Array.from({ length: 34 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 2.4 + 0.8,
      vx: (Math.random() - 0.5) * 0.35,
      vy: -(Math.random() * 0.32 + 0.08),
      a: Math.random() * 0.42 + 0.14
    }));

    function draw() {
      ctx.clearRect(0, 0, w, h);
      for (const m of motes) {
        m.x += m.vx;
        m.y += m.vy;
        if (m.y < -12) { m.y = h + 12; m.x = Math.random() * w; }
        if (m.x < -12) m.x = w + 12;
        if (m.x > w + 12) m.x = -12;

        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(201, 151, 59, ${m.a})`;
        ctx.fill();
      }
      requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  })();

  // Magnetic Capsule Buttons
  if (!prefersReduced) {
    document.querySelectorAll('[data-magnetic]').forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const r = btn.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) * 0.14;
        const dy = (e.clientY - (r.top + r.height / 2)) * 0.14;
        btn.style.transform = `translate(${dx}px, ${dy}px)`;
      });
      btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
    });
  }

  // =========================================================================
  // 3. Interactive 16-Tooth Anatomical Arch & Real-Time VITA Shade Switcher
  // =========================================================================
  const toothZones = Array.from(document.querySelectorAll('.tooth-zone'));
  const zonePills = Array.from(document.querySelectorAll('.z-pill'));
  const vitaSwatches = Array.from(document.querySelectorAll('.v-swatch'));
  const goldScanWave = document.getElementById('goldScanWave');

  function runGoldWave() {
    if (!hasGSAP() || !goldScanWave) return;
    window.gsap.killTweensOf(goldScanWave);
    window.gsap.fromTo(goldScanWave, { xPercent: 0, opacity: 1 }, {
      xPercent: 620,
      duration: 0.62,
      ease: 'power2.inOut',
      onComplete: () => window.gsap.set(goldScanWave, { opacity: 0, xPercent: 0 })
    });
  }

  function selectZone(zoneId, withWave = true) {
    const z = ZONES[zoneId];
    if (!z) return;
    state.activeZone = zoneId;

    toothZones.forEach((el) => el.classList.toggle('is-active', el.dataset.zone === zoneId));
    zonePills.forEach((el) => el.classList.toggle('is-active', el.dataset.zone === zoneId));

    document.getElementById('archCenterTitle').textContent = z.archTitle;
    document.getElementById('archCenterSub').textContent = z.archSub;
    document.getElementById('solTag').textContent = z.tag;
    document.getElementById('solDuration').textContent = z.duration;
    document.getElementById('solTitle').textContent = z.title;
    document.getElementById('solDesc').textContent = z.desc;
    document.getElementById('solDoctor').textContent = z.doctor;
    document.getElementById('solPrice').textContent = z.price;
    document.getElementById('solPoints').innerHTML = z.points.map((p) => `<li>${p}</li>`).join('');

    if (withWave) {
      runGoldWave();
      if (hasGSAP()) {
        window.gsap.fromTo('#solutionCard .sol-title, #solutionCard .sol-desc, #solutionCard .sol-points li',
          { opacity: 0, y: 8 },
          { opacity: 1, y: 0, duration: 0.28, stagger: 0.04, ease: 'power2.out', clearProps: 'transform,opacity' }
        );
      }
    }
  }

  function selectShade(shadeId) {
    const sh = SHADES[shadeId];
    if (!sh) return;
    state.activeShade = shadeId;

    vitaSwatches.forEach((b) => b.classList.toggle('is-active', b.dataset.shade === shadeId));
    document.getElementById('activeShadeBadge').textContent = `Оттенок: ${sh.label}`;
    document.getElementById('psShadeTag').textContent = `Оттенок VITA: ${sh.label}`;

    document.getElementById('enamelTop').setAttribute('stop-color', sh.top);
    document.getElementById('enamelMid').setAttribute('stop-color', sh.mid);
    document.getElementById('enamelBot').setAttribute('stop-color', sh.bot);

    runGoldWave();
    renderSummary();
  }

  toothZones.forEach((el) => el.addEventListener('click', () => selectZone(el.dataset.zone, true)));
  zonePills.forEach((el) => el.addEventListener('click', () => selectZone(el.dataset.zone, true)));
  vitaSwatches.forEach((el) => el.addEventListener('click', () => selectShade(el.dataset.shade)));

  const addZoneToPlanBtn = document.getElementById('addZoneToPlanBtn');
  if (addZoneToPlanBtn) {
    addZoneToPlanBtn.addEventListener('click', () => {
      const z = ZONES[state.activeZone];
      if (!z) return;
      state.selectedIds.add(z.planId);
      renderPlanCards();
      renderSummary();
      document.getElementById('plan')?.scrollIntoView({ behavior: 'smooth' });
      showToast(`Добавлено в план визита: ${z.title}`);
    });
  }

  // =========================================================================
  // 4. Real 4-Room Clinic Showcase Switcher with GSAP Curtain
  // =========================================================================
  const roomTabs = Array.from(document.querySelectorAll('.r-tab'));
  const roomImg = document.getElementById('roomImg');
  const roomCurtain = document.getElementById('roomCurtain');

  function selectRoom(roomId) {
    const r = ROOMS[roomId];
    if (!r || roomId === state.activeRoom) return;
    state.activeRoom = roomId;
    roomTabs.forEach((t) => t.classList.toggle('is-active', t.dataset.room === roomId));

    const applyRoom = () => {
      if (roomImg) roomImg.src = r.img;
      document.getElementById('roomChip').textContent = r.chip;
      document.getElementById('roomNum').textContent = r.num;
      document.getElementById('roomTitle').textContent = r.title;
      document.getElementById('roomDesc').textContent = r.desc;
      document.getElementById('roomHighlights').innerHTML = `
        <div><strong>${r.h1[0]}</strong><span>${r.h1[1]}</span></div>
        <div><strong>${r.h2[0]}</strong><span>${r.h2[1]}</span></div>
      `;
    };

    if (hasGSAP() && roomCurtain) {
      const tl = window.gsap.timeline();
      tl.set(roomCurtain, { transformOrigin: 'left' })
        .to(roomCurtain, { scaleX: 1, duration: 0.24, ease: 'power2.in' })
        .add(applyRoom)
        .set(roomCurtain, { transformOrigin: 'right' })
        .to(roomCurtain, { scaleX: 0, duration: 0.3, ease: 'power2.out' });
    } else {
      applyRoom();
    }
  }

  roomTabs.forEach((tab) => tab.addEventListener('click', () => selectRoom(tab.dataset.room)));

  // =========================================================================
  // 5. Doctors Pre-Fill & Interactive Smile Plan Builder
  // =========================================================================
  document.querySelectorAll('.doc-book-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.doctor = btn.dataset.doc || 'любой свободный специалист';
      document.getElementById('psDoctorTag').textContent = `Врач: ${state.doctor}`;
      renderSummary();
      document.getElementById('plan')?.scrollIntoView({ behavior: 'smooth' });
      showToast(`Выбран специалист: ${state.doctor}`);
    });
  });

  const planCardsEl = document.getElementById('planCards');
  const audBtns = Array.from(document.querySelectorAll('.aud-btn'));
  const planListEl = document.getElementById('planList');
  const planTotalEl = document.getElementById('planTotal');
  const patientNameInput = document.getElementById('patientName');
  const sendWaBtn = document.getElementById('sendWaBtn');
  const sendTgBtn = document.getElementById('sendTgBtn');

  function buildBookingMessage() {
    const chosen = PLAN_ITEMS.filter((i) => state.selectedIds.has(i.id));
    const lines = ['Здравствуйте! Запись с сайта DUBAI DENT (ул. Валерия Гассия, 4/7к3):'];
    if (state.patientName.trim()) lines.push(`Пациент: ${state.patientName.trim()}`);
    lines.push(`Врач: ${state.doctor}`);
    lines.push(`Удобное время: ${state.preferredTime}`);
    lines.push(`Желаемый оттенок VITA: ${SHADES[state.activeShade].label}`);
    if (chosen.length) {
      lines.push('Процедуры:');
      let sum = 0;
      chosen.forEach((i) => {
        sum += i.price;
        lines.push(`- ${i.name}: ${i.price === 0 ? '0 ₽ (бесплатно)' : `от ${fmtRub(i.price)}`}`);
      });
      if (sum > 0) lines.push(`Ориентир: от ${fmtRub(sum)}`);
    }
    return lines.join('\n');
  }

  function renderPlanCards() {
    if (!planCardsEl) return;
    const filtered = state.activeAud === 'all'
      ? PLAN_ITEMS
      : PLAN_ITEMS.filter((i) => i.aud === 'both' || i.aud === state.activeAud);

    planCardsEl.innerHTML = filtered.map((i) => {
      const picked = state.selectedIds.has(i.id);
      const priceTxt = i.price === 0 ? '0 ₽ · Бесплатно' : `от ${fmtRub(i.price)}`;
      return `
        <button type="button" class="p-card${picked ? ' is-picked' : ''}" data-plan="${i.id}" role="listitem" aria-pressed="${picked}">
          <div class="pc-top">
            <span class="pc-name">${i.name}</span>
            <span class="pc-dot" aria-hidden="true">${picked ? '✓' : ''}</span>
          </div>
          <span class="pc-desc">${i.desc}</span>
          <span class="pc-price${i.price === 0 ? ' is-free' : ''}">${priceTxt}</span>
        </button>
      `;
    }).join('');
  }

  function renderSummary() {
    const chosen = PLAN_ITEMS.filter((i) => state.selectedIds.has(i.id));
    if (planListEl) {
      planListEl.innerHTML = chosen.length
        ? chosen.map((i) => `<li><span>${i.name}</span><strong>${i.price === 0 ? '0 ₽' : `от ${fmtRub(i.price)}`}</strong></li>`).join('')
        : '<li class="ps-empty">Выберите процедуры слева — подготовим план к приёму.</li>';
    }
    const sum = chosen.reduce((acc, i) => acc + i.price, 0);
    if (planTotalEl) planTotalEl.textContent = sum > 0 ? `от ${fmtRub(sum)}` : '0 ₽ (осмотр)';
    if (sendWaBtn) {
      sendWaBtn.href = `https://wa.me/79181383232?text=${encodeURIComponent(buildBookingMessage())}`;
    }
  }

  if (planCardsEl) {
    planCardsEl.addEventListener('click', (e) => {
      const card = e.target.closest('.p-card');
      if (!card) return;
      const id = card.dataset.plan;
      if (state.selectedIds.has(id)) state.selectedIds.delete(id);
      else state.selectedIds.add(id);
      renderPlanCards();
      renderSummary();
    });
  }

  audBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeAud = btn.dataset.aud;
      audBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      renderPlanCards();
    });
  });

  if (patientNameInput) {
    patientNameInput.addEventListener('input', () => {
      state.patientName = patientNameInput.value;
      renderSummary();
    });
  }

  document.querySelectorAll('.tm-btn').forEach((b) => {
    b.addEventListener('click', () => {
      state.preferredTime = b.dataset.time || 'Утро (09:00–13:00)';
      document.querySelectorAll('.tm-btn').forEach((x) => x.classList.toggle('is-active', x === b));
      renderSummary();
    });
  });

  const clearPlanBtn = document.getElementById('clearPlanBtn');
  if (clearPlanBtn) {
    clearPlanBtn.addEventListener('click', () => {
      state.selectedIds.clear();
      renderPlanCards();
      renderSummary();
    });
  }

  if (sendTgBtn) {
    sendTgBtn.addEventListener('click', () => {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(buildBookingMessage()).catch(() => {});
      }
      showToast('Ваш план визита скопирован — просто вставьте его в Telegram');
    });
  }

  // =========================================================================
  // 6. Champagne Telegram Care Bot & On-Demand Yandex Map
  // =========================================================================
  const tgFeed = document.getElementById('tgFeed');
  const tgPad = document.getElementById('tgPad');

  function pushBotBubble(text, role) {
    if (!tgFeed) return null;
    const now = new Date();
    const tm = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    const el = document.createElement('div');
    el.className = `cp-bub ${role === 'user' ? 'is-user' : 'is-bot'}`;
    el.textContent = text;
    const em = document.createElement('em');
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
      const btn = e.target.closest('.cp-key');
      if (!btn) return;
      const script = BOT_SCRIPTS[btn.dataset.bot];
      if (!script) return;
      pushBotBubble(script.user, 'user');
      const typing = pushBotBubble('печатает •••', 'bot');
      setTimeout(() => {
        if (typing && typing.parentNode) typing.parentNode.removeChild(typing);
        pushBotBubble(script.reply, 'bot');
      }, 420);
    });
  }

  const loadYandexMapBtn = document.getElementById('loadYandexMapBtn');
  if (loadYandexMapBtn) {
    loadYandexMapBtn.addEventListener('click', () => {
      const iframe = document.getElementById('yandexMapFrame');
      const bp = document.getElementById('goldMapBlueprint');
      if (iframe && iframe.dataset.src && !state.mapLoaded) {
        iframe.src = iframe.dataset.src;
        iframe.hidden = false;
        if (bp) bp.hidden = true;
        state.mapLoaded = true;
      }
    });
  }

  // =========================================================================
  // 7. Initial Hydrate & GSAP 3.12 + ScrollTrigger Choreography
  // =========================================================================
  selectZone('veneers', false);
  renderPlanCards();
  renderSummary();

  if (hasGSAP()) {
    const gsap = window.gsap;
    if (typeof window.ScrollTrigger !== 'undefined') {
      gsap.registerPlugin(window.ScrollTrigger);
    }

    gsap.from('.js-hero-in', {
      y: 26,
      opacity: 0,
      duration: 0.72,
      stagger: 0.1,
      ease: 'power3.out',
      clearProps: 'transform,opacity'
    });

    if (typeof window.ScrollTrigger !== 'undefined') {
      gsap.to('#smileWatermark', {
        xPercent: -14,
        ease: 'none',
        scrollTrigger: { trigger: '#smile-lab', start: 'top bottom', end: 'bottom top', scrub: 0.8 }
      });

      gsap.to('#heroMiniArch', {
        y: -26,
        ease: 'none',
        scrollTrigger: { trigger: '#atelier', start: 'top top', end: 'bottom top', scrub: 0.6 }
      });

      document.querySelectorAll('.js-reveal').forEach((el) => {
        gsap.from(el, {
          y: 34,
          opacity: 0,
          duration: 0.75,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: el, start: 'top 86%', once: true }
        });
      });

      document.querySelectorAll('[data-roll]').forEach((numEl) => {
        const target = parseFloat(numEl.dataset.roll || '0');
        const dec = parseInt(numEl.dataset.dec || '0', 10);
        const suf = numEl.dataset.suf || '';
        if (target <= 0) return;
        const c = { val: 0 };
        gsap.to(c, {
          val: target,
          duration: 1.4,
          ease: 'power2.out',
          scrollTrigger: { trigger: numEl, start: 'top 90%', once: true },
          onUpdate: () => { numEl.textContent = `${c.val.toFixed(dec)}${suf}`; }
        });
      });
    }
  }
})();
