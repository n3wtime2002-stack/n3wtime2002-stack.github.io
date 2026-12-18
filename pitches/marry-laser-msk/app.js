'use strict';

(() => {
  const WA_BASE = 'https://wa.me/79296152135?text=';
  const TG_URL = 'https://t.me/marrylaser_bot';

  const PROTOCOLS = {
    laser: {
      title: 'Курс лазерной эпиляции',
      summary:
        'Спокойная процедура с индивидуальным подбором параметров под фототип и чувствительность кожи.',
      procedures: ['Лазерная эпиляция'],
      duration: 'Ориентировочно 20–60 мин',
      discount: '−10%',
      offerText: '−10% на первое посещение · до 01.01.2027',
      offerShort: '−10% на первое посещение (до 01.01.2027)',
    },
    lifting: {
      title: 'Лифтинг и чёткий овал',
      summary:
        'Неинвазивные аппаратные протоколы для лица, направленные на плотность тканей и естественную подтяжку.',
      procedures: ['SMAS-лифтинг', 'Микроигольчатый RF-лифтинг'],
      duration: 'Ориентировочно 45–90 мин',
      discount: '−20%',
      offerText: '−20% на первый визит · до 18.01.2027',
      offerShort: '−20% на первый визит — аппаратная косметология для лица (до 18.01.2027)',
    },
    skin: {
      title: 'Качество, тон и сияние кожи',
      summary:
        'Деликатное аппаратное обновление лица для ровного рельефа, свежести и комфортного домашнего ухода.',
      procedures: ['Фотоомоложение', 'Микроигольчатый RF-лифтинг'],
      duration: 'Ориентировочно 30–60 мин',
      discount: '−20%',
      offerText: '−20% на первый визит · до 18.01.2027',
      offerShort: '−20% на первый визит — аппаратная косметология для лица (до 18.01.2027)',
    },
    body: {
      title: 'Тонус и контуры тела',
      summary:
        'Аппаратный уход для упругости кожи, выразительности контуров и приятного ощущения лёгкости.',
      procedures: ['Эндосфера-массаж'],
      duration: 'Ориентировочно 45–75 мин',
      discount: '−20%',
      offerText: '−20% на первый визит · до 18.10.2027',
      offerShort: '−20% на первый визит — эндосфера-массаж (до 18.10.2027)',
    },
  };

  /* 1. Safe Scroll Reveal */
  function initReveal() {
    if (!('IntersectionObserver' in window)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    document.documentElement.classList.add('js-ready');
    const items = document.querySelectorAll('.reveal');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    items.forEach((el) => observer.observe(el));
  }

  /* 2. Sticky Header */
  function initHeader() {
    const header = document.getElementById('site-header');
    if (!header) return;

    const onScroll = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 24);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* 3. Mobile Drawer */
  function initDrawer() {
    const burger = document.getElementById('burger-btn');
    const drawer = document.getElementById('mobile-drawer');
    const closeBtn = document.getElementById('drawer-close');
    const backdrop = document.getElementById('drawer-backdrop');
    if (!burger || !drawer || !closeBtn || !backdrop) return;

    const setOpen = (open) => {
      drawer.classList.toggle('is-open', open);
      drawer.setAttribute('aria-hidden', String(!open));
      burger.setAttribute('aria-expanded', String(open));
      backdrop.hidden = !open;
      document.body.style.overflow = open ? 'hidden' : '';
      if (open) {
        closeBtn.focus();
      } else {
        burger.focus();
      }
    };

    burger.addEventListener('click', () => setOpen(true));
    closeBtn.addEventListener('click', () => setOpen(false));
    backdrop.addEventListener('click', () => setOpen(false));

    drawer.querySelectorAll('[data-drawer-link]').forEach((link) => {
      link.addEventListener('click', () => setOpen(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
        setOpen(false);
      }
    });
  }

  /* 4. Live Moscow Open/Closed Status (10:00–21:00 daily) */
  function updateMskStatus() {
    const statusNodes = document.querySelectorAll('[data-msk-status]');
    const dotNodes = document.querySelectorAll('[data-msk-dot]');
    if (!statusNodes.length) return;

    try {
      const parts = new Intl.DateTimeFormat('ru-RU', {
        timeZone: 'Europe/Moscow',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      }).formatToParts(new Date());

      const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? '12');
      const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');
      const total = hour * 60 + minute;
      const isOpen = total >= 10 * 60 && total < 21 * 60;

      const label = isOpen ? 'Сейчас открыто · до 21:00 МСК' : 'Сейчас закрыто · откроемся в 10:00';
      statusNodes.forEach((node) => {
        node.textContent = label;
      });
      dotNodes.forEach((dot) => {
        dot.classList.toggle('is-open', isOpen);
        dot.classList.toggle('is-closed', !isOpen);
      });
    } catch {
      statusNodes.forEach((node) => {
        node.textContent = 'Ежедневно 10:00–21:00 МСК';
      });
    }
  }

  /* Clipboard helper */
  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  }

  /* Shared booking prefill state */
  const bookingState = {
    offer: '',
  };

  function prefillBooking({ procedure = '', master = '', offer = '' } = {}) {
    const comment = document.getElementById('guest-comment');
    const banner = document.getElementById('selected-banner');
    const bannerText = document.getElementById('selected-banner-text');
    const contacts = document.getElementById('contacts');

    if (offer) {
      bookingState.offer = offer;
      if (banner && bannerText) {
        bannerText.textContent = `Выбрана акция: ${offer}`;
        banner.hidden = false;
      }
    }

    if (comment && (procedure || master)) {
      const pieces = [];
      if (procedure) pieces.push(`Направление: ${procedure}`);
      if (master && master !== 'Любой свободный мастер') pieces.push(`Мастер: ${master}`);
      comment.value = pieces.join('. ');
    }

    if (contacts) {
      contacts.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  /* 5. Interactive Protocol Matcher */
  function initMatcher() {
    const goalButtons = document.querySelectorAll('[data-goal]');
    const masterButtons = document.querySelectorAll('[data-master]');
    const firstVisitToggle = document.getElementById('first-visit-toggle');
    const badgeEl = document.getElementById('result-badge');
    const titleEl = document.getElementById('result-title');
    const summaryEl = document.getElementById('result-summary');
    const listEl = document.getElementById('result-procedures');
    const durationEl = document.getElementById('result-duration');
    const masterEl = document.getElementById('result-master');
    const offerEl = document.getElementById('result-offer');
    const waLink = document.getElementById('result-wa');
    const tgBtn = document.getElementById('result-tg');
    const toFormBtn = document.getElementById('result-to-form');
    const feedbackEl = document.getElementById('result-feedback');

    if (!goalButtons.length || !firstVisitToggle || !listEl) return;

    const state = {
      goal: 'laser',
      firstVisit: firstVisitToggle.checked,
      master: 'Любой свободный мастер',
    };

    const buildMessage = () => {
      const data = PROTOCOLS[state.goal];
      const lines = [
        'Здравствуйте! Хочу записаться в Marry Laser (м. Беляево).',
        `Задача: ${data.title}.`,
        `Направления: ${data.procedures.join(', ')}.`,
        `Мастер: ${state.master}.`,
        state.firstVisit
          ? `Это мой первый визит — прошу учесть акцию: ${data.offerShort}.`
          : 'Повторный визит.',
        'Подскажите, пожалуйста, ближайшие окна и стоимость.',
      ];
      return lines.join('\n');
    };

    const render = () => {
      const data = PROTOCOLS[state.goal];
      titleEl.textContent = data.title;
      summaryEl.textContent = data.summary;
      durationEl.textContent = data.duration;
      masterEl.textContent = state.master;

      const nodes = data.procedures.map((name) => {
        const li = document.createElement('li');
        li.textContent = name;
        return li;
      });
      listEl.replaceChildren(...nodes);

      if (state.firstVisit) {
        badgeEl.textContent = `${data.discount} на 1-й визит`;
        badgeEl.classList.remove('is-muted');
        offerEl.textContent = data.offerText;
      } else {
        badgeEl.textContent = 'Стандартный визит';
        badgeEl.classList.add('is-muted');
        offerEl.textContent = 'Акция на 1-й визит не применяется';
      }

      if (waLink) {
        waLink.setAttribute('href', `${WA_BASE}${encodeURIComponent(buildMessage())}`);
      }
      if (feedbackEl) {
        feedbackEl.textContent = '';
      }
    };

    goalButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        state.goal = btn.dataset.goal || 'laser';
        goalButtons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-checked', String(active));
        });
        render();
      });
    });

    firstVisitToggle.addEventListener('change', () => {
      state.firstVisit = firstVisitToggle.checked;
      render();
    });

    masterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        state.master = btn.dataset.master || 'Любой свободный мастер';
        masterButtons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-checked', String(active));
        });
        render();
      });
    });

    if (tgBtn) {
      tgBtn.addEventListener('click', async () => {
        try {
          await copyText(buildMessage());
          if (feedbackEl) {
            feedbackEl.textContent = 'Текст заявки скопирован — вставьте его в @marrylaser_bot.';
          }
        } catch {
          if (feedbackEl) {
            feedbackEl.textContent = 'Открываем @marrylaser_bot — напишите желаемую процедуру.';
          }
        }
        window.open(TG_URL, '_blank', 'noopener,noreferrer');
      });
    }

    if (toFormBtn) {
      toFormBtn.addEventListener('click', () => {
        const data = PROTOCOLS[state.goal];
        prefillBooking({
          procedure: data.procedures.join(', '),
          master: state.master,
          offer: state.firstVisit ? data.offerShort : '',
        });
      });
    }

    render();
  }

  /* 6. Services Accordion */
  function initAccordion() {
    const items = document.querySelectorAll('#services-accordion .acc-item');
    const imgEl = document.getElementById('service-image');
    const capIndex = document.getElementById('service-caption-index');
    const capText = document.getElementById('service-caption-text');
    if (!items.length) return;

    const swapImage = (item) => {
      if (!imgEl || !capIndex || !capText) return;
      const nextSrc = item.dataset.image;
      const nextAlt = item.dataset.alt || '';
      const nextIndex = item.dataset.index || '';
      const nextCaption = item.dataset.caption || '';

      capIndex.textContent = nextIndex;
      capText.textContent = nextCaption;

      if (nextSrc && imgEl.getAttribute('src') !== nextSrc) {
        imgEl.classList.add('is-fading');
        window.setTimeout(() => {
          imgEl.setAttribute('src', nextSrc);
          imgEl.setAttribute('alt', nextAlt);
          imgEl.classList.remove('is-fading');
        }, 160);
      }
    };

    items.forEach((item) => {
      const trigger = item.querySelector('.acc-trigger');
      const panel = item.querySelector('.acc-panel');
      if (!trigger || !panel) return;

      trigger.addEventListener('click', () => {
        const isOpen = item.classList.contains('is-open');

        items.forEach((other) => {
          other.classList.remove('is-open');
          const otherBtn = other.querySelector('.acc-trigger');
          const otherPanel = other.querySelector('.acc-panel');
          if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
          if (otherPanel) otherPanel.hidden = true;
        });

        if (!isOpen) {
          item.classList.add('is-open');
          trigger.setAttribute('aria-expanded', 'true');
          panel.hidden = false;
          swapImage(item);
        }
      });
    });

    document.querySelectorAll('[data-prefill-procedure]').forEach((btn) => {
      btn.addEventListener('click', () => {
        prefillBooking({
          procedure: btn.dataset.prefillProcedure || '',
          offer: btn.dataset.prefillOffer || '',
        });
      });
    });
  }

  /* 7. Offer & Specialist Prefill Triggers */
  function initPrefillTriggers() {
    document.querySelectorAll('[data-offer-select]').forEach((btn) => {
      btn.addEventListener('click', () => {
        prefillBooking({ offer: btn.dataset.offerSelect || '' });
      });
    });

    document.querySelectorAll('[data-prefill-master]').forEach((btn) => {
      btn.addEventListener('click', () => {
        prefillBooking({ master: btn.dataset.prefillMaster || '' });
      });
    });
  }

  /* 8. Booking Form */
  function initBookingForm() {
    const form = document.getElementById('booking-form');
    const nameInput = document.getElementById('guest-name');
    const phoneInput = document.getElementById('guest-phone');
    const commentInput = document.getElementById('guest-comment');
    const honeypot = document.getElementById('guest-website');
    const tgBtn = document.getElementById('submit-tg');
    const statusEl = document.getElementById('form-status');
    const banner = document.getElementById('selected-banner');
    const bannerClear = document.getElementById('selected-banner-clear');

    if (!form || !nameInput || !phoneInput || !commentInput || !statusEl) return;

    if (bannerClear && banner) {
      bannerClear.addEventListener('click', () => {
        bookingState.offer = '';
        banner.hidden = true;
      });
    }

    const setStatus = (msg, isSuccess = false) => {
      statusEl.textContent = msg;
      statusEl.classList.toggle('is-success', isSuccess);
    };

    const validateAndBuild = () => {
      if (honeypot && honeypot.value.trim() !== '') {
        return null;
      }

      const name = nameInput.value.trim();
      const phone = phoneInput.value.trim();
      const comment = commentInput.value.trim();
      const digits = phone.replace(/\D/g, '');

      if (name.length < 2) {
        setStatus('Пожалуйста, укажите ваше имя.');
        nameInput.focus();
        return null;
      }

      if (digits.length < 10) {
        setStatus('Пожалуйста, введите корректный номер телефона.');
        phoneInput.focus();
        return null;
      }

      const lines = [
        'Здравствуйте! Хочу записаться в Marry Laser (м. Беляево).',
        `Имя: ${name}`,
        `Телефон: ${phone}`,
      ];
      if (bookingState.offer) {
        lines.push(`Акция: ${bookingState.offer}`);
      }
      if (comment) {
        lines.push(`Комментарий: ${comment}`);
      }
      return lines.join('\n');
    };

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const message = validateAndBuild();
      if (!message) return;

      setStatus('Открываем WhatsApp с подготовленной заявкой…', true);
      window.open(`${WA_BASE}${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
    });

    if (tgBtn) {
      tgBtn.addEventListener('click', async () => {
        const message = validateAndBuild();
        if (!message) return;

        try {
          await copyText(message);
          setStatus('Текст заявки скопирован — вставьте его в @marrylaser_bot.', true);
        } catch {
          setStatus('Открываем @marrylaser_bot — отправьте данные администратору.', true);
        }
        window.open(TG_URL, '_blank', 'noopener,noreferrer');
      });
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    initReveal();
    initHeader();
    initDrawer();
    updateMskStatus();
    window.setInterval(updateMskStatus, 60000);
    initMatcher();
    initAccordion();
    initPrefillTriggers();
    initBookingForm();
  });
})();
