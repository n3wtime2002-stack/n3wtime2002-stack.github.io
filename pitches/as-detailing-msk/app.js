'use strict';

(function () {
  var WA_PHONE = '79853688532';
  var TG_URL = 'https://t.me/+79853688532';
  var OPEN_HOUR = 10;
  var CLOSE_HOUR = 21;

  function formatRub(amount) {
    return amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0') + '\u00A0₽';
  }

  function roundToHundred(value) {
    return Math.round(value / 100) * 100;
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).catch(function () {
        return fallbackCopy(text);
      });
    }
    return fallbackCopy(text);
  }

  function fallbackCopy(text) {
    return new Promise(function (resolve) {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
      } catch (e) {
        // Ignore clipboard errors in restricted contexts
      }
      document.body.removeChild(ta);
      resolve();
    });
  }

  /* ------------------------------------------------------------------------
     1. Live Moscow (UTC+3) open/closed status
     ------------------------------------------------------------------------ */
  function updateMskStatus() {
    var nodes = document.querySelectorAll('[data-msk-status]');
    if (!nodes.length) return;

    var now = new Date();
    var mskHour;
    var mskMinute;

    try {
      var formatter = new Intl.DateTimeFormat('ru-RU', {
        timeZone: 'Europe/Moscow',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      });
      var parts = formatter.formatToParts(now);
      for (var i = 0; i < parts.length; i += 1) {
        if (parts[i].type === 'hour') mskHour = parseInt(parts[i].value, 10);
        if (parts[i].type === 'minute') mskMinute = parseInt(parts[i].value, 10);
      }
    } catch (e) {
      var utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
      var mskDate = new Date(utcMs + 3 * 3600000);
      mskHour = mskDate.getUTCHours();
      mskMinute = mskDate.getUTCMinutes();
    }

    if (mskHour === 24) mskHour = 0;
    var minutesNow = mskHour * 60 + mskMinute;
    var isOpen = minutesNow >= OPEN_HOUR * 60 && minutesNow < CLOSE_HOUR * 60;
    var text = isOpen
      ? 'Открыто сейчас · до 21:00 МСК'
      : 'Сейчас закрыто · откроемся в 10:00 МСК';

    nodes.forEach(function (el) {
      el.classList.toggle('is-open', isOpen);
      var label = el.querySelector('.status-label');
      if (label) {
        label.textContent = text;
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. Sticky header scroll state & Mobile drawer
     ------------------------------------------------------------------------ */
  function initHeaderAndDrawer() {
    var header = document.getElementById('site-header');
    var toggle = document.getElementById('menu-toggle');
    var drawer = document.getElementById('mobile-drawer');
    var closers = document.querySelectorAll('[data-close-drawer]');

    function onScroll() {
      if (!header) return;
      header.classList.toggle('is-scrolled', window.scrollY > 24);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    function setDrawer(open) {
      if (!drawer || !toggle) return;
      drawer.classList.toggle('is-open', open);
      drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.classList.toggle('nav-open', open);
    }

    if (toggle) {
      toggle.addEventListener('click', function () {
        var isOpen = drawer && drawer.classList.contains('is-open');
        setDrawer(!isOpen);
      });
    }

    closers.forEach(function (el) {
      el.addEventListener('click', function () {
        setDrawer(false);
      });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && drawer && drawer.classList.contains('is-open')) {
        setDrawer(false);
        if (toggle) toggle.focus();
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. Interactive Calculator
     ------------------------------------------------------------------------ */
  function initCalculator() {
    var classInputs = document.querySelectorAll('input[name="carClass"]');
    var serviceInputs = document.querySelectorAll('#calc-services input[type="checkbox"]');
    var summaryClass = document.getElementById('summary-class');
    var summaryList = document.getElementById('summary-list');
    var summaryEmpty = document.getElementById('summary-empty');
    var summaryTotal = document.getElementById('summary-total');
    var summaryExtraNote = document.getElementById('summary-extra-note');
    var waBtn = document.getElementById('calc-wa-btn');
    var tgBtn = document.getElementById('calc-tg-btn');
    var resetBtn = document.getElementById('calc-reset');
    var feedback = document.getElementById('calc-feedback');
    var feedbackTimer = null;

    if (!classInputs.length || !serviceInputs.length) return;

    function showFeedback(message) {
      if (!feedback) return;
      feedback.textContent = message;
      if (feedbackTimer) clearTimeout(feedbackTimer);
      feedbackTimer = setTimeout(function () {
        feedback.textContent = '';
      }, 4500);
    }

    function getSelectedClass() {
      var checked = document.querySelector('input[name="carClass"]:checked');
      if (!checked) {
        return { label: 'Седан / Купе', mult: 1 };
      }
      return {
        label: checked.getAttribute('data-label') || 'Седан / Купе',
        mult: parseFloat(checked.getAttribute('data-multiplier') || '1')
      };
    }

    function buildMessage(carClass, selectedItems, totalSum, quoteCount) {
      var lines = ['Здравствуйте, AS Detailing! Хочу рассчитать запись:'];
      lines.push('Класс авто: ' + carClass.label);
      if (selectedItems.length) {
        lines.push('Услуги:');
        selectedItems.forEach(function (item) {
          lines.push('— ' + item.title + ' (' + item.displayPrice + ')');
        });
      } else {
        lines.push('Услуги: нужна консультация и подбор комплекса.');
      }

      if (totalSum > 0) {
        var totalLine = 'Ориентир по калькулятору: от ' + formatRub(totalSum);
        if (quoteCount > 0) {
          totalLine += ' (+ ' + quoteCount + ' поз. по осмотру)';
        }
        lines.push(totalLine);
      } else if (quoteCount > 0) {
        lines.push('Ориентир: по оценке / осмотру.');
      }

      return lines.join('\n');
    }

    function render() {
      var carClass = getSelectedClass();
      var multLabel = '×' + carClass.mult;

      if (summaryClass) {
        summaryClass.textContent = carClass.label + ' · ' + multLabel;
      }

      // Update displayed starting prices next to checkboxes
      serviceInputs.forEach(function (input) {
        var rawPrice = input.getAttribute('data-price');
        var priceEl = input.parentElement ? input.parentElement.querySelector('[data-base-price]') : null;
        if (rawPrice && priceEl) {
          var adjusted = roundToHundred(parseInt(rawPrice, 10) * carClass.mult);
          priceEl.textContent = 'от ' + formatRub(adjusted);
        }
      });

      var selectedItems = [];
      var totalSum = 0;
      var quoteCount = 0;

      serviceInputs.forEach(function (input) {
        if (!input.checked) return;
        var title = input.getAttribute('data-title') || '';
        var rawPrice = input.getAttribute('data-price');
        var priceLabel = input.getAttribute('data-price-label') || 'по запросу';

        if (rawPrice) {
          var adjusted = roundToHundred(parseInt(rawPrice, 10) * carClass.mult);
          totalSum += adjusted;
          selectedItems.push({
            title: title,
            displayPrice: 'от ' + formatRub(adjusted)
          });
        } else {
          quoteCount += 1;
          selectedItems.push({
            title: title,
            displayPrice: priceLabel
          });
        }
      });

      // Clear summary list safely
      if (summaryList) {
        while (summaryList.firstChild) {
          summaryList.removeChild(summaryList.firstChild);
        }

        selectedItems.forEach(function (item) {
          var li = document.createElement('li');
          li.className = 'summary-item';

          var nameSpan = document.createElement('span');
          nameSpan.className = 'summary-item-name';
          nameSpan.textContent = item.title;

          var priceSpan = document.createElement('span');
          priceSpan.className = 'summary-item-price';
          priceSpan.textContent = item.displayPrice;

          li.appendChild(nameSpan);
          li.appendChild(priceSpan);
          summaryList.appendChild(li);
        });
      }

      if (summaryEmpty) {
        summaryEmpty.hidden = selectedItems.length > 0;
      }

      if (summaryTotal) {
        if (totalSum > 0) {
          summaryTotal.textContent = 'от ' + formatRub(totalSum);
        } else if (quoteCount > 0) {
          summaryTotal.textContent = 'По оценке';
        } else {
          summaryTotal.textContent = 'от 0 ₽';
        }
      }

      if (summaryExtraNote) {
        if (totalSum > 0 && quoteCount > 0) {
          summaryExtraNote.textContent = '+ ' + quoteCount + ' поз. оцениваются после осмотра';
          summaryExtraNote.hidden = false;
        } else {
          summaryExtraNote.textContent = '';
          summaryExtraNote.hidden = true;
        }
      }

      var msg = buildMessage(carClass, selectedItems, totalSum, quoteCount);
      if (waBtn) {
        waBtn.setAttribute('href', 'https://wa.me/' + WA_PHONE + '?text=' + encodeURIComponent(msg));
        waBtn.dataset.message = msg;
      }
      if (tgBtn) {
        tgBtn.dataset.message = msg;
      }
    }

    classInputs.forEach(function (input) {
      input.addEventListener('change', render);
    });

    serviceInputs.forEach(function (input) {
      input.addEventListener('change', render);
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        var firstClass = document.querySelector('input[name="carClass"][value="sedan"]');
        if (firstClass) firstClass.checked = true;
        serviceInputs.forEach(function (input) {
          input.checked = false;
        });
        render();
        showFeedback('Выбор сброшен.');
      });
    }

    if (tgBtn) {
      tgBtn.addEventListener('click', function () {
        var msg = tgBtn.dataset.message || '';
        copyText(msg).then(function () {
          showFeedback('Текст расчёта скопирован — вставьте его в чат Telegram.');
          window.open(TG_URL, '_blank', 'noopener,noreferrer');
        });
      });
    }

    // "Add to calculator" buttons from services grid
    var addButtons = document.querySelectorAll('[data-add-service]');
    addButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var key = btn.getAttribute('data-add-service');
        var targetInput = document.querySelector('#calc-services input[value="' + key + '"]');
        if (targetInput) {
          targetInput.checked = true;
          render();
          showFeedback('Услуга добавлена в расчёт.');
        }
        var calcSection = document.getElementById('calc');
        if (calcSection) {
          calcSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });

    // Prefill service input in booking form
    var prefillLinks = document.querySelectorAll('[data-prefill-service]');
    prefillLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        var serviceInput = document.getElementById('client-service');
        if (serviceInput) {
          serviceInput.value = link.getAttribute('data-prefill-service') || '';
        }
      });
    });

    render();
  }

  /* ------------------------------------------------------------------------
     4. Booking Form (honeypot + validation + WA/TG submit)
     ------------------------------------------------------------------------ */
  function initBookingForm() {
    var form = document.getElementById('booking-form');
    if (!form) return;

    var nameInput = document.getElementById('client-name');
    var phoneInput = document.getElementById('client-phone');
    var carInput = document.getElementById('client-car');
    var serviceInput = document.getElementById('client-service');
    var commentInput = document.getElementById('client-comment');
    var honeypot = document.getElementById('website');

    var errorName = document.getElementById('error-name');
    var errorPhone = document.getElementById('error-phone');
    var feedback = document.getElementById('form-feedback');

    var activeChannel = 'tg';
    var submitButtons = form.querySelectorAll('button[type="submit"][data-channel]');
    submitButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeChannel = btn.getAttribute('data-channel') || 'tg';
      });
    });

    function clearErrors() {
      if (nameInput) nameInput.removeAttribute('aria-invalid');
      if (phoneInput) phoneInput.removeAttribute('aria-invalid');
      if (errorName) errorName.textContent = '';
      if (errorPhone) errorPhone.textContent = '';
      if (feedback) feedback.textContent = '';
    }

    if (nameInput) {
      nameInput.addEventListener('input', function () {
        nameInput.removeAttribute('aria-invalid');
        if (errorName) errorName.textContent = '';
      });
    }

    if (phoneInput) {
      phoneInput.addEventListener('input', function () {
        phoneInput.removeAttribute('aria-invalid');
        if (errorPhone) errorPhone.textContent = '';
      });
    }

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      clearErrors();

      // Silently ignore honeypot-triggered submissions
      if (honeypot && honeypot.value.trim() !== '') {
        if (feedback) feedback.textContent = 'Заявка обработана.';
        form.reset();
        return;
      }

      var name = nameInput ? nameInput.value.trim() : '';
      var phone = phoneInput ? phoneInput.value.trim() : '';
      var car = carInput ? carInput.value.trim() : '';
      var service = serviceInput ? serviceInput.value.trim() : '';
      var comment = commentInput ? commentInput.value.trim() : '';

      var digits = phone.replace(/\D/g, '');
      var valid = true;

      if (name.length < 2) {
        if (nameInput) nameInput.setAttribute('aria-invalid', 'true');
        if (errorName) errorName.textContent = 'Укажите ваше имя (минимум 2 символа).';
        valid = false;
      }

      if (digits.length < 10 || digits.length > 15) {
        if (phoneInput) phoneInput.setAttribute('aria-invalid', 'true');
        if (errorPhone) errorPhone.textContent = 'Введите корректный номер телефона.';
        valid = false;
      }

      if (!valid) {
        if (feedback) feedback.textContent = 'Проверьте обязательные поля.';
        return;
      }

      var lines = ['Здравствуйте, AS Detailing! Заявка с сайта:'];
      lines.push('Имя: ' + name);
      lines.push('Телефон: ' + phone);
      if (car) lines.push('Автомобиль: ' + car);
      if (service) lines.push('Услуга: ' + service);
      if (comment) lines.push('Комментарий: ' + comment);

      var text = lines.join('\n');

      if (activeChannel === 'wa') {
        var waUrl = 'https://wa.me/' + WA_PHONE + '?text=' + encodeURIComponent(text);
        if (feedback) feedback.textContent = 'Открываем WhatsApp с готовым текстом заявки…';
        window.open(waUrl, '_blank', 'noopener,noreferrer');
      } else {
        copyText(text).then(function () {
          if (feedback) feedback.textContent = 'Текст заявки скопирован — вставьте его в чат Telegram.';
          window.open(TG_URL, '_blank', 'noopener,noreferrer');
        });
      }
    });
  }

  /* ------------------------------------------------------------------------
     5. Copy address button & Reveal observer & Year
     ------------------------------------------------------------------------ */
  function initUtilities() {
    var copyBtn = document.getElementById('copy-address-btn');
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        var value = copyBtn.getAttribute('data-copy') || '';
        copyText(value).then(function () {
          copyBtn.textContent = 'Скопировано';
          setTimeout(function () {
            copyBtn.textContent = 'Копировать';
          }, 2500);
        });
      });
    }

    var yearEl = document.getElementById('current-year');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }

    var revealNodes = document.querySelectorAll('[data-reveal]');
    if (!revealNodes.length) return;

    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      revealNodes.forEach(function (node) {
        node.classList.add('is-visible');
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    revealNodes.forEach(function (node) {
      observer.observe(node);
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    updateMskStatus();
    setInterval(updateMskStatus, 60000);
    initHeaderAndDrawer();
    initCalculator();
    initBookingForm();
    initUtilities();
  });
})();
