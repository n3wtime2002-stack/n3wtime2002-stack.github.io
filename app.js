// Настройка: вставь свой Telegram username (без @), чтобы кнопка «Отправить смету» открывала сразу чат с тобой
const OWNER_TELEGRAM_USERNAME = "moloz2002";

// --- 1. Live Moscow Clock ---
function updateClock() {
  const el = document.getElementById("mskClock");
  if (!el) return;
  try {
    const t = new Intl.DateTimeFormat("ru-RU", {
      timeZone: "Europe/Moscow",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date());
    el.textContent = `MSK ${t}`;
  } catch {
    el.textContent = "ONLINE";
  }
}
updateClock();
setInterval(updateClock, 30000);

// --- 2. Interactive Live Telegram Bot Simulator ---
const tgChat = document.getElementById("tgChat");
const tgAvatar = document.getElementById("tgAvatar");
const tgBotName = document.getElementById("tgBotName");
const tgBotSub = document.getElementById("tgBotSub");
const tgHint = document.getElementById("tgHint");
const adminToast = document.getElementById("adminToast");
const adminToastText = document.getElementById("adminToastText");

let currentDemo = "booking";
let simState = {};
let toastTimer = null;

const DEMOS = {
  booking: {
    avatar: "AP",
    name: "APEX Detailing Bot",
    sub: "бот · онлайн-запись 24/7",
    hint: "Нажми «Записаться» или посмотри прайс",
    start() {
      simState = { service: null, slot: null };
      appendBot(
        "APEX Detailing Studio.\nПремиальный детейлинг и защита авто.\n\nВыберите действие:",
        [
          [{ label: "Записаться онлайн", action: "book_start" }],
          [
            { label: "Услуги и цены", action: "book_prices" },
            { label: "Адрес и график", action: "book_addr" },
          ],
        ]
      );
    },
    handle(action, label) {
      if (action === "book_prices") {
        appendBot(
          "Основные услуги:\n• Восстановительная полировка — от 14 000 ₽\n• Керамика 2 слоя — от 18 000 ₽\n• Химчистка салона — от 9 500 ₽\n• Антигравийная плёнка — от 45 000 ₽",
          [
            [{ label: "Выбрать услугу и время", action: "book_start" }],
            [{ label: "← Главное меню", action: "restart" }],
          ]
        );
      } else if (action === "book_addr") {
        appendBot(
          "ул. Промышленная, 14, бокс 3.\nЕжедневно с 10:00 до 21:00. Охраняемый бокс, без предоплаты.",
          [
            [{ label: "Записаться онлайн", action: "book_start" }],
            [{ label: "← Главное меню", action: "restart" }],
          ]
        );
      } else if (action === "book_start") {
        appendBot("Шаг 1/3 · Какую услугу планируете?", [
          [{ label: "Полировка + Керамика · 27 500 ₽", action: "pick_svc:Полировка + Керамика" }],
          [{ label: "Химчистка салона · 9 500 ₽", action: "pick_svc:Химчистка салона" }],
          [{ label: "Детейлинг-мойка · 3 500 ₽", action: "pick_svc:Детейлинг-мойка" }],
        ]);
      } else if (action.startsWith("pick_svc:")) {
        simState.service = action.split(":")[1];
        appendBot(
          `Услуга: ${simState.service}.\nШаг 2/3 · Свободные окна на завтра:`,
          [
            [
              { label: "10:00", action: "pick_slot:Завтра, 10:00" },
              { label: "13:30", action: "pick_slot:Завтра, 13:30" },
              { label: "17:00", action: "pick_slot:Завтра, 17:00" },
            ],
            [{ label: "← Другая услуга", action: "book_start" }],
          ]
        );
      } else if (action.startsWith("pick_slot:")) {
        simState.slot = action.split(":").slice(1).join(":");
        appendBot(
          `Шаг 3/3 · Подтвердите запись:\n\nУслуга: ${simState.service}\nВремя: ${simState.slot}\nОплата: после приёмки авто`,
          [
            [{ label: "Подтвердить запись ✓", action: "book_confirm" }],
            [{ label: "Изменить время", action: "book_start" }],
          ]
        );
      } else if (action === "book_confirm") {
        appendBot(
          `Запись #148 принята.\nЖдём вас: ${simState.slot}.\nАдминистратор уже получил уведомление в Telegram.`,
          [[{ label: "Попробовать другой сценарий →", action: "next_demo" }]]
        );
        showAdminToast(`Новая заявка #148: ${simState.service} (${simState.slot}). Кнопки [Принять / Перенести] уже в чате админа.`);
      }
    },
  },

  shop: {
    avatar: "KV",
    name: "KOVA Coffee & Goods",
    sub: "бот · витрина и заказы",
    hint: "Добавь товары в корзину и оформи заказ",
    start() {
      simState = { cart: [], total: 0 };
      appendBot(
        "KOVA Specialty Roasters.\nСвежая обжарка и аксессуары с доставкой в день заказа.\n\nВыберите позицию:",
        [
          [{ label: "Эфиопия Гуджи 250г · 890 ₽", action: "add:Эфиопия Гуджи:890" }],
          [{ label: "Колумбия Уила 250г · 940 ₽", action: "add:Колумбия Уила:940" }],
          [{ label: "Воронка V60 + фильтры · 2 100 ₽", action: "add:Набор V60:2100" }],
        ]
      );
    },
    handle(action) {
      if (action.startsWith("add:")) {
        const [, name, priceStr] = action.split(":");
        const price = Number(priceStr);
        simState.cart.push({ name, price });
        simState.total += price;
        const list = simState.cart.map((x) => `• ${x.name} — ${x.price} ₽`).join("\n");
        appendBot(
          `В корзине (${simState.cart.length}):\n${list}\n\nИтого: ${simState.total.toLocaleString("ru-RU")} ₽`,
          [
            [{ label: `Оформить заказ · ${simState.total.toLocaleString("ru-RU")} ₽`, action: "checkout" }],
            [
              { label: "+ Ещё кофе", action: "add:Колумбия Уила:940" },
              { label: "Очистить", action: "restart" },
            ],
          ]
        );
      } else if (action === "checkout") {
        appendBot(
          `Заказ #804 оформлен на ${simState.total.toLocaleString("ru-RU")} ₽.\nСсылка на оплату СБП сформирована, менеджер уже видит состав заказа.`,
          [[{ label: "Протестировать ИИ-бота →", action: "next_demo" }]]
        );
        showAdminToast(`Новый заказ #804 на ${simState.total.toLocaleString("ru-RU")} ₽ (${simState.cart.length} поз.) улетел менеджеру в Telegram.`);
      }
    },
  },

  ai: {
    avatar: "AI",
    name: "Studio AI Assistant",
    sub: "бот · ИИ-консультант 24/7",
    hint: "Нажми любой частый вопрос клиента",
    start() {
      appendBot(
        "Здравствуйте! Я ИИ-консультант по базе компании.\nМогу за 5 секунд рассчитать стоимость, подсказать сроки или передать задачу менеджеру.\n\nЧто спросим?",
        [
          [{ label: "Сколько стоит и за сколько сделаете?", action: "q_price" }],
          [{ label: "Работаете с юрлицами по счёту?", action: "q_b2b" }],
          [{ label: "Хочу оставить заявку менеджеру", action: "q_lead" }],
        ]
      );
    },
    handle(action) {
      if (action === "q_price") {
        appendBot(
          "Базовый запуск — от 5 000 ₽ за 1–2 дня. Если нужна интеграция с оплатой или CRM — от 9 500 ₽ за 3 дня.\n\nПоказать живые примеры или передать контакт специалисту для точной сметы?",
          [
            [{ label: "Передать заявку менеджеру ✓", action: "q_lead" }],
            [{ label: "А по счёту работаете?", action: "q_b2b" }],
          ]
        );
      } else if (action === "q_b2b") {
        appendBot(
          "Да, работаем с физлицами, ИП и ООО. Выдаём закрывающие документы, старт после 50% предоплаты.",
          [
            [{ label: "Отлично, соедините с менеджером", action: "q_lead" }],
            [{ label: "← Другие вопросы", action: "restart" }],
          ]
        );
      } else if (action === "q_lead") {
        appendBot(
          "Передал ваш диалог и краткую выжимку менеджеру — он уже в курсе всех вопросов и напишет вам в ближайшие 10 минут.",
          [[{ label: "Запустить сначала ↻", action: "restart" }]]
        );
        showAdminToast("Горячий лид от ИИ-консультанта: клиент уточнил цену и оплату, ждёт смету в личку.");
      }
    },
  },
};

function showAdminToast(message) {
  adminToastText.textContent = message;
  adminToast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    adminToast.classList.remove("is-visible");
  }, 4600);
}

function scrollChat() {
  requestAnimationFrame(() => {
    tgChat.scrollTo({ top: tgChat.scrollHeight, behavior: "smooth" });
  });
}

function appendUser(text) {
  const wrap = document.createElement("div");
  wrap.className = "tg-msg tg-msg--user";
  wrap.innerHTML = `<div class="tg-bubble"></div>`;
  wrap.querySelector(".tg-bubble").textContent = text;
  tgChat.appendChild(wrap);
  scrollChat();
}

function appendBot(text, rows = []) {
  const wrap = document.createElement("div");
  wrap.className = "tg-msg tg-msg--bot";
  const bubble = document.createElement("div");
  bubble.className = "tg-bubble";
  bubble.textContent = text;
  wrap.appendChild(bubble);

  if (rows.length) {
    const kb = document.createElement("div");
    kb.className = "tg-kb";
    for (const row of rows) {
      const rEl = document.createElement("div");
      rEl.className = "tg-kb-row";
      for (const item of row) {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "tg-btn";
        b.textContent = item.label;
        b.addEventListener("click", () => handleSimClick(item.action, item.label));
        rEl.appendChild(b);
      }
      kb.appendChild(rEl);
    }
    wrap.appendChild(kb);
  }
  tgChat.appendChild(wrap);
  scrollChat();
}

function handleSimClick(action, label) {
  if (action === "restart") {
    loadDemo(currentDemo);
    return;
  }
  if (action === "next_demo") {
    const order = ["booking", "shop", "ai"];
    const next = order[(order.indexOf(currentDemo) + 1) % order.length];
    loadDemo(next);
    return;
  }
  appendUser(label);
  setTimeout(() => {
    DEMOS[currentDemo].handle(action, label);
  }, 240);
}

function loadDemo(key) {
  currentDemo = key;
  const d = DEMOS[key];
  tgAvatar.textContent = d.avatar;
  tgBotName.textContent = d.name;
  tgBotSub.textContent = d.sub;
  tgHint.textContent = d.hint;
  tgChat.innerHTML = "";
  document.querySelectorAll(".sim-tab").forEach((t) => {
    t.classList.toggle("is-active", t.dataset.demo === key);
  });
  d.start();
}

document.querySelectorAll(".sim-tab").forEach((tab) => {
  tab.addEventListener("click", () => loadDemo(tab.dataset.demo));
});
document.getElementById("tgResetBtn").addEventListener("click", () => loadDemo(currentDemo));
document.getElementById("tgMenuBtn").addEventListener("click", () => loadDemo(currentDemo));

document.querySelectorAll("[data-open-demo]").forEach((btn) => {
  btn.addEventListener("click", () => {
    loadDemo(btn.dataset.openDemo);
    document.getElementById("simulator").scrollIntoView({ behavior: "smooth" });
  });
});

loadDemo("booking");

// --- 3. Hardware Configurator & Live Estimate ---
let selectedBase = { key: "bot", label: "Telegram-бот под ключ", price: 5000, days: 2 };

const BASE_LABELS = {
  bot: "Telegram-бот под ключ",
  site: "Сайт-визитка / лендинг под ключ",
  bundle: "Комплект: Telegram-бот + Сайт (-15%)",
};

function fmtRub(n) {
  return new Intl.NumberFormat("ru-RU").format(n) + " ₽";
}

function updateConfigurator() {
  const linesEl = document.getElementById("receiptLines");
  const totalEl = document.getElementById("receiptTotal");
  const daysEl = document.getElementById("receiptDays");

  let total = selectedBase.price;
  let days = selectedBase.days;
  const specLines = [`Формат: ${selectedBase.label} (${fmtRub(selectedBase.price)})`];

  linesEl.innerHTML = "";
  const baseLi = document.createElement("li");
  baseLi.innerHTML = `<span>${selectedBase.label}</span><span>${fmtRub(selectedBase.price)}</span>`;
  linesEl.appendChild(baseLi);

  document.querySelectorAll("#modulesGrid input:checked").forEach((cb) => {
    const p = Number(cb.dataset.price || 0);
    const d = Number(cb.dataset.days || 0);
    const title = cb.dataset.title || cb.value;
    total += p;
    days += d;
    specLines.push(`+ ${title} (${fmtRub(p)})`);
    const li = document.createElement("li");
    li.innerHTML = `<span>${title}</span><span>+${fmtRub(p)}</span>`;
    linesEl.appendChild(li);
  });

  const roundedDays = Math.max(1, Math.ceil(days));
  totalEl.textContent = fmtRub(total);
  daysEl.textContent = `~${roundedDays} ${roundedDays === 1 ? "ДЕНЬ" : roundedDays < 5 ? "ДНЯ" : "ДНЕЙ"}`;

  return { total, roundedDays, specLines };
}

document.querySelectorAll(".base-opt").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".base-opt").forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    const key = btn.dataset.base;
    selectedBase = {
      key,
      label: BASE_LABELS[key] || key,
      price: Number(btn.dataset.price || 5000),
      days: Number(btn.dataset.days || 2),
    };
    updateConfigurator();
  });
});

document.querySelectorAll("#modulesGrid input").forEach((cb) => {
  cb.addEventListener("change", updateConfigurator);
});

// Case preset buttons jump to configurator with relevant modules selected
document.querySelectorAll("[data-preset-config]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const preset = btn.dataset.presetConfig;
    const baseKey = preset === "bundle" ? "bundle" : "bot";
    document.querySelector(`.base-opt[data-base="${baseKey}"]`)?.click();

    const want = {
      bundle: ["booking", "admin", "calc"],
      bot_shop: ["admin", "payments"],
      bot_ai: ["ai", "admin"],
    }[preset] || ["booking", "admin"];

    document.querySelectorAll("#modulesGrid input").forEach((cb) => {
      cb.checked = want.includes(cb.value);
    });
    updateConfigurator();
    document.getElementById("configurator").scrollIntoView({ behavior: "smooth" });
  });
});

function buildSpecMessage() {
  const { total, roundedDays, specLines } = updateConfigurator();
  const contact = document.getElementById("leadContact").value.trim();
  const niche = document.getElementById("leadNiche").value.trim();

  const parts = [
    "Привет! Собрал смету на сайте:",
    ...specLines,
    `Ориентир: ${fmtRub(total)} · ~${roundedDays} дн.`,
  ];
  if (niche) parts.push(`Ниша: ${niche}`);
  if (contact) parts.push(`Контакт: ${contact}`);
  return parts.join("\n");
}

const specModal = document.getElementById("specModal");
const modalSpecText = document.getElementById("modalSpecText");
const modalTgLink = document.getElementById("modalTgLink");

document.getElementById("sendTelegramBtn").addEventListener("click", async () => {
  const text = buildSpecMessage();
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    // clipboard may be blocked on file://
  }
  modalSpecText.textContent = text;
  modalTgLink.href = `https://t.me/${OWNER_TELEGRAM_USERNAME}?text=${encodeURIComponent(text)}`;
  specModal.showModal();
});

document.getElementById("copySpecBtn").addEventListener("click", async (e) => {
  const text = buildSpecMessage();
  const btn = e.currentTarget;
  try {
    await navigator.clipboard.writeText(text);
    btn.textContent = "Скопировано ✓";
    setTimeout(() => (btn.textContent = "Скопировать ТЗ в буфер"), 2000);
  } catch {
    modalSpecText.textContent = text;
    modalTgLink.href = `https://t.me/${OWNER_TELEGRAM_USERNAME}?text=${encodeURIComponent(text)}`;
    specModal.showModal();
  }
});

document.getElementById("closeModalBtn").addEventListener("click", () => specModal.close());

updateConfigurator();

// --- 4. Scroll Reveal Choreography ---
const io = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-in");
        io.unobserve(entry.target);
      }
    }
  },
  { threshold: 0.08 }
);
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

// --- 5. Fullscreen Live Projects Browser Modal ---
const LIVE_PROJECTS = {
  apex: "demos/apex-detailing/index.html?v=2",
  kova: "demos/kova-coffee/index.html?v=2",
  nord: "demos/nord-barber/index.html?v=2",
};

const projectsModal = document.getElementById("projectsModal");
const projFrame = document.getElementById("projFrame");
const projStage = document.getElementById("projStage");
const projExternalLink = document.getElementById("projExternalLink");

function selectLiveProject(key) {
  const url = LIVE_PROJECTS[key] || LIVE_PROJECTS.apex;
  projFrame.src = url;
  projExternalLink.href = url;
  document.querySelectorAll(".proj-tab").forEach((t) => {
    t.classList.toggle("is-active", t.dataset.proj === key);
  });
}

document.querySelectorAll("[data-open-projects]").forEach((btn) => {
  btn.addEventListener("click", () => {
    selectLiveProject(btn.dataset.openProjects || "apex");
    projectsModal.showModal();
  });
});

document.querySelectorAll(".proj-tab").forEach((tab) => {
  tab.addEventListener("click", () => selectLiveProject(tab.dataset.proj));
});

document.querySelectorAll(".vp-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".vp-btn").forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    projStage.classList.toggle("is-mobile", btn.dataset.vp === "mobile");
  });
});

document.getElementById("closeProjectsBtn")?.addEventListener("click", () => {
  projectsModal.close();
});

// Закрытие по клику на фон
projectsModal?.addEventListener("click", (e) => {
  if (e.target === projectsModal) projectsModal.close();
});

// --- 6. Trust Payment Scheme Switcher ---
const TRUST_MODES = {
  proto: [
    {
      pay: "0 ₽ СЕЙЧАС",
      title: "1. Рабочий прототип за 24ч",
      desc: "Обсуждаем задачу в Telegram. Я собираю первый рабочий экран / сценарий на тестовом адресе и даю вам ссылку потыкать руками.",
    },
    {
      pay: "50% ПОСЛЕ ПРОВЕРКИ",
      title: "2. Утверждаем и доделываем",
      desc: "Только если прототип реально зашёл — вносите 50% (по чеку самозанятого), и я дорабатываю весь функционал под ключ.",
    },
    {
      pay: "50% ПРИ ПРИЁМКЕ",
      title: "3. Проверка готового проекта и перенос",
      desc: "Вы полностью проверяете готового бота или сайт на моём тестовом адресе. После доплаты вторых 50% я сразу передаю все исходники и переношу проект на ваш домен/сервер.",
    },
  ],
  escrow: [
    {
      pay: "ЗАЩИТА БИРЖИ",
      title: "1. Фиксируем ТЗ на Kwork / FL",
      desc: "Оформляем заказ через безопасную сделку на удобной вам бирже. Деньги замораживаются у гаранта — я их не получаю до сдачи.",
    },
    {
      pay: "ПОЭТАПНЫЙ ПОКАЗ",
      title: "2. Промежуточный тест через 24ч",
      desc: "Показываю живой промежуточный результат прямо в вашем Telegram/браузере. Вносим правки до идеала без доплат.",
    },
    {
      pay: "ОПЛАТА ПО ФАКТУ",
      title: "3. Приёмка и закрытие сделки",
      desc: "Вы проверяете готового бота или сайт на вашем аккаунте и подтверждаете приёмку — только тогда биржа переводит мне оплату.",
    },
  ],
};

document.querySelectorAll(".trust-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".trust-tab").forEach((t) => t.classList.remove("is-active"));
    tab.classList.add("is-active");
    const items = TRUST_MODES[tab.dataset.trustMode] || TRUST_MODES.proto;
    const container = document.getElementById("trustTimeline");
    container.innerHTML = items
      .map(
        (it) => `
        <div class="trust-stage spotlight">
          <span class="mono trust-stage__pay">${it.pay}</span>
          <h3>${it.title}</h3>
          <p>${it.desc}</p>
        </div>`
      )
      .join("");
    bindSpotlights();

// --- 8. Scroll-Driven Live Developer Typing Workspace ---
const LIVE_CODE_SNIPPET = `from studio import TelegramBot, SQLiteDB

bot = TelegramBot(token=ENV["BOT_TOKEN"])
db  = SQLiteDB("clients.sqlite3")

@bot.on_booking
def confirm_client(lead):
    slot = db.reserve_slot(lead.service, lead.time)
    bot.notify_admin(
        f"🔥 Новая заявка: {lead.name} · {lead.phone}",
        buttons=["✅ Подтвердить", "📅 Перенести"]
    )
    return f"Готово! Ждём вас {slot.label}."

# Запуск без конструкторов и абонентки -> 0.3s
bot.run_forever()`;

const CODE_STATUSES = [
  "▸ Инициализация Telegram-бота и базы SQLite...",
  "▸ Подключение сценария онлайн-записи и слотов...",
  "▸ Настройка мгновенных админ-уведомлений...",
  "✓ Сборка завершена — бот и сайт онлайн (0.3s)",
];

const wsFrame = document.getElementById("workspaceFrame");
const wsImg = document.getElementById("workspaceImg");
const liveCodeOut = document.getElementById("liveCodeOut");
const codePct = document.getElementById("codePct");
const codeStatus = document.getElementById("codeStatus");
const buildSteps = [...document.querySelectorAll("#buildSteps .b-step")];

let autoDrift = 0.28;
function renderWorkspace(pRaw) {
  const p = Math.max(0.18, Math.min(1, pRaw));
  const chars = Math.floor(p * LIVE_CODE_SNIPPET.length);
  if (liveCodeOut) liveCodeOut.textContent = LIVE_CODE_SNIPPET.slice(0, chars);
  if (codePct) codePct.textContent = `${Math.round(p * 100)}%`;
  const stageIdx = Math.min(3, Math.floor(p * 3.99));
  if (codeStatus) codeStatus.textContent = CODE_STATUSES[stageIdx];
  buildSteps.forEach((el, i) => el.classList.toggle("is-done", i <= stageIdx));
  if (wsImg) wsImg.style.transform = `scale(${(1.02 + p * 0.08).toFixed(3)})`;
}

function onWorkspaceScroll() {
  if (!wsFrame) return;
  const r = wsFrame.getBoundingClientRect();
  const vh = window.innerHeight || 800;
  const scrollP = (vh - r.top) / (vh + r.height * 0.55);
  renderWorkspace(Math.max(autoDrift, scrollP));
}

window.addEventListener("scroll", onWorkspaceScroll, { passive: true });
onWorkspaceScroll();
  });
});

// --- 7. Cursor Spotlight Effect ---
function bindSpotlights() {
  document.querySelectorAll(".spotlight").forEach((card) => {
    card.onmousemove = (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
  });
}
bindSpotlights();

// --- 8. Scroll-Driven Live Developer Typing Workspace ---
const LIVE_CODE_SNIPPET = `from studio import TelegramBot, SQLiteDB

bot = TelegramBot(token=ENV["BOT_TOKEN"])
db  = SQLiteDB("clients.sqlite3")

@bot.on_booking
def confirm_client(lead):
    slot = db.reserve_slot(lead.service, lead.time)
    bot.notify_admin(
        f"🔥 Новая заявка: {lead.name} · {lead.phone}",
        buttons=["✅ Подтвердить", "📅 Перенести"]
    )
    return f"Готово! Ждём вас {slot.label}."

# Запуск без конструкторов и абонентки -> 0.3s
bot.run_forever()`;

const CODE_STATUSES = [
  "▸ Инициализация Telegram-бота и базы SQLite...",
  "▸ Подключение сценария онлайн-записи и слотов...",
  "▸ Настройка мгновенных админ-уведомлений...",
  "✓ Сборка завершена — бот и сайт онлайн (0.3s)",
];

const wsFrame = document.getElementById("workspaceFrame");
const wsImg = document.getElementById("workspaceImg");
const liveCodeOut = document.getElementById("liveCodeOut");
const codePct = document.getElementById("codePct");
const codeStatus = document.getElementById("codeStatus");
const buildSteps = [...document.querySelectorAll("#buildSteps .b-step")];

let autoDrift = 0.28;
function renderWorkspace(pRaw) {
  const p = Math.max(0.18, Math.min(1, pRaw));
  const chars = Math.floor(p * LIVE_CODE_SNIPPET.length);
  if (liveCodeOut) liveCodeOut.textContent = LIVE_CODE_SNIPPET.slice(0, chars);
  if (codePct) codePct.textContent = `${Math.round(p * 100)}%`;
  const stageIdx = Math.min(3, Math.floor(p * 3.99));
  if (codeStatus) codeStatus.textContent = CODE_STATUSES[stageIdx];
  buildSteps.forEach((el, i) => el.classList.toggle("is-done", i <= stageIdx));
  if (wsImg) wsImg.style.transform = `scale(${(1.02 + p * 0.08).toFixed(3)})`;
}

function onWorkspaceScroll() {
  if (!wsFrame) return;
  const r = wsFrame.getBoundingClientRect();
  const vh = window.innerHeight || 800;
  const scrollP = (vh - r.top) / (vh + r.height * 0.55);
  renderWorkspace(Math.max(autoDrift, scrollP));
}

window.addEventListener("scroll", onWorkspaceScroll, { passive: true });
onWorkspaceScroll();
