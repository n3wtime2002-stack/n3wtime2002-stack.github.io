'use strict';

(function () {
  const WA_BASE = 'https://wa.me/79204601914';
  const TG_BASE = 'https://t.me/+79204601914';

  const CAR_TYPES = {
    sedan: 'Седан',
    crossover: 'Кроссовер',
    suv: 'Внедорожник'
  };

  const PACKAGES = {
    risk: {
      title: 'Зоны риска',
      shortTitle: 'Зоны риска (бампер/капот/фары/ручки)',
      desc: 'Базовая защита наиболее уязвимых элементов от гравия, реагентов и мелких царапин.',
      coveragePercent: 34,
      coverageLabel: 'Базовый · 4 зоны',
      zones: [
        'Передний бампер',
        'Капот',
        'Передние фары',
        'Ниши под дверными ручками'
      ],
      serviceOption: 'Оклейка PPF — Зоны риска'
    },
    front: {
      title: 'Передняя часть + зеркала',
      shortTitle: 'Передняя часть + зеркала',
      desc: 'Расширенная защита всей фронтальной проекции автомобиля для города и трассы.',
      coveragePercent: 66,
      coverageLabel: 'Расширенный · 8 зон',
      zones: [
        'Передний бампер',
        'Капот целиком',
        'Передние крылья (левое и правое)',
        'Передние фары и противотуманные фонари',
        'Корпуса боковых зеркал',
        'Передние стойки лобового стекла',
        'Полоса на передней кромке крыши',
        'Ниши под дверными ручками'
      ],
      serviceOption: 'Оклейка PPF — Передняя часть + зеркала'
    },
    full: {
      title: 'Полная оклейка кузова PPF',
      shortTitle: 'Полная оклейка кузова PPF',
      desc: 'Максимальная защита всех окрашенных элементов кузова и оптики целиком.',
      coveragePercent: 100,
      coverageLabel: 'Полный · 12 зон',
      zones: [
        'Передний и задний бамперы',
        'Капот целиком',
        'Передние и задние крылья',
        'Все двери автомобиля',
        'Крыша и стойки',
        'Крышка багажника / пятая дверь',
        'Наружные пороги',
        'Корпуса боковых зеркал',
        'Передние фары и задние фонари',
        'Ниши под дверными ручками',
        'Погрузочная зона заднего бампера',
        'Глянцевые наружные стойки дверей'
      ],
      serviceOption: 'Оклейка PPF — Полная оклейка кузова'
    }
  };

  const ADDONS = {
    tint: 'Тонирование стёкол',
    handles: 'Защита ручек и порогов',
    interior: 'Химчистка салона'
  };

  const state = {
    car: 'sedan',
    pkg: 'risk',
    addons: new Set()
  };

  function buildMessengerUrl(base, text) {
    return base + '?text=' + encodeURIComponent(text);
  }

  /* Sticky header */
  const header = document.getElementById('site-header');
  function updateHeader() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 24);
  }
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  /* Mobile drawer */
  const menuToggle = document.getElementById('menu-toggle');
  const drawer = document.getElementById('mobile-drawer');
  const drawerClose = document.getElementById('drawer-close');
  const backdrop = document.getElementById('drawer-backdrop');

  function setDrawerOpen(open) {
    if (!drawer || !menuToggle || !backdrop) return;
    drawer.classList.toggle('is-open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    menuToggle.setAttribute('aria-expanded', String(open));
    backdrop.hidden = !open;
    document.body.classList.toggle('drawer-open', open);
    if (open && drawerClose) {
      drawerClose.focus();
    } else if (!open) {
      menuToggle.focus();
    }
  }

  if (menuToggle) {
    menuToggle.addEventListener('click', function () {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      setDrawerOpen(!isOpen);
    });
  }

  if (drawerClose) {
    drawerClose.addEventListener('click', function () {
      setDrawerOpen(false);
    });
  }

  if (backdrop) {
    backdrop.addEventListener('click', function () {
      setDrawerOpen(false);
    });
  }

  if (drawer) {
    const drawerLinks = drawer.querySelectorAll('a[href^="#"]');
    drawerLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        setDrawerOpen(false);
      });
    });
  }

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && drawer && drawer.classList.contains('is-open')) {
      setDrawerOpen(false);
    }
  });

  /* PPF Configurator */
  const carButtons = document.querySelectorAll('[data-car]');
  const pkgButtons = document.querySelectorAll('[data-package]');
  const addonButtons = document.querySelectorAll('[data-addon]');

  const summaryCar = document.getElementById('summary-car');
  const summaryTitle = document.getElementById('summary-title');
  const summaryDesc = document.getElementById('summary-desc');
  const summaryCoverageLabel = document.getElementById('summary-coverage-label');
  const summaryCoverageFill = document.getElementById('summary-coverage-fill');
  const summaryZones = document.getElementById('summary-zones');
  const summaryWa = document.getElementById('summary-wa');
  const summaryTg = document.getElementById('summary-tg');
  const serviceSelect = document.getElementById('client-service');

  function renderConfigurator() {
    const pkg = PACKAGES[state.pkg];
    const carLabel = CAR_TYPES[state.car];
    if (!pkg || !carLabel) return;

    carButtons.forEach(function (btn) {
      const active = btn.getAttribute('data-car') === state.car;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-checked', String(active));
    });

    pkgButtons.forEach(function (btn) {
      const active = btn.getAttribute('data-package') === state.pkg;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-checked', String(active));
    });

    addonButtons.forEach(function (btn) {
      const key = btn.getAttribute('data-addon');
      const active = state.addons.has(key);
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    if (summaryCar) summaryCar.textContent = carLabel;
    if (summaryTitle) summaryTitle.textContent = pkg.title;
    if (summaryDesc) summaryDesc.textContent = pkg.desc;
    if (summaryCoverageLabel) summaryCoverageLabel.textContent = pkg.coverageLabel;
    if (summaryCoverageFill) summaryCoverageFill.style.width = pkg.coveragePercent + '%';

    if (summaryZones) {
      while (summaryZones.firstChild) {
        summaryZones.removeChild(summaryZones.firstChild);
      }

      pkg.zones.forEach(function (zoneText) {
        const li = document.createElement('li');
        li.textContent = zoneText;
        summaryZones.appendChild(li);
      });

      state.addons.forEach(function (addonKey) {
        const addonLabel = ADDONS[addonKey];
        if (!addonLabel) return;
        const li = document.createElement('li');
        li.className = 'is-addon';
        li.textContent = '+ ' + addonLabel;
        summaryZones.appendChild(li);
      });
    }

    const selectedAddons = Array.from(state.addons)
      .map(function (key) { return ADDONS[key]; })
      .filter(Boolean);

    const lines = [
      'Здравствуйте! Интересует расчёт в H2O Detailing (ул. Салова, 70А).',
      'Пакет PPF: ' + pkg.shortTitle,
      'Тип кузова: ' + carLabel
    ];

    if (selectedAddons.length > 0) {
      lines.push('Дополнительно: ' + selectedAddons.join(', '));
    }

    lines.push('Подскажите, пожалуйста, точную стоимость по модели авто и ближайшие окна для записи.');
    const message = lines.join('\n');

    if (summaryWa) summaryWa.setAttribute('href', buildMessengerUrl(WA_BASE, message));
    if (summaryTg) summaryTg.setAttribute('href', buildMessengerUrl(TG_BASE, message));
  }

  carButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const value = btn.getAttribute('data-car');
      if (value && CAR_TYPES[value]) {
        state.car = value;
        renderConfigurator();
      }
    });
  });

  pkgButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const value = btn.getAttribute('data-package');
      if (value && PACKAGES[value]) {
        state.pkg = value;
        renderConfigurator();
        if (serviceSelect) {
          serviceSelect.value = PACKAGES[value].serviceOption;
        }
      }
    });
  });

  addonButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const value = btn.getAttribute('data-addon');
      if (!value || !ADDONS[value]) return;
      if (state.addons.has(value)) {
        state.addons.delete(value);
      } else {
        state.addons.add(value);
      }
      renderConfigurator();
    });
  });

  renderConfigurator();

  /* Service card prefill */
  const prefillLinks = document.querySelectorAll('[data-prefill-service]');
  prefillLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      const serviceName = link.getAttribute('data-prefill-service');
      if (serviceSelect && serviceName) {
        serviceSelect.value = serviceName;
      }
    });
  });

  /* Booking form */
  const form = document.getElementById('booking-form');
  const statusEl = document.getElementById('form-status');

  function setStatus(message, type) {
    if (!statusEl) return;
    statusEl.textContent = message;
    statusEl.classList.remove('is-error', 'is-success');
    if (type === 'error') statusEl.classList.add('is-error');
    if (type === 'success') statusEl.classList.add('is-success');
  }

  function handleBooking(channel) {
    if (!form) return;

    const honeypot = form.querySelector('#website');
    if (honeypot && honeypot.value.trim() !== '') {
      setStatus('Заявка принята.', 'success');
      return;
    }

    const nameInput = form.querySelector('#client-name');
    const phoneInput = form.querySelector('#client-phone');
    const carInput = form.querySelector('#client-car');
    const commentInput = form.querySelector('#client-comment');

    const name = nameInput ? nameInput.value.trim() : '';
    const phone = phoneInput ? phoneInput.value.trim() : '';
    const car = carInput ? carInput.value.trim() : '';
    const service = serviceSelect ? serviceSelect.value : '';
    const comment = commentInput ? commentInput.value.trim() : '';

    if (name.length < 2) {
      setStatus('Пожалуйста, укажите ваше имя.', 'error');
      if (nameInput) nameInput.focus();
      return;
    }

    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) {
      setStatus('Пожалуйста, введите корректный номер телефона.', 'error');
      if (phoneInput) phoneInput.focus();
      return;
    }

    const lines = [
      'Здравствуйте! Заявка с сайта H2O Detailing (ул. Салова, 70А).',
      'Имя: ' + name,
      'Телефон: ' + phone,
      'Услуга: ' + service
    ];

    if (car) lines.push('Автомобиль: ' + car);
    if (comment) lines.push('Комментарий: ' + comment);

    const base = channel === 'tg' ? TG_BASE : WA_BASE;
    const channelName = channel === 'tg' ? 'Telegram' : 'WhatsApp';
    const targetUrl = buildMessengerUrl(base, lines.join('\n'));

    setStatus('Открываем ' + channelName + ' с готовым текстом заявки.', 'success');
    const opened = window.open(targetUrl, '_blank', 'noopener,noreferrer');
    if (!opened) {
      window.location.assign(targetUrl);
    }
  }

  if (form) {
    const channelButtons = form.querySelectorAll('[data-channel]');
    channelButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const channel = btn.getAttribute('data-channel');
        handleBooking(channel === 'tg' ? 'tg' : 'wa');
      });
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      handleBooking('wa');
    });
  }

  /* Scroll reveal */
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealItems.length > 0) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -32px 0px' });

    revealItems.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    revealItems.forEach(function (el) {
      el.classList.add('is-visible');
    });
  }
})();
