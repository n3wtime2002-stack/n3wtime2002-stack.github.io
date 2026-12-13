// --- 1. Titanium Split-Door Curtain Navigation ---
let curDeck = "garage";
let isLocked = false;
const blade = document.getElementById("bladeTransition");

function switchDeck(name) {
  const valid = ["garage", "layers", "scanner", "location"];
  if (!valid.includes(name) || name === curDeck || isLocked) return;
  isLocked = true;
  blade.classList.remove("is-running");
  void blade.offsetWidth;
  blade.classList.add("is-running");

  setTimeout(() => {
    curDeck = name;
    document.querySelectorAll(".deck").forEach((d) => d.classList.toggle("is-active", d.id === `deck-${name}`));
    document.querySelectorAll(".hud-tab").forEach((t) => t.classList.toggle("is-active", t.dataset.deck === name));
    window.scrollTo({ top: 0, behavior: "instant" });
    if (name === "scanner") resizePdr();
  }, 260);

  setTimeout(() => {
    blade.classList.remove("is-running");
    isLocked = false;
  }, 600);
}

document.querySelectorAll("[data-deck]").forEach((el) => {
  el.addEventListener("click", (e) => { e.preventDefault(); switchDeck(el.dataset.deck); });
});

// Magnetic buttons
document.querySelectorAll(".magnetic").forEach((btn) => {
  btn.addEventListener("pointermove", (e) => {
    const r = btn.getBoundingClientRect();
    const dx = (e.clientX - (r.left + r.width / 2)) * 0.14;
    const dy = (e.clientY - (r.top + r.height / 2)) * 0.16;
    btn.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
  });
  btn.addEventListener("pointerleave", () => (btn.style.transform = "translate(0,0)"));
});

// --- 2. Full-Bleed Cinema Hero Carousel + Live Hydrophobic 9H Rain Physics + Scangrip Lamp ---
const CAR_NAMES = ["TESLA MODEL S", "PORSCHE CAYENNE", "JAGUAR XJ", "JEEP WRANGLER RUBICON"];
const slides = [...document.querySelectorAll("#heroSlides .hero-slide")];
const stripBtns = [...document.querySelectorAll("#carStrip .strip-btn")];
let curSlide = 0;
let autoSlide = null;

function setHeroSlide(idx) {
  curSlide = (idx + slides.length) % slides.length;
  slides.forEach((s, i) => s.classList.toggle("is-active", i === curSlide));
  stripBtns.forEach((b, i) => {
    b.classList.remove("is-active");
    if (i === curSlide) { void b.offsetWidth; b.classList.add("is-active"); }
  });
  document.getElementById("carModelTag").textContent = CAR_NAMES[curSlide];
  clearInterval(autoSlide);
  autoSlide = setInterval(() => setHeroSlide(curSlide + 1), 6000);
}
stripBtns.forEach((b) => b.addEventListener("click", () => setHeroSlide(Number(b.dataset.s))));
setHeroSlide(0);

// Live Hydrophobic 9H Rain Droplet Physics Canvas
const rainCv = document.getElementById("rainCanvas");
const rCtx = rainCv.getContext("2d");
let rainOn = true;
let lampOn = false;
let ptrX = window.innerWidth * 0.65;
let ptrY = window.innerHeight * 0.45;
let drops = [];

function resizeRain() {
  const hero = document.getElementById("cinemaHero");
  rainCv.width = hero.clientWidth || window.innerWidth;
  rainCv.height = hero.clientHeight || window.innerHeight;
  drops = Array.from({ length: 58 }, () => ({
    x: Math.random() * rainCv.width,
    y: Math.random() * rainCv.height,
    r: 1.6 + Math.random() * 3.4,
    vy: 1.4 + Math.random() * 3.2,
    vx: (Math.random() - 0.5) * 0.4,
    wobble: Math.random() * Math.PI * 2,
  }));
}
window.addEventListener("resize", resizeRain);
resizeRain();

const cinemaHero = document.getElementById("cinemaHero");
const scangripBeam = document.getElementById("scangripBeam");
const micronCursor = document.getElementById("micronCursor");

cinemaHero.addEventListener("pointermove", (e) => {
  const rect = cinemaHero.getBoundingClientRect();
  ptrX = e.clientX - rect.left;
  ptrY = e.clientY - rect.top;
  if (lampOn) {
    scangripBeam.style.background = `radial-gradient(circle 210px at ${ptrX}px ${ptrY}px, rgba(255,255,255,0.28), rgba(204,255,0,0.08) 42%, rgba(5,7,10,0.48) 76%)`;
    const um = 118 + Math.round(Math.sin(ptrX * 0.015 + ptrY * 0.01) * 7);
    micronCursor.style.left = `${e.clientX}px`;
    micronCursor.style.top = `${e.clientY}px`;
    micronCursor.textContent = `${um} µm · SERVFACES 9H · 0 ГОЛОГРАММ`;
    micronCursor.classList.add("is-on");
  }
}, { passive: true });
cinemaHero.addEventListener("pointerleave", () => micronCursor.classList.remove("is-on"));

document.getElementById("rainToggle").addEventListener("click", (e) => {
  rainOn = !rainOn;
  e.currentTarget.classList.toggle("is-on", rainOn);
  if (!rainOn) rCtx.clearRect(0, 0, rainCv.width, rainCv.height);
});
document.getElementById("lampToggle").addEventListener("click", (e) => {
  lampOn = !lampOn;
  e.currentTarget.classList.toggle("is-on", lampOn);
  scangripBeam.classList.toggle("is-on", lampOn);
  if (!lampOn) micronCursor.classList.remove("is-on");
});

function animateRain() {
  if (rainOn && curDeck === "garage") {
    rCtx.clearRect(0, 0, rainCv.width, rainCv.height);
    for (const d of drops) {
      d.wobble += 0.06;
      // Ceramic hydrophobic repulsion around pointer!
      const dx = d.x - ptrX;
      const dy = d.y - ptrY;
      const dist = Math.hypot(dx, dy);
      if (dist < 110 && dist > 1) {
        d.x += (dx / dist) * 2.8;
        d.y += (dy / dist) * 1.4;
      }
      d.y += d.vy * (1 + d.r * 0.14);
      d.x += Math.sin(d.wobble) * 0.35 + d.vx;
      if (d.y > rainCv.height + 12) {
        d.y = -12;
        d.x = Math.random() * rainCv.width;
      }

      // Glossy 3D crystal bead + thin slip tail
      rCtx.beginPath();
      rCtx.moveTo(d.x, d.y - d.r * 4.5);
      rCtx.lineTo(d.x, d.y);
      rCtx.strokeStyle = "rgba(180, 225, 255, 0.14)";
      rCtx.lineWidth = d.r * 0.55;
      rCtx.stroke();

      const g = rCtx.createRadialGradient(d.x - d.r * 0.3, d.y - d.r * 0.3, 0.4, d.x, d.y, d.r * 1.15);
      g.addColorStop(0, "rgba(255, 255, 255, 0.92)");
      g.addColorStop(0.45, "rgba(125, 195, 255, 0.45)");
      g.addColorStop(1, "rgba(204, 255, 0, 0.12)");
      rCtx.beginPath();
      rCtx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      rCtx.fillStyle = g;
      rCtx.fill();
    }
  }
  requestAnimationFrame(animateRain);
}
animateRain();

// --- 3. Orbitable 3D ServFaces Coating Engine (Deck 02) ---
let carClass = "sedan";
let activePkg = "servfaces";
let exploded = true;
let rotX = 56, rotZ = -34;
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
    sub: "Полиуретановая броня зон риска + керамика 9H на весь кузов",
    prices: { sedan: 75000, suv: 82000, jeep: 89000 },
    oldPrices: { sedan: 88000, suv: 95000, jeep: 102000 },
    hard: "PPF + 9H",
    life: "5–7 лет",
    layers: { base: true, polish: true, ceramic: true, ppf: true, gift: true },
  },
  {
    id: "polish_only",
    name: "✨ Восстановительная полировка кузова",
    sub: "Удаление царапин, притёртостей и паутинки до заводского зеркала",
    prices: { sedan: 14000, suv: 16000, jeep: 18000 },
    oldPrices: null,
    hard: "Глянец",
    life: "6–12 мес",
    layers: { base: true, polish: true, ceramic: false, ppf: false, gift: false },
  },
];

const fmtRub = (n) => new Intl.NumberFormat("ru-RU").format(n) + " ₽";
const isoRig = document.getElementById("isoRig");
const isoViewport = document.getElementById("isoViewport");

function updateRigTransform() {
  isoRig.style.transform = `rotateX(${rotX.toFixed(1)}deg) rotateZ(${rotZ.toFixed(1)}deg)`;
}
isoViewport.addEventListener("pointermove", (e) => {
  const r = isoViewport.getBoundingClientRect();
  const nx = (e.clientX - r.left) / r.width - 0.5;
  const ny = (e.clientY - r.top) / r.height - 0.5;
  rotX = 56 - ny * 26;
  rotZ = -34 + nx * 38;
  updateRigTransform();
});
isoViewport.addEventListener("pointerleave", () => { rotX = 56; rotZ = -34; updateRigTransform(); });

document.getElementById("explodeBtn").addEventListener("click", (e) => {
  exploded = !exploded;
  e.currentTarget.textContent = exploded ? "⚡ Схлопнуть слои" : "💥 Развернуть слои";
  renderLayers();
});

function renderLayers() {
  const pkg = PACKAGES.find((p) => p.id === activePkg) || PACKAGES[0];
  document.getElementById("isoModeText").textContent = pkg.name.replace(/^[^\s]+\s/, "").toUpperCase();
  document.getElementById("mHard").textContent = pkg.hard;
  document.getElementById("mLife").textContent = pkg.life;

  const list = [
    ["plBase", pkg.layers.base],
    ["plPolish", pkg.layers.polish],
    ["plCeramic", pkg.layers.ceramic],
    ["plPpf", pkg.layers.ppf],
    ["plGift", pkg.layers.gift],
  ];
  let idx = 0;
  const gap = exploded ? 36 : 8;
  list.forEach(([id, on]) => {
    const el = document.getElementById(id);
    el.classList.toggle("is-off", !on);
    const z = on ? -60 + idx * gap : -110;
    el.style.transform = `translateZ(${z}px)`;
    if (on) idx++;
  });
  updateRigTransform();

  document.querySelectorAll("#clsTabs .cls-btn").forEach((b) => {
    const c = b.dataset.c;
    b.classList.toggle("is-active", c === carClass);
    b.querySelector("span").textContent = fmtRub(PACKAGES[0].prices[c]);
  });

  const box = document.getElementById("pkgList");
  box.innerHTML = PACKAGES.map((p) => `
    <button type="button" class="pkg-row ${p.id === activePkg ? "is-active" : ""}" data-pkg="${p.id}">
      <span><strong>${p.name}</strong><small>${p.sub}</small></span>
      <span class="pkg-pr">
        <b>${fmtRub(p.prices[carClass])}</b>
        ${p.oldPrices ? `<s>${fmtRub(p.oldPrices[carClass])}</s>` : ""}
      </span>
    </button>`).join("");
  box.querySelectorAll("[data-pkg]").forEach((b) => (b.onclick = () => { activePkg = b.dataset.pkg; renderLayers(); }));

  const msg = `Здравствуйте! Интересует пакет «${pkg.name}» для класса ${CLASS_NAMES[carClass]} (${fmtRub(pkg.prices[carClass])}) в Top Car на Белозерской 10.`;
  document.getElementById("pkgWa").href = `https://wa.me/79670864638?text=${encodeURIComponent(msg)}`;
  document.getElementById("pkgTg").href = `https://t.me/+79670864638?text=${encodeURIComponent(msg)}`;
}
document.querySelectorAll("#clsTabs .cls-btn").forEach((b) => {
  b.addEventListener("click", () => { carClass = b.dataset.c; renderLayers(); });
});
renderLayers();

// --- 4. Interactive Real PDR Zebra-Board Dent Repair Canvas (Deck 03) ---
const pdrCv = document.getElementById("pdrCanvas");
const pCtx = pdrCv.getContext("2d");
let dentStrength = 1.0; // 1.0 = visible dent, 0.0 = 100% mirror-flat!
let dentTarget = 1.0;

function resizePdr() {
  const wrap = document.getElementById("pdrWrap");
  pdrCv.width = wrap.clientWidth || 560;
  pdrCv.height = wrap.clientHeight || 220;
}
window.addEventListener("resize", resizePdr);
resizePdr();

function drawPdrBoard() {
  dentStrength += (dentTarget - dentStrength) * 0.085;
  const w = pdrCv.width, h = pdrCv.height;
  pCtx.fillStyle = "#080c12";
  pCtx.fillRect(0, 0, w, h);

  // Glossy dark car door gradient
  const bg = pCtx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, "#101622");
  bg.addColorStop(0.5, "#06090f");
  bg.addColorStop(1, "#151d2d");
  pCtx.fillStyle = bg;
  pCtx.fillRect(0, 0, w, h);

  // Draw LED Zebra-Board reflection lines warped by Gaussian dent physics
  const cx = w * 0.52, cy = h * 0.52;
  const stripes = 11;
  for (let i = 0; i < stripes; i++) {
    const baseY = ((i + 0.5) / stripes) * h;
    pCtx.beginPath();
    for (let x = 0; x <= w; x += 6) {
      const dx = x - cx;
      const dy = baseY - cy;
      const d2 = (dx * dx + dy * dy) / 3800;
      const warp = Math.exp(-d2) * 34 * dentStrength * Math.sin((dy / 45) + 0.35);
      const y = baseY + warp;
      if (x === 0) pCtx.moveTo(x, y);
      else pCtx.lineTo(x, y);
    }
    pCtx.strokeStyle = i % 2 === 0 ? "rgba(232, 241, 255, 0.85)" : "rgba(204, 255, 0, 0.52)";
    pCtx.lineWidth = i % 2 === 0 ? 4.2 : 1.8;
    pCtx.stroke();
  }

  // Subtle shadow ring of dent when present
  if (dentStrength > 0.03) {
    const dg = pCtx.createRadialGradient(cx, cy, 4, cx, cy, 72);
    dg.addColorStop(0, `rgba(0,0,0,${0.48 * dentStrength})`);
    dg.addColorStop(0.65, `rgba(41,121,255,${0.18 * dentStrength})`);
    dg.addColorStop(1, "transparent");
    pCtx.fillStyle = dg;
    pCtx.beginPath();
    pCtx.arc(cx, cy, 72, 0, Math.PI * 2);
    pCtx.fill();
  }
  requestAnimationFrame(drawPdrBoard);
}
drawPdrBoard();

function setDent(val) {
  dentTarget = val;
  document.getElementById("pdrStatus").textContent = val < 0.1
    ? "✓ ИДЕАЛЬНОЕ ЗЕРКАЛО · 0 ШПАКЛЁВКИ · РОДНОЙ ЛАК"
    : "ВМЯТИНА −4.2 мм · КЛИКНИ ДЛЯ ВЫПРАВЛЕНИЯ";
}
document.getElementById("pdrFixBtn").addEventListener("click", () => setDent(0));
document.getElementById("pdrDentBtn").addEventListener("click", () => setDent(1));
document.getElementById("pdrWrap").addEventListener("click", () => setDent(dentTarget > 0.5 ? 0 : 1));

// --- 5. Defect Scanner & Live Estimate ---
const DEFECTS = [
  { id: "serv", tag: "АКЦИЯ · ХИТ", title: "Паутинка, царапины и тусклый кузов", desc: "Комплекс полировка + керамика ServFaces (+ фары и резина в подарок)", price: 20000 },
  { id: "pdr", tag: "БЕЗ ПОКРАСКИ", title: "Вмятина на двери или крыле (PDR)", desc: "Выпрямление вмятин без покраски с сохранением заводского ЛКП", price: 5000 },
  { id: "ppf", tag: "ЗАЩИТА ОТ СКОЛОВ", title: "Сколы на капоте, фарах и зоне погрузки", desc: "Оклейка защитной полиуретановой плёнкой (зоны риска / элементы)", price: 55000 },
  { id: "chim", tag: "САЛОН + КОЖА", title: "Пятна, запахи или потёртая кожа", desc: "Глубокая химчистка салона или реставрация / покраска кожи", price: 14000 },
  { id: "noise", tag: "КОМФОРТ", title: "Шум дороги и вибрация в салоне", desc: "Профессиональная шумоизоляция дверей, арок и багажника", price: 25000 },
  { id: "engine", tag: "ДЕТЕЙЛИНГ", title: "Грязное подкапотное или затёртые стёкла", desc: "Безопасный детейлинг двигателя с консервацией + полировка стёкол", price: 6500 },
];
const picked = new Set(["serv", "pdr"]);

function renderScanner() {
  const box = document.getElementById("defectsCards");
  box.innerHTML = DEFECTS.map((d) => `
    <button type="button" class="def-card ${picked.has(d.id) ? "is-on" : ""}" data-def="${d.id}">
      <div>
        <div class="mono" style="display:flex;justify-content:space-between;font-size:0.66rem;color:var(--volt);margin-bottom:5px">
          <span>${d.tag}</span><span>${picked.has(d.id) ? "✓ ВЫБРАНО" : "+ ДОБАВИТЬ"}</span>
        </div>
        <strong>${d.title}</strong>
        <p>${d.desc}</p>
      </div>
      <div class="def-pr">от ${fmtRub(d.price)}</div>
    </button>`).join("");

  box.querySelectorAll("[data-def]").forEach((b) => {
    b.onclick = () => {
      const id = b.dataset.def;
      if (picked.has(id)) picked.delete(id);
      else picked.add(id);
      renderScanner();
    };
  });

  const active = DEFECTS.filter((d) => picked.has(d.id));
  const total = active.reduce((s, d) => s + d.price, 0);
  document.getElementById("estTotal").textContent = active.length ? `от ${fmtRub(total)}` : "0 ₽";
  document.getElementById("scanCnt").textContent = String(active.length);
  document.getElementById("estList").innerHTML = active.length
    ? active.map((d) => `<li><span>${d.title}</span><span>от ${fmtRub(d.price)}</span></li>`).join("")
    : `<li><span>Отметьте нужные работы слева</span><span>0 ₽</span></li>`;

  const model = document.getElementById("fModel").value.trim();
  const phone = document.getElementById("fPhone").value.trim();
  const lines = [
    "Здравствуйте! Расчёт с нового сайта Top Car (Белозерская 10):",
    ...active.map((d) => `• ${d.title} — от ${fmtRub(d.price)}`),
    `Ориентировочно итого: от ${fmtRub(total)}`,
    model ? `Автомобиль: ${model}` : null,
    phone ? `Телефон: ${phone}` : null,
  ].filter(Boolean).join("\n");

  document.getElementById("scanWa").href = `https://wa.me/79670864638?text=${encodeURIComponent(lines)}`;
  document.getElementById("scanTg").href = `https://t.me/+79670864638?text=${encodeURIComponent(lines)}`;
}
["fModel", "fPhone"].forEach((id) => document.getElementById(id).addEventListener("input", renderScanner));
document.getElementById("copyEstBtn").addEventListener("click", async (e) => {
  const btn = e.currentTarget;
  try {
    await navigator.clipboard.writeText(DEFECTS.filter((d) => picked.has(d.id)).map((d) => `• ${d.title} — от ${fmtRub(d.price)}`).join("\n"));
    btn.textContent = "Смета скопирована ✓";
    setTimeout(() => (btn.textContent = "Скопировать смету"), 2000);
  } catch {}
});
renderScanner();
