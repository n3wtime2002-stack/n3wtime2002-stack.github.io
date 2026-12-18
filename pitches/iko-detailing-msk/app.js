(function () {
  'use strict';

  const PHONE_RAW = '79160954529';
  const WA_BASE = 'https://wa.me/' + PHONE_RAW;
  const TG_BASE = 'https://t.me/+' + PHONE_RAW;

  const ZONE_LABELS = {
    doors: 'Двери',
    arches: 'Колёсные арки',
    floor: 'Пол салона',
    trunk: 'Багажник'
  };

  const LEVEL_TEXT = [
    'Выберите зоны на схеме',
    'Локальный охват',
    'Сбалансированный пакет',
    'Расширенный пакет',
    'Максимальный охват салона'
  ];

  // Visual dampening profile (from louder road noise to calmer cabin)
  const BAR_PROFILES = [
    [0.82, 0.94, 0.76, 0.88, 0.98, 0.84, 0.90, 0.78, 0.86, 0.72, 0.80, 0.68],
    [0.68, 0.78, 0.62, 0.74, 0.80, 0.66, 0.72, 0.60, 0.68, 0.56, 0.62, 0.52],
    [0.52, 0.60, 0.48, 0.56, 0.62, 0.50, 0.54, 0.44, 0.50, 0.40, 0.46, 0.38],
    [0.36, 0.42, 0.34, 0.40, 0.44, 0.34, 0.38, 0.30, 0.34, 0.28, 0.32, 0.26],
    [0.20, 0.24, 0.18, 0.22, 0.26, 0.18, 0.22, 0.16, 0.20, 0.15, 0.18, 0.14]
  ];

  const state = {
    zones: new Set(),
    addons: new Set()
  };

  // DOM refs
  const header = document.querySelector('.site-header');
  const menuToggle = document.querySelector('.menu-toggle');
  const drawer = document.getElementById('mobile-drawer');
  const closeDrawerEls = document.querySelectorAll('[data-close-drawer]');

  const zoneButtons = document.querySelectorAll('[data-zone]');
  const zoneSvgGroups = document.querySelectorAll('[data-zone-svg]');
  const addonButtons = document.querySelectorAll('[data-addon]');
  const pickZoneBtns = document.querySelectorAll('[data-pick-zones]');
  const pickAddonBtns = document.querySelectorAll('[data-pick-addon]');

  const zoneCountEl = document.getElementById('zone-count');
  const addonCountEl = document.getElementById('addon-count');
  const meterLevelEl = document.getElementById('meter-level');
  const meterStatusEl = document.getElementById('meter-status');
  const meterSegs = document.querySelectorAll('[data-seg]');
  const meterBarsWrap = document.getElementById('meter-bars');
  const meterBars = meterBarsWrap ? meterBarsWrap.querySelectorAll('span') : [];
  const summaryListEl = document.getElementById('summary-list');
  const summaryWa = document.getElementById('summary-wa');
  const summaryTg = document.getElementById('summary-tg');
  const resetBtn = document.getElementById('reset-config');

  const attachedConfig = document.getElementById('attached-config');
  const attachedText = document.getElementById('attached-text');

  const form = document.getElementById('booking-form');
  const nameInput = document.getElementById('client-name');
  const phoneInput = document.getElementById('client-phone');
  const carInput = document.getElementById('client-car');
  const hpInput = document.getElementById('website');
  const errorName = document.getElementById('error-name');
  const errorPhone = document.getElementById('error-phone');
  const errorCar = document.getElementById('error-car');
  const formStatus = document.getElementById('form-status');
  const yearEl = document.getElementById('year');

  let activeChannel = 'whatsapp';

  // Current year
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Sticky header scroll state
  function updateHeader() {
    if (!header) return;
    if (window.scrollY > 24) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
  }
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  // Mobile drawer
  function openDrawer() {
    if (!drawer || !menuToggle) return;
    drawer.hidden = false;
    document.body.classList.add('drawer-open');
    menuToggle.setAttribute('aria-expanded', 'true');
  }

  function closeDrawer() {
    if (!drawer || !menuToggle) return;
    drawer.hidden = true;
    document.body.classList.remove('drawer-open');
    menuToggle.setAttribute('aria-expanded', 'false');
  }

  if (menuToggle) {
    menuToggle.addEventListener('click', function () {
      if (drawer && drawer.hidden) {
        openDrawer();
      } else {
        closeDrawer();
      }
    });
  }

  closeDrawerEls.forEach(function (el) {
    el.addEventListener('click', closeDrawer);
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && drawer && !drawer.hidden) {
      closeDrawer();
    }
  });

  // Build readable config text
  function buildConfigSummaryLines() {
    const parts = [];
    if (state.zones.size > 0) {
      const zoneNames = Array.from(state.zones).map(function (key) {
        return ZONE_LABELS[key] || key;
      });
      parts.push('Шумоизоляция: ' + zoneNames.join(', '));
    }
    if (state.addons.size > 0) {
      parts.push('Дополнительно: ' + Array.from(state.addons).join(', '));
    }
    return parts;
  }

  function buildMessengerUrl(channel, message) {
    const encoded = encodeURIComponent(message);
    if (channel === 'telegram') {
      return TG_BASE + '?text=' + encoded;
    }
    return WA_BASE + '?text=' + encoded;
  }

  function renderConfigurator() {
    const zoneCount = state.zones.size;
    const addonCount = state.addons.size;
    const hasAny = zoneCount > 0 || addonCount > 0;

    // Sync zone buttons
    zoneButtons.forEach(function (btn) {
      const key = btn.getAttribute('data-zone');
      const active = state.zones.has(key);
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    // Sync SVG zones
    zoneSvgGroups.forEach(function (group) {
      const key = group.getAttribute('data-zone-svg');
      const active = state.zones.has(key);
      group.classList.toggle('is-active', active);
      group.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    // Sync addon pills
    addonButtons.forEach(function (btn) {
      const name = btn.getAttribute('data-addon');
      const active = state.addons.has(name);
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    if (zoneCountEl) {
      zoneCountEl.textContent = zoneCount + ' из 4';
    }
    if (addonCountEl) {
      addonCountEl.textContent = addonCount > 0 ? 'Выбрано: ' + addonCount : 'Опционально';
    }
    if (meterLevelEl) {
      meterLevelEl.textContent = 'уровень ' + zoneCount + '/4';
    }
    if (meterStatusEl) {
      meterStatusEl.textContent = LEVEL_TEXT[zoneCount] || LEVEL_TEXT[0];
    }

    meterSegs.forEach(function (seg) {
      const idx = Number(seg.getAttribute('data-seg'));
      seg.classList.toggle('is-filled', idx <= zoneCount);
    });

    const profile = BAR_PROFILES[zoneCount] || BAR_PROFILES[0];
    meterBars.forEach(function (bar, i) {
      bar.style.setProperty('--bar', String(profile[i] || 0.5));
    });
    if (meterBarsWrap) {
      meterBarsWrap.classList.toggle('is-dampened', zoneCount > 0);
    }

    if (resetBtn) {
      resetBtn.hidden = !hasAny;
    }

    // Render summary list via safe DOM APIs
    if (summaryListEl) {
      while (summaryListEl.firstChild) {
        summaryListEl.removeChild(summaryListEl.firstChild);
      }

      if (!hasAny) {
        const emptyLi = document.createElement('li');
        emptyLi.className = 'summary-empty';
        emptyLi.textContent = 'Пока ничего не выбрано — отметьте зоны шумоизоляции или дополнительные услуги слева.';
        summaryListEl.appendChild(emptyLi);
      } else {
        state.zones.forEach(function (key) {
          const li = document.createElement('li');
          const title = document.createElement('span');
          title.textContent = ZONE_LABELS[key] || key;
          const cat = document.createElement('span');
          cat.className = 'summary-item-cat';
          cat.textContent = 'Шумоизоляция';
          li.appendChild(title);
          li.appendChild(cat);
          summaryListEl.appendChild(li);
        });

        state.addons.forEach(function (name) {
          const li = document.createElement('li');
          const title = document.createElement('span');
          title.textContent = name;
          const cat = document.createElement('span');
          cat.className = 'summary-item-cat';
          cat.textContent = 'Услуга';
          li.appendChild(title);
          li.appendChild(cat);
          summaryListEl.appendChild(li);
        });
      }
    }

    // Update messenger links
    const lines = buildConfigSummaryLines();
    let msg = 'Здравствуйте! Хочу рассчитать стоимость и сроки работ в Студии ИКО.';
    if (lines.length > 0) {
      msg += '\n' + lines.join('\n') + '\n(Ориентир шумоизоляции: уровень ' + zoneCount + '/4)';
    }

    if (summaryWa) {
      summaryWa.setAttribute('href', buildMessengerUrl('whatsapp', msg));
    }
    if (summaryTg) {
      summaryTg.setAttribute('href', buildMessengerUrl('telegram', msg));
    }

    // Sync badge in booking form
    if (attachedConfig && attachedText) {
      if (lines.length > 0) {
        attachedConfig.hidden = false;
        attachedText.textContent = lines.join(' · ');
      } else {
        attachedConfig.hidden = true;
        attachedText.textContent = '';
      }
    }
  }

  function toggleZone(key) {
    if (!key || !ZONE_LABELS[key]) return;
    if (state.zones.has(key)) {
      state.zones.delete(key);
    } else {
      state.zones.add(key);
    }
    renderConfigurator();
  }

  function toggleAddon(name) {
    if (!name) return;
    if (state.addons.has(name)) {
      state.addons.delete(name);
    } else {
      state.addons.add(name);
    }
    renderConfigurator();
  }

  zoneButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      toggleZone(btn.getAttribute('data-zone'));
    });
  });

  zoneSvgGroups.forEach(function (group) {
    group.addEventListener('click', function () {
      toggleZone(group.getAttribute('data-zone-svg'));
    });
    group.addEventListener('keydown', function (event) {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        toggleZone(group.getAttribute('data-zone-svg'));
      }
    });
  });

  addonButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      toggleAddon(btn.getAttribute('data-addon'));
    });
  });

  if (resetBtn) {
    resetBtn.addEventListener('click', function () {
      state.zones.clear();
      state.addons.clear();
      renderConfigurator();
    });
  }

  // Service card quick picks
  pickZoneBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const target = document.getElementById('acoustic');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  pickAddonBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const addon = btn.getAttribute('data-pick-addon');
      if (addon && !state.addons.has(addon)) {
        state.addons.add(addon);
        renderConfigurator();
      }
      const target = document.getElementById('acoustic');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  renderConfigurator();

  // Booking form validation & submission
  function clearErrors() {
    if (errorName) errorName.textContent = '';
    if (errorPhone) errorPhone.textContent = '';
    if (errorCar) errorCar.textContent = '';
    if (nameInput) nameInput.classList.remove('is-invalid');
    if (phoneInput) phoneInput.classList.remove('is-invalid');
    if (carInput) carInput.classList.remove('is-invalid');
    if (formStatus) {
      formStatus.textContent = '';
      formStatus.classList.remove('is-error');
    }
  }

  if (form) {
    const submitButtons = form.querySelectorAll('button[type="submit"]');
    submitButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeChannel = btn.getAttribute('data-channel') || 'whatsapp';
      });
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      clearErrors();

      // Honeypot check
      if (hpInput && hpInput.value.trim() !== '') {
        if (formStatus) {
          formStatus.textContent = 'Заявка обработана.';
        }
        return;
      }

      const name = nameInput ? nameInput.value.trim() : '';
      const phone = phoneInput ? phoneInput.value.trim() : '';
      const car = carInput ? carInput.value.trim() : '';
      const digits = phone.replace(/\D/g, '');

      let valid = true;

      if (name.length < 2) {
        valid = false;
        if (errorName) errorName.textContent = 'Укажите имя (минимум 2 символа).';
        if (nameInput) nameInput.classList.add('is-invalid');
      }

      if (digits.length < 10 || digits.length > 15) {
        valid = false;
        if (errorPhone) errorPhone.textContent = 'Введите корректный номер телефона.';
        if (phoneInput) phoneInput.classList.add('is-invalid');
      }

      if (car.length > 600) {
        valid = false;
        if (errorCar) errorCar.textContent = 'Сообщение слишком длинное (максимум 600 символов).';
        if (carInput) carInput.classList.add('is-invalid');
      }

      if (!valid) {
        if (formStatus) {
          formStatus.textContent = 'Проверьте, пожалуйста, выделенные поля.';
          formStatus.classList.add('is-error');
        }
        return;
      }

      const lines = [
        'Здравствуйте! Заявка с сайта Студии ИКО.',
        'Имя: ' + name,
        'Телефон: ' + phone
      ];

      if (car) {
        lines.push('Автомобиль / задача: ' + car);
      }

      const configLines = buildConfigSummaryLines();
      if (configLines.length > 0) {
        lines.push('---');
        configLines.forEach(function (line) {
          lines.push(line);
        });
      }

      const url = buildMessengerUrl(activeChannel, lines.join('\n'));
      const channelLabel = activeChannel === 'telegram' ? 'Telegram' : 'WhatsApp';

      if (formStatus) {
        formStatus.textContent = 'Открываем ' + channelLabel + ' с готовым текстом заявки...';
      }

      window.open(url, '_blank', 'noopener,noreferrer');
    });
  }

  // Reveal animations
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length > 0) {
    const observer = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -30px 0px'
    });

    revealEls.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add('is-visible');
    });
  }
})();
