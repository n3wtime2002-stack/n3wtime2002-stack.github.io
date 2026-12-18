'use strict';

(() => {
  const WA_BASE = 'https://wa.me/79154853311';
  const TG_URL = 'https://t.me/+79154853311';
  const DEFAULT_SERVICE = 'Оклейка защитной полиуретановой плёнкой (PPF)';
  const DEFAULT_BODY = 'Седан';

  const state = {
    services: new Set([DEFAULT_SERVICE]),
    body: DEFAULT_BODY,
    notes: new Set(),
    car: ''
  };

  function setStatus(el, text, isError) {
    if (!el) return;
    el.textContent = text;
    el.classList.toggle('is-error', Boolean(isError));
  }

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (_) {
        // Fallback below
      }
    }
    const helper = document.createElement('textarea');
    helper.value = text;
    helper.setAttribute('readonly', '');
    helper.style.position = 'fixed';
    helper.style.left = '-9999px';
    document.body.appendChild(helper);
    helper.select();
    let copied = false;
    try {
      copied = document.execCommand('copy');
    } catch (_) {
      copied = false;
    }
    document.body.removeChild(helper);
    return copied;
  }

  function openExternal(url) {
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  // Sticky header shadow
  const header = document.querySelector('[data-header]');
  if (header) {
    const syncHeader = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 20);
    };
    syncHeader();
    window.addEventListener('scroll', syncHeader, { passive: true });
  }

  // Mobile drawer
  const drawer = document.querySelector('[data-drawer]');
  const backdrop = document.querySelector('[data-menu-backdrop]');
  const openBtn = document.querySelector('[data-menu-open]');
  const closeBtn = document.querySelector('[data-menu-close]');
  const drawerLinks = document.querySelectorAll('[data-drawer-link]');

  function setDrawer(open) {
    if (!drawer || !backdrop || !openBtn) return;
    drawer.hidden = !open;
    backdrop.hidden = !open;
    drawer.setAttribute('aria-hidden', String(!open));
    openBtn.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('menu-open', open);
    if (open && closeBtn) {
      closeBtn.focus();
    } else if (!open) {
      openBtn.focus();
    }
  }

  if (openBtn) openBtn.addEventListener('click', () => setDrawer(true));
  if (closeBtn) closeBtn.addEventListener('click', () => setDrawer(false));
  if (backdrop) backdrop.addEventListener('click', () => setDrawer(false));
  drawerLinks.forEach((link) => {
    link.addEventListener('click', () => setDrawer(false));
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && drawer && !drawer.hidden) {
      setDrawer(false);
    }
  });

  // Estimator
  const serviceButtons = Array.from(document.querySelectorAll('[data-service]'));
  const bodyButtons = Array.from(document.querySelectorAll('[data-body]'));
  const noteButtons = Array.from(document.querySelectorAll('[data-note]'));
  const carInput = document.querySelector('[data-car-input]');
  const resetBtn = document.querySelector('[data-estimator-reset]');
  const summaryBody = document.querySelector('[data-summary-body]');
  const summaryCount = document.querySelector('[data-summary-count]');
  const summaryServices = document.querySelector('[data-summary-services]');
  const summaryNotesWrap = document.querySelector('[data-summary-notes-wrap]');
  const summaryNotes = document.querySelector('[data-summary-notes]');
  const summaryPreview = document.querySelector('[data-summary-preview]');
  const estimatorStatus = document.querySelector('[data-estimator-status]');
  const sendWaBtn = document.querySelector('[data-send-wa]');
  const sendTgBtn = document.querySelector('[data-send-tg]');
  const pickButtons = Array.from(document.querySelectorAll('[data-pick-service]'));

  function buildEstimatorMessage() {
    const services = Array.from(state.services);
    const notes = Array.from(state.notes);
    const lines = [
      'Здравствуйте! Хочу записаться на осмотр и расчёт в Прим-Детейлинг (Скотопрогонная, 27/26с2).',
      'Кузов: ' + state.body,
      'Услуги: ' + (services.length ? services.join('; ') : 'не выбраны (нужна консультация)')
    ];
    if (notes.length) {
      lines.push('Пометки: ' + notes.join(', '));
    }
    const carTrimmed = state.car.trim();
    if (carTrimmed) {
      lines.push('Авто / комментарий: ' + carTrimmed);
    }
    return lines.join('\n');
  }

  function renderEstimator() {
    serviceButtons.forEach((btn) => {
      const name = btn.getAttribute('data-service') || '';
      btn.setAttribute('aria-pressed', String(state.services.has(name)));
    });

    pickButtons.forEach((btn) => {
      const name = btn.getAttribute('data-pick-service') || '';
      const active = state.services.has(name);
      btn.textContent = active ? 'Добавлено в расчёт — перейти' : 'Добавить в расчёт';
    });

    bodyButtons.forEach((btn) => {
      const name = btn.getAttribute('data-body') || '';
      btn.setAttribute('aria-checked', String(state.body === name));
    });

    noteButtons.forEach((btn) => {
      const name = btn.getAttribute('data-note') || '';
      btn.setAttribute('aria-pressed', String(state.notes.has(name)));
    });

    if (summaryBody) summaryBody.textContent = state.body;
    if (summaryCount) summaryCount.textContent = String(state.services.size);

    if (summaryServices) {
      while (summaryServices.firstChild) {
        summaryServices.removeChild(summaryServices.firstChild);
      }
      const items = state.services.size ? Array.from(state.services) : ['Выберите хотя бы одну услугу слева'];
      items.forEach((item) => {
        const li = document.createElement('li');
        li.textContent = item;
        summaryServices.appendChild(li);
      });
    }

    if (summaryNotesWrap && summaryNotes) {
      const notes = Array.from(state.notes);
      summaryNotesWrap.hidden = notes.length === 0;
      summaryNotes.textContent = notes.join(', ');
    }

    if (summaryPreview) {
      summaryPreview.textContent = buildEstimatorMessage();
    }
  }

  serviceButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const name = btn.getAttribute('data-service');
      if (!name) return;
      if (state.services.has(name)) {
        state.services.delete(name);
      } else {
        state.services.add(name);
      }
      setStatus(estimatorStatus, '', false);
      renderEstimator();
    });
  });

  bodyButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const name = btn.getAttribute('data-body');
      if (!name) return;
      state.body = name;
      renderEstimator();
    });
  });

  noteButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const name = btn.getAttribute('data-note');
      if (!name) return;
      if (state.notes.has(name)) {
        state.notes.delete(name);
      } else {
        state.notes.add(name);
      }
      renderEstimator();
    });
  });

  if (carInput) {
    carInput.addEventListener('input', () => {
      state.car = carInput.value.slice(0, 120);
      if (summaryPreview) {
        summaryPreview.textContent = buildEstimatorMessage();
      }
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      state.services = new Set([DEFAULT_SERVICE]);
      state.body = DEFAULT_BODY;
      state.notes = new Set();
      state.car = '';
      if (carInput) carInput.value = '';
      setStatus(estimatorStatus, 'Выбор сброшен к базовому варианту.', false);
      renderEstimator();
    });
  }

  pickButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const name = btn.getAttribute('data-pick-service');
      if (!name) return;
      state.services.add(name);
      renderEstimator();
      const target = document.getElementById('estimator');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      setStatus(estimatorStatus, 'Услуга добавлена в заявку.', false);
    });
  });

  if (sendWaBtn) {
    sendWaBtn.addEventListener('click', () => {
      if (state.services.size === 0) {
        setStatus(estimatorStatus, 'Выберите хотя бы одну услугу перед отправкой.', true);
        return;
      }
      const message = buildEstimatorMessage();
      const url = WA_BASE + '?text=' + encodeURIComponent(message);
      openExternal(url);
      setStatus(estimatorStatus, 'Открыли WhatsApp с готовым текстом заявки.', false);
    });
  }

  if (sendTgBtn) {
    sendTgBtn.addEventListener('click', async () => {
      if (state.services.size === 0) {
        setStatus(estimatorStatus, 'Выберите хотя бы одну услугу перед отправкой.', true);
        return;
      }
      const message = buildEstimatorMessage();
      const copied = await copyText(message);
      openExternal(TG_URL);
      setStatus(
        estimatorStatus,
        copied
          ? 'Текст скопирован. Вставьте его в открывшийся чат Telegram.'
          : 'Открыли Telegram. Скопируйте текст заявки из поля выше.',
        false
      );
    });
  }

  renderEstimator();

  // Phone input formatting
  const phoneInput = document.getElementById('client-phone');
  if (phoneInput) {
    phoneInput.addEventListener('input', () => {
      let digits = phoneInput.value.replace(/\D/g, '');
      if (!digits) {
        phoneInput.value = '';
        return;
      }
      if (digits[0] === '8') digits = '7' + digits.slice(1);
      if (digits[0] !== '7') digits = '7' + digits;
      digits = digits.slice(0, 11);

      let formatted = '+7';
      if (digits.length > 1) formatted += ' (' + digits.slice(1, 4);
      if (digits.length >= 4) formatted += ')';
      if (digits.length > 4) formatted += ' ' + digits.slice(4, 7);
      if (digits.length > 7) formatted += '-' + digits.slice(7, 9);
      if (digits.length > 9) formatted += '-' + digits.slice(9, 11);
      phoneInput.value = formatted;
    });
  }

  // Booking form
  const form = document.querySelector('[data-booking-form]');
  const errorName = document.querySelector('[data-error-name]');
  const errorPhone = document.querySelector('[data-error-phone]');
  const errorComment = document.querySelector('[data-error-comment]');
  const formStatus = document.querySelector('[data-form-status]');
  const tgSubmitBtn = document.querySelector('[data-submit-channel="telegram"]');

  function clearFormErrors() {
    if (errorName) errorName.textContent = '';
    if (errorPhone) errorPhone.textContent = '';
    if (errorComment) errorComment.textContent = '';
    setStatus(formStatus, '', false);
  }

  function validateBooking() {
    if (!form) return null;
    clearFormErrors();

    const hp = form.querySelector('#website');
    if (hp && hp.value.trim() !== '') {
      setStatus(formStatus, 'Заявка не отправлена. Повторите попытку позже.', true);
      return null;
    }

    const nameEl = form.querySelector('#client-name');
    const phoneEl = form.querySelector('#client-phone');
    const commentEl = form.querySelector('#client-comment');

    const name = nameEl ? nameEl.value.trim() : '';
    const phone = phoneEl ? phoneEl.value.trim() : '';
    const comment = commentEl ? commentEl.value.trim() : '';
    const digits = phone.replace(/\D/g, '');

    let valid = true;

    if (name.length < 2) {
      if (errorName) errorName.textContent = 'Укажите имя (минимум 2 символа).';
      valid = false;
    }

    if (digits.length < 11) {
      if (errorPhone) errorPhone.textContent = 'Введите корректный номер телефона из 11 цифр.';
      valid = false;
    }

    if (comment.length > 400) {
      if (errorComment) errorComment.textContent = 'Комментарий не должен превышать 400 символов.';
      valid = false;
    }

    if (!valid) {
      setStatus(formStatus, 'Проверьте выделенные поля формы.', true);
      return null;
    }

    return { name, phone, comment };
  }

  function buildBookingMessage(data) {
    const lines = [
      'Здравствуйте! Заявка с сайта Прим-Детейлинг.',
      'Имя: ' + data.name,
      'Телефон: ' + data.phone
    ];
    if (data.comment) {
      lines.push('Комментарий: ' + data.comment);
    }
    return lines.join('\n');
  }

  async function submitBooking(channel) {
    const data = validateBooking();
    if (!data) return;

    const message = buildBookingMessage(data);
    if (channel === 'whatsapp') {
      openExternal(WA_BASE + '?text=' + encodeURIComponent(message));
      setStatus(formStatus, 'Открыли WhatsApp с вашей заявкой.', false);
      return;
    }

    const copied = await copyText(message);
    openExternal(TG_URL);
    setStatus(
      formStatus,
      copied
        ? 'Текст заявки скопирован. Вставьте его в открывшийся чат Telegram.'
        : 'Открыли Telegram. Отправьте имя, телефон и задачу в чат.',
      false
    );
  }

  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      submitBooking('whatsapp');
    });
  }

  if (tgSubmitBtn) {
    tgSubmitBtn.addEventListener('click', () => {
      submitBooking('telegram');
    });
  }

  // Reveal on scroll
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealItems.length) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealItems.forEach((el) => observer.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add('is-visible'));
  }
})();
