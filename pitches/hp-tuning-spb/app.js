'use strict';

(() => {
  const TG_URL = 'https://t.me/hptuningspb';
  const ADDRESS_TEXT = 'Ленинградская область, Всеволожский район, д. Порошкино, Богородская улица, 3Б, бокс 18';

  const TRACKS = {
    service: {
      label: 'Сервис и ТО',
      items: [
        { id: 'svc-to', title: 'Регламентное ТО', sub: 'Масла, фильтры, свечи' },
        { id: 'svc-diag', title: 'Компьютерная диагностика', sub: 'Сложная диагностика и поиск неисправностей' },
        { id: 'svc-engine', title: 'Ремонт ДВС', sub: 'Обслуживание и ремонт двигателя' },
        { id: 'svc-endo', title: 'Эндоскопия ДВС', sub: 'Осмотр цилиндро-поршневой группы' },
        { id: 'svc-akpp', title: 'Ремонт АКПП', sub: 'Диагностика и обслуживание трансмиссии' },
        { id: 'svc-chassis', title: 'Ходовая и тормоза', sub: 'Подвеска, тормозные диски, колодки, суппорты' },
        { id: 'svc-elec', title: 'Автоэлектрика', sub: 'Поиск утечек, блоки, проводка' },
        { id: 'svc-hybrid', title: 'Гибридные системы и аэродинамика', sub: 'Гибридные узлы и активная аэродинамика' }
      ]
    },
    tuning: {
      label: 'Тюнинг и чип',
      items: [
        { id: 'tun-chip', title: 'Чип-тюнинг', sub: 'Увеличение мощности и настройка ПО' },
        { id: 'tun-tcu', title: 'Калибровка АКПП', sub: 'Оптимизация работы трансмиссии' },
        { id: 'tun-exhaust', title: 'Спортивный выхлоп', sub: 'Подбор и установка выхлопных систем' },
        { id: 'tun-audio', title: 'Автозвук', sub: 'Изготовление подиумов, установка динамиков' }
      ]
    },
    detailing: {
      label: 'Детейлинг и PPF',
      items: [
        { id: 'det-polish', title: 'Двухэтапная полировка', sub: 'Восстановление блеска и глубины ЛКП' },
        { id: 'det-ceramic', title: 'Керамика', sub: 'Защитное керамическое покрытие кузова' },
        { id: 'det-ppf', title: 'Оклейка PPF', sub: 'Полиуретановая защита зон риска или кузова' },
        { id: 'det-antichrome', title: 'Антихром', sub: 'Оформление декоративных элементов' },
        { id: 'det-clean', title: 'Химчистка салона', sub: 'Глубокая очистка интерьера' },
        { id: 'det-tint', title: 'Тонировка', sub: 'Оклейка стёкол' },
        { id: 'det-wash', title: 'Мойка', sub: 'Бережная детейлинг-мойка' }
      ]
    }
  };

  const state = {
    brand: 'Porsche',
    activeTrack: 'service',
    selectedIds: new Set()
  };

  const header = document.getElementById('site-header');
  const scrollProgress = document.getElementById('scroll-progress');
  const menuToggle = document.getElementById('menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');

  const brandChips = document.getElementById('brand-chips');
  const trackTabs = document.querySelectorAll('.track-tab');
  const worksPanel = document.getElementById('panel-works');
  const worksHeading = document.getElementById('works-heading');
  const clearBtn = document.getElementById('clear-selection');

  const summaryBrand = document.getElementById('summary-brand');
  const summaryCount = document.getElementById('summary-count');
  const summaryVin = document.getElementById('summary-vin');
  const summaryList = document.getElementById('summary-list');
  const summaryEmpty = document.getElementById('summary-empty');
  const selectorSubmit = document.getElementById('selector-submit');
  const selectorToForm = document.getElementById('selector-to-form');
  const selectorFeedback = document.getElementById('selector-feedback');

  const copyAddressBtn = document.getElementById('copy-address');
  const bookingForm = document.getElementById('booking-form');
  const formFeedback = document.getElementById('form-feedback');

  function getItemById(id) {
    for (const [trackKey, track] of Object.entries(TRACKS)) {
      const found = track.items.find((item) => item.id === id);
      if (found) return { ...found, trackKey, trackLabel: track.label };
    }
    return null;
  }

  function pluralizePositions(count) {
    const mod10 = count % 10;
    const mod100 = count % 100;
    if (mod10 === 1 && mod100 !== 11) return `${count} ПОЗИЦИЯ`;
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `${count} ПОЗИЦИИ`;
    return `${count} ПОЗИЦИЙ`;
  }

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch {
        // Fallback below
      }
    }
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch {
      ok = false;
    }
    document.body.removeChild(ta);
    return ok;
  }

  function openTelegram() {
    window.open(TG_URL, '_blank', 'noopener,noreferrer');
  }

  function setFeedback(el, message, isError = false) {
    if (!el) return;
    el.textContent = message;
    el.classList.toggle('is-error', isError);
  }

  /* Live MSK Status */
  function updateMskStatus() {
    const statusEls = document.querySelectorAll('[data-msk-status]');
    const dots = document.querySelectorAll('[data-status-dot]');
    if (!statusEls.length) return;

    let hour = 12;
    let minute = 0;
    let timeStr = '';

    try {
      const formatter = new Intl.DateTimeFormat('ru-RU', {
        timeZone: 'Europe/Moscow',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      });
      const parts = formatter.formatToParts(new Date());
      hour = Number(parts.find((p) => p.type === 'hour')?.value ?? 12);
      minute = Number(parts.find((p) => p.type === 'minute')?.value ?? 0);
      timeStr = `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;
    } catch {
      timeStr = '';
    }

    const isOpen = hour >= 10 && hour < 22;
    const text = isOpen
      ? `Открыто до 22:00${timeStr ? ` · сейчас ${timeStr} MSK` : ''}`
      : `Сейчас закрыто · откроемся в 10:00${timeStr ? ` (${timeStr} MSK)` : ''}`;

    statusEls.forEach((el) => {
      el.textContent = text;
    });
    dots.forEach((dot) => {
      dot.classList.toggle('is-open', isOpen);
      dot.classList.toggle('is-closed', !isOpen);
    });
  }

  /* Scroll UI */
  function handleScroll() {
    const y = window.scrollY;
    if (header) header.classList.toggle('is-scrolled', y > 24);
    if (scrollProgress) {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const pct = maxScroll > 0 ? Math.min(100, (y / maxScroll) * 100) : 0;
      scrollProgress.style.width = `${pct}%`;
    }
  }

  /* Mobile Drawer */
  function setDrawer(open) {
    if (!mobileDrawer || !menuToggle) return;
    mobileDrawer.classList.toggle('is-open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    menuToggle.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  }

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.contains('is-open');
      setDrawer(!isOpen);
    });
    mobileDrawer.querySelectorAll('[data-close-drawer]').forEach((el) => {
      el.addEventListener('click', () => setDrawer(false));
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileDrawer.classList.contains('is-open')) {
        setDrawer(false);
        menuToggle.focus();
      }
    });
  }

  /* Selector Rendering (textContent only) */
  function renderWorks() {
    if (!worksPanel) return;
    const track = TRACKS[state.activeTrack];
    if (!track) return;

    if (worksHeading) {
      worksHeading.textContent = `Позиции: ${track.label}`;
    }

    worksPanel.setAttribute('aria-labelledby', `tab-${state.activeTrack}`);
    worksPanel.replaceChildren();

    const frag = document.createDocumentFragment();
    track.items.forEach((item) => {
      const checked = state.selectedIds.has(item.id);
      const label = document.createElement('label');
      label.className = checked ? 'work-option is-checked' : 'work-option';

      const input = document.createElement('input');
      input.type = 'checkbox';
      input.value = item.id;
      input.checked = checked;

      const textWrap = document.createElement('span');
      textWrap.className = 'work-option-text';

      const title = document.createElement('span');
      title.className = 'work-option-title';
      title.textContent = item.title;

      const sub = document.createElement('span');
      sub.className = 'work-option-sub';
      sub.textContent = item.sub;

      textWrap.append(title, sub);
      label.append(input, textWrap);

      input.addEventListener('change', () => {
        if (input.checked) {
          state.selectedIds.add(item.id);
        } else {
          state.selectedIds.delete(item.id);
        }
        label.classList.toggle('is-checked', input.checked);
        renderSummary();
        updateTabCounts();
      });

      frag.appendChild(label);
    });

    worksPanel.appendChild(frag);
  }

  function updateTabCounts() {
    Object.keys(TRACKS).forEach((trackKey) => {
      const badge = document.querySelector(`[data-track-count="${trackKey}"]`);
      if (!badge) return;
      const count = TRACKS[trackKey].items.filter((i) => state.selectedIds.has(i.id)).length;
      badge.textContent = String(count);
      badge.hidden = count === 0;
    });
  }

  function renderSummary() {
    if (summaryBrand) summaryBrand.textContent = state.brand;
    const count = state.selectedIds.size;
    if (summaryCount) summaryCount.textContent = pluralizePositions(count);

    if (!summaryList || !summaryEmpty) return;
    summaryList.replaceChildren();
    summaryEmpty.hidden = count > 0;

    const frag = document.createDocumentFragment();
    state.selectedIds.forEach((id) => {
      const item = getItemById(id);
      if (!item) return;

      const li = document.createElement('li');
      const span = document.createElement('span');
      span.textContent = `${item.title} (${item.trackLabel})`;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'remove-item-btn';
      btn.setAttribute('aria-label', `Убрать ${item.title}`);
      btn.textContent = '×';
      btn.addEventListener('click', () => {
        state.selectedIds.delete(id);
        renderWorks();
        renderSummary();
        updateTabCounts();
      });

      li.append(span, btn);
      frag.appendChild(li);
    });

    summaryList.appendChild(frag);
  }

  function switchTrack(trackKey) {
    if (!TRACKS[trackKey]) return;
    state.activeTrack = trackKey;
    trackTabs.forEach((tab) => {
      const active = tab.dataset.track === trackKey;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });
    renderWorks();
  }

  function buildSelectorMessage() {
    const lines = [
      'Здравствуйте! Запрос в HP Тюнинг (Hard Performance):',
      `Марка: ${state.brand}`
    ];
    const vin = summaryVin ? summaryVin.value.trim() : '';
    if (vin) lines.push(`Модель / VIN: ${vin}`);

    if (state.selectedIds.size > 0) {
      lines.push('Интересуют работы:');
      state.selectedIds.forEach((id) => {
        const item = getItemById(id);
        if (item) lines.push(`- ${item.title} (${item.trackLabel})`);
      });
    } else {
      lines.push(`Направление: ${TRACKS[state.activeTrack].label} (нужна консультация)`);
    }

    lines.push('Прошу сориентировать по расчёту и ближайшему окну для записи.');
    return lines.join('\n');
  }

  if (brandChips) {
    brandChips.addEventListener('click', (e) => {
      const btn = e.target.closest('.chip');
      if (!btn || !btn.dataset.brand) return;
      state.brand = btn.dataset.brand;
      brandChips.querySelectorAll('.chip').forEach((chip) => {
        const active = chip === btn;
        chip.classList.toggle('is-active', active);
        chip.setAttribute('aria-checked', String(active));
      });
      renderSummary();
      setFeedback(selectorFeedback, '');
    });
  }

  trackTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      if (tab.dataset.track) switchTrack(tab.dataset.track);
    });
  });

  document.querySelectorAll('[data-jump-track]').forEach((link) => {
    link.addEventListener('click', () => {
      const trackKey = link.getAttribute('data-jump-track');
      if (trackKey) switchTrack(trackKey);
    });
  });

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      state.selectedIds.clear();
      if (summaryVin) summaryVin.value = '';
      renderWorks();
      renderSummary();
      updateTabCounts();
      setFeedback(selectorFeedback, 'Выбор очищен.');
    });
  }

  if (selectorSubmit) {
    selectorSubmit.addEventListener('click', async () => {
      const msg = buildSelectorMessage();
      const copied = await copyText(msg);
      if (copied) {
        setFeedback(selectorFeedback, 'Текст заявки скопирован. Открываем @hptuningspb — вставьте сообщение в чат.');
      } else {
        setFeedback(selectorFeedback, 'Открываем @hptuningspb. Не удалось скопировать автоматически — укажите выбранные работы в чате.');
      }
      openTelegram();
    });
  }

  if (selectorToForm) {
    selectorToForm.addEventListener('click', () => {
      const carInput = document.getElementById('client-car');
      const vinInput = document.getElementById('client-vin');
      const notesInput = document.getElementById('client-notes');
      const vinText = summaryVin ? summaryVin.value.trim() : '';

      const looksLikeVin = /^[A-HJ-NPR-Z0-9]{11,17}$/i.test(vinText);
      if (carInput) {
        carInput.value = vinText && !looksLikeVin ? `${state.brand} ${vinText}` : state.brand;
      }
      if (vinInput && looksLikeVin) {
        vinInput.value = vinText.toUpperCase();
      }
      if (notesInput) {
        const items = Array.from(state.selectedIds)
          .map((id) => getItemById(id))
          .filter(Boolean)
          .map((item) => `- ${item.title} (${item.trackLabel})`);
        notesInput.value = items.length
          ? `Выбранные работы:\n${items.join('\n')}`
          : `Интересует направление: ${TRACKS[state.activeTrack].label}`;
      }

      const contactsSection = document.getElementById('contacts');
      if (contactsSection) contactsSection.scrollIntoView({ behavior: 'smooth' });
      const nameInput = document.getElementById('client-name');
      if (nameInput) nameInput.focus({ preventScroll: true });
    });
  }

  /* Copy Address */
  if (copyAddressBtn) {
    copyAddressBtn.addEventListener('click', async () => {
      const copied = await copyText(ADDRESS_TEXT);
      const original = copyAddressBtn.textContent;
      copyAddressBtn.textContent = copied ? 'Адрес скопирован' : 'Не удалось скопировать';
      window.setTimeout(() => {
        copyAddressBtn.textContent = original;
      }, 2200);
    });
  }

  /* Booking Form */
  if (bookingForm) {
    const nameInput = document.getElementById('client-name');
    const contactInput = document.getElementById('client-contact');
    const carInput = document.getElementById('client-car');
    const vinInput = document.getElementById('client-vin');
    const notesInput = document.getElementById('client-notes');
    const honeypot = document.getElementById('website');

    const errorName = document.getElementById('error-name');
    const errorContact = document.getElementById('error-contact');
    const errorCar = document.getElementById('error-car');

    function setFieldError(input, errEl, message) {
      if (input) input.classList.toggle('is-invalid', Boolean(message));
      if (errEl) errEl.textContent = message;
    }

    bookingForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      setFeedback(formFeedback, '');

      if (honeypot && honeypot.value.trim() !== '') {
        setFeedback(formFeedback, 'Заявка обработана.');
        return;
      }

      const name = nameInput ? nameInput.value.trim() : '';
      const contact = contactInput ? contactInput.value.trim() : '';
      const car = carInput ? carInput.value.trim() : '';
      const vin = vinInput ? vinInput.value.trim() : '';
      const notes = notesInput ? notesInput.value.trim() : '';

      let valid = true;
      if (name.length < 2) {
        setFieldError(nameInput, errorName, 'Укажите ваше имя.');
        valid = false;
      } else {
        setFieldError(nameInput, errorName, '');
      }

      if (contact.length < 5) {
        setFieldError(contactInput, errorContact, 'Укажите телефон или Telegram.');
        valid = false;
      } else {
        setFieldError(contactInput, errorContact, '');
      }

      if (car.length < 2) {
        setFieldError(carInput, errorCar, 'Укажите марку и модель автомобиля.');
        valid = false;
      } else {
        setFieldError(carInput, errorCar, '');
      }

      if (!valid) {
        setFeedback(formFeedback, 'Проверьте обязательные поля.', true);
        return;
      }

      const lines = [
        'Здравствуйте! Заявка на запись в HP Тюнинг (Hard Performance):',
        `Имя: ${name}`,
        `Контакт: ${contact}`,
        `Автомобиль: ${car}`
      ];
      if (vin) lines.push(`VIN: ${vin}`);
      if (notes) lines.push(`Комментарий: ${notes}`);

      const copied = await copyText(lines.join('\n'));
      if (copied) {
        setFeedback(formFeedback, 'Заявка скопирована в буфер обмена. Открываем @hptuningspb — вставьте и отправьте.');
      } else {
        setFeedback(formFeedback, 'Открываем @hptuningspb. Скопируйте данные вручную и отправьте в чат.');
      }
      openTelegram();
    });
  }

  /* Reveal Observer */
  function initReveal() {
    const items = document.querySelectorAll('.reveal');
    if (!items.length) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }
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

  renderWorks();
  renderSummary();
  updateTabCounts();
  updateMskStatus();
  handleScroll();
  initReveal();

  window.addEventListener('scroll', handleScroll, { passive: true });
  window.setInterval(updateMskStatus, 60000);
})();
