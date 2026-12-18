'use strict';

(function () {
  var TG_BASE = 'https://t.me/AbsoluteDetailing';
  var WA_BASE = 'https://wa.me/79299995573';

  /* ---------- LIVE MSK STATUS ---------- */
  function updateMskStatus() {
    var statusNodes = document.querySelectorAll('[data-msk-status]');
    var dotNodes = document.querySelectorAll('[data-status-dot]');
    if (!statusNodes.length) return;

    var hour = null;
    try {
      var parts = new Intl.DateTimeFormat('ru-RU', {
        timeZone: 'Europe/Moscow',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      }).formatToParts(new Date());

      for (var i = 0; i < parts.length; i += 1) {
        if (parts[i].type === 'hour') {
          hour = parseInt(parts[i].value, 10);
          break;
        }
      }
    } catch (_err) {
      hour = null;
    }

    var isOpen = hour !== null && hour >= 10 && hour < 23;
    var label = 'Ежедневно 10:00 – 23:00 МСК';

    if (hour !== null) {
      label = isOpen
        ? 'Открыто сейчас · до 23:00 МСК'
        : 'Сейчас закрыто · откроемся в 10:00 МСК';
    }

    statusNodes.forEach(function (node) {
      node.textContent = label;
    });

    dotNodes.forEach(function (dot) {
      dot.classList.toggle('is-open', isOpen);
    });
  }

  /* ---------- MOBILE DRAWER ---------- */
  function initDrawer() {
    var toggle = document.getElementById('menu-toggle');
    var drawer = document.getElementById('mobile-drawer');
    var backdrop = document.getElementById('drawer-backdrop');
    var closeBtn = document.getElementById('drawer-close');
    if (!toggle || !drawer || !backdrop || !closeBtn) return;

    function openDrawer() {
      drawer.hidden = false;
      backdrop.hidden = false;
      drawer.setAttribute('aria-hidden', 'false');
      toggle.setAttribute('aria-expanded', 'true');
      document.body.classList.add('drawer-open');
      closeBtn.focus();
    }

    function closeDrawer() {
      drawer.hidden = true;
      backdrop.hidden = true;
      drawer.setAttribute('aria-hidden', 'true');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('drawer-open');
      toggle.focus();
    }

    toggle.addEventListener('click', openDrawer);
    closeBtn.addEventListener('click', closeDrawer);
    backdrop.addEventListener('click', closeDrawer);

    document.querySelectorAll('[data-drawer-link]').forEach(function (link) {
      link.addEventListener('click', function () {
        drawer.hidden = true;
        backdrop.hidden = true;
        drawer.setAttribute('aria-hidden', 'true');
        toggle.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('drawer-open');
      });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !drawer.hidden) {
        closeDrawer();
      }
    });
  }

  /* ---------- PACKAGE CONFIGURATOR ---------- */
  var TIERS = {
    express: {
      name: 'Экспресс-уход',
      days: {
        sedan: [0.5, 0.5],
        crossover: [0.5, 1],
        suv: [0.5, 1]
      },
      cardDuration: {
        sedan: '3–5 ч',
        crossover: '4–6 ч',
        suv: '5–7 ч'
      },
      steps: [
        'Деликатная многофазная мойка кузова и проёмов',
        'Очистка дисков и насадок выхлопа',
        'Безопасная сушка и нанесение защитного состава для блеска',
        'Экспресс-уборка салона и очистка стёкол',
        'Финальный осмотр автомобиля перед выдачей'
      ]
    },
    ceramic: {
      name: 'Керамика + Полировка',
      days: {
        sedan: [1, 2],
        crossover: [2, 2],
        suv: [2, 3]
      },
      cardDuration: {
        sedan: '1–2 дня',
        crossover: '2 дня',
        suv: '2–3 дня'
      },
      steps: [
        'Глубокая мойка и химическая деконтаминация ЛКП',
        'Оклейка уплотнителей и нелакированного пластика',
        'Полировка кузова под контролем студийного освещения',
        'Обезжиривание и нанесение керамического покрытия',
        'Выдержка состава в боксе и контрольная проверка гидрофоба'
      ]
    },
    ppf: {
      name: 'Полная броня PPF',
      days: {
        sedan: [5, 7],
        crossover: [6, 8],
        suv: [7, 10]
      },
      cardDuration: {
        sedan: '5–7 дней',
        crossover: '6–8 дней',
        suv: '7–10 дней'
      },
      steps: [
        'Детальная мойка, очистка и инспекция ЛКП перед оклейкой',
        'Подготовительная полировка кузова при необходимости',
        'Аккуратная оклейка кузова полиуретановой плёнкой с подворотом краёв',
        'Выдержка и контрольная прогревка кромок в чистом боксе',
        'Финальная приёмка под линейным светом'
      ]
    }
  };

  var CLASSES = {
    sedan: 'Седан',
    crossover: 'Кроссовер',
    suv: 'Внедорожник'
  };

  var ADDONS = {
    pdr: {
      name: 'PDR',
      extraDays: [0, 0.5],
      noteByInspection: true
    },
    sound: {
      name: 'Шумоизоляция',
      extraDays: [2, 3],
      noteByInspection: false
    },
    interior: {
      name: 'Химчистка',
      extraDays: [1, 1],
      noteByInspection: false
    }
  };

  function formatDuration(minDays, maxDays, tierKey, classKey, hasAddons, hasPdr) {
    if (!hasAddons && tierKey === 'express') {
      return TIERS.express.cardDuration[classKey];
    }

    var lo = Math.max(1, Math.round(minDays));
    var hi = Math.max(lo, Math.ceil(maxDays));
    var base;

    if (lo === hi) {
      base = lo + ' ' + pluralDays(lo);
    } else {
      base = lo + '–' + hi + ' ' + pluralDays(hi);
    }

    return hasPdr ? base + ' (PDR по осмотру)' : base;
  }

  function pluralDays(n) {
    var mod10 = n % 10;
    var mod100 = n % 100;
    if (mod10 === 1 && mod100 !== 11) return 'день';
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return 'дня';
    return 'дней';
  }

  function buildMessengerUrl(base, text) {
    return base + '?text=' + encodeURIComponent(text);
  }

  function initConfigurator() {
    var state = {
      tier: 'ceramic',
      carClass: 'sedan',
      addons: {
        pdr: false,
        sound: false,
        interior: false
      }
    };

    var tierButtons = document.querySelectorAll('[data-tier]');
    var classButtons = document.querySelectorAll('[data-class]');
    var addonButtons = document.querySelectorAll('[data-addon]');
    var stepsList = document.getElementById('tier-steps');
    var summaryTier = document.getElementById('summary-tier');
    var summaryClass = document.getElementById('summary-class');
    var summaryAddons = document.getElementById('summary-addons');
    var summaryDuration = document.getElementById('summary-duration');
    var summaryTg = document.getElementById('summary-tg');
    var summaryWa = document.getElementById('summary-wa');
    var summaryCopy = document.getElementById('summary-copy');

    if (!stepsList || !summaryTier || !summaryTg || !summaryWa) return;

    function getSummaryMessage() {
      var tier = TIERS[state.tier];
      var selectedAddons = Object.keys(state.addons)
        .filter(function (k) { return state.addons[k]; })
        .map(function (k) { return ADDONS[k].name; });

      var lines = [
        'Здравствуйте! Интересует расчёт в Absolute Detailing.',
        'Уровень: ' + tier.name,
        'Класс авто: ' + CLASSES[state.carClass],
        'Дополнительно: ' + (selectedAddons.length ? selectedAddons.join(', ') : 'без доп. работ')
      ];
      return lines.join('\n');
    }

    function render() {
      var tier = TIERS[state.tier];

      tierButtons.forEach(function (btn) {
        var active = btn.getAttribute('data-tier') === state.tier;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-checked', active ? 'true' : 'false');
      });

      document.querySelectorAll('[data-tier-duration]').forEach(function (node) {
        var key = node.getAttribute('data-tier-duration');
        if (TIERS[key]) {
          node.textContent = TIERS[key].cardDuration[state.carClass];
        }
      });

      classButtons.forEach(function (btn) {
        var active = btn.getAttribute('data-class') === state.carClass;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-checked', active ? 'true' : 'false');
      });

      addonButtons.forEach(function (btn) {
        var key = btn.getAttribute('data-addon');
        btn.setAttribute('aria-pressed', state.addons[key] ? 'true' : 'false');
      });

      while (stepsList.firstChild) {
        stepsList.removeChild(stepsList.firstChild);
      }

      tier.steps.forEach(function (stepText, index) {
        var li = document.createElement('li');
        var num = document.createElement('span');
        num.className = 'step-num';
        num.textContent = '0' + (index + 1);
        var text = document.createElement('span');
        text.textContent = stepText;
        li.appendChild(num);
        li.appendChild(text);
        stepsList.appendChild(li);
      });

      var selectedAddons = [];
      var minDays = tier.days[state.carClass][0];
      var maxDays = tier.days[state.carClass][1];

      Object.keys(state.addons).forEach(function (key) {
        if (state.addons[key]) {
          selectedAddons.push(ADDONS[key].name);
          minDays += ADDONS[key].extraDays[0];
          maxDays += ADDONS[key].extraDays[1];
        }
      });

      summaryTier.textContent = tier.name;
      summaryClass.textContent = CLASSES[state.carClass];
      summaryAddons.textContent = selectedAddons.length ? selectedAddons.join(', ') : 'Не выбрано';
      summaryDuration.textContent = formatDuration(
        minDays,
        maxDays,
        state.tier,
        state.carClass,
        selectedAddons.length > 0,
        state.addons.pdr
      );

      var msg = getSummaryMessage();
      summaryTg.href = buildMessengerUrl(TG_BASE, msg);
      summaryWa.href = buildMessengerUrl(WA_BASE, msg);
    }

    tierButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var key = btn.getAttribute('data-tier');
        if (TIERS[key]) {
          state.tier = key;
          render();
        }
      });
    });

    classButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var key = btn.getAttribute('data-class');
        if (CLASSES[key]) {
          state.carClass = key;
          render();
        }
      });
    });

    addonButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var key = btn.getAttribute('data-addon');
        if (ADDONS[key]) {
          state.addons[key] = !state.addons[key];
          render();
        }
      });
    });

    if (summaryCopy && navigator.clipboard) {
      var copyTimer = null;
      summaryCopy.addEventListener('click', function () {
        navigator.clipboard.writeText(getSummaryMessage()).then(function () {
          summaryCopy.textContent = 'Скопировано';
          if (copyTimer) window.clearTimeout(copyTimer);
          copyTimer = window.setTimeout(function () {
            summaryCopy.textContent = 'Скопировать состав';
          }, 2200);
        }).catch(function () {
          summaryCopy.textContent = 'Не удалось скопировать';
        });
      });
    } else if (summaryCopy) {
      summaryCopy.hidden = true;
    }

    render();
  }

  /* ---------- SERVICE PREFILL ---------- */
  function initServicePrefill() {
    var select = document.getElementById('client-service');
    if (!select) return;

    document.querySelectorAll('[data-select-service]').forEach(function (link) {
      link.addEventListener('click', function () {
        var value = link.getAttribute('data-select-service');
        for (var i = 0; i < select.options.length; i += 1) {
          if (select.options[i].value === value) {
            select.selectedIndex = i;
            break;
          }
        }
      });
    });
  }

  /* ---------- BOOKING FORM ---------- */
  function initBookingForm() {
    var form = document.getElementById('booking-form');
    if (!form) return;

    var nameInput = document.getElementById('client-name');
    var phoneInput = document.getElementById('client-phone');
    var carInput = document.getElementById('client-car');
    var serviceInput = document.getElementById('client-service');
    var commentInput = document.getElementById('client-comment');
    var hpInput = document.getElementById('website');

    var errorName = document.getElementById('error-name');
    var errorPhone = document.getElementById('error-phone');
    var formStatus = document.getElementById('form-status');
    var activeChannel = 'tg';

    form.querySelectorAll('button[data-channel]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeChannel = btn.getAttribute('data-channel') || 'tg';
      });
    });

    function clearErrors() {
      errorName.textContent = '';
      errorPhone.textContent = '';
      nameInput.classList.remove('is-invalid');
      phoneInput.classList.remove('is-invalid');
      formStatus.textContent = '';
      formStatus.classList.remove('is-error');
    }

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      clearErrors();

      if (hpInput && hpInput.value.trim() !== '') {
        formStatus.textContent = 'Заявка принята.';
        form.reset();
        return;
      }

      var submitter = event.submitter;
      if (submitter && submitter.getAttribute('data-channel')) {
        activeChannel = submitter.getAttribute('data-channel');
      }

      var name = nameInput.value.trim();
      var phone = phoneInput.value.trim();
      var phoneDigits = phone.replace(/\D/g, '');
      var valid = true;

      if (name.length < 2) {
        errorName.textContent = 'Укажите ваше имя (минимум 2 символа).';
        nameInput.classList.add('is-invalid');
        valid = false;
      }

      if (phoneDigits.length < 10 || phoneDigits.length > 15) {
        errorPhone.textContent = 'Введите корректный номер телефона.';
        phoneInput.classList.add('is-invalid');
        valid = false;
      }

      if (!valid) {
        formStatus.textContent = 'Проверьте обязательные поля.';
        formStatus.classList.add('is-error');
        return;
      }

      var lines = [
        'Здравствуйте! Заявка с сайта Absolute Detailing.',
        'Имя: ' + name,
        'Телефон: ' + phone,
        'Услуга: ' + (serviceInput ? serviceInput.value : 'Консультация')
      ];

      var car = carInput ? carInput.value.trim() : '';
      if (car) lines.push('Автомобиль: ' + car);

      var comment = commentInput ? commentInput.value.trim() : '';
      if (comment) lines.push('Комментарий: ' + comment);

      var targetBase = activeChannel === 'wa' ? WA_BASE : TG_BASE;
      var targetLabel = activeChannel === 'wa' ? 'WhatsApp' : 'Telegram';
      var url = buildMessengerUrl(targetBase, lines.join('\n'));

      formStatus.textContent = 'Открываем ' + targetLabel + ' с готовой заявкой…';
      window.open(url, '_blank', 'noopener,noreferrer');
    });
  }

  updateMskStatus();
  window.setInterval(updateMskStatus, 60000);
  initDrawer();
  initConfigurator();
  initServicePrefill();
  initBookingForm();
})();
