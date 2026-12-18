(function () {
  'use strict';

  const CLINIC = {
    phoneDigits: '79206474747',
    telegramUrl: 'https://t.me/MedCosmoClinicSPb',
    whatsappBase: 'https://wa.me/79206474747',
    openHour: 11,
    closeHour: 20
  };

  /* ------------------------------------------------------------------------
     1. Live Moscow (MSK) Status & Year
     ------------------------------------------------------------------------ */
  function updateClinicStatus() {
    const yearEl = document.getElementById('current-year');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }

    const heroDot = document.getElementById('hero-status-dot');
    const heroText = document.getElementById('hero-status-text');
    const contactsText = document.getElementById('contacts-status-text');
    const drawerText = document.getElementById('drawer-status');

    try {
      const formatter = new Intl.DateTimeFormat('ru-RU', {
        timeZone: 'Europe/Moscow',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      });
      const parts = formatter.formatToParts(new Date());
      const hourPart = parts.find(function (p) { return p.type === 'hour'; });
      const minutePart = parts.find(function (p) { return p.type === 'minute'; });
      const hour = hourPart ? parseInt(hourPart.value, 10) : 0;
      const minute = minutePart ? minutePart.value : '00';
      const isOpen = hour >= CLINIC.openHour && hour < CLINIC.closeHour;
      const timeLabel = String(hour).padStart(2, '0') + ':' + minute;

      if (heroDot) {
        heroDot.classList.toggle('is-closed', !isOpen);
      }

      const shortStatus = isOpen
        ? 'Сейчас открыто · до 20:00 (МСК ' + timeLabel + ')'
        : 'Сейчас закрыто · с 11:00 (МСК ' + timeLabel + ')';

      if (heroText) heroText.textContent = shortStatus;
      if (drawerText) drawerText.textContent = shortStatus;
      if (contactsText) {
        contactsText.textContent = isOpen
          ? 'Сейчас открыто · по предварительной записи'
          : 'Откроется в 11:00 · по предварительной записи';
      }
    } catch (_err) {
      // Keep static fallback text if Intl timeZone is unavailable
    }
  }

  /* ------------------------------------------------------------------------
     2. Mobile Drawer
     ------------------------------------------------------------------------ */
  function initMobileDrawer() {
    const toggle = document.getElementById('menu-toggle');
    const drawer = document.getElementById('mobile-drawer');
    if (!toggle || !drawer) return;

    function openDrawer() {
      drawer.hidden = false;
      toggle.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
    }

    function closeDrawer() {
      drawer.hidden = true;
      toggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }

    toggle.addEventListener('click', function () {
      if (drawer.hidden) {
        openDrawer();
      } else {
        closeDrawer();
      }
    });

    drawer.querySelectorAll('[data-close-drawer]').forEach(function (el) {
      el.addEventListener('click', closeDrawer);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !drawer.hidden) {
        closeDrawer();
        toggle.focus();
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. Interactive Protocol Selector
     ------------------------------------------------------------------------ */
  const CONCERNS = {
    oval: 'Потеря чёткости овала',
    pigment: 'Пигментация и сосуды',
    dryness: 'Сухость и тусклый тон',
    wrinkles: 'Мимические морщины',
    density: 'Снижение плотности кожи'
  };

  const MODES = {
    hardware: { label: 'Аппаратные методики', tag: 'АППАРАТНЫЙ' },
    injection: { label: 'Инъекционные методики', tag: 'ИНЪЕКЦИОННЫЙ' },
    combined: { label: 'Комплексный подход', tag: 'КОМПЛЕКСНЫЙ' }
  };

  const PROTOCOLS = {
    oval: {
      hardware: {
        code: 'MK-01',
        title: 'Ультразвуковой лифтинг',
        summary: 'Точечное воздействие фокусированным ультразвуком на глубокие опорные структуры для подтяжки нижней трети без нарушения поверхности кожи.',
        procedures: ['SMAS-лифтинг Ultraformer III'],
        rehab: 'Без реабилитации'
      },
      injection: {
        code: 'MK-01',
        title: 'Армирование и поддержка контура',
        summary: 'Восстановление мягкотканной опоры и уплотнение дермы в зонах возрастных изменений с сохранением естественной мимики.',
        procedures: ['Коллагеностимуляторы', 'Контурная пластика (по показаниям)'],
        rehab: '1–3 дня'
      },
      combined: {
        code: 'MK-01',
        title: 'Глубокий лифтинг и уплотнение',
        summary: 'Поэтапное сочетание аппаратной подтяжки и инъекционной стимуляции синтеза коллагена для выраженного и устойчивого результата.',
        procedures: ['SMAS-лифтинг Ultraformer III', 'Коллагеностимуляторы', 'Биоревитализация'],
        rehab: '1–3 дня после инъекций'
      }
    },
    pigment: {
      hardware: {
        code: 'MK-02',
        title: 'Коррекция тона светом',
        summary: 'Прицельная фототерапия для уменьшения пигментных пятен, покраснений и поверхностной сосудистой сетки.',
        procedures: ['Фототерапия Lumecca IPL'],
        rehab: '1–2 дня (лёгкое покраснение)'
      },
      injection: {
        code: 'MK-02',
        title: 'Восстановление и осветление',
        summary: 'Подготовка и поддержка кожи инъекционными составами и мягким обновлением для выравнивания общего оттенка.',
        procedures: ['Мезотерапия', 'Биоревитализация', 'Медицинские пилинги'],
        rehab: '1–3 дня'
      },
      combined: {
        code: 'MK-02',
        title: 'Фототерапия и обновление кожи',
        summary: 'Световое удаление пигмента и сосудов в сочетании с увлажнением и уходом для чистого, ровного тона.',
        procedures: ['Фототерапия Lumecca IPL', 'Биоревитализация', 'Медицинские пилинги'],
        rehab: '1–3 дня'
      }
    },
    dryness: {
      hardware: {
        code: 'MK-03',
        title: 'Свежесть и ровный рельеф',
        summary: 'Деликатная аппаратная и уходовая поддержка для возвращения здорового оттенка и улучшения текстуры кожи.',
        procedures: ['Фототерапия Lumecca IPL (по показаниям)', 'Уходовые процедуры'],
        rehab: 'До 1 дня'
      },
      injection: {
        code: 'MK-03',
        title: 'Глубокое увлажнение',
        summary: 'Восполнение гидрорезерва дермы и клеточная поддержка для устранения стянутости и следов усталости.',
        procedures: ['Биоревитализация', 'Плазмотерапия', 'Мезотерапия'],
        rehab: '1–2 дня'
      },
      combined: {
        code: 'MK-03',
        title: 'Интенсивная ревитализация',
        summary: 'Обновление верхнего слоя кожи в паре с глубоким увлажнением для заметной свежести и мягкости.',
        procedures: ['Медицинские пилинги', 'Биоревитализация', 'Уходовые процедуры'],
        rehab: '1–2 дня'
      }
    },
    wrinkles: {
      hardware: {
        code: 'MK-04',
        title: 'Смягчение заломов и тонус',
        summary: 'Повышение упругости кожи и улучшение микрорельефа для тех, кто предпочитает начать без инъекций.',
        procedures: ['SMAS-лифтинг Ultraformer III (локальные зоны)', 'Уходовые процедуры'],
        rehab: 'Без реабилитации'
      },
      injection: {
        code: 'MK-04',
        title: 'Контроль мимической активности',
        summary: 'Точечное расслабление гиперактивных мышц с сохранением живого выражения лица и разглаживанием поверхностных линий.',
        procedures: ['Ботулинотерапия', 'Биоревитализация (для качества кожи)'],
        rehab: 'Без реабилитации'
      },
      combined: {
        code: 'MK-04',
        title: 'Гладкая мимика и качество дермы',
        summary: 'Работа одновременно с причиной мимических заломов и плотностью самой кожи в чувствительных зонах.',
        procedures: ['Ботулинотерапия', 'Биоревитализация', 'SMAS-лифтинг Ultraformer III'],
        rehab: '1–2 дня'
      }
    },
    density: {
      hardware: {
        code: 'MK-05',
        title: 'Аппаратное уплотнение',
        summary: 'Стимуляция ремоделирования тканей на разной глубине для возвращения упругости и более чёткого рельефа.',
        procedures: ['SMAS-лифтинг Ultraformer III', 'Фототерапия Lumecca IPL'],
        rehab: 'До 1 дня'
      },
      injection: {
        code: 'MK-05',
        title: 'Стимуляция собственного коллагена',
        summary: 'Курсовая инъекционная поддержка, направленная на постепенное повышение плотности и эластичности истончённой кожи.',
        procedures: ['Коллагеностимуляторы', 'Плазмотерапия', 'Биоревитализация'],
        rehab: '1–3 дня'
      },
      combined: {
        code: 'MK-05',
        title: 'Многоуровневое восстановление',
        summary: 'Комплексный протокол для уплотнения дермы, улучшения микроциркуляции и выравнивания тона.',
        procedures: ['SMAS-лифтинг Ultraformer III', 'Коллагеностимуляторы', 'Плазмотерапия'],
        rehab: '1–3 дня'
      }
    }
  };

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (_err) {
      ok = false;
    }
    document.body.removeChild(textarea);
    return ok;
  }

  function initProtocolSelector() {
    const concernButtons = Array.from(document.querySelectorAll('[data-concern]'));
    const modeButtons = Array.from(document.querySelectorAll('[data-mode]'));
    if (!concernButtons.length || !modeButtons.length) return;

    const codeEl = document.getElementById('protocol-code');
    const titleEl = document.getElementById('protocol-title');
    const summaryEl = document.getElementById('protocol-summary');
    const listEl = document.getElementById('protocol-list');
    const rehabEl = document.getElementById('protocol-rehab');
    const waLink = document.getElementById('protocol-wa');
    const tgBtn = document.getElementById('protocol-tg');
    const feedbackEl = document.getElementById('protocol-feedback');

    let activeConcern = 'oval';
    let activeMode = 'hardware';

    function buildMessage() {
      const data = PROTOCOLS[activeConcern][activeMode];
      return [
        'Здравствуйте! Хочу записаться на консультацию в МедКосмоКлиник.',
        'Задача: ' + CONCERNS[activeConcern] + '.',
        'Формат: ' + MODES[activeMode].label + '.',
        'Ориентир по протоколу: ' + data.procedures.join(', ') + '.'
      ].join(' ');
    }

    function render() {
      const data = PROTOCOLS[activeConcern][activeMode];
      const modeInfo = MODES[activeMode];

      if (codeEl) codeEl.textContent = data.code + ' / ' + modeInfo.tag;
      if (titleEl) titleEl.textContent = data.title;
      if (summaryEl) summaryEl.textContent = data.summary;
      if (rehabEl) rehabEl.textContent = data.rehab;

      if (listEl) {
        listEl.textContent = '';
        data.procedures.forEach(function (proc) {
          const li = document.createElement('li');
          li.textContent = proc;
          listEl.appendChild(li);
        });
      }

      if (waLink) {
        waLink.href = CLINIC.whatsappBase + '?text=' + encodeURIComponent(buildMessage());
      }

      if (feedbackEl) {
        feedbackEl.textContent = '';
      }
    }

    concernButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeConcern = btn.dataset.concern;
        concernButtons.forEach(function (b) {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-checked', String(active));
        });
        render();
      });
    });

    modeButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeMode = btn.dataset.mode;
        modeButtons.forEach(function (b) {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-checked', String(active));
        });
        render();
      });
    });

    if (tgBtn) {
      tgBtn.addEventListener('click', async function () {
        const copied = await copyText(buildMessage());
        if (feedbackEl) {
          feedbackEl.textContent = copied
            ? 'Текст заявки скопирован — вставьте его в чат Telegram.'
            : 'Открываем Telegram. Укажите выбранную задачу в сообщении.';
        }
        window.open(CLINIC.telegramUrl, '_blank', 'noopener,noreferrer');
      });
    }

    render();
  }

  /* ------------------------------------------------------------------------
     4. Technology Tabs (Ultraformer III vs Lumecca IPL)
     ------------------------------------------------------------------------ */
  const TECHNOLOGIES = {
    ultraformer: {
      name: 'Ultraformer III',
      tag: 'SMAS-лифтинг',
      desc: 'Аппарат микро- и макрофокусированного ультразвука для безоперационной подтяжки лица и уплотнения тканей без повреждения кожи.',
      mechanism: 'Сфокусированный ультразвук (MMFU) создаёт точечный контролируемый прогрев и запускает обновление коллагеновых волокон.',
      depth: '1.5 – 4.5 мм (дерма и SMAS-слой)',
      duration: '30 – 60 минут',
      recovery: 'Сразу к привычному ритму, возможна лёгкая отёчность до 1–2 дней',
      indications: [
        'Снижение чёткости овала лица',
        'Опущение тканей нижней трети',
        'Дряблость кожи шеи и подбородка',
        'Снижение плотности и упругости',
        'Усталый, «поплывший» контур',
        'Профилактика возрастного птоза'
      ],
      cta: 'Обсудить Ultraformer III на консультации'
    },
    lumecca: {
      name: 'Lumecca IPL',
      tag: 'Фототерапия',
      desc: 'Высокоинтенсивная импульсная световая система для прицельной работы с пигментацией, сосудистыми проявлениями и неровным тоном кожи.',
      mechanism: 'Короткие световые импульсы избирательно воздействуют на меланин и сосудистый компонент, не травмируя окружающие ткани.',
      depth: 'Поверхностная дерма (пигмент и сосуды)',
      duration: '20 – 40 минут',
      recovery: 'Лёгкое покраснение и временное потемнение пигмента',
      indications: [
        'Пигментные пятна и следы солнца',
        'Поверхностная сосудистая сетка',
        'Диффузные покраснения и купероз',
        'Неровный, тусклый тон кожи',
        'Постакне застойного характера',
        'Признаки фотостарения'
      ],
      cta: 'Обсудить Lumecca IPL на консультации'
    }
  };

  function initTechTabs() {
    const tabs = Array.from(document.querySelectorAll('[data-tech]'));
    const panel = document.getElementById('panel-tech');
    if (!tabs.length || !panel) return;

    const nameEl = document.getElementById('tech-name');
    const tagEl = document.getElementById('tech-tag');
    const descEl = document.getElementById('tech-desc');
    const mechEl = document.getElementById('tech-mechanism');
    const depthEl = document.getElementById('tech-depth');
    const durEl = document.getElementById('tech-duration');
    const recEl = document.getElementById('tech-recovery');
    const listEl = document.getElementById('tech-indications-list');
    const ctaEl = document.getElementById('tech-cta');

    function render(key) {
      const item = TECHNOLOGIES[key];
      if (!item) return;

      if (nameEl) nameEl.textContent = item.name;
      if (tagEl) tagEl.textContent = item.tag;
      if (descEl) descEl.textContent = item.desc;
      if (mechEl) mechEl.textContent = item.mechanism;
      if (depthEl) depthEl.textContent = item.depth;
      if (durEl) durEl.textContent = item.duration;
      if (recEl) recEl.textContent = item.recovery;
      if (ctaEl) ctaEl.textContent = item.cta;

      if (listEl) {
        listEl.textContent = '';
        item.indications.forEach(function (text) {
          const li = document.createElement('li');
          li.textContent = text;
          listEl.appendChild(li);
        });
      }
    }

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        const key = tab.dataset.tech;
        tabs.forEach(function (t) {
          const active = t === tab;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-selected', String(active));
        });
        panel.setAttribute('aria-labelledby', tab.id);
        render(key);
      });
    });

    render('ultraformer');
  }

  /* ------------------------------------------------------------------------
     5. Services Accordion
     ------------------------------------------------------------------------ */
  function initAccordion() {
    const items = Array.from(document.querySelectorAll('#services-accordion .accordion-item'));
    if (!items.length) return;

    items.forEach(function (item) {
      const trigger = item.querySelector('.accordion-trigger');
      const panel = item.querySelector('.accordion-panel');
      if (!trigger || !panel) return;

      trigger.addEventListener('click', function () {
        const isOpen = item.classList.contains('is-open');
        items.forEach(function (other) {
          const otherTrigger = other.querySelector('.accordion-trigger');
          const otherPanel = other.querySelector('.accordion-panel');
          other.classList.remove('is-open');
          if (otherTrigger) otherTrigger.setAttribute('aria-expanded', 'false');
          if (otherPanel) otherPanel.hidden = true;
        });

        if (!isOpen) {
          item.classList.add('is-open');
          trigger.setAttribute('aria-expanded', 'true');
          panel.hidden = false;
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     6. Booking Form Validation & Messenger Handoff
     ------------------------------------------------------------------------ */
  function initBookingForm() {
    const form = document.getElementById('booking-form');
    if (!form) return;

    const nameInput = document.getElementById('booking-name');
    const phoneInput = document.getElementById('booking-phone');
    const commentInput = document.getElementById('booking-comment');
    const hpInput = document.getElementById('booking-website');
    const nameError = document.getElementById('error-name');
    const phoneError = document.getElementById('error-phone');
    const statusEl = document.getElementById('form-status');

    let selectedChannel = 'whatsapp';

    form.querySelectorAll('button[data-channel]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        selectedChannel = btn.dataset.channel || 'whatsapp';
      });
    });

    function clearErrors() {
      if (nameError) nameError.textContent = '';
      if (phoneError) phoneError.textContent = '';
      if (nameInput) nameInput.setAttribute('aria-invalid', 'false');
      if (phoneInput) phoneInput.setAttribute('aria-invalid', 'false');
      if (statusEl) statusEl.textContent = '';
    }

    function validate() {
      clearErrors();
      let valid = true;

      const nameVal = nameInput ? nameInput.value.trim() : '';
      if (nameVal.length < 2) {
        if (nameError) nameError.textContent = 'Укажите имя (минимум 2 символа).';
        if (nameInput) nameInput.setAttribute('aria-invalid', 'true');
        valid = false;
      }

      const phoneVal = phoneInput ? phoneInput.value.trim() : '';
      const digits = phoneVal.replace(/\D/g, '');
      if (digits.length < 10) {
        if (phoneError) phoneError.textContent = 'Введите корректный номер телефона.';
        if (phoneInput) phoneInput.setAttribute('aria-invalid', 'true');
        valid = false;
      }

      return valid;
    }

    form.addEventListener('submit', async function (event) {
      event.preventDefault();

      // Honeypot check
      if (hpInput && hpInput.value.trim() !== '') {
        if (statusEl) statusEl.textContent = 'Заявка обработана.';
        return;
      }

      if (!validate()) return;

      const nameVal = nameInput.value.trim();
      const phoneVal = phoneInput.value.trim();
      const commentVal = commentInput ? commentInput.value.trim() : '';

      const lines = [
        'Здравствуйте! Заявка на запись в МедКосмоКлиник.',
        'Имя: ' + nameVal,
        'Телефон: ' + phoneVal
      ];
      if (commentVal) {
        lines.push('Комментарий: ' + commentVal);
      }
      const message = lines.join('\n');

      if (selectedChannel === 'whatsapp') {
        const url = CLINIC.whatsappBase + '?text=' + encodeURIComponent(message);
        if (statusEl) statusEl.textContent = 'Открываем WhatsApp с готовым текстом заявки.';
        window.open(url, '_blank', 'noopener,noreferrer');
      } else {
        const copied = await copyText(message);
        if (statusEl) {
          statusEl.textContent = copied
            ? 'Текст заявки скопирован — вставьте его в открывшийся чат Telegram.'
            : 'Открываем Telegram. Отправьте имя и номер телефона в чате.';
        }
        window.open(CLINIC.telegramUrl, '_blank', 'noopener,noreferrer');
      }
    });
  }

  /* ------------------------------------------------------------------------
     7. Safe Scroll Reveal
     ------------------------------------------------------------------------ */
  function initReveal() {
    const nodes = Array.from(document.querySelectorAll('.reveal'));
    if (!nodes.length) return;

    const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || typeof IntersectionObserver === 'undefined') {
      nodes.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }

    document.documentElement.classList.add('js-ready');

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -40px 0px', threshold: 0.05 }
    );

    nodes.forEach(function (el) {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.95) {
        el.classList.add('is-visible');
      } else {
        observer.observe(el);
      }
    });
  }

  /* ------------------------------------------------------------------------
     Init
     ------------------------------------------------------------------------ */
  updateClinicStatus();
  initMobileDrawer();
  initProtocolSelector();
  initTechTabs();
  initAccordion();
  initBookingForm();
  initReveal();
})();
