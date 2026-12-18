(function () {
  "use strict";

  const WA_BASE = "https://wa.me/79119211818?text=";
  const TG_BASE = "https://t.me/detailingmoika?text=";

  function cleanText(value, maxLen) {
    return String(value || "")
      .replace(/[\u0000-\u001F\u007F]/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, maxLen);
  }

  function pluralExtras(count) {
    const mod10 = count % 10;
    const mod100 = count % 100;
    if (mod10 === 1 && mod100 !== 11) return "опция";
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return "опции";
    return "опций";
  }

  // Sticky header state
  const header = document.getElementById("site-header");
  if (header) {
    const syncHeader = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 24);
    };
    syncHeader();
    window.addEventListener("scroll", syncHeader, { passive: true });
  }

  // Mobile drawer
  const menuToggle = document.getElementById("menu-toggle");
  const drawer = document.getElementById("mobile-drawer");
  const drawerClose = document.getElementById("drawer-close");
  const backdrop = document.getElementById("drawer-backdrop");

  function setDrawerOpen(open) {
    if (!drawer || !menuToggle || !backdrop) return;
    drawer.classList.toggle("is-open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    menuToggle.setAttribute("aria-expanded", String(open));
    backdrop.hidden = !open;
    document.body.classList.toggle("nav-open", open);
    if (open && drawerClose) {
      drawerClose.focus();
    } else if (!open) {
      menuToggle.focus();
    }
  }

  if (menuToggle && drawer && backdrop) {
    menuToggle.addEventListener("click", function () {
      setDrawerOpen(!drawer.classList.contains("is-open"));
    });
    if (drawerClose) {
      drawerClose.addEventListener("click", function () {
        setDrawerOpen(false);
      });
    }
    backdrop.addEventListener("click", function () {
      setDrawerOpen(false);
    });
    drawer.querySelectorAll("[data-drawer-link]").forEach(function (link) {
      link.addEventListener("click", function () {
        setDrawerOpen(false);
      });
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && drawer.classList.contains("is-open")) {
        setDrawerOpen(false);
      }
    });
  }

  // Interactive complex builder
  const baseInputs = Array.from(document.querySelectorAll('input[name="base-program"]'));
  const extraInputs = Array.from(document.querySelectorAll('input[name="extra-option"]'));
  const slotInputs = Array.from(document.querySelectorAll('input[name="visit-slot"]'));

  const summaryBase = document.getElementById("summary-base");
  const summaryExtras = document.getElementById("summary-extras");
  const summarySlot = document.getElementById("summary-slot");
  const summaryCount = document.getElementById("summary-count");
  const builderTg = document.getElementById("builder-tg");
  const builderWa = document.getElementById("builder-wa");
  const builderReset = document.getElementById("builder-reset");
  const builderCopy = document.getElementById("builder-copy");
  const builderToForm = document.getElementById("builder-to-form");
  const builderFeedback = document.getElementById("builder-feedback");

  let feedbackTimer = null;
  function showBuilderFeedback(text) {
    if (!builderFeedback) return;
    builderFeedback.textContent = text;
    if (feedbackTimer) window.clearTimeout(feedbackTimer);
    feedbackTimer = window.setTimeout(function () {
      builderFeedback.textContent = "";
    }, 3200);
  }

  function getBuilderState() {
    const checkedBase = baseInputs.find(function (i) { return i.checked; });
    const checkedSlot = slotInputs.find(function (i) { return i.checked; });
    const checkedExtras = extraInputs
      .filter(function (i) { return i.checked; })
      .map(function (i) { return i.value; });

    return {
      base: checkedBase ? checkedBase.value : "3-фазная детейлинг-мойка",
      extras: checkedExtras,
      slot: checkedSlot ? checkedSlot.value : "День"
    };
  }

  function buildBuilderMessage(state) {
    const lines = [
      "Здравствуйте! Хочу записаться в Детейлинг-мойка.рф (ТК «Долгоозёрный»).",
      "База: " + state.base
    ];
    if (state.extras.length > 0) {
      lines.push("Опции: " + state.extras.join(", "));
    } else {
      lines.push("Опции: без дополнительных опций");
    }
    lines.push("Удобное время: " + state.slot);
    lines.push("Подскажите, пожалуйста, ориентировочную стоимость и ближайшее окно.");
    return lines.join("\n");
  }

  function renderBuilder() {
    const state = getBuilderState();

    baseInputs.forEach(function (input) {
      const label = input.closest(".option-card");
      if (label) label.classList.toggle("is-selected", input.checked);
    });
    extraInputs.forEach(function (input) {
      const label = input.closest(".toggle-chip");
      if (label) label.classList.toggle("is-selected", input.checked);
    });
    slotInputs.forEach(function (input) {
      const label = input.closest(".slot-btn");
      if (label) label.classList.toggle("is-selected", input.checked);
    });

    if (summaryBase) summaryBase.textContent = state.base;
    if (summarySlot) summarySlot.textContent = state.slot;
    if (summaryCount) {
      summaryCount.textContent =
        "1 база · " + state.extras.length + " " + pluralExtras(state.extras.length);
    }

    if (summaryExtras) {
      while (summaryExtras.firstChild) {
        summaryExtras.removeChild(summaryExtras.firstChild);
      }
      if (state.extras.length === 0) {
        const li = document.createElement("li");
        li.className = "is-empty";
        li.textContent = "Дополнительные опции не выбраны";
        summaryExtras.appendChild(li);
      } else {
        state.extras.forEach(function (item) {
          const li = document.createElement("li");
          li.textContent = item;
          summaryExtras.appendChild(li);
        });
      }
    }

    const encoded = encodeURIComponent(buildBuilderMessage(state));
    if (builderTg) builderTg.href = TG_BASE + encoded;
    if (builderWa) builderWa.href = WA_BASE + encoded;
  }

  baseInputs.concat(extraInputs, slotInputs).forEach(function (input) {
    input.addEventListener("change", renderBuilder);
  });

  if (builderReset) {
    builderReset.addEventListener("click", function () {
      if (baseInputs[0]) baseInputs[0].checked = true;
      extraInputs.forEach(function (i) { i.checked = false; });
      slotInputs.forEach(function (i) { i.checked = i.value === "День"; });
      renderBuilder();
      showBuilderFeedback("Выбор сброшен");
    });
  }

  if (builderCopy) {
    builderCopy.addEventListener("click", function () {
      const text = buildBuilderMessage(getBuilderState());
      if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        navigator.clipboard.writeText(text).then(
          function () {
            showBuilderFeedback("Текст заявки скопирован");
          },
          function () {
            showBuilderFeedback("Не удалось скопировать — используйте кнопку мессенджера");
          }
        );
      } else {
        showBuilderFeedback("Используйте кнопку Telegram или WhatsApp выше");
      }
    });
  }

  const bookingForm = document.getElementById("booking-form");
  const commentField = document.getElementById("client-comment");
  const slotField = document.getElementById("client-slot");

  if (builderToForm && commentField) {
    builderToForm.addEventListener("click", function () {
      const state = getBuilderState();
      const parts = ["База: " + state.base];
      if (state.extras.length > 0) {
        parts.push("Опции: " + state.extras.join(", "));
      }
      commentField.value = parts.join("\n").slice(0, 500);
      if (slotField) {
        const hasMatch = Array.from(slotField.options).some(function (opt) {
          return opt.value === state.slot;
        });
        if (hasMatch) slotField.value = state.slot;
      }
      const contacts = document.getElementById("contacts");
      if (contacts) contacts.scrollIntoView({ behavior: "smooth" });
      showBuilderFeedback("Перенесено в форму записи");
    });
  }

  renderBuilder();

  // Booking form validation & messenger submit
  if (bookingForm) {
    const nameInput = document.getElementById("client-name");
    const phoneInput = document.getElementById("client-phone");
    const carInput = document.getElementById("client-car");
    const hpInput = document.getElementById("website");
    const errName = document.getElementById("error-name");
    const errPhone = document.getElementById("error-phone");
    const errCar = document.getElementById("error-car");
    const errComment = document.getElementById("error-comment");
    const formStatus = document.getElementById("form-status");

    let activeChannel = "telegram";
    bookingForm.querySelectorAll('button[type="submit"][data-channel]').forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeChannel = btn.getAttribute("data-channel") === "whatsapp" ? "whatsapp" : "telegram";
      });
    });

    function setFieldError(input, errEl, message) {
      if (errEl) errEl.textContent = message;
      if (input) input.setAttribute("aria-invalid", message ? "true" : "false");
    }

    bookingForm.addEventListener("submit", function (event) {
      event.preventDefault();

      if (formStatus) {
        formStatus.textContent = "";
        formStatus.classList.remove("is-error");
      }

      // Honeypot check
      if (hpInput && hpInput.value.trim() !== "") {
        bookingForm.reset();
        if (formStatus) {
          formStatus.textContent = "Спасибо! Заявка принята.";
        }
        return;
      }

      const name = cleanText(nameInput ? nameInput.value : "", 60);
      const phone = cleanText(phoneInput ? phoneInput.value : "", 25);
      const car = cleanText(carInput ? carInput.value : "", 80);
      const slot = cleanText(slotField ? slotField.value : "", 40);
      const comment = String(commentField ? commentField.value : "")
        .replace(/[\u0000-\u0009\u000B-\u001F\u007F]/g, " ")
        .trim()
        .slice(0, 500);

      let valid = true;

      if (name.length < 2) {
        setFieldError(nameInput, errName, "Укажите имя (минимум 2 символа).");
        valid = false;
      } else {
        setFieldError(nameInput, errName, "");
      }

      const digits = phone.replace(/\D/g, "");
      if (digits.length < 10 || digits.length > 15) {
        setFieldError(phoneInput, errPhone, "Введите корректный номер телефона.");
        valid = false;
      } else {
        setFieldError(phoneInput, errPhone, "");
      }

      setFieldError(carInput, errCar, "");
      setFieldError(commentField, errComment, "");

      if (!valid) {
        if (formStatus) {
          formStatus.textContent = "Проверьте, пожалуйста, отмеченные поля.";
          formStatus.classList.add("is-error");
        }
        const firstInvalid = bookingForm.querySelector('[aria-invalid="true"]');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const lines = [
        "Здравствуйте! Заявка на запись в Детейлинг-мойка.рф:",
        "Имя: " + name,
        "Телефон: " + phone
      ];
      if (car) lines.push("Автомобиль: " + car);
      if (slot) lines.push("Удобное время: " + slot);
      if (comment) lines.push("Услуги / комментарий: " + comment);

      const url = (activeChannel === "whatsapp" ? WA_BASE : TG_BASE) + encodeURIComponent(lines.join("\n"));
      window.open(url, "_blank", "noopener,noreferrer");

      if (formStatus) {
        formStatus.textContent =
          activeChannel === "whatsapp"
            ? "Открываем WhatsApp с готовым текстом заявки. Если вкладка не открылась, нажмите ссылку WhatsApp в контактах слева."
            : "Открываем Telegram (@detailingmoika) с готовым текстом заявки. Если вкладка не открылась, нажмите ссылку Telegram в контактах слева.";
      }
    });
  }
})();
