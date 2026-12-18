'use strict';

(function () {
  var WA_PHONE = '79217902109';
  var TG_URL = 'https://t.me/epileto';

  var ZONES = {
    underarms: 'Подмышки',
    upper_lip: 'Верхняя губа',
    bikini_classic: 'Бикини классическое',
    bikini_deep: 'Бикини глубокое',
    lower_legs: 'Голени',
    full_legs: 'Ноги полностью',
    half_arms: 'Руки до локтя',
    full_arms: 'Руки полностью'
  };

  var EXCLUSIVE_PAIRS = {
    bikini_classic: 'bikini_deep',
    bikini_deep: 'bikini_classic',
    lower_legs: 'full_legs',
    full_legs: 'lower_legs',
    half_arms: 'full_arms',
    full_arms: 'half_arms'
  };

  var PRESETS = {
    basic: {
      label: 'Базовый комплекс',
      zones: ['underarms', 'bikini_deep']
    },
    comfort: {
      label: 'Комфорт',
      zones: ['underarms', 'bikini_deep', 'lower_legs']
    },
    full: {
      label: 'Всё тело',
      zones: ['underarms', 'bikini_deep', 'full_legs', 'full_arms']
    }
  };

  var EXTRAS = {
    smas: 'SMAS-лифтинг',
    rf: 'RF-лифтинг',
    ipl: 'IPL-процедуры',
    care: 'Эстетический уход'
  };

  var state = {
    zones: new Set(),
    extras: new Set()
  };

  function pluralizeItems(count) {
    var mod10 = count % 10;
    var mod100 = count % 100;
    if (mod10 === 1 && mod100 !== 11) {
      return count + ' позиция';
    }
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
      return count + ' позиции';
    }
    return count + ' позиций';
  }

  function copyToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () {
        return true;
      }).catch(function () {
        return fallbackCopy(text);
      });
    }
    return Promise.resolve(fallbackCopy(text));
  }

  function fallbackCopy(text) {
    var area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.left = '-9999px';
    document.body.appendChild(area);
    area.select();
    var ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (err) {
      ok = false;
    }
    document.body.removeChild(area);
    return ok;
  }

  function openExternal(url) {
    var win = window.open(url, '_blank', 'noopener,noreferrer');
    if (win) {
      win.opener = null;
    }
  }

  function setStatus(el, message, isError) {
    if (!el) return;
    el.textContent = message;
    el.classList.toggle('is-error', Boolean(isError));
  }

  /* Header scroll state */
  var header = document.getElementById('siteHeader');
  function updateHeader() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 16);
  }
  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();

  /* Mobile drawer */
  var menuToggle = document.getElementById('menuToggle');
  var drawer = document.getElementById('mobileDrawer');
  var drawerClose = document.getElementById('drawerClose');
  var backdrop = document.getElementById('drawerBackdrop');

  function setDrawerOpen(open) {
    if (!drawer || !backdrop || !menuToggle) return;
    drawer.classList.toggle('is-open', open);
    drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
    menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) {
      backdrop.hidden = false;
      requestAnimationFrame(function () {
        backdrop.classList.add('is-open');
      });
      document.body.style.overflow = 'hidden';
      if (drawerClose) drawerClose.focus();
    } else {
      backdrop.classList.remove('is-open');
      document.body.style.overflow = '';
      setTimeout(function () {
        if (!drawer.classList.contains('is-open')) {
          backdrop.hidden = true;
        }
      }, 280);
    }
  }

  if (menuToggle) {
    menuToggle.addEventListener('click', function () {
      setDrawerOpen(true);
    });
  }
  if (drawerClose) {
    drawerClose.addEventListener('click', function () {
      setDrawerOpen(false);
      if (menuToggle) menuToggle.focus();
    });
  }
  if (backdrop) {
    backdrop.addEventListener('click', function () {
      setDrawerOpen(false);
    });
  }
  if (drawer) {
    var drawerLinks = drawer.querySelectorAll('a[href^="#"]');
    drawerLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        setDrawerOpen(false);
      });
    });
  }
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && drawer && drawer.classList.contains('is-open')) {
      setDrawerOpen(false);
      if (menuToggle) menuToggle.focus();
    }
  });

  /* Zone builder */
  var presetButtons = document.querySelectorAll('.preset-btn[data-preset]');
  var zoneChips = document.querySelectorAll('.zone-chip[data-zone]');
  var extraChips = document.querySelectorAll('.zone-chip[data-extra]');
  var resetBtn = document.getElementById('resetZones');

  var summaryCount = document.getElementById('summaryCount');
  var summaryEmpty = document.getElementById('summaryEmpty');
  var summaryPresetWrap = document.getElementById('summaryPresetWrap');
  var summaryPresetName = document.getElementById('summaryPresetName');
  var summaryZonesWrap = document.getElementById('summaryZonesWrap');
  var summaryZonesList = document.getElementById('summaryZonesList');
  var summaryExtrasWrap = document.getElementById('summaryExtrasWrap');
  var summaryExtrasList = document.getElementById('summaryExtrasList');
  var summaryCourseNote = document.getElementById('summaryCourseNote');
  var zonesStatus = document.getElementById('zonesStatus');
  var sendZonesWa = document.getElementById('sendZonesWa');
  var sendZonesTg = document.getElementById('sendZonesTg');

  function getActivePresetKey() {
    var keys = Object.keys(PRESETS);
    for (var i = 0; i < keys.length; i += 1) {
      var key = keys[i];
      var presetZones = PRESETS[key].zones;
      if (state.zones.size === presetZones.length) {
        var allMatch = presetZones.every(function (z) {
          return state.zones.has(z);
        });
        if (allMatch) return key;
      }
    }
    return null;
  }

  function renderList(listEl, labels) {
    while (listEl.firstChild) {
      listEl.removeChild(listEl.firstChild);
    }
    labels.forEach(function (label) {
      var li = document.createElement('li');
      li.textContent = label;
      listEl.appendChild(li);
    });
  }

  function updateBuilderUI() {
    var activePreset = getActivePresetKey();

    presetButtons.forEach(function (btn) {
      var isActive = btn.getAttribute('data-preset') === activePreset;
      btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });

    zoneChips.forEach(function (chip) {
      var key = chip.getAttribute('data-zone');
      chip.setAttribute('aria-pressed', state.zones.has(key) ? 'true' : 'false');
    });

    extraChips.forEach(function (chip) {
      var key = chip.getAttribute('data-extra');
      chip.setAttribute('aria-pressed', state.extras.has(key) ? 'true' : 'false');
    });

    var total = state.zones.size + state.extras.size;
    if (summaryCount) summaryCount.textContent = pluralizeItems(total);
    if (resetBtn) resetBtn.hidden = total === 0;
    if (summaryEmpty) summaryEmpty.hidden = total > 0;

    if (summaryPresetWrap && summaryPresetName) {
      if (activePreset) {
        summaryPresetWrap.hidden = false;
        summaryPresetName.textContent = PRESETS[activePreset].label;
      } else {
        summaryPresetWrap.hidden = true;
        summaryPresetName.textContent = '';
      }
    }

    var zoneLabels = Array.from(state.zones).map(function (k) { return ZONES[k]; });
    var extraLabels = Array.from(state.extras).map(function (k) { return EXTRAS[k]; });

    if (summaryZonesWrap && summaryZonesList) {
      summaryZonesWrap.hidden = zoneLabels.length === 0;
      renderList(summaryZonesList, zoneLabels);
    }

    if (summaryExtrasWrap && summaryExtrasList) {
      summaryExtrasWrap.hidden = extraLabels.length === 0;
      renderList(summaryExtrasList, extraLabels);
    }

    if (summaryCourseNote) {
      if (state.zones.size > 0 && state.extras.size > 0) {
        summaryCourseNote.textContent = 'Совместимость лазерной эпиляции и выбранных аппаратных процедур специалист уточнит на приёме и составит комфортный график.';
      } else if (state.zones.size > 0) {
        summaryCourseNote.textContent = 'Для стойкого результата обычно требуется курс процедур. Точное количество сеансов, интервал и мощность специалист подбирает индивидуально.';
      } else if (state.extras.size > 0) {
        summaryCourseNote.textContent = 'Перед аппаратной процедурой проводится консультация: специалист оценит состояние кожи, противопоказания и подберёт протокол.';
      } else {
        summaryCourseNote.textContent = 'Специалист подбирает параметры индивидуально на первом визите с учётом фототипа кожи и особенностей роста волос.';
      }
    }

    setStatus(zonesStatus, '', false);
  }

  function buildZonesMessage() {
    var lines = ['Здравствуйте! Хочу записаться в студию «Лето».'];
    var activePreset = getActivePresetKey();
    if (activePreset) {
      lines.push('Формат: ' + PRESETS[activePreset].label + '.');
    }
    if (state.zones.size > 0) {
      var zList = Array.from(state.zones).map(function (k) { return ZONES[k]; }).join(', ');
      lines.push('Лазерная эпиляция: ' + zList + '.');
    }
    if (state.extras.size > 0) {
      var eList = Array.from(state.extras).map(function (k) { return EXTRAS[k]; }).join(', ');
      lines.push('Дополнительно интересует: ' + eList + '.');
    }
    lines.push('Подскажите, пожалуйста, актуальную стоимость и ближайшие свободные окна.');
    return lines.join('\n');
  }

  presetButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var key = btn.getAttribute('data-preset');
      var preset = PRESETS[key];
      if (!preset) return;
      if (getActivePresetKey() === key) {
        state.zones.clear();
      } else {
        state.zones = new Set(preset.zones);
      }
      updateBuilderUI();
    });
  });

  zoneChips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      var key = chip.getAttribute('data-zone');
      if (!key) return;
      if (state.zones.has(key)) {
        state.zones.delete(key);
      } else {
        var opposite = EXCLUSIVE_PAIRS[key];
        if (opposite && state.zones.has(opposite)) {
          state.zones.delete(opposite);
        }
        state.zones.add(key);
      }
      updateBuilderUI();
    });
  });

  extraChips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      var key = chip.getAttribute('data-extra');
      if (!key) return;
      if (state.extras.has(key)) {
        state.extras.delete(key);
      } else {
        state.extras.add(key);
      }
      updateBuilderUI();
    });
  });

  if (resetBtn) {
    resetBtn.addEventListener('click', function () {
      state.zones.clear();
      state.extras.clear();
      updateBuilderUI();
    });
  }

  if (sendZonesWa) {
    sendZonesWa.addEventListener('click', function () {
      if (state.zones.size === 0 && state.extras.size === 0) {
        setStatus(zonesStatus, 'Выберите хотя бы одну зону или процедуру.', true);
        return;
      }
      var msg = buildZonesMessage();
      var url = 'https://wa.me/' + WA_PHONE + '?text=' + encodeURIComponent(msg);
      openExternal(url);
      setStatus(zonesStatus, 'Открываем WhatsApp с готовым текстом.', false);
    });
  }

  if (sendZonesTg) {
    sendZonesTg.addEventListener('click', function () {
      if (state.zones.size === 0 && state.extras.size === 0) {
        setStatus(zonesStatus, 'Выберите хотя бы одну зону или процедуру.', true);
        return;
      }
      var msg = buildZonesMessage();
      copyToClipboard(msg).then(function (copied) {
        if (copied) {
          setStatus(zonesStatus, 'Текст скопирован — вставьте его в чат @epileto.', false);
        } else {
          setStatus(zonesStatus, 'Открываем @epileto — укажите выбранные зоны в чате.', false);
        }
        openExternal(TG_URL);
      });
    });
  }

  updateBuilderUI();

  /* Services accordion */
  var accordion = document.getElementById('servicesAccordion');
  if (accordion) {
    var triggers = accordion.querySelectorAll('.service-trigger');
    triggers.forEach(function (trigger) {
      trigger.addEventListener('click', function () {
        var isExpanded = trigger.getAttribute('aria-expanded') === 'true';
        triggers.forEach(function (other) {
          var panelId = other.getAttribute('aria-controls');
          var panel = panelId ? document.getElementById(panelId) : null;
          other.setAttribute('aria-expanded', 'false');
          if (other.parentElement && other.parentElement.parentElement) {
            other.parentElement.parentElement.classList.remove('is-open');
          }
          if (panel) panel.hidden = true;
        });

        if (!isExpanded) {
          var targetId = trigger.getAttribute('aria-controls');
          var targetPanel = targetId ? document.getElementById(targetId) : null;
          trigger.setAttribute('aria-expanded', 'true');
          if (trigger.parentElement && trigger.parentElement.parentElement) {
            trigger.parentElement.parentElement.classList.add('is-open');
          }
          if (targetPanel) targetPanel.hidden = false;
        }
      });
    });
  }

  /* Quick links from services to builder / booking */
  var selectZoneButtons = document.querySelectorAll('[data-select-service]');
  selectZoneButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var zonesEl = document.getElementById('zones');
      if (zonesEl) zonesEl.scrollIntoView({ behavior: 'smooth' });
    });
  });

  var bookServiceButtons = document.querySelectorAll('[data-book-service]');
  var serviceSelect = document.getElementById('clientService');
  bookServiceButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var serviceName = btn.getAttribute('data-book-service');
      if (serviceSelect && serviceName) {
        serviceSelect.value = serviceName;
      }
      var contactsEl = document.getElementById('contacts');
      if (contactsEl) contactsEl.scrollIntoView({ behavior: 'smooth' });
    });
  });

  /* Booking form */
  var form = document.getElementById('bookingForm');
  var nameInput = document.getElementById('clientName');
  var phoneInput = document.getElementById('clientPhone');
  var noteInput = document.getElementById('clientNote');
  var hpInput = document.getElementById('website');
  var errorName = document.getElementById('errorName');
  var errorPhone = document.getElementById('errorPhone');
  var formStatus = document.getElementById('formStatus');
  var submitTelegramBtn = document.getElementById('submitTelegram');

  function validateForm() {
    var valid = true;
    var nameVal = nameInput ? nameInput.value.trim() : '';
    var phoneVal = phoneInput ? phoneInput.value.trim() : '';
    var digits = phoneVal.replace(/\D/g, '');

    if (errorName) errorName.textContent = '';
    if (errorPhone) errorPhone.textContent = '';
    if (nameInput) nameInput.classList.remove('is-invalid');
    if (phoneInput) phoneInput.classList.remove('is-invalid');

    if (nameVal.length < 2) {
      if (errorName) errorName.textContent = 'Введите имя (минимум 2 символа).';
      if (nameInput) nameInput.classList.add('is-invalid');
      valid = false;
    }

    if (digits.length < 10 || digits.length > 15) {
      if (errorPhone) errorPhone.textContent = 'Введите корректный номер телефона.';
      if (phoneInput) phoneInput.classList.add('is-invalid');
      valid = false;
    }

    return valid;
  }

  function buildBookingMessage() {
    var lines = ['Здравствуйте! Заявка на запись в студию «Лето».'];
    lines.push('Имя: ' + nameInput.value.trim());
    lines.push('Телефон: ' + phoneInput.value.trim());
    if (serviceSelect && serviceSelect.value) {
      lines.push('Направление: ' + serviceSelect.value);
    }
    var noteVal = noteInput ? noteInput.value.trim() : '';
    if (noteVal) {
      lines.push('Комментарий: ' + noteVal);
    }
    return lines.join('\n');
  }

  function handleBooking(channel) {
    setStatus(formStatus, '', false);

    if (hpInput && hpInput.value.trim() !== '') {
      setStatus(formStatus, 'Спасибо! Заявка принята.', false);
      if (form) form.reset();
      return;
    }

    if (!validateForm()) {
      setStatus(formStatus, 'Проверьте заполненные поля.', true);
      return;
    }

    var message = buildBookingMessage();

    if (channel === 'whatsapp') {
      var url = 'https://wa.me/' + WA_PHONE + '?text=' + encodeURIComponent(message);
      openExternal(url);
      setStatus(formStatus, 'Открываем WhatsApp с вашей заявкой.', false);
    } else {
      copyToClipboard(message).then(function (copied) {
        if (copied) {
          setStatus(formStatus, 'Заявка скопирована — вставьте её в чат @epileto.', false);
        } else {
          setStatus(formStatus, 'Открываем @epileto — напишите нам напрямую.', false);
        }
        openExternal(TG_URL);
      });
    }
  }

  if (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      handleBooking('whatsapp');
    });
  }

  if (submitTelegramBtn) {
    submitTelegramBtn.addEventListener('click', function () {
      handleBooking('telegram');
    });
  }

  /* Scroll reveal */
  var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var revealItems = document.querySelectorAll('.reveal');

  if (!prefersReduced && 'IntersectionObserver' in window && revealItems.length > 0) {
    document.documentElement.classList.add('js-ready');
    var observer = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -32px 0px' });

    revealItems.forEach(function (item) {
      observer.observe(item);
    });
  }
})();
