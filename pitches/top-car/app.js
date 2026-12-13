// --- 1. Geometric LED Light Tunnel Canvas (echoing Top Car's real triangle/hex LED ceiling) ---
const cv = document.getElementById("ledCanvas");
const ctx = cv.getContext("2d");
let px = 0.5, py = 0.5, phase = 0;

window.addEventListener("pointermove", (e) => {
  px = e.clientX / Math.max(1, window.innerWidth);
  py = e.clientY / Math.max(1, window.innerHeight);
}, { passive: true });

function resizeLed() {
  cv.width = window.innerWidth;
  cv.height = window.innerHeight;
}
window.addEventListener("resize", resizeLed);
resizeLed();

function drawLedTunnel() {
  phase += 0.008;
  ctx.clearRect(0, 0, cv.width, cv.height);
  const cx = cv.width * (0.5 + (px - 0.5) * 0.08);
  const cy = cv.height * (0.45 + (py - 0.5) * 0.08);

  // Subtle geometric diamond LED ribs
  for (let i = 1; i <= 5; i++) {
    const r = ((i * 150 + phase * 35) % 760) + 90;
    const alpha = Math.max(0.015, 0.095 - r / 8500);
    ctx.beginPath();
    ctx.moveTo(cx, cy - r * 0.52);
    ctx.lineTo(cx + r * 0.95, cy);
    ctx.lineTo(cx, cy + r * 0.52);
    ctx.lineTo(cx - r * 0.95, cy);
    ctx.closePath();
    ctx.strokeStyle = i % 2 === 0 ? `rgba(204, 255, 0, ${alpha})` : `rgba(41, 121, 255, ${alpha * 1.15})`;
    ctx.lineWidth = 1.1;
    ctx.stroke();
  }
  requestAnimationFrame(drawLedTunnel);
}
drawLedTunnel();

// --- 2. Precision Iris Deck Switcher ---
let curDeck = "garage";
let switching = false;
const wipe = document.getElementById("laserWipe");

function goDeck(name) {
  const valid = ["garage", "layers", "scanner", "location"];
  if (!valid.includes(name) || name === curDeck || switching) return;
  switching = true;
  wipe.classList.remove("is-running");
  void wipe.offsetWidth;
  wipe.classList.add("is-running");
  setTimeout(() => {
    curDeck = name;
    document.querySelectorAll(".deck").forEach((d) => d.classList.toggle("is-active", d.id === `deck-${name}`));
    document.querySelectorAll(".deck-tab").forEach((b) => b.classList.toggle("is-active", b.dataset.deck === name));
    window.scrollTo({ top: 0, behavior: "instant" });
  }, 220);
  setTimeout(() => {
    wipe.classList.remove("is-running");
    switching = false;
  }, 540);
}
document.querySelectorAll("[data-deck]").forEach((el) => {
  el.addEventListener("click", (e) => { e.preventDefault(); goDeck(el.dataset.deck); });
});

// --- 3. Real Box Car Gallery Switcher (Deck 01) ---
const BOX_CARS = [
  { img: "assets/car-3.jpg", tag: "LED-БОКС TOP CAR · SERVFACES", title: "Tesla Model S — зеркальная полировка + керамика 9H", sub: "Идеальные отражения под геометрическим светом без голограмм" },
  { img: "assets/car-1.jpg", tag: "PORSCHE CAYENNE · БИБИРЕВО", title: "Porsche Cayenne — восстановительная полировка + защита", sub: "Глубокий цвет, убрана паутинка, полировка фар в подарок" },
  { img: "assets/car-2.jpg", tag: "JAGUAR XJ · ЗЕРКАЛО", title: "Jaguar XJ — многоэтапная полировка чёрного лака", sub: "Зеркальное отражение LED-туннелей, антидождь и уход за хромом" },
  { img: "assets/car-4.jpg", tag: "JEEP WRANGLER RUBICON · PPF", title: "Jeep Rubicon — полиуретановая броня и защита", sub: "Надёжная защита кузова, оптики и пластика от пескоструя и трассы" },
];
document.querySelectorAll("#carSwitcher .car-btn").forEach((b) => {
  b.addEventListener("click", () => {
    const c = BOX_CARS[Number(b.dataset.car)];
    document.querySelectorAll("#carSwitcher .car-btn").forEach((x) => x.classList.remove("is-active"));
    b.classList.add("is-active");
    document.getElementById("boxImg").src = c.img;
    document.getElementById("boxTag").textContent = c.tag;
    document.getElementById("boxTitle").textContent = c.title;
    document.getElementById("boxSub").textContent = c.sub;
  });
});

// --- 4. 3D Isometric ServFaces Coating Layer Stack (Deck 02) ---
let carClass = "sedan";
let activePkg = "servfaces";
const CLASS_NAMES = { sedan: "Седан", suv: "Кроссовер", jeep: "Внедорожник" };

const PACKAGES = [
  {
    id: "servfaces",
    name: "🔥 Комплекс Полировка + Керамика ServFaces",
    sub: "Хит по акции + фары, чернение резины и чистка колёс в подарок",
    prices: { sedan: 20000, suv: 22000, jeep: 24000 },
    oldPrices: { sedan: 28000, suv: 29000, jeep: 31000 },
    hard: "9H",
    life: "до 2 лет",
    layers: { base: true, polish: true, ceramic: true, ppf: false, gift: true },
  },
  {
    id: "ppf_serv",
    name: "🛡️ Зоны риска PPF + Керамика ServFaces",
    sub: "Бронеплёнка на капот, бампер, крылья и фары + керамика на весь кузов",
    prices: { sedan: 75000, suv: 82000, jeep: 89000 },
    oldPrices: { sedan: 88000, suv: 95000, jeep: 102000 },
    hard: "PPF + 9H",
    life: "5–7 лет",
    layers: { base: true, polish: true, ceramic: true, ppf: true, gift: true },
  },
  {
    id: "polish_only",
    name: "✨ Восстановительная полировка кузова",
    sub: "Удаление царапин, притёртостей и паутинки до заводского глянца",
    prices: { sedan: 14000, suv: 16000, jeep: 18000 },
    oldPrices: null,
    hard: "Глянец",
    life: "6–12 мес",
    layers: { base: true, polish: true, ceramic: false, ppf: false, gift: false },
  },
];

const fmtRub = (n) => new Intl.NumberFormat("ru-RU").format(n) + " ₽";

function renderLayersDeck() {
  const pkg = PACKAGES.find((p) => p.id === activePkg) || PACKAGES[0];
  document.getElementById("isoModeLabel").textContent = `${pkg.name.replace(/^[^\s]+\s/, "").toUpperCase()}`;
  document.getElementById("specHard").textContent = pkg.hard;
  document.getElementById("specLife").textContent = pkg.life;

  // Position 3D isometric stacked plates dynamically
  const plates = [
    ["pBase", pkg.layers.base],
    ["pPolish", pkg.layers.polish],
    ["pCeramic", pkg.layers.ceramic],
    ["pPpf", pkg.layers.ppf],
    ["pGift", pkg.layers.gift],
  ];
  let step = 0;
  plates.forEach(([id, on]) => {
    const el = document.getElementById(id);
    el.classList.toggle("is-hidden", !on);
    const z = on ? -55 + step * 34 : -95;
    el.style.transform = `rotateX(58deg) rotateZ(-36deg) translate3d(0, ${-z * 0.9}px, ${z}px)`;
    if (on) step++;
  });

  // Render class buttons with live ServFaces promo prices
  document.querySelectorAll("#clsBar .cls-btn").forEach((b) => {
    const c = b.dataset.cls;
    b.classList.toggle("is-active", c === carClass);
    b.querySelector("span").textContent = fmtRub(PACKAGES[0].prices[c]);
  });

  // Render package cards
  const box = document.getElementById("pkgList");
  box.innerHTML = PACKAGES.map((p) => `
    <button type="button" class="pkg-item ${p.id === activePkg ? "is-active" : ""}" data-pkg="${p.id}">
      <span><strong>${p.name}</strong><small>${p.sub}</small></span>
      <span class="pkg-price">
        <b>${fmtRub(p.prices[carClass])}</b>
        ${p.oldPrices ? `<s>${fmtRub(p.oldPrices[carClass])}</s>` : ""}
      </span>
    </button>`).join("");

  box.querySelectorAll("[data-pkg]").forEach((b) => {
    b.onclick = () => { activePkg = b.dataset.pkg; renderLayersDeck(); };
  });

  const msg = `Здравствуйте! Интересует пакет «${pkg.name}» для класса ${CLASS_NAMES[carClass]} (${fmtRub(pkg.prices[carClass])}) в Top Car на Белозерской 10.`;
  document.getElementById("pkgWaBtn").href = `https://wa.me/79670864638?text=${encodeURIComponent(msg)}`;
  document.getElementById("pkgTgBtn").href = `https://t.me/+79670864638?text=${encodeURIComponent(msg)}`;
}

document.querySelectorAll("#clsBar .cls-btn").forEach((b) => {
  b.addEventListener("click", () => { carClass = b.dataset.cls; renderLayersDeck(); });
});
renderLayersDeck();

// --- 5. Defect Scanner & Live Estimate Builder (Deck 03) ---
const DEFECTS = [
  { id: "serv", tag: "АКЦИЯ · ХИТ", title: "Паутинка, царапины и тусклый кузов", desc: "Комплекс полировка + керамика ServFaces (+ фары и резина в подарок)", price: 20000 },
  { id: "pdr", tag: "БЕЗ ПОКРАСКИ", title: "Вмятина на двери или крыле (PDR)", desc: "Выпрямление вмятин без покраски с сохранением заводского ЛКП", price: 5000 },
  { id: "ppf", tag: "ЗАЩИТА ОТ СКОЛОВ", title: "Сколы на капоте, фарах и зоне погрузки", desc: "Оклейка защитной полиуретановой плёнкой (зоны риска / элементы)", price: 55000 },
  { id: "chim", tag: "САЛОН + КОЖА", title: "Пятна, запахи или потёртая кожа", desc: "Глубокая химчистка салона или локальная реставрация / покраска кожи", price: 14000 },
  { id: "noise", tag: "КОМФОРТ", title: "Шум дороги и вибрация в салоне", desc: "Профессиональная шумоизоляция дверей, арок и багажника", price: 25000 },
  { id: "engine", tag: "ДЕТЕЙЛИНГ", title: "Грязное подкапотное или затёртые стёкла", desc: "Безопасный детейлинг двигателя с консервацией + полировка стёкол", price: 6500 },
];

const picked = new Set(["serv", "pdr"]);

function renderScanner() {
  const grid = document.getElementById("defectsGrid");
  grid.innerHTML = DEFECTS.map((d) => `
    <button type="button" class="defect-card ${picked.has(d.id) ? "is-picked" : ""}" data-def="${d.id}">
      <div>
        <div class="defect-top mono"><span>${d.tag}</span><span>${picked.has(d.id) ? "✓ ВЫБРАНО" : "+ ДОБАВИТЬ"}</span></div>
        <strong>${d.title}</strong>
        <p>${d.desc}</p>
      </div>
      <div class="defect-price">от ${fmtRub(d.price)}</div>
    </button>`).join("");

  grid.querySelectorAll("[data-def]").forEach((b) => {
    b.onclick = () => {
      const id = b.dataset.def;
      if (picked.has(id)) picked.delete(id);
      else picked.add(id);
      renderScanner();
    };
  });

  const active = DEFECTS.filter((d) => picked.has(d.id));
  const total = active.reduce((s, d) => s + d.price, 0);
  document.getElementById("orderTotal").textContent = active.length ? `от ${fmtRub(total)}` : "0 ₽";
  document.getElementById("scanBadge").textContent = String(active.length);

  document.getElementById("orderLines").innerHTML = active.length
    ? active.map((d) => `<li><span>${d.title}</span><span>от ${fmtRub(d.price)}</span></li>`).join("")
    : `<li><span>Отметьте проблемы слева для расчёта</span><span>0 ₽</span></li>`;

  const car = document.getElementById("fCar").value.trim();
  const phone = document.getElementById("fPhone").value.trim();
  const lines = [
    "Здравствуйте! Заявка с нового сайта Top Car (Белозерская 10):",
    ...active.map((d) => `• ${d.title} — от ${fmtRub(d.price)}`),
    `Ориентировочно итого: от ${fmtRub(total)}`,
    car ? `Автомобиль: ${car}` : null,
    phone ? `Телефон: ${phone}` : null,
  ].filter(Boolean).join("\n");

  document.getElementById("scanWaBtn").href = `https://wa.me/79670864638?text=${encodeURIComponent(lines)}`;
  document.getElementById("scanTgBtn").href = `https://t.me/+79670864638?text=${encodeURIComponent(lines)}`;
}

["fCar", "fPhone"].forEach((id) => document.getElementById(id).addEventListener("input", renderScanner));
document.getElementById("copyOrderBtn").addEventListener("click", async (e) => {
  const btn = e.currentTarget;
  const active = DEFECTS.filter((d) => picked.has(d.id));
  const txt = active.map((d) => `• ${d.title} — от ${fmtRub(d.price)}`).join("\n");
  try {
    await navigator.clipboard.writeText(txt);
    btn.textContent = "Расчёт скопирован ✓";
    setTimeout(() => (btn.textContent = "Скопировать расчёт"), 2000);
  } catch {}
});
renderScanner();
