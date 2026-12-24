(function () {
  'use strict';

  const TG_ADMIN = 'https://t.me/BikeXab93';
  const WA_ADMIN = 'https://wa.me/79385555752';

  function trackGoal(goalName) {
    if (typeof window.bikehubTrack === 'function') {
      window.bikehubTrack(goalName);
    }
  }

  function captureUtm() {
    try {
      const params = new URLSearchParams(window.location.search);
      const keys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];
      const found = [];
      keys.forEach(function (k) {
        const v = params.get(k);
        if (v) found.push(k.replace('utm_', '') + '=' + v.replace(/[<>]/g, '').slice(0, 40));
      });
      if (found.length) {
        window.sessionStorage.setItem('bikehub_utm', found.join(' · '));
      }
    } catch (_) {}
  }

  function getUtmLine() {
    try {
      const saved = window.sessionStorage.getItem('bikehub_utm');
      return saved ? '\n• Метка: ' + saved : '';
    } catch (_) {
      return '';
    }
  }

  const BIKES = [
    {
      id: 'u3',
      name: 'Wenbox U3',
      battery: '45 А·ч',
      ah: 45,
      rates: [3000, 2500, 3500],
      tag: 'Акция 3 нед.',
      image: 'assets/images/wenbox-u3.webp',
      description: 'Практичный электровелосипед для ежедневных курьерских маршрутов.'
    },
    {
      id: 'u5-45',
      name: 'Wenbox U5',
      battery: '45 А·ч',
      ah: 45,
      rates: [3500, 3000, 4000],
      tag: 'Популярный выбор',
      image: 'assets/images/wenbox-u5.webp',
      description: 'Универсальная модель для работы курьером в городе.'
    },
    {
      id: 'u5-70',
      name: 'Wenbox U5',
      battery: '70 А·ч',
      ah: 70,
      rates: [4500],
      tag: 'Увеличенный АКБ',
      image: 'assets/images/wenbox-u5.webp',
      description: 'Комплектация с аккумулятором увеличенной ёмкости 70 А·ч.'
    },
    {
      id: 'u2',
      name: 'Wenbox U2',
      battery: '70 А·ч',
      ah: 70,
      rates: [4500],
      tag: 'Городской хит',
      image: 'assets/images/wenbox-u2.webp',
      description: 'Манёвренная модель с батареей 70 А·ч для городских поездок.'
    },
    {
      id: 'u8-45',
      name: 'Wenbox U8',
      battery: '45 А·ч',
      ah: 45,
      rates: [4000],
      tag: 'Новинка',
      image: 'assets/images/wenbox-u8.webp',
      description: 'Электровелосипед для активной ежедневной эксплуатации.'
    },
    {
      id: 'u8-70',
      name: 'Wenbox U8',
      battery: '70 А·ч',
      ah: 70,
      rates: [4500],
      tag: 'Новинка · 70 А·ч',
      image: 'assets/images/wenbox-u8.webp',
      description: 'Комплектация с аккумулятором увеличенной ёмкости 70 А·ч.'
    },
    {
      id: 'u7',
      name: 'Wenbox U7',
      battery: '70 А·ч',
      ah: 70,
      rates: [5500],
      tag: 'Флагман',
      image: 'assets/images/wenbox-u7.webp',
      description: 'Комфортная флагманская модель с батареей 70 А·ч для курьерской работы.'
    },
    {
      id: 'r7',
      name: 'Maikaolin R7',
      battery: '60 А·ч',
      ah: 60,
      rates: [5000],
      tag: '60 А·ч',
      image: 'assets/images/maikolin-r7.webp',
      description: 'Электровелосипед для ежедневных маршрутов по городу.'
    }
  ];

  const CABINET_TABS = {
    overview: {
      title: 'Активная аренда · Wenbox U5 (70 А·ч)',
      text: 'Контроль сроков, дистанционное продление и быстрая связь с поддержкой @BikeXab93 прямо из браузера.',
      m1Label: 'Статус аренды',
      m1Val: 'Активна',
      m2Label: 'Продление',
      m2Val: 'Онлайн 24/7'
    },
    contracts: {
      title: 'Электронные договоры и акты',
      text: 'Все подписанные договоры аренды и акты приёма-передачи доступны в PDF в любой момент.',
      m1Label: 'Документы',
      m1Val: 'В одном месте',
      m2Label: 'Доступ',
      m2Val: 'После визита'
    },
    balance: {
      title: 'Баланс и история платежей',
      text: 'Прозрачный учёт всех пополнений и списаний. Оплата картой, через СБП или по QR-коду.',
      m1Label: 'Способы оплаты',
      m1Val: 'СБП / Карта / QR',
      m2Label: 'История',
      m2Val: '100% прозрачно'
    },
    bonuses: {
      title: 'Бонусы, акции и розыгрыши',
      text: 'Начисления за отзывы и приглашённых друзей, сезонные предложения и закрытые розыгрыши БайкХаб.',
      m1Label: 'Программа',
      m1Val: 'Бонусы курьерам',
      m2Label: 'Спецусловия',
      m2Val: 'В личном кабинете'
    }
  };

  let state = {
    bikeId: 'u3',
    weeks: 1,
    activeScene: 0
  };

  function formatRub(val) {
    return new Intl.NumberFormat('ru-RU').format(val) + ' ₽';
  }

  function calcEstimate(bike, weeks) {
    if (bike.rates.length === 3) {
      let total = 0;
      for (let i = 0; i < weeks; i++) {
        total += i < 3 ? bike.rates[i] : bike.rates[2];
      }
      return total;
    }
    return bike.rates[0] * weeks;
  }

  function weeksWord(n) {
    if (n === 1) return '1 неделя';
    if (n >= 2 && n <= 4) return n + ' недели';
    return n + ' недель';
  }

  function buildTgUrl(text) {
    return TG_ADMIN + '?text=' + encodeURIComponent(text);
  }

  function buildWaUrl(text) {
    return WA_ADMIN + '?text=' + encodeURIComponent(text);
  }

  /* 1. Intro Curtain + Header + Scroll Progress */
  function initChrome() {
    const curtain = document.getElementById('introCurtain');
    if (curtain) {
      window.setTimeout(function () {
        curtain.classList.add('is-done');
      }, 420);
    }

    const header = document.getElementById('siteHeader');
    const progress = document.getElementById('scrollProgress');
    function onScroll() {
      const y = window.scrollY || 0;
      if (header) header.classList.toggle('is-scrolled', y > 24);
      if (progress) {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const pct = max > 0 ? Math.min(100, (y / max) * 100) : 0;
        progress.style.width = pct.toFixed(2) + '%';
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const burger = document.getElementById('burgerBtn');
    const drawer = document.getElementById('mobileDrawer');
    if (burger && drawer) {
      burger.addEventListener('click', function () {
        const isOpen = !drawer.hidden;
        drawer.hidden = isOpen;
        burger.setAttribute('aria-expanded', String(!isOpen));
      });
      drawer.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
          drawer.hidden = true;
          burger.setAttribute('aria-expanded', 'false');
        });
      });
    }
  }

  /* 2. Live Krasnodar MSK Open/Closed Status (09:00-19:00 daily) */
  function initMskStatus() {
    const dot = document.getElementById('openDot');
    const text = document.getElementById('openText');
    if (!dot || !text) return;
    try {
      const mskHour = Number(
        new Intl.DateTimeFormat('ru-RU', {
          timeZone: 'Europe/Moscow',
          hour: '2-digit',
          hour12: false
        }).format(new Date())
      );
      const isOpen = mskHour >= 9 && mskHour < 19;
      dot.classList.toggle('is-closed', !isOpen);
      text.textContent = isOpen
        ? 'Открыты сейчас · до 19:00 (Краснодар)'
        : 'Запись в TG 24/7 · Офис 09:00–19:00';
    } catch (_) {
      text.textContent = 'Ежедневно · 09:00–19:00';
    }
  }

  /* 3. Hero Scene Switcher */
  function initHeroScenes() {
    const slides = document.querySelectorAll('.hero-slide');
    const btns = document.querySelectorAll('[data-scene-btn]');
    if (!slides.length || !btns.length) return;

    function setScene(idx) {
      state.activeScene = idx;
      slides.forEach(function (s, i) {
        s.classList.toggle('is-active', i === idx);
      });
      btns.forEach(function (b, i) {
        b.classList.toggle('is-active', i === idx);
      });
    }

    btns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        setScene(Number(btn.getAttribute('data-scene-btn') || 0));
      });
    });
  }

  /* 4. Interactive Telemetry Canvas (60fps battery wave) */
  let targetAh = 45;
  function initTelemetryCanvas() {
    const canvas = document.getElementById('telemetryCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0;
    let h = 0;
    let t = 0;
    let currentAh = 45;

    function resize() {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resize();
    window.addEventListener('resize', resize, { passive: true });

    function draw() {
      currentAh += (targetAh - currentAh) * 0.08;
      ctx.clearRect(0, 0, w, h);

      // Subtle technical grid
      ctx.strokeStyle = 'rgba(255, 173, 0, 0.07)';
      ctx.lineWidth = 1;
      const step = 36;
      for (let x = 0; x < w; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y < h; y += step) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      // Dynamic energy wave scaled by Ah
      const amp = 14 + (currentAh - 40) * 0.65;
      const baseY = h * 0.68;

      for (let layer = 0; layer < 2; layer++) {
        ctx.beginPath();
        for (let x = 0; x <= w; x += 6) {
          const wave =
            Math.sin(x * 0.014 + t * (1.2 + layer * 0.4) + layer * 1.4) * amp * (1 - layer * 0.35) +
            Math.cos(x * 0.007 - t * 0.8) * (amp * 0.35);
          const y = baseY + wave;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = layer === 0 ? 'rgba(255, 121, 0, 0.55)' : 'rgba(255, 173, 0, 0.25)';
        ctx.lineWidth = layer === 0 ? 2 : 1.2;
        ctx.stroke();
      }

      if (!reduced) {
        t += 0.024;
        window.requestAnimationFrame(draw);
      }
    }

    draw();
  }

  /* 5. Configurator & Catalog Sync */
  function initConfigurator() {
    const pillsRoot = document.getElementById('modelPills');
    const weeksRoot = document.getElementById('weeksSelector');
    const stageImg = document.getElementById('stageImage');
    const stageName = document.getElementById('stageName');
    const stageDesc = document.getElementById('stageDesc');
    const stageBattery = document.getElementById('stageBattery');
    const stageTag = document.getElementById('stageTag');
    const calcPrice = document.getElementById('calcPrice');
    const calcPeriodLabel = document.getElementById('calcPeriodLabel');
    const calcBreakdown = document.getElementById('calcBreakdown');
    const calcTgBtn = document.getElementById('calcTgBtn');
    const calcWaBtn = document.getElementById('calcWaBtn');

    if (!pillsRoot) return;

    BIKES.forEach(function (bike) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'model-pill' + (bike.id === state.bikeId ? ' is-active' : '');
      btn.setAttribute('data-bike-id', bike.id);

      const titleEl = document.createElement('strong');
      titleEl.textContent = bike.name;
      const subEl = document.createElement('span');
      subEl.textContent = bike.battery + ' · от ' + formatRub(bike.rates[0]);

      btn.appendChild(titleEl);
      btn.appendChild(subEl);
      btn.addEventListener('click', function () {
        selectBike(bike.id, false);
      });
      pillsRoot.appendChild(btn);
    });

    if (weeksRoot) {
      weeksRoot.querySelectorAll('[data-weeks]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          state.weeks = Number(btn.getAttribute('data-weeks') || 1);
          weeksRoot.querySelectorAll('[data-weeks]').forEach(function (b) {
            b.classList.toggle('is-active', Number(b.getAttribute('data-weeks')) === state.weeks);
          });
          renderCalc();
        });
      });
    }

    document.querySelectorAll('[data-pick-bike]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const id = btn.getAttribute('data-pick-bike');
        if (id) selectBike(id, true);
      });
    });

    function selectBike(id, shouldScroll) {
      state.bikeId = id;
      pillsRoot.querySelectorAll('.model-pill').forEach(function (b) {
        b.classList.toggle('is-active', b.getAttribute('data-bike-id') === id);
      });
      renderCalc();
      if (shouldScroll) {
        const sec = document.getElementById('calculator');
        if (sec) sec.scrollIntoView({ behavior: 'smooth' });
      }
    }

    function renderCalc() {
      const bike = BIKES.find(function (b) { return b.id === state.bikeId; }) || BIKES[0];
      const total = calcEstimate(bike, state.weeks);
      targetAh = bike.ah;

      if (stageImg && stageImg.getAttribute('src') !== bike.image) {
        stageImg.classList.add('is-switching');
        window.setTimeout(function () {
          stageImg.setAttribute('src', bike.image);
          stageImg.setAttribute('alt', bike.name + ' ' + bike.battery + ' — БайкХаб Краснодар');
          stageImg.classList.remove('is-switching');
        }, 140);
      }

      if (stageName) stageName.textContent = bike.name;
      if (stageDesc) stageDesc.textContent = bike.description;
      if (stageBattery) stageBattery.textContent = 'АКБ ' + bike.battery;
      if (stageTag) stageTag.textContent = bike.tag;
      if (calcPrice) calcPrice.textContent = formatRub(total);
      if (calcPeriodLabel) calcPeriodLabel.textContent = weeksWord(state.weeks);

      if (calcBreakdown) {
        if (bike.rates.length === 3) {
          calcBreakdown.textContent =
            'Спеццены на первые 3 недели: ' +
            formatRub(bike.rates[0]) + ' → ' + formatRub(bike.rates[1]) + ' → ' + formatRub(bike.rates[2]) + '.';
        } else {
          calcBreakdown.textContent =
            'Фиксированная ставка: ' + formatRub(bike.rates[0]) + ' в неделю × ' + state.weeks + '.';
        }
      }

      const msg =
        'Здравствуйте! Хочу забронировать электровелосипед в БайкХаб (Краснодар):\n' +
        '• Модель: ' + bike.name + ' (' + bike.battery + ')\n' +
        '• Срок: ' + weeksWord(state.weeks) + '\n' +
        '• Расчёт по сайту: ' + formatRub(total) + getUtmLine() + '\n' +
        'Подскажите, свободен ли этот вариант?';

      if (calcTgBtn) calcTgBtn.setAttribute('href', buildTgUrl(msg));
      if (calcWaBtn) calcWaBtn.setAttribute('href', buildWaUrl(msg));
    }

    renderCalc();
  }

  /* 6. Catalog Filter */
  function initCatalogFilter() {
    const btns = document.querySelectorAll('[data-filter]');
    const cards = document.querySelectorAll('#bikeGrid .bike-card');
    if (!btns.length || !cards.length) return;

    btns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const filter = btn.getAttribute('data-filter') || 'all';
        btns.forEach(function (b) {
          b.classList.toggle('is-active', b === btn);
        });
        cards.forEach(function (card) {
          const cats = (card.getAttribute('data-category') || '').split(' ');
          const visible = filter === 'all' || cats.includes(filter);
          card.hidden = !visible;
        });
      });
    });
  }

  /* 7. Courier Cabinet Interactive Tabs */
  function initCabinetTabs() {
    const tabs = document.querySelectorAll('[data-cab-tab]');
    const title = document.getElementById('cabTitle');
    const text = document.getElementById('cabText');
    const m1L = document.getElementById('cabMetric1Label');
    const m1V = document.getElementById('cabMetric1Val');
    const m2L = document.getElementById('cabMetric2Label');
    const m2V = document.getElementById('cabMetric2Val');

    if (!tabs.length) return;

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        const key = tab.getAttribute('data-cab-tab');
        const data = CABINET_TABS[key];
        if (!data) return;
        tabs.forEach(function (t) {
          t.classList.toggle('is-active', t === tab);
        });
        if (title) title.textContent = data.title;
        if (text) text.textContent = data.text;
        if (m1L) m1L.textContent = data.m1Label;
        if (m1V) m1V.textContent = data.m1Val;
        if (m2L) m2L.textContent = data.m2Label;
        if (m2V) m2V.textContent = data.m2Val;
      });
    });
  }

  /* 8. Lightbox */
  function initLightbox() {
    const box = document.getElementById('lightbox');
    const img = document.getElementById('lightboxImg');
    const cap = document.getElementById('lightboxCaption');
    const closeBtn = document.getElementById('lightboxClose');
    if (!box || !img || !cap) return;

    function openBox(src, caption) {
      img.setAttribute('src', src);
      img.setAttribute('alt', caption || 'Фото БайкХаб');
      cap.textContent = caption || '';
      box.hidden = false;
      document.body.style.overflow = 'hidden';
    }

    function closeBox() {
      box.hidden = true;
      img.setAttribute('src', '');
      document.body.style.overflow = '';
    }

    document.querySelectorAll('[data-lightbox-src]').forEach(function (trigger) {
      trigger.addEventListener('click', function () {
        openBox(
          trigger.getAttribute('data-lightbox-src') || '',
          trigger.getAttribute('data-lightbox-caption') || ''
        );
      });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeBox);
    box.addEventListener('click', function (e) {
      if (e.target === box) closeBox();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !box.hidden) closeBox();
    });
  }

  /* 9. Direct Telegram Booking Form (Sanitized + Validated) */
  function initBookingForm() {
    const form = document.getElementById('bookingForm');
    const feedback = document.getElementById('formFeedback');
    const copyBtn = document.getElementById('copyMsgBtn');
    const waBtn = document.getElementById('formWaBtn');
    if (!form) return;

    function clean(str, max) {
      return String(str || '').replace(/[<>]/g, '').trim().slice(0, max);
    }

    function composeMessage() {
      const type = clean(document.getElementById('fType')?.value, 60);
      const model = clean(document.getElementById('fModel')?.value, 80);
      const period = clean(document.getElementById('fPeriod')?.value, 40);
      const date = clean(document.getElementById('fDate')?.value, 20);
      const name = clean(document.getElementById('fName')?.value, 60);
      const phone = clean(document.getElementById('fPhone')?.value, 25);
      const comment = clean(document.getElementById('fComment')?.value, 400);

      const lines = [
        'Здравствуйте! Заявка с сайта БайкХаб (Краснодар):',
        '• Тип: ' + type
      ];
      if (type !== 'Сервис и ремонт') {
        lines.push('• Модель: ' + model);
        lines.push('• Срок: ' + period);
      }
      if (name) lines.push('• Имя: ' + name);
      if (phone) lines.push('• Телефон: ' + phone);
      if (date) lines.push('• Желаемая дата: ' + date);
      if (comment) lines.push('• Комментарий: ' + comment);
      const utm = getUtmLine();
      if (utm) lines.push(utm.trim());
      return lines.join('\n');
    }

    function showFeedback(isError, msg) {
      if (!feedback) return;
      feedback.hidden = false;
      feedback.className = 'form-feedback ' + (isError ? 'is-error' : 'is-ok');
      feedback.textContent = msg;
    }

    function syncAltLinks() {
      if (waBtn) waBtn.setAttribute('href', buildWaUrl(composeMessage()));
    }

    form.addEventListener('input', syncAltLinks);
    syncAltLinks();

    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        const msg = composeMessage();
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(msg).then(function () {
            showFeedback(false, 'Текст заявки скопирован — можно вставить в любой мессенджер.');
          }).catch(function () {
            showFeedback(true, 'Не удалось скопировать автоматически. Нажмите кнопку отправки в Telegram.');
          });
        }
      });
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const hp = document.getElementById('fHp')?.value || '';
      if (hp.trim() !== '') return; // Honeypot triggered

      const name = clean(document.getElementById('fName')?.value, 60);
      const phone = clean(document.getElementById('fPhone')?.value, 25);
      const type = clean(document.getElementById('fType')?.value, 60);
      const adult = Boolean(document.getElementById('fAdult')?.checked);
      const consent = Boolean(document.getElementById('fConsent')?.checked);

      if (name.length < 2) {
        showFeedback(true, 'Укажите ваше имя (минимум 2 символа).');
        return;
      }
      if (phone.replace(/\D/g, '').length < 10) {
        showFeedback(true, 'Укажите корректный номер телефона (минимум 10 цифр).');
        return;
      }
      if (type !== 'Сервис и ремонт' && !adult) {
        showFeedback(true, 'Для аренды электровелосипеда необходимо подтвердить возраст 18+.');
        return;
      }
      if (!consent) {
        showFeedback(true, 'Подтвердите согласие на передачу данных для ответа по заявке.');
        return;
      }

      const msg = composeMessage();
      syncAltLinks();
      trackGoal('booking_submit');
      const tgUrl = buildTgUrl(msg);
      showFeedback(false, 'Открываем Telegram @BikeXab93 с готовым текстом вашей заявки…');
      window.open(tgUrl, '_blank', 'noopener,noreferrer');
    });
  }

  /* 9.5 Cookie Consent Banner + Metrika Click Goals */
  function initComplianceAndGoals() {
    const banner = document.getElementById('cookieBanner');
    const acceptBtn = document.getElementById('cookieAccept');
    const essentialBtn = document.getElementById('cookieEssential');

    if (banner) {
      let saved = null;
      try {
        saved = window.localStorage.getItem('bikehub_cookie_consent');
      } catch (_) {}
      if (!saved) {
        banner.hidden = false;
      }

      function saveConsent(val) {
        try {
          window.localStorage.setItem('bikehub_cookie_consent', val);
        } catch (_) {}
        banner.hidden = true;
      }

      if (acceptBtn) acceptBtn.addEventListener('click', function () { saveConsent('all'); });
      if (essentialBtn) essentialBtn.addEventListener('click', function () { saveConsent('essential'); });
    }
  }

  /* 10. GSAP Scroll Animations */
  function initMotion() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (typeof window.gsap === 'undefined') return;

    const gsap = window.gsap;
    if (typeof window.ScrollTrigger !== 'undefined') {
      gsap.registerPlugin(window.ScrollTrigger);
    }

    gsap.from('.hero-copy > *', {
      y: 24,
      opacity: 0,
      duration: 0.72,
      stagger: 0.08,
      ease: 'power3.out',
      delay: 0.35
    });

    gsap.from('.hero-dock', {
      y: 28,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out',
      delay: 0.5
    });

    if (typeof window.ScrollTrigger !== 'undefined') {
      document.querySelectorAll('[data-reveal]').forEach(function (el) {
        gsap.from(el, {
          y: 26,
          opacity: 0,
          duration: 0.65,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true
          }
        });
      });
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    captureUtm();
    initChrome();
    initMskStatus();
    initHeroScenes();
    initTelemetryCanvas();
    initConfigurator();
    initCatalogFilter();
    initCabinetTabs();
    initLightbox();
    initBookingForm();
    initComplianceAndGoals();
    initMotion();
  });
})();
