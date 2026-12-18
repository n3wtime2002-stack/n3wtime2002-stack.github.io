(function () {
  'use strict';

  var WHATSAPP_BASE = 'https://wa.me/79522034045';
  var TELEGRAM_URL = 'https://t.me/Imperia_K_SPB';

  var BUILDER_DATA = [
    {
      id: 'injections',
      label: 'Лицо · Инъекции',
      directionValue: 'Инъекционная косметология',
      items: [
        { id: 'lips', name: 'Контурная пластика губ', note: 'Аккуратная коррекция формы и объёма' },
        { id: 'contour', name: 'Контурная пластика лица', note: 'Индивидуальный подбор зоны на консультации' },
        { id: 'dysport', name: 'Ботулинотерапия Диспорт', note: 'Коррекция мимических морщин' },
        { id: 'biorev', name: 'Биоревитализация', note: 'Глубокое увлажнение и поддержка кожи' }
      ]
    },
    {
      id: 'hardware',
      label: 'Лицо · Аппаратка',
      directionValue: 'Аппаратная косметология',
      items: [
        { id: 'rf', name: 'RF-лифтинг', note: 'Повышение плотности и тонуса кожи' },
        { id: 'smas', name: 'SMAS-лифтинг', note: 'Аппаратная подтяжка и чёткость овала' },
        { id: 'hw-consult', name: 'Консультация по аппаратным методикам', note: 'Подбор подходящего протокола' }
      ]
    },
    {
      id: 'care',
      label: 'Уходы и пилинги',
      directionValue: 'Уходы, чистки и пилинги',
      items: [
        { id: 'cleaning', name: 'Чистка лица', note: 'Деликатное очищение и обновление кожи' },
        { id: 'peeling', name: 'Пилинг', note: 'Подбор состава по типу и состоянию кожи' },
        { id: 'facial', name: 'Уходовая процедура', note: 'Восстановление, комфорт и сияние кожи' }
      ]
    },
    {
      id: 'massage',
      label: 'Тело и массаж',
      directionValue: 'Массаж',
      items: [
        { id: 'massage-relax', name: 'Массаж тела', note: 'Снятие напряжения и восстановление' },
        { id: 'massage-course', name: 'Подбор курса массажа', note: 'Согласование частоты и зон визита' }
      ]
    },
    {
      id: 'beauty',
      label: 'Перманент / Депиляция',
      directionValue: 'Перманентный макияж',
      items: [
        { id: 'pmu', name: 'Перманентный макияж', note: 'Естественное подчёркивание черт' },
        { id: 'depilation', name: 'Депиляция', note: 'Деликатное удаление нежелательных волос' },
        { id: 'sugaring', name: 'Шугаринг', note: 'Бережная сахарная депиляция' }
      ]
    }
  ];

  var state = {
    activeCategory: 'injections',
    selected: [],
    lastSubmitChannel: 'whatsapp'
  };

  function byId(id) {
    return document.getElementById(id);
  }

  function clearNode(node) {
    while (node.firstChild) {
      node.removeChild(node.firstChild);
    }
  }

  function copyText(text) {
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
    try {
      var area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.left = '-9999px';
      document.body.appendChild(area);
      area.select();
      var ok = document.execCommand('copy');
      document.body.removeChild(area);
      return ok;
    } catch (e) {
      return false;
    }
  }

  function openExternal(url) {
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  /* Header scroll */
  function initHeader() {
    var header = byId('siteHeader');
    if (!header) return;
    function onScroll() {
      header.classList.toggle('is-scrolled', window.scrollY > 24);
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* Mobile drawer */
  function initDrawer() {
    var burger = byId('burgerBtn');
    var drawer = byId('mobileDrawer');
    var backdrop = byId('drawerBackdrop');
    var closeBtn = byId('drawerClose');
    if (!burger || !drawer || !backdrop || !closeBtn) return;

    function open() {
      backdrop.hidden = false;
      requestAnimationFrame(function () {
        backdrop.classList.add('is-open');
        drawer.classList.add('is-open');
      });
      drawer.setAttribute('aria-hidden', 'false');
      burger.setAttribute('aria-expanded', 'true');
      document.body.classList.add('drawer-open');
    }

    function close() {
      backdrop.classList.remove('is-open');
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      burger.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('drawer-open');
      window.setTimeout(function () {
        if (!drawer.classList.contains('is-open')) {
          backdrop.hidden = true;
        }
      }, 320);
    }

    burger.addEventListener('click', open);
    closeBtn.addEventListener('click', close);
    backdrop.addEventListener('click', close);

    drawer.querySelectorAll('a[href^="#"]').forEach(function (link) {
      link.addEventListener('click', close);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && drawer.classList.contains('is-open')) {
        close();
      }
    });
  }

  /* Live Moscow time status */
  function initLiveStatus() {
    var wrap = byId('liveStatus');
    var text = byId('liveStatusText');
    if (!wrap || !text) return;

    try {
      var now = new Date();
      var hourStr = new Intl.DateTimeFormat('ru-RU', {
        timeZone: 'Europe/Moscow',
        hour: 'numeric',
        hour12: false
      }).format(now);
      var hour = parseInt(hourStr, 10);
      var isOpen = hour >= 10 && hour < 21;
      wrap.classList.toggle('is-open', isOpen);
      text.textContent = isOpen
        ? 'Сейчас ориентировочно открыто (по записи, время МСК)'
        : 'Сейчас приём закрыт — можно написать для записи онлайн';
    } catch (e) {
      text.textContent = 'Ежедневно, ориентировочно 10:00 – 21:00 (по записи)';
    }
  }

  /* Visit Builder */
  function isSelected(itemId) {
    return state.selected.some(function (entry) {
      return entry.id === itemId;
    });
  }

  function countInCategory(catId) {
    return state.selected.filter(function (entry) {
      return entry.catId === catId;
    }).length;
  }

  function toggleProcedure(cat, item) {
    var idx = state.selected.findIndex(function (entry) {
      return entry.id === item.id;
    });
    if (idx >= 0) {
      state.selected.splice(idx, 1);
    } else {
      state.selected.push({
        id: item.id,
        name: item.name,
        catId: cat.id,
        catLabel: cat.label
      });
    }
    renderBuilder();
  }

  function buildVisitMessage() {
    if (state.selected.length === 0) {
      return 'Здравствуйте! Хочу записаться в «Империя К» на консультацию и подобрать уход.';
    }
    var lines = ['Здравствуйте! Хочу записаться в «Империя К».', 'Выбранные процедуры:'];
    state.selected.forEach(function (entry) {
      lines.push('— ' + entry.name + ' (' + entry.catLabel + ')');
    });
    lines.push('Подскажите, пожалуйста, ближайшие свободные окна и стоимость.');
    return lines.join('\n');
  }

  function renderBuilder() {
    var tabsEl = byId('builderTabs');
    var listEl = byId('builderList');
    var catLabelEl = byId('builderCategoryLabel');
    var countEl = byId('summaryCount');
    var emptyEl = byId('summaryEmpty');
    var itemsEl = byId('summaryItems');
    var waBtn = byId('builderWaBtn');
    var resetBtn = byId('builderResetBtn');
    var feedbackEl = byId('builderFeedback');

    if (!tabsEl || !listEl || !itemsEl) return;

    clearNode(tabsEl);
    BUILDER_DATA.forEach(function (cat) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'builder-tab' + (cat.id === state.activeCategory ? ' is-active' : '');
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', String(cat.id === state.activeCategory));

      var labelSpan = document.createElement('span');
      labelSpan.textContent = cat.label;
      btn.appendChild(labelSpan);

      var cnt = countInCategory(cat.id);
      if (cnt > 0) {
        var badge = document.createElement('span');
        badge.className = 'tab-badge';
        badge.textContent = String(cnt);
        btn.appendChild(badge);
      }

      btn.addEventListener('click', function () {
        state.activeCategory = cat.id;
        renderBuilder();
      });

      tabsEl.appendChild(btn);
    });

    var currentCat = BUILDER_DATA.find(function (c) {
      return c.id === state.activeCategory;
    }) || BUILDER_DATA[0];

    catLabelEl.textContent = currentCat.label;
    clearNode(listEl);

    currentCat.items.forEach(function (item) {
      var active = isSelected(item.id);
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'proc-btn' + (active ? ' is-selected' : '');
      btn.setAttribute('aria-pressed', String(active));

      var textWrap = document.createElement('span');
      textWrap.className = 'proc-text';

      var nameEl = document.createElement('span');
      nameEl.className = 'proc-name';
      nameEl.textContent = item.name;

      var noteEl = document.createElement('span');
      noteEl.className = 'proc-note';
      noteEl.textContent = item.note;

      textWrap.appendChild(nameEl);
      textWrap.appendChild(noteEl);

      var checkEl = document.createElement('span');
      checkEl.className = 'proc-check';
      checkEl.setAttribute('aria-hidden', 'true');
      checkEl.textContent = active ? '✓' : '+';

      btn.appendChild(textWrap);
      btn.appendChild(checkEl);

      btn.addEventListener('click', function () {
        toggleProcedure(currentCat, item);
        if (feedbackEl) feedbackEl.textContent = '';
      });

      listEl.appendChild(btn);
    });

    countEl.textContent = String(state.selected.length);
    emptyEl.hidden = state.selected.length > 0;
    resetBtn.hidden = state.selected.length === 0;

    clearNode(itemsEl);
    state.selected.forEach(function (entry) {
      var li = document.createElement('li');
      li.className = 'summary-item';

      var info = document.createElement('span');
      info.className = 'summary-item-name';
      info.textContent = entry.name;

      var catSpan = document.createElement('span');
      catSpan.className = 'summary-item-cat';
      catSpan.textContent = entry.catLabel;
      info.appendChild(catSpan);

      var rm = document.createElement('button');
      rm.type = 'button';
      rm.className = 'summary-remove';
      rm.setAttribute('aria-label', 'Убрать ' + entry.name);
      rm.textContent = '×';
      rm.addEventListener('click', function () {
        state.selected = state.selected.filter(function (s) {
          return s.id !== entry.id;
        });
        renderBuilder();
      });

      li.appendChild(info);
      li.appendChild(rm);
      itemsEl.appendChild(li);
    });

    waBtn.href = WHATSAPP_BASE + '?text=' + encodeURIComponent(buildVisitMessage());
  }

  function initBuilderActions() {
    var tgBtn = byId('builderTgBtn');
    var resetBtn = byId('builderResetBtn');
    var toFormBtn = byId('builderToFormBtn');
    var feedbackEl = byId('builderFeedback');

    if (tgBtn) {
      tgBtn.addEventListener('click', function () {
        var msg = buildVisitMessage();
        copyText(msg).then(function (copied) {
          if (feedbackEl) {
            feedbackEl.textContent = copied
              ? 'Список скопирован — вставьте его в чат @Imperia_K_SPB.'
              : 'Открываем Telegram @Imperia_K_SPB.';
          }
          openExternal(TELEGRAM_URL);
        });
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        state.selected = [];
        renderBuilder();
        if (feedbackEl) feedbackEl.textContent = '';
      });
    }

    if (toFormBtn) {
      toFormBtn.addEventListener('click', function () {
        var msgField = byId('clientMessage');
        var dirField = byId('clientDirection');
        var nameField = byId('clientName');
        var contacts = byId('contacts');

        if (msgField && state.selected.length > 0) {
          var names = state.selected.map(function (s) {
            return '— ' + s.name;
          }).join('\n');
          msgField.value = 'Интересуют процедуры:\n' + names;
        }
        if (dirField && state.selected.length > 0) {
          var firstCat = BUILDER_DATA.find(function (c) {
            return c.id === state.selected[0].catId;
          });
          if (firstCat) {
            dirField.value = firstCat.directionValue;
          }
        }
        if (contacts) {
          contacts.scrollIntoView({ behavior: 'smooth' });
        }
        if (nameField) {
          window.setTimeout(function () {
            nameField.focus({ preventScroll: true });
          }, 450);
        }
      });
    }

    renderBuilder();
  }

  /* Services Filter & Builder Jump */
  function initServices() {
    var filterWrap = byId('servicesFilter');
    var grid = byId('servicesGrid');
    if (!filterWrap || !grid) return;

    var buttons = filterWrap.querySelectorAll('.filter-btn');
    var cards = grid.querySelectorAll('.service-card');

    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var filter = btn.getAttribute('data-filter');
        buttons.forEach(function (b) {
          var active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', String(active));
        });
        cards.forEach(function (card) {
          var dir = card.getAttribute('data-direction');
          card.hidden = filter !== 'all' && dir !== filter;
        });
      });
    });

    grid.querySelectorAll('[data-open-builder]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var targetCat = btn.getAttribute('data-open-builder');
        if (targetCat) {
          state.activeCategory = targetCat;
          renderBuilder();
        }
        var builder = byId('builder');
        if (builder) {
          builder.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  }

  /* Booking Form */
  function initBookingForm() {
    var form = byId('bookingForm');
    if (!form) return;

    var nameInput = byId('clientName');
    var contactInput = byId('clientContact');
    var dirInput = byId('clientDirection');
    var msgInput = byId('clientMessage');
    var hpInput = byId('website');
    var nameErr = byId('clientNameError');
    var contactErr = byId('clientContactError');
    var statusEl = byId('formStatus');

    form.querySelectorAll('button[type="submit"]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.lastSubmitChannel = btn.getAttribute('data-channel') || 'whatsapp';
      });
    });

    function clearErrors() {
      nameErr.textContent = '';
      contactErr.textContent = '';
      nameInput.classList.remove('is-invalid');
      contactInput.classList.remove('is-invalid');
      statusEl.textContent = '';
      statusEl.classList.remove('is-error');
    }

    nameInput.addEventListener('input', function () {
      nameErr.textContent = '';
      nameInput.classList.remove('is-invalid');
    });

    contactInput.addEventListener('input', function () {
      contactErr.textContent = '';
      contactInput.classList.remove('is-invalid');
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      clearErrors();

      if (hpInput && hpInput.value.trim() !== '') {
        statusEl.textContent = 'Заявка обработана.';
        return;
      }

      var name = nameInput.value.trim();
      var contact = contactInput.value.trim();
      var direction = dirInput.value;
      var note = msgInput.value.trim();

      var valid = true;
      if (name.length < 2) {
        nameErr.textContent = 'Укажите ваше имя (от 2 символов).';
        nameInput.classList.add('is-invalid');
        valid = false;
      }
      if (contact.length < 4) {
        contactErr.textContent = 'Укажите номер телефона или Telegram.';
        contactInput.classList.add('is-invalid');
        valid = false;
      }
      if (!valid) {
        statusEl.textContent = 'Пожалуйста, проверьте обязательные поля.';
        statusEl.classList.add('is-error');
        return;
      }

      var lines = [
        'Здравствуйте! Заявка на запись в «Империя К».',
        'Имя: ' + name,
        'Контакт: ' + contact,
        'Направление: ' + direction
      ];
      if (note) {
        lines.push('Комментарий: ' + note);
      }
      var text = lines.join('\n');

      if (state.lastSubmitChannel === 'telegram') {
        copyText(text).then(function (copied) {
          statusEl.textContent = copied
            ? 'Текст заявки скопирован — откроется Telegram @Imperia_K_SPB, просто вставьте сообщение.'
            : 'Открываем Telegram @Imperia_K_SPB.';
          openExternal(TELEGRAM_URL);
        });
      } else {
        statusEl.textContent = 'Открываем WhatsApp с готовым текстом заявки.';
        openExternal(WHATSAPP_BASE + '?text=' + encodeURIComponent(text));
      }
    });
  }

  /* Scroll Reveal */
  function initReveal() {
    var nodes = document.querySelectorAll('.reveal');
    if (!nodes.length) return;

    if (!('IntersectionObserver' in window)) {
      nodes.forEach(function (n) {
        n.classList.add('is-visible');
      });
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -24px 0px' });

    nodes.forEach(function (node) {
      observer.observe(node);
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initHeader();
    initDrawer();
    initLiveStatus();
    initBuilderActions();
    initServices();
    initBookingForm();
    initReveal();
  });
})();
