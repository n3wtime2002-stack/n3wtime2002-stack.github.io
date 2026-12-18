(() => {
  "use strict";

  const WA_URL = "https://wa.me/79533451555";
  const TG_URL = "https://t.me/+79533451555";

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  // Toast helper
  let toastTimer = null;
  function showToast(msg) {
    const el = $("#toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("is-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("is-show"), 3200);
  }

  function copyAndOpenTg(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast("Заявка скопирована — вставьте её в чат Telegram"),
        () => showToast("Открываю Telegram — отправьте сообщение")
      );
    }
    window.open(TG_URL, "_blank", "noopener,noreferrer");
  }

  // Header scroll & progress
  const header = $("#siteHeader");
  const progress = $("#scrollProgress");
  function onScroll() {
    const y = window.scrollY || 0;
    if (header) header.classList.toggle("is-scrolled", y > 24);
    if (progress) {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = h > 0 ? `${Math.min(100, (y / h) * 100)}%` : "0%";
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Mobile menu
  const burger = $("#burgerBtn");
  const mobileNav = $("#mobileNav");
  if (burger && mobileNav) {
    burger.addEventListener("click", () => {
      const open = mobileNav.hidden;
      mobileNav.hidden = !open;
      burger.setAttribute("aria-expanded", String(open));
    });
    $$("a", mobileNav).forEach((a) =>
      a.addEventListener("click", () => {
        mobileNav.hidden = true;
        burger.setAttribute("aria-expanded", "false");
      })
    );
  }

  // Live open/closed status (MSK = UTC+3)
  function updateLiveStatus() {
    const box = $("#liveStatus");
    const txt = $("#liveStatusText");
    if (!box || !txt) return;
    const now = new Date();
    const utc = now.getTime() + now.getTimezoneOffset() * 60000;
    const msk = new Date(utc + 3 * 3600000);
    const day = msk.getDay(); // 0 Sun .. 6 Sat
    const hour = msk.getHours();
    const isOpen = day >= 1 && day <= 6 && hour >= 10 && hour < 20;
    box.classList.toggle("is-closed", !isOpen);
    txt.textContent = isOpen ? "СЕЙЧАС ОТКРЫТО · ДО 20:00 МСК" : "ПН–СБ 10:00–20:00 · ЗАПИСЬ ОНЛАЙН";
  }
  updateLiveStatus();

  // Reveal on scroll
  document.documentElement.classList.add("js-ready");
  const reveals = $$(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  // 1. BMW Configurator
  const ENGINES = {
    b48: {
      label: "B48 · 2.0 БЕНЗИН",
      checks: [
        "Корпус масляного фильтра и теплообменник",
        "Тонкий патрубок системы охлаждения и помпа",
        "Герметичность впуска (проверка дымогенератором)",
        "Состояние впускных клапанов при пробеге 80+ тыс. км"
      ]
    },
    b58: {
      label: "B58 · 3.0 БЕНЗИН",
      checks: [
        "Модуль теплоуправления и патрубки ОЖ",
        "Мембрана КВКГ и отсутствие подсоса воздуха",
        "Масляный стакан и уплотнения теплообменника",
        "Свечи зажигания и катушки под нагрузкой"
      ]
    },
    b47: {
      label: "B47 / N47 · 2.0 ДИЗЕЛЬ",
      checks: [
        "Нагар во впускном коллекторе и каналах ГБЦ (чистка орехом)",
        "Клапан и охладитель EGR, вихревые заслонки",
        "Шум цепи ГРМ на холодную (актуально для N47)",
        "Герметичность наддува и состояние сажевого фильтра"
      ]
    },
    b57: {
      label: "B57 / N57 · 3.0 ДИЗЕЛЬ",
      checks: [
        "Впускные каналы ГБЦ — профилактическая чистка орехом",
        "Система EGR, наддув и актуаторы турбин",
        "Демпфер крутильных колебаний коленвала",
        "Теплообменник, прокладки и топливная коррекция"
      ]
    },
    n20: {
      label: "N20 / N26 · 2.0 БЕНЗИН",
      checks: [
        "Состояние цепи ГРМ и привода маслонасоса (натяжитель)",
        "Термостат и электрическая помпа охлаждения",
        "Крышка клапанов и герметичность впуска",
        "Давление наддува и клапан вестгейта"
      ]
    },
    n55: {
      label: "N55 / N63 · 3.0 / 4.4",
      checks: [
        "Пластиковый чарджпайп и герметичность впуска",
        "Течи прокладки клапанной крышки и масляного стакана",
        "Система турбонаддува и охлаждения в развале (N63)",
        "Компьютерная диагностика коррекций и пропусков"
      ]
    }
  };

  let state = {
    series: "3 / 4 Series (F30, G20, F32, G22)",
    engine: "b48"
  };

  function getSelectedWorks() {
    return $$('#workList input[type="checkbox"]:checked').map((cb) => ({
      name: cb.value,
      hours: parseFloat(cb.dataset.hours || "1")
    }));
  }

  function buildConfigMessage() {
    const works = getSelectedWorks();
    const eng = ENGINES[state.engine];
    const list = works.length ? works.map((w) => `• ${w.name}`).join("\n") : "• Нужна консультация и осмотр";
    return `Здравствуйте! Хочу рассчитать стоимость и записаться в Only BMW Service.\n\nАвто: BMW ${state.series}\nМотор: ${eng.label}\nРаботы:\n${list}\n\nVIN (если нужно): `;
  }

  function renderConfig() {
    const eng = ENGINES[state.engine];
    const works = getSelectedWorks();
    $("#cfgCarName").textContent = state.series;
    $("#cfgEngineName").textContent = `МОТОР: ${eng.label}`;

    const checksEl = $("#cfgChecks");
    checksEl.textContent = "";
    eng.checks.forEach((c) => {
      const li = document.createElement("li");
      li.textContent = c;
      checksEl.appendChild(li);
    });

    const selEl = $("#cfgSelected");
    selEl.textContent = "";
    if (!works.length) {
      const li = document.createElement("li");
      li.textContent = "Выберите одну или несколько работ слева";
      selEl.appendChild(li);
    } else {
      works.forEach((w) => {
        const li = document.createElement("li");
        li.textContent = w.name;
        selEl.appendChild(li);
      });
    }

    $("#cfgCount").textContent = String(works.length);
    const totalH = works.reduce((s, w) => s + w.hours, 0);
    $("#cfgHours").textContent = totalH > 0 ? `~${Number(totalH.toFixed(1))} ч` : "—";

    const msg = buildConfigMessage();
    $("#cfgWaBtn").href = `${WA_URL}?text=${encodeURIComponent(msg)}`;
  }

  $("#seriesGrid")?.addEventListener("click", (e) => {
    const btn = e.target.closest(".chip");
    if (!btn) return;
    $$("#seriesGrid .chip").forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    state.series = btn.dataset.series;
    renderConfig();
  });

  $("#engineGrid")?.addEventListener("click", (e) => {
    const btn = e.target.closest(".chip");
    if (!btn) return;
    $$("#engineGrid .chip").forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    state.engine = btn.dataset.engine;
    renderConfig();
  });

  $("#workList")?.addEventListener("change", renderConfig);

  $("#cfgTgBtn")?.addEventListener("click", () => {
    copyAndOpenTg(buildConfigMessage());
  });

  renderConfig();

  // 2. Walnut Blasting Before/After Slider
  const compareBox = $("#compareBox");
  const compareBefore = $("#compareBefore");
  const compareHandle = $("#compareHandle");
  const presetBtns = $$(".compare__presets button");
  let comparePos = 50;

  function setCompare(pct) {
    comparePos = Math.max(0, Math.min(100, pct));
    if (compareBefore) compareBefore.style.clipPath = `inset(0 ${100 - comparePos}% 0 0)`;
    if (compareHandle) compareHandle.style.left = `${comparePos}%`;
    if (compareBox) compareBox.setAttribute("aria-valuenow", String(Math.round(comparePos)));
  }

  if (compareBox) {
    let dragging = false;
    const updateFromClientX = (clientX) => {
      const rect = compareBox.getBoundingClientRect();
      setCompare(((clientX - rect.left) / rect.width) * 100);
    };
    compareBox.addEventListener("pointerdown", (e) => {
      dragging = true;
      compareBox.setPointerCapture(e.pointerId);
      updateFromClientX(e.clientX);
      presetBtns.forEach((b) => b.classList.remove("is-active"));
    });
    compareBox.addEventListener("pointermove", (e) => {
      if (dragging) updateFromClientX(e.clientX);
    });
    compareBox.addEventListener("pointerup", () => { dragging = false; });
    compareBox.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") setCompare(comparePos - 5);
      if (e.key === "ArrowRight") setCompare(comparePos + 5);
    });
    presetBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        presetBtns.forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        setCompare(Number(btn.dataset.pos));
      });
    });
    setCompare(50);
  }

  // 3. Diagnostic Terminal
  const SYMPTOMS = {
    idle: {
      code: "> SYMPTOM_ID: S-01 · IDLE_INSTABILITY",
      title: "Вибрация и неровный холостой ход",
      prio: "СРЕДНИЙ",
      high: false,
      summary: "Частая причина — подсос неучтённого воздуха, нагар на впускных клапанах, катушки/свечи или изношенные опоры двигателя.",
      items: ["Герметичность впуска и мембрана КВКГ", "Пропуски зажигания и коррекции топлива", "Состояние впускных клапанов (нагар)", "Опоры двигателя и АКПП"],
      method: "Компьютерная диагностика + опрессовка впуска дымогенератором + осмотр на подъёмнике.",
      time: "40 – 60 минут"
    },
    boost: {
      code: "> SYMPTOM_ID: S-02 · LOW_BOOST_POWER",
      title: "Пропала тяга / тупит на разгоне",
      prio: "ВЫСОКИЙ",
      high: true,
      summary: "При потере наддува важно не затягивать — езда с дырой во впуске или перегревом турбины ускоряет износ агрегатов.",
      items: ["Патрубки наддува, интеркулер, чарджпайп", "Актуатор и картридж турбины", "Клапан EGR и засорённость впуска", "Заданное vs фактическое давление наддува"],
      method: "Дымогенератор впуска, снятие логов давления наддува, осмотр турбонаддува.",
      time: "60 минут"
    },
    hiss: {
      code: "> SYMPTOM_ID: S-03 · AIR_LEAK_EXHAUST",
      title: "Свист под капотом или запах выхлопа",
      prio: "ВЫСОКИЙ",
      high: true,
      summary: "Указывает на негерметичность впускного тракта, выпускного коллектора или системы EGR.",
      items: ["Впускные патрубки и уплотнительные кольца", "Охладитель и гофры EGR", "Прокладки выпускного коллектора и турбины", "Соединения выхлопной системы"],
      method: "Проверка дымогенератором под давлением и визуальный осмотр с подсветкой.",
      time: "30 – 50 минут"
    },
    check: {
      code: "> SYMPTOM_ID: S-04 · CHECK_ENGINE_FAULT",
      title: "Горит Check Engine / ошибка привода",
      prio: "ВЫСОКИЙ",
      high: true,
      summary: "Ошибка «Привод» на BMW — общая: от датчика или свечи до наддува. Нужно читать не только код, но и стоп-кадр параметров.",
      items: ["Чтение всех блоков управления (DME/DDE, EGS)", "Анализ стоп-кадра и текущих коррекций", "Проверка проводки, датчиков и разъёмов", "Сопутствующие скрытые ошибки"],
      method: "Полная компьютерная диагностика профильным оборудованием BMW с расшифровкой.",
      time: "30 – 45 минут"
    },
    susp: {
      code: "> SYMPTOM_ID: S-05 · CHASSIS_DAMPERS",
      title: "Стук подвески / пробой амортизаторов",
      prio: "СРЕДНИЙ",
      high: false,
      summary: "Помимо рычагов и стоек стабилизатора, на BMW часто проседает давление газа в амортизаторах — мы их обслуживаем.",
      items: ["Рычаги, шаровые, сайлентблоки, втулки", "Амортизаторы (уровень газа и масла)", "Опорные подшипники и пыльники", "Рулевые тяги и наконечники"],
      method: "Техническая диагностика ходовой на подъёмнике + диагностика стоек.",
      time: "30 – 40 минут"
    },
    brake: {
      code: "> SYMPTOM_ID: S-06 · BRAKE_VIBRATION",
      title: "Биение руля при торможении",
      prio: "ВЫСОКИЙ",
      high: true,
      summary: "Связано с перегревом тормозных дисков, закисанием направляющих суппортов или люфтом передних поперечных рычагов.",
      items: ["Толщина и биение тормозных дисков", "Свободный ход суппортов и поршней", "Сайлентблоки передних рычагов", "Состояние ступиц и тормозной жидкости"],
      method: "Осмотр тормозной системы и ходовой. При желании — апгрейд на M-Performance.",
      time: "30 – 40 минут"
    }
  };

  function renderSymptom(key) {
    const d = SYMPTOMS[key] || SYMPTOMS.idle;
    $("#diagCode").textContent = d.code;
    $("#diagTitle").textContent = d.title;
    $("#diagSummary").textContent = d.summary;
    const prio = $("#diagPrio");
    prio.textContent = `ПРИОРИТЕТ: ${d.prio}`;
    prio.classList.toggle("is-high", d.high);

    const ul = $("#diagItems");
    ul.textContent = "";
    d.items.forEach((t) => {
      const li = document.createElement("li");
      li.textContent = t;
      ul.appendChild(li);
    });
    $("#diagMethod").textContent = d.method;
    $("#diagTime").textContent = d.time;
    $("#diagCta").dataset.prefill = `Симптом: ${d.title}`;
  }

  $("#diagList")?.addEventListener("click", (e) => {
    const btn = e.target.closest(".diag__btn");
    if (!btn) return;
    $$("#diagList .diag__btn").forEach((b) => {
      b.classList.remove("is-active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("is-active");
    btn.setAttribute("aria-selected", "true");
    renderSymptom(btn.dataset.sym);
  });
  renderSymptom("idle");

  // Prefill booking form
  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-prefill]");
    if (!trigger) return;
    const field = $("#fMsg");
    if (field) field.value = trigger.dataset.prefill;
  });

  // Booking form submit (with honeypot)
  const form = $("#bookingForm");
  let lastChannel = "wa";
  $$('button[data-channel]').forEach((b) =>
    b.addEventListener("click", () => { lastChannel = b.dataset.channel; })
  );

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const hp = form.querySelector('input[name="website"]');
      if (hp && hp.value.trim() !== "") return;

      const name = $("#fName").value.trim();
      const phone = $("#fPhone").value.trim();
      const car = $("#fCar").value.trim();
      const msg = $("#fMsg").value.trim();
      const err = $("#fError");

      if (!name || name.length < 2) {
        err.textContent = "Укажите ваше имя.";
        $("#fName").focus();
        return;
      }
      if (!phone || phone.replace(/\D/g, "").length < 10) {
        err.textContent = "Укажите корректный номер телефона.";
        $("#fPhone").focus();
        return;
      }
      err.textContent = "";

      const text = [
        "Здравствуйте! Заявка с сайта Only BMW Service.",
        `Имя: ${name}`,
        `Телефон: ${phone}`,
        car ? `Авто / VIN: ${car}` : null,
        msg ? `Задача: ${msg}` : null
      ].filter(Boolean).join("\n");

      if (lastChannel === "tg") {
        copyAndOpenTg(text);
      } else {
        window.open(`${WA_URL}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
      }
    });
  }
})();
