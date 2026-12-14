// --- 1. High-Energy Interactive Neural PCB + Cursor Spark Network + Workbench Parallax ---
const pcbCv = document.getElementById("pcbCanvas");
const pCtx = pcbCv.getContext("2d");
const bgPhoto = document.getElementById("labBgPhoto");
let traces = [];
let nodes = [];
let mouseX = window.innerWidth * 0.5;
let mouseY = window.innerHeight * 0.45;

window.addEventListener("pointermove", (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  if (bgPhoto) {
    const px = (e.clientX / window.innerWidth - 0.5) * -18;
    const py = (e.clientY / window.innerHeight - 0.5) * -14;
    bgPhoto.style.transform = `scale(1.06) translate(${px.toFixed(1)}px, ${py.toFixed(1)}px)`;
  }
}, { passive: true });

function buildPcb() {
  pcbCv.width = window.innerWidth;
  pcbCv.height = window.innerHeight;
  traces = Array.from({ length: 24 }, (_, i) => {
    const startX = Math.random() * pcbCv.width;
    const startY = Math.random() * pcbCv.height;
    const len1 = 80 + Math.random() * 170;
    const len2 = 60 + Math.random() * 140;
    const dir = i % 2 === 0 ? 1 : -1;
    return {
      pts: [
        [startX, startY],
        [startX + len1 * dir, startY],
        [startX + (len1 + 42) * dir, startY + 42],
        [startX + (len1 + 42 + len2) * dir, startY + 42],
      ],
      prog: Math.random(),
      speed: 0.0028 + Math.random() * 0.0045,
      color: i % 3 === 0 ? "245, 158, 11" : "56, 189, 248",
    };
  });
  nodes = Array.from({ length: 42 }, (_, i) => ({
    x: Math.random() * pcbCv.width,
    y: Math.random() * pcbCv.height,
    vx: (Math.random() - 0.5) * 0.45,
    vy: (Math.random() - 0.5) * 0.45,
    r: 1.4 + Math.random() * 1.8,
    color: i % 3 === 0 ? "245, 158, 11" : "56, 189, 248",
  }));
}
window.addEventListener("resize", buildPcb);
buildPcb();

function drawPcb() {
  pCtx.clearRect(0, 0, pcbCv.width, pcbCv.height);

  // Interactive cursor energy halo
  const mg = pCtx.createRadialGradient(mouseX, mouseY, 8, mouseX, mouseY, 260);
  mg.addColorStop(0, "rgba(56, 189, 248, 0.16)");
  mg.addColorStop(0.5, "rgba(245, 158, 11, 0.06)");
  mg.addColorStop(1, "transparent");
  pCtx.fillStyle = mg;
  pCtx.fillRect(0, 0, pcbCv.width, pcbCv.height);

  // Luminous PCB circuit pathways + racing copper/sapphire pulses
  for (const tr of traces) {
    tr.prog = (tr.prog + tr.speed) % 1;
    pCtx.beginPath();
    tr.pts.forEach(([x, y], idx) => (idx === 0 ? pCtx.moveTo(x, y) : pCtx.lineTo(x, y)));
    pCtx.strokeStyle = `rgba(${tr.color}, 0.14)`;
    pCtx.lineWidth = 1.3;
    pCtx.stroke();

    const seg = Math.min(2, Math.floor(tr.prog * 3));
    const localT = tr.prog * 3 - seg;
    const [x1, y1] = tr.pts[seg];
    const [x2, y2] = tr.pts[seg + 1];
    const sx = x1 + (x2 - x1) * localT;
    const sy = y1 + (y2 - y1) * localT;
    pCtx.beginPath();
    pCtx.arc(sx, sy, 2.8, 0, Math.PI * 2);
    pCtx.fillStyle = `rgba(${tr.color}, 0.88)`;
    pCtx.shadowColor = `rgba(${tr.color}, 0.9)`;
    pCtx.shadowBlur = 10;
    pCtx.fill();
    pCtx.shadowBlur = 0;
  }

  // Interactive floating micro-nodes snapping laser filaments to cursor!
  for (const n of nodes) {
    n.x += n.vx;
    n.y += n.vy;
    if (n.x < 0 || n.x > pcbCv.width) n.vx *= -1;
    if (n.y < 0 || n.y > pcbCv.height) n.vy *= -1;

    const d = Math.hypot(n.x - mouseX, n.y - mouseY);
    if (d < 190) {
      pCtx.beginPath();
      pCtx.moveTo(n.x, n.y);
      pCtx.lineTo(mouseX, mouseY);
      pCtx.strokeStyle = `rgba(${n.color}, ${((1 - d / 190) * 0.42).toFixed(2)})`;
      pCtx.lineWidth = 1.1;
      pCtx.stroke();
    }
    pCtx.beginPath();
    pCtx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
    pCtx.fillStyle = `rgba(${n.color}, 0.55)`;
    pCtx.fill();
  }
  requestAnimationFrame(drawPcb);
}
drawPcb();

// Live clock on OLED screen
(function syncClock() {
  try {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    document.getElementById("phoneClock").textContent = `${hh}:${mm}`;
  } catch {}
})();

// --- 2. Oscilloscope Pulse View Router ---
let curView = "hero";
let locked = false;
const wipe = document.getElementById("pulseWipe");

function openView(name) {
  const valid = ["hero", "calc", "bot", "contacts"];
  if (!valid.includes(name) || name === curView || locked) return;
  locked = true;
  wipe.classList.remove("is-running");
  void wipe.offsetWidth;
  wipe.classList.add("is-running");
  setTimeout(() => {
    curView = name;
    document.querySelectorAll(".view").forEach((v) => v.classList.toggle("is-active", v.id === `view-${name}`));
    document.querySelectorAll(".nav-pill").forEach((b) => b.classList.toggle("is-active", b.dataset.view === name));
    window.scrollTo({ top: 0, behavior: "instant" });
  }, 240);
  setTimeout(() => {
    wipe.classList.remove("is-running");
    locked = false;
  }, 580);
}
document.querySelectorAll("[data-view]").forEach((el) => {
  el.addEventListener("click", (e) => { e.preventDefault(); openView(el.dataset.view); });
});

// --- 3. Interactive 3D Smartphone: Crack-Heal Laser + X-Ray Motherboard (View 01) ---
const phoneEl = document.getElementById("titaniumPhone");
const phoneLab = document.getElementById("phoneLab");
const crackCv = document.getElementById("crackCanvas");
const cCtx = crackCv.getContext("2d");
let crackSegments = [];
let xrayMode = false;

phoneLab.addEventListener("pointermove", (e) => {
  const r = phoneLab.getBoundingClientRect();
  const nx = (e.clientX - r.left) / r.width - 0.5;
  const ny = (e.clientY - r.top) / r.height - 0.5;
  phoneEl.style.transform = `rotateY(${(nx * 14).toFixed(1)}deg) rotateX(${(-ny * 10).toFixed(1)}deg)`;
});
phoneLab.addEventListener("pointerleave", () => {
  phoneEl.style.transform = "rotateY(0deg) rotateX(0deg)";
});

function generateCracks() {
  crackCv.width = 252;
  crackCv.height = 493;
  crackSegments = [];
  const ix = 164, iy = 210; // impact point

  // 14 radial spiderweb shatter lines broken into healable micro-segments
  for (let i = 0; i < 14; i++) {
    let ang = (i / 14) * Math.PI * 2 + (Math.random() - 0.5) * 0.25;
    let x = ix, y = iy;
    for (let s = 0; s < 7; s++) {
      const len = 18 + Math.random() * 28;
      ang += (Math.random() - 0.5) * 0.35;
      const nx = x + Math.cos(ang) * len;
      const ny = y + Math.sin(ang) * len;
      crackSegments.push({ x1: x, y1: y, x2: nx, y2: ny, healed: false, w: s < 2 ? 1.8 : 1.05 });
      // Cross web ring
      if (s === 1 || s === 3) {
        const ringAng = ang + 1.4;
        crackSegments.push({
          x1: nx, y1: ny,
          x2: nx + Math.cos(ringAng) * 26,
          y2: ny + Math.sin(ringAng) * 26,
          healed: false,
          w: 0.85,
        });
      }
      x = nx; y = ny;
    }
  }
  renderCracks();
}

let laserX = -99, laserY = -99, laserAlpha = 0;

function renderCracks() {
  cCtx.clearRect(0, 0, crackCv.width, crackCv.height);
  const remain = crackSegments.filter((s) => !s.healed);
  const pct = Math.round(((crackSegments.length - remain.length) / Math.max(1, crackSegments.length)) * 100);

  // Subtle shattered glass sheen where cracks remain
  if (remain.length > 0) {
    const g = cCtx.createRadialGradient(164, 210, 2, 164, 210, 120);
    g.addColorStop(0, `rgba(255,255,255,${0.26 * (1 - pct / 100)})`);
    g.addColorStop(1, "transparent");
    cCtx.fillStyle = g;
    cCtx.fillRect(0, 0, crackCv.width, crackCv.height);
  }

  for (const s of remain) {
    cCtx.beginPath();
    cCtx.moveTo(s.x1, s.y1);
    cCtx.lineTo(s.x2, s.y2);
    cCtx.strokeStyle = "rgba(235, 246, 255, 0.85)";
    cCtx.lineWidth = s.w;
    cCtx.stroke();

    cCtx.beginPath();
    cCtx.moveTo(s.x1 + 1, s.y1 + 1);
    cCtx.lineTo(s.x2 + 1, s.y2 + 1);
    cCtx.strokeStyle = "rgba(56, 189, 248, 0.35)";
    cCtx.lineWidth = s.w * 0.7;
    cCtx.stroke();
  }

  if (laserAlpha > 0.02) {
    const lg = cCtx.createRadialGradient(laserX, laserY, 2, laserX, laserY, 36);
    lg.addColorStop(0, `rgba(56,189,248,${0.8 * laserAlpha})`);
    lg.addColorStop(0.55, `rgba(245,158,11,${0.32 * laserAlpha})`);
    lg.addColorStop(1, "transparent");
    cCtx.fillStyle = lg;
    cCtx.beginPath();
    cCtx.arc(laserX, laserY, 36, 0, Math.PI * 2);
    cCtx.fill();
  }

  const progEl = document.getElementById("healProgress");
  const oledT = document.getElementById("oledTitle");
  const oledS = document.getElementById("oledSub");
  if (xrayMode) {
    progEl.textContent = "РЕЖИМ X-RAY: КЛИКНИ ПО ЛЮБОМУ УЗЛУ ВНУТРИ СМАРТФОНА";
    phoneLab.classList.remove("is-healed");
  } else if (pct >= 96) {
    progEl.textContent = "✓ ЭКРАН ИДЕАЛЕН (100%) · ЗАМЕНА ЗА 25 МИНУТ!";
    oledT.textContent = "✓ Как новый! Замена дисплея за 25 мин";
    oledS.textContent = "Оригинальное стекло, гарантия, бесплатная диагностика";
    phoneLab.classList.add("is-healed");
  } else {
    progEl.textContent = `ЦЕЛОСТНОСТЬ ЭКРАНА: ${Math.max(14, pct)}% · ПРОВЕДИ ПО ТРЕЩИНАМ`;
    oledT.textContent = "💥 Экран разбит — поводи мышкой по трещинам!";
    oledS.textContent = "Лазер ремонта восстановит стекло прямо у тебя на глазах";
    phoneLab.classList.remove("is-healed");
  }
}

function healAt(clientX, clientY) {
  if (xrayMode) return;
  const r = crackCv.getBoundingClientRect();
  const x = ((clientX - r.left) / r.width) * crackCv.width;
  const y = ((clientY - r.top) / r.height) * crackCv.height;
  laserX = x; laserY = y; laserAlpha = 1;
  let changed = false;
  for (const s of crackSegments) {
    if (s.healed) continue;
    const mx = (s.x1 + s.x2) / 2;
    const my = (s.y1 + s.y2) / 2;
    if (Math.hypot(mx - x, my - y) < 38) {
      s.healed = true;
      changed = true;
    }
  }
  if (changed || laserAlpha > 0) renderCracks();
}

const phoneScreen = document.getElementById("phoneScreen");
phoneScreen.addEventListener("pointermove", (e) => healAt(e.clientX, e.clientY));
phoneScreen.addEventListener("pointerdown", (e) => healAt(e.clientX, e.clientY));
setInterval(() => {
  if (laserAlpha > 0.02) { laserAlpha *= 0.84; renderCracks(); }
}, 35);

function setLabMode(isXray) {
  xrayMode = isXray;
  document.getElementById("btnCrackMode").classList.toggle("is-active", !isXray);
  document.getElementById("btnXrayMode").classList.toggle("is-active", isXray);
  document.getElementById("xrayLayer").classList.toggle("is-on", isXray);
  document.getElementById("rebreakBtn").style.display = isXray ? "none" : "inline-flex";
  renderCracks();
}
document.getElementById("btnCrackMode").onclick = () => setLabMode(false);
document.getElementById("btnXrayMode").onclick = () => setLabMode(true);
document.getElementById("rebreakBtn").onclick = () => generateCracks();
generateCracks();

// Clicking an X-Ray internal part jumps right to calculator with that repair pre-selected!
document.querySelectorAll("[data-jump-rep]").forEach((btn) => {
  btn.addEventListener("click", () => {
    curDev = "iphone";
    pickedRepairs.clear();
    pickedRepairs.add(btn.dataset.jumpRep);
    renderCalc();
    openView("calc");
  });
});

// --- 4. Diagnostic Price Calculator (-20% First Visit) (View 02) ---
const CATALOG = {
  iphone: {
    label: "iPhone",
    items: [
      { id: "screen", tag: "25 МИН · ОРИГИНАЛ", name: "Замена дисплея / стекла iPhone", desc: "Оригинальный модуль с сохранением True Tone и датчиков", price: 2500, mins: 25 },
      { id: "battery", tag: "20 МИН · 100% ЁМКОСТЬ", name: "Замена аккумулятора АКБ", desc: "Новые батареи с контроллером, быстро и с гарантией", price: 1800, mins: 20 },
      { id: "port", tag: "20 МИН · LIGHTNING / TYPE-C", name: "Замена разъёма зарядки", desc: "Устранение плохого контакта, чистка или полная замена шлейфа", price: 800, mins: 20 },
      { id: "bga", tag: "МИКРОСКОП · BGA-ПАЙКА", name: "Ремонт платы / контроллер / реболл ЦПУ", desc: "Компонентная пайка контроллеров питания от 1 200 ₽ и ЦПУ от 1 500 ₽", price: 1500, mins: 180 },
      { id: "camera", tag: "40 МИН", name: "Ремонт камеры / Face ID / динамика", desc: "Замена стекла камеры, основного модуля, чистка сеток", price: 1500, mins: 40 },
      { id: "water", tag: "СРОЧНО · УЗ-ВАННА", name: "Восстановление после попадания влаги", desc: "Ультразвуковая чистка платы, снятие окислов и диагностика", price: 1200, mins: 90 },
    ],
  },
  android: {
    label: "Samsung / Xiaomi / Honor",
    items: [
      { id: "screen", tag: "30–60 МИН", name: "Замена дисплейного модуля Android", desc: "Samsung AMOLED, Xiaomi, Honor, Huawei, Realme — оригиналы и топ-копии", price: 2000, mins: 45 },
      { id: "port", tag: "20 МИН · ХИТ", name: "Замена разъёма Type-C / MicroUSB", desc: "MicroUSB от 300 ₽ · Type-C от 500 ₽ — аккуратная пайка", price: 500, mins: 25 },
      { id: "battery", tag: "20 МИН", name: "Замена аккумулятора Android", desc: "Свежие батареи без вздутия с быстрой проверкой тока", price: 1500, mins: 20 },
      { id: "bga", tag: "МИКРОСКОП · 18 ЛЕТ ОПЫТА", name: "Реболл процессора / контроллер питания", desc: "Сложный компонентный ремонт материнских плат", price: 1500, mins: 180 },
    ],
  },
  laptop: {
    label: "Ноутбуки и ПК",
    items: [
      { id: "clean", tag: "1 ЧАС", name: "Чистка от пыли + замена термопасты", desc: "Снижаем шум и температуру ноутбука, смазка кулеров", price: 1500, mins: 60 },
      { id: "win", tag: "1 ЧАС", name: "Настройка ОС, драйверов и ускорение SSD", desc: "Перенос данных без потерь, установка SSD и ОЗУ", price: 1200, mins: 60 },
      { id: "bga", tag: "МИКРОСКОП", name: "Ремонт материнской платы / видеочипа", desc: "Восстановление цепей питания, разъёмов и BGA-чипов", price: 2500, mins: 240 },
      { id: "data", tag: "БЕЗОПАСНО", name: "Восстановление данных и ремонт корпусов", desc: "Петли, клавиатура, матрица, спасение файлов", price: 1800, mins: 120 },
    ],
  },
  tablet: {
    label: "Планшеты / Фото / Аудио",
    items: [
      { id: "tab_scr", tag: "ДИАГНОСТИКА 0 ₽", name: "Замена стекла / дисплея планшета", desc: "iPad, Samsung Tab, Huawei — проверка на месте", price: 2200, mins: 90 },
      { id: "photo", tag: "ПРОФИ", name: "Ремонт зеркальных и цифровых фотоаппаратов", desc: "Объективы, затворы, разъёмы, чистка матриц", price: 2000, mins: 180 },
      { id: "audio", tag: "ЭЛЕКТРОНИКА", name: "Ремонт аудио, плееров и мелкой электроники", desc: "Колонки, наушники, разъёмы, контроллеры питания", price: 1000, mins: 90 },
      { id: "port", tag: "25 МИН", name: "Замена разъёма зарядки планшета", desc: "Type-C / Lightning / MicroUSB с проверкой цепи", price: 800, mins: 30 },
    ],
  },
};

let curDev = "iphone";
const pickedRepairs = new Set(["screen"]);
const fmtRub = (n) => new Intl.NumberFormat("ru-RU").format(Math.round(n)) + " ₽";

function renderCalc() {
  document.querySelectorAll("#devTabs .dev-tab").forEach((t) => t.classList.toggle("is-active", t.dataset.dev === curDev));
  const items = CATALOG[curDev].items;
  const grid = document.getElementById("repairsGrid");
  grid.innerHTML = items.map((it) => `
    <button type="button" class="rep-card ${pickedRepairs.has(it.id) ? "is-picked" : ""}" data-rid="${it.id}">
      <div>
        <div class="rep-top mono"><span>${it.tag}</span><span>${pickedRepairs.has(it.id) ? "✓ ВЫБРАНО" : "+ ДОБАВИТЬ"}</span></div>
        <strong>${it.name}</strong>
        <p>${it.desc}</p>
      </div>
      <div class="rep-price">от ${fmtRub(it.price)}</div>
    </button>`).join("");

  grid.querySelectorAll("[data-rid]").forEach((b) => {
    b.onclick = () => {
      const id = b.dataset.rid;
      if (pickedRepairs.has(id)) pickedRepairs.delete(id);
      else pickedRepairs.add(id);
      renderCalc();
    };
  });

  const active = items.filter((it) => pickedRepairs.has(it.id));
  const rawSum = active.reduce((s, x) => s + x.price, 0);
  const hasDisc = document.getElementById("chkFirst").checked;
  const hasDeliv = document.getElementById("chkDelivery").checked;
  const finalSum = hasDisc ? Math.round(rawSum * 0.8) : rawSum;
  const mins = active.reduce((s, x) => s + x.mins, 0);

  document.getElementById("ticketTotal").textContent = active.length ? `от ${fmtRub(finalSum)}` : "0 ₽";
  const oldEl = document.getElementById("ticketOld");
  oldEl.style.display = hasDisc && rawSum > 0 ? "block" : "none";
  oldEl.textContent = fmtRub(rawSum);

  document.getElementById("ticketEta").textContent = mins === 0
    ? "Выберите неисправность слева"
    : mins <= 60 ? `⏱ Ориентировочно: ~${mins} минут прямо при вас` : "⏱ Ориентировочно: в день обращения (диагностика 0 ₽)";

  document.getElementById("ticketList").innerHTML = active.length
    ? active.map((x) => `<li><span>${x.name}</span><span>от ${fmtRub(hasDisc ? x.price * 0.8 : x.price)}</span></li>`).join("")
    : `<li><span>Выберите поломку слева</span><span>0 ₽</span></li>`;

  const model = document.getElementById("inModel").value.trim();
  const phone = document.getElementById("inPhone").value.trim();
  const lines = [
    `Здравствуйте! Заявка с сайта «Ремонт Карманной Электроники» (Заполярная 37к2):`,
    `• Категория: ${CATALOG[curDev].label}`,
    ...active.map((x) => `• ${x.name} — от ${fmtRub(x.price)}`),
    hasDisc ? `• Скидка −20% на первый ремонт → итого от ${fmtRub(finalSum)}` : `• Итого: от ${fmtRub(finalSum)}`,
    hasDeliv ? "• Нужна доставка после ремонта по Краснодару" : null,
    model ? `• Модель: ${model}` : null,
    phone ? `• Контакт: ${phone}` : null,
  ].filter(Boolean).join("\n");

  document.getElementById("waTicketBtn").href = `https://wa.me/79184353222?text=${encodeURIComponent(lines)}`;
}

document.querySelectorAll("#devTabs .dev-tab").forEach((b) => {
  b.addEventListener("click", () => {
    curDev = b.dataset.dev;
    pickedRepairs.clear();
    pickedRepairs.add(CATALOG[curDev].items[0].id);
    renderCalc();
  });
});
["chkFirst", "chkDelivery"].forEach((id) => document.getElementById(id).addEventListener("change", renderCalc));
["inModel", "inPhone"].forEach((id) => document.getElementById(id).addEventListener("input", renderCalc));
renderCalc();

// --- 5. Live Repair Order Tracker + Synchronized Multi-Stage Telegram Bot Simulator (View 03) ---
const ORDERS = {
  "4821": {
    short: "iPhone 15 Pro",
    dev: "iPhone 15 Pro — замена дисплея OLED + проверка True Tone",
    meta: "К оплате: 6 400 ₽ (со скидкой −20%) · готов к выдаче на Заполярной 37к2!",
    stage: 4,
    statusBot: "📋 <b>Заказ #4821 · iPhone 15 Pro</b><br>Этап 4/4: ✅ <b>ГОТОВ К ВЫДАЧЕ</b><br>Выполнено: замена оригинального OLED-модуля + калибровка True Tone.<br>К оплате: <b>6 400 ₽</b> (со скидкой −20%, карта или наличные).<br><br>Ждём на ул. Заполярная, 37к2 до 19:00 — или оформить доставку курьером?",
    pushClass: "msg--push msg--push-ok",
    pushText: "🔔 <b>АВТО-ПУШ · Заказ #4821 (iPhone 15 Pro)</b><br>✅ <b>Ваш телефон готов и прошёл проверку!</b><br>Забирайте на ул. Заполярная, 37к2 (аллея с фонтаном) или нажмите «Доставка по Краснодару». К оплате 6 400 ₽.",
  },
  "4825": {
    short: "Samsung S23",
    dev: "Samsung Galaxy S23 — замена контроллера питания (BGA-пайка)",
    meta: "Этап 3/4: активный ремонт под микроскопом · готовность сегодня до 18:30",
    stage: 3,
    statusBot: "📋 <b>Заказ #4825 · Samsung Galaxy S23</b><br>Этап 3/4: 🔧 <b>В АКТИВНОМ РЕМОНТЕ (BGA-ПАЙКА)</b><br>Мастер заменил контроллер питания под микроскопом и сейчас тестирует токи зарядки под нагрузкой.<br>Ориентир готовности: <b>сегодня до 18:30</b>. Как только закончим — сразу придёт пуш!",
    pushClass: "msg--push msg--push-blue",
    pushText: "🔔 <b>АВТО-ПУШ · Заказ #4825 (Samsung Galaxy S23)</b><br>🔧 <b>Обновление статуса: приступили к BGA-пайке!</b><br>Оригинальный контроллер питания установлен, идёт тест зарядки. Ориентир выдачи — сегодня до 18:30. Звонить не нужно — бот сам напишет о готовности.",
  },
  "4830": {
    short: "MacBook Air M2",
    dev: "MacBook Air M2 — чистка после пролития кофе (УЗ-ванна)",
    meta: "Этап 2/4: идёт бесплатная диагностика платы (0 ₽) · скоро пришлём смету",
    stage: 2,
    statusBot: "📋 <b>Заказ #4830 · MacBook Air M2</b><br>Этап 2/4: 🔍 <b>БЕСПЛАТНАЯ ДИАГНОСТИКА (0 ₽)</b><br>Мастер вскрыл корпус, снял следы влаги и проверяет цепи питания под микроскопом.<br>Через ~20 минут бот пришлёт точную цену — ремонт начнём <b>только после вашего «Ок»</b>!",
    pushClass: "msg--push",
    pushText: "🔔 <b>АВТО-ПУШ · Заказ #4830 (MacBook Air M2)</b><br>🔍 <b>Бесплатная диагностика завершена!</b><br>Окислы на разъёме питания: ультразвуковая чистка + восстановление цепи — <b>2 400 ₽</b> (с учётом −20%).<br>Нажмите в чате <b>«Согласовать ремонт»</b>, и мастер сразу возьмёт в работу!",
  },
};
const STEP_LABELS = [
  ["Принят в сервисе", "Квитанция оформлена · ул. Заполярная, 37к2"],
  ["Бесплатная диагностика (0 ₽)", "Проверили плату, шлейфы и согласовали цену"],
  ["Ремонт и тестирование", "Замена детали / BGA-пайка + проверка под нагрузкой"],
  ["Готов к выдаче / Доставка", "Можно забирать на аллее с фонтаном или вызвать курьера"],
];

let activeOrdId = "4821";
const tgChat = document.getElementById("tgChat");

function appendMsg(cls, html) {
  tgChat.insertAdjacentHTML("beforeend", `<div class="msg ${cls}">${html}</div>`);
  tgChat.scrollTop = tgChat.scrollHeight;
}

function renderOrder(id, syncBot = false) {
  activeOrdId = id;
  const o = ORDERS[id];
  document.querySelectorAll("#demoIds .id-chip").forEach((c) => c.classList.toggle("is-active", c.dataset.ord === id));
  document.getElementById("ordDevice").textContent = o.dev;
  document.getElementById("ordMeta").textContent = o.meta;
  document.getElementById("btnPushActive").textContent = `🔔 Пуш по #${id} (${o.short.split(" ")[0]})`;

  document.getElementById("stepsTrack").innerHTML = STEP_LABELS.map(([title, sub], idx) => {
    const stepNum = idx + 1;
    const cls = stepNum < o.stage ? "is-done" : stepNum === o.stage ? (o.stage === 4 ? "is-done" : "is-now") : "";
    const icon = stepNum <= o.stage && (stepNum < o.stage || o.stage === 4) ? "✓" : String(stepNum);
    return `
      <div class="step-row ${cls}">
        <span class="step-dot mono">${icon}</span>
        <div><strong style="display:block;font-size:0.84rem">${title}</strong><span style="font-size:0.72rem;color:var(--muted)">${sub}</span></div>
      </div>`;
  }).join("");

  if (syncBot) {
    appendMsg("msg--user", `🔎 Проверить заказ #${id} (${o.short})`);
    setTimeout(() => appendMsg("msg--bot", o.statusBot), 200);
  }
}

document.querySelectorAll("#demoIds .id-chip").forEach((c) => {
  c.addEventListener("click", () => renderOrder(c.dataset.ord, true));
});
renderOrder("4821", false);

let pushCascadeBusy = false;

document.querySelectorAll("#tgBtns .tg-btn").forEach((b) => {
  b.addEventListener("click", () => {
    const act = b.dataset.act;
    if (act === "status_4821") return renderOrder("4821", true);
    if (act === "status_4825") return renderOrder("4825", true);
    if (act === "status_4830") return renderOrder("4830", true);

    if (act === "push_active") {
      const o = ORDERS[activeOrdId];
      appendMsg(o.pushClass, o.pushText);
      return;
    }

    if (act === "push_all") {
      if (pushCascadeBusy) return;
      pushCascadeBusy = true;
      appendMsg("msg--user", "⚡ Показать авто-пуши по всем 3 стадиям");
      const seq = ["4830", "4825", "4821"];
      seq.forEach((oid, idx) => {
        setTimeout(() => {
          renderOrder(oid, false);
          appendMsg(ORDERS[oid].pushClass, ORDERS[oid].pushText);
          if (idx === seq.length - 1) pushCascadeBusy = false;
        }, 350 + idx * 850);
      });
      return;
    }

    if (act === "price") {
      appendMsg("msg--user", "📱 Цены ремонта −20%");
      setTimeout(() => appendMsg("msg--bot", "Ориентировочные цены (диагностика 0 ₽):<br>• Дисплей iPhone / Samsung — от <b>1 500–2 500 ₽</b><br>• Аккумулятор — от <b>1 700 ₽</b> (20 мин)<br>• Разъём зарядки — от <b>300–800 ₽</b><br>• BGA-пайка / реболл ЦПУ — от <b>1 200–1 500 ₽</b><br><br>🎁 При записи через бота — <b>скидка −20% на первый визит!</b>"), 220);
      return;
    }

    if (act === "route") {
      appendMsg("msg--user", "📍 Аллея с фонтаном");
      setTimeout(() => appendMsg("msg--bot", "📍 <b>г. Краснодар, ул. Заполярная, 37, корп. 2</b> (цокольный этаж).<br>Остановка «Заполярная», центр микрорайона «На Красных Партизан» — прямо на <b>аллее с фонтаном</b> ⛲<br>Пн–Пт 10:00–19:00 · Сб 11:00–18:00 · +7 (918) 435-32-22"), 220);
    }
  });
});
