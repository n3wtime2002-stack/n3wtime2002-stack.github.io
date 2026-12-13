// --- 0. Intro Curtain Release ---
window.addEventListener("DOMContentLoaded", () => {
  setTimeout(() => {
    const c = document.getElementById("introCurtain");
    if (c) c.classList.add("is-done");
  }, 850);
});

// --- 1. Live Moscow Time Studio Telemetry (10:00–21:00 daily) ---
(function updateStudioClock() {
  try {
    const nowMsk = new Date(new Date().toLocaleString("en-US", { timeZone: "Europe/Moscow" }));
    const h = nowMsk.getHours();
    const isOpen = h >= 10 && h < 21;
    const dot = document.getElementById("liveWorkDot");
    const txt = document.getElementById("liveWorkText");
    if (isOpen) {
      txt.textContent = "БОКС ОТКРЫТ · ДО 21:00";
    } else {
      dot.classList.add("is-night");
      txt.textContent = "ОНЛАЙН-ЗАПИСЬ · БОКС С 10:00";
    }
  } catch {}
})();

// --- 2. Dual-Neon Laser & Kinetic Particle Canvas ---
const cv = document.getElementById("neonCanvas");
const ctx = cv.getContext("2d");
let ptrX = window.innerWidth * 0.55;
let ptrY = window.innerHeight * 0.35;
let smoothX = ptrX;
let smoothY = ptrY;
let motes = [];

window.addEventListener("pointermove", (e) => {
  ptrX = e.clientX;
  ptrY = e.clientY;
}, { passive: true });

function resizeCv() {
  cv.width = window.innerWidth;
  cv.height = window.innerHeight;
  motes = Array.from({ length: 30 }, (_, i) => ({
    x: Math.random() * cv.width,
    y: Math.random() * cv.height,
    vx: (Math.random() - 0.5) * 0.45,
    vy: -0.18 - Math.random() * 0.38,
    r: 1 + Math.random() * 1.9,
    c: i % 2 === 0 ? "25, 211, 255" : "255, 36, 106",
    a: 0.16 + Math.random() * 0.36,
  }));
}
window.addEventListener("resize", resizeCv);
resizeCv();

function renderNeonCanvas() {
  smoothX += (ptrX - smoothX) * 0.08;
  smoothY += (ptrY - smoothY) * 0.08;
  ctx.clearRect(0, 0, cv.width, cv.height);

  // Cyan primary cursor halo
  const g1 = ctx.createRadialGradient(smoothX, smoothY, 10, smoothX, smoothY, 440);
  g1.addColorStop(0, "rgba(25, 211, 255, 0.13)");
  g1.addColorStop(0.55, "rgba(139, 92, 246, 0.05)");
  g1.addColorStop(1, "transparent");
  ctx.fillStyle = g1;
  ctx.fillRect(0, 0, cv.width, cv.height);

  // Counter-balanced magenta neon wash
  const g2 = ctx.createRadialGradient(cv.width - smoothX * 0.65, cv.height - smoothY * 0.5, 20, cv.width - smoothX * 0.65, cv.height - smoothY * 0.5, 520);
  g2.addColorStop(0, "rgba(255, 36, 106, 0.11)");
  g2.addColorStop(1, "transparent");
  ctx.fillStyle = g2;
  ctx.fillRect(0, 0, cv.width, cv.height);

  for (const m of motes) {
    m.x += m.vx;
    m.y += m.vy;
    if (m.y < -10) { m.y = cv.height + 10; m.x = Math.random() * cv.width; }
    if (m.x < -10) m.x = cv.width + 10;
    if (m.x > cv.width + 10) m.x = -10;
    ctx.beginPath();
    ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${m.c}, ${m.a})`;
    ctx.fill();
  }
  requestAnimationFrame(renderNeonCanvas);
}
renderNeonCanvas();

// --- 3. Liquid Dual-Neon Diagonal Shutter Screen Router ---
let currentScreen = "showroom";
let isTransitioning = false;
const shutter = document.getElementById("shutterFx");

function navigateScreen(target, instant = false) {
  const valid = ["showroom", "lab", "configurator", "reviews", "box"];
  if (!valid.includes(target) || (target === currentScreen && !instant)) return;

  const applySwap = () => {
    currentScreen = target;
    document.querySelectorAll(".screen").forEach((s) => s.classList.toggle("is-active", s.id === `screen-${target}`));
    document.querySelectorAll(".dock-btn").forEach((b) => b.classList.toggle("is-active", b.dataset.screen === target));
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  if (instant) {
    applySwap();
    return;
  }
  if (isTransitioning) return;
  isTransitioning = true;
  shutter.classList.remove("is-running");
  void shutter.offsetWidth;
  shutter.classList.add("is-running");

  setTimeout(() => applySwap(), 240);
  setTimeout(() => {
    shutter.classList.remove("is-running");
    isTransitioning = false;
  }, 620);
}

document.querySelectorAll("[data-screen]").forEach((el) => {
  el.addEventListener("click", (e) => {
    e.preventDefault();
    navigateScreen(el.dataset.screen);
  });
});

// --- 4. Magnetic Hover Buttons ---
document.querySelectorAll(".magnetic").forEach((btn) => {
  btn.addEventListener("pointermove", (e) => {
    const r = btn.getBoundingClientRect();
    const dx = (e.clientX - (r.left + r.width / 2)) * 0.16;
    const dy = (e.clientY - (r.top + r.height / 2)) * 0.18;
    btn.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
  });
  btn.addEventListener("pointerleave", () => {
    btn.style.transform = "translate(0, 0)";
  });
});

// --- 5. Full-Bleed Cinema Supercar Carousel (Screen 01) ---
const SHOWROOM_SLIDES = [
  {
    tag: "ЗАЩИТНАЯ ПЛЁНКА PPF",
    car: "FERRARI F8 TRIBUTO",
    title: "Полная броня полиуретаном",
    desc: "Максимальная защита кузова от сколов, пескоструя и реагентов без шагрени и видимых стыков.",
    price: "от 65 000 ₽",
    zone: "ppf_front",
    glow: "radial-gradient(circle at 74% 38%, rgba(255,36,66,0.34), transparent 58%)",
  },
  {
    tag: "МАТОВЫЙ САТИН · СТАЙЛИНГ",
    car: "PORSCHE PANAMERA",
    title: "Оклейка матовой плёнкой",
    desc: "Эффектный бархатный финиш без покраски + защита кузова от царапин, сколов и выгорания.",
    price: "от 150 000 ₽",
    zone: "full_wrap",
    glow: "radial-gradient(circle at 74% 38%, rgba(160,175,205,0.28), transparent 58%)",
  },
  {
    tag: "ПОЛИРОВКА + КЕРАМИКА 9H",
    car: "BMW X5 M COMPETITION",
    title: "Зеркальный глянец и гидрофоб",
    desc: "Восстановительная полировка под профессиональным светом в боксе Ясенево — убираем паутинку и царапины.",
    price: "от 15 000 ₽",
    zone: "polish",
    glow: "radial-gradient(circle at 74% 38%, rgba(25,130,255,0.34), transparent 58%)",
  },
  {
    tag: "ТОНИРОВАНИЕ ПО ГОСТ",
    car: "ROLLS-ROYCE CULLINAN",
    title: "Идеальная тонировка без пузырей",
    desc: "Защита от жары, УФ-излучения и бликов. Мастер Алексей — десятки отзывов 5.0 на Яндекс Картах.",
    price: "от 5 500 ₽",
    zone: "tint",
    glow: "radial-gradient(circle at 74% 38%, rgba(255,36,106,0.28), transparent 58%)",
  },
  {
    tag: "ЦВЕТНОЙ ВИНИЛ",
    car: "JEEP WRANGLER",
    title: "Яркий цвет без перекраски",
    desc: "Широкая палитра оттенков и текстур: быстрое преображение автомобиля с защитой родного ЛКП.",
    price: "от 150 000 ₽",
    zone: "full_wrap",
    glow: "radial-gradient(circle at 74% 38%, rgba(255,107,0,0.34), transparent 58%)",
  },
  {
    tag: "ГЛУБОКАЯ ХИМЧИСТКА",
    car: "BENTLEY INTERIOR",
    title: "Деликатный уход за кожей",
    desc: "Удаление пятен, запахов и бактерий с ткани, светлой кожи и пластика + защитный кондиционер.",
    price: "от 14 000 ₽",
    zone: "cabin",
    glow: "radial-gradient(circle at 74% 38%, rgba(217,194,174,0.28), transparent 58%)",
  },
];

const slideEls = [...document.querySelectorAll("#cinemaSlides .cinema-slide")];
const swatchEls = [...document.querySelectorAll("#swatchRail .swatch-card")];
const ambientEl = document.getElementById("cinemaAmbient");
let curSlide = 0;
let slideTimer = null;

function showSlide(nextIdx) {
  const prevIdx = curSlide;
  curSlide = (nextIdx + SHOWROOM_SLIDES.length) % SHOWROOM_SLIDES.length;
  slideEls.forEach((el, i) => {
    el.classList.remove("is-active", "is-prev");
    if (i === prevIdx && prevIdx !== curSlide) el.classList.add("is-prev");
    if (i === curSlide) el.classList.add("is-active");
  });
  swatchEls.forEach((el, i) => {
    el.classList.remove("is-active");
    if (i === curSlide) {
      void el.offsetWidth;
      el.classList.add("is-active");
    }
  });
  const s = SHOWROOM_SLIDES[curSlide];
  document.getElementById("slideCounter").textContent = `0${curSlide + 1} / 0${SHOWROOM_SLIDES.length}`;
  document.getElementById("specTag").textContent = s.tag;
  document.getElementById("specCar").textContent = s.car;
  document.getElementById("specTitle").textContent = s.title;
  document.getElementById("specDesc").textContent = s.desc;
  document.getElementById("specPrice").textContent = s.price;
  ambientEl.style.background = s.glow;

  document.getElementById("specActionBtn").onclick = () => {
    selectedZones.add(s.zone);
    syncConfigurator();
    navigateScreen("configurator");
  };

  clearInterval(slideTimer);
  slideTimer = setInterval(() => showSlide(curSlide + 1), 6200);
}

swatchEls.forEach((btn) => {
  btn.addEventListener("click", () => showSlide(Number(btn.dataset.slide)));
});
showSlide(0);

// --- 6. Live Glass Tint % Simulator (Screen 02) ---
const TINT_SPECS = {
  "5": {
    title: "5% — Максимальный «гудрон» (задняя полусфера)",
    gost: "ЗАДНЯЯ ПОЛУСФЕРА · ГОСТ ОК",
    ok: false,
    uv: "99%",
    heat: "72%",
    price: "5 500 ₽",
    overlay: "linear-gradient(155deg, rgba(3,5,10,0.68), rgba(2,3,8,0.86))",
    filter: "brightness(0.62) contrast(1.18)",
  },
  "15": {
    title: "15% — Классическая приватность (хит студии)",
    gost: "ЗАДНЯЯ ПОЛУСФЕРА · ГОСТ ОК",
    ok: false,
    uv: "99%",
    heat: "64%",
    price: "5 500 ₽",
    overlay: "linear-gradient(155deg, rgba(4,8,16,0.38), rgba(3,5,11,0.62))",
    filter: "brightness(0.78) contrast(1.1)",
  },
  "35": {
    title: "35% — Элегантный европейский оттенок",
    gost: "ЗАДНЯЯ ПОЛУСФЕРА · ГОСТ ОК",
    ok: false,
    uv: "99%",
    heat: "54%",
    price: "6 000 ₽",
    overlay: "linear-gradient(155deg, rgba(8,14,26,0.2), rgba(5,9,18,0.38))",
    filter: "brightness(0.9) contrast(1.06)",
  },
  "50": {
    title: "50% — Мягкий антиблик и лёгкое затемнение",
    gost: "КОМФОРТ · АНТИБЛИК",
    ok: false,
    uv: "99%",
    heat: "48%",
    price: "6 500 ₽",
    overlay: "linear-gradient(155deg, rgba(16,28,45,0.12), rgba(8,14,26,0.24))",
    filter: "brightness(0.96) contrast(1.03)",
  },
  "80": {
    title: "80% — Прозрачная атермальная плёнка (лобовое и передние)",
    gost: "ПЕРЕДНИЕ + ЛОБОВОЕ · ПО ГОСТ",
    ok: true,
    uv: "99%",
    heat: "78%",
    price: "9 500 ₽",
    overlay: "linear-gradient(135deg, rgba(25,211,255,0.14), rgba(139,92,246,0.08) 50%, rgba(25,211,255,0.1))",
    filter: "brightness(1.03) saturate(1.08)",
  },
};

const TINT_PRICE_NUM = { "5": 5500, "15": 5500, "35": 6000, "50": 6500, "80": 9500 };

let activeTintPct = "15";
function applyTint(pct) {
  activeTintPct = pct;
  const spec = TINT_SPECS[pct];
  document.querySelectorAll("#tintPresets .tint-btn").forEach((b) => b.classList.toggle("is-active", b.dataset.tint === pct));
  document.getElementById("tintTitle").textContent = spec.title;
  const gostEl = document.getElementById("tintGost");
  gostEl.textContent = spec.gost;
  gostEl.className = `gost-pill mono ${spec.ok ? "is-ok" : "is-rear"}`;
  document.getElementById("tmUv").textContent = spec.uv;
  document.getElementById("tmHeat").textContent = spec.heat;
  document.getElementById("tmPrice").textContent = spec.price;
  document.getElementById("tintOverlay").style.background = spec.overlay;
  document.getElementById("tintPhoto").style.filter = spec.filter;
  const tz = ZONES.find((z) => z.id === "tint");
  if (tz) tz.base = TINT_PRICE_NUM[pct] || 5500;
  syncConfigurator();
}
document.querySelectorAll("#tintPresets .tint-btn").forEach((b) => {
  b.addEventListener("click", () => applyTint(b.dataset.tint));
});

document.getElementById("addTintToCfg").addEventListener("click", () => {
  selectedZones.add("tint");
  syncConfigurator();
  navigateScreen("configurator");
});

// --- 7. True 3D Specular Metallic Card Tilt (Screen 02) ---
document.querySelectorAll(".tilt-card").forEach((card) => {
  const glare = card.querySelector(".tilt-glare");
  card.addEventListener("pointermove", (e) => {
    const r = card.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    const rx = (0.5 - py) * 9;
    const ry = (px - 0.5) * 9;
    card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
    if (glare) {
      glare.style.background = `radial-gradient(circle at ${(px * 100).toFixed(1)}% ${(py * 100).toFixed(1)}%, rgba(25,211,255,0.24), transparent 58%)`;
    }
  });
  card.addEventListener("pointerleave", () => {
    card.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0)";
  });
});

document.querySelectorAll("[data-pick-zone]").forEach((btn) => {
  btn.addEventListener("click", () => {
    selectedZones.add(btn.dataset.pickZone);
    syncConfigurator();
    navigateScreen("configurator");
  });
});

// --- 8. Interactive Top-Down SVG Supercar Blueprint Configurator (Screen 03) ---
const ZONES = [
  { id: "ppf_front", name: "Бронеплёнка PPF (зоны риска)", sub: "Капот, бампер, крылья, фары, зеркала", base: 65000, hours: 8 },
  { id: "full_wrap", name: "Полная оклейка (цвет / мат / PPF)", sub: "Весь кузов целиком без покраски", base: 150000, hours: 36 },
  { id: "tint", name: "Тонирование стёкол ГОСТ", sub: "Классическая или атермальная плёнка", base: 5500, hours: 2 },
  { id: "polish", name: "Полировка кузова / оптики", sub: "Восстановление блеска + защита", base: 15000, hours: 6 },
  { id: "cabin", name: "Глубокая химчистка салона", sub: "Кожа, ткань, пластик, удаление запахов", base: 14000, hours: 7 },
  { id: "starline", name: "StarLine + подсветка салона", sub: "Автозапуск + амбиентная подсветка", base: 18000, hours: 5 },
];

const selectedZones = new Set(["ppf_front", "tint"]);
let classMult = 1;
let className = "Седан / Купе";
const fmtRub = (n) => new Intl.NumberFormat("ru-RU").format(Math.round(n / 100) * 100) + " ₽";

function formatDuration(hrs) {
  if (hrs <= 0) return "Выберите зоны на схеме автомобиля";
  if (hrs <= 6) return `Ориентировочный срок в боксе: ~${hrs} ч (в день обращения)`;
  if (hrs <= 16) return "Ориентировочный срок в боксе: 1–2 дня";
  return "Ориентировочный срок в боксе: 3–5 дней (полный фотоотчёт)";
}

function buildOrderMessage() {
  const active = ZONES.filter((z) => selectedZones.has(z.id));
  const total = active.reduce((s, z) => s + Math.round((z.base * classMult) / 100) * 100, 0);
  const car = document.getElementById("inCar").value.trim();
  const contact = document.getElementById("inContact").value.trim();
  const lines = [
    `Здравствуйте! Расчёт с сайта Moscow Detailing Ясенево (${className}):`,
    ...active.map((z) => {
      const extra = z.id === "tint" ? ` (${activeTintPct}%)` : "";
      return `• ${z.name}${extra} — от ${fmtRub(z.base * classMult)}`;
    }),
    `Ориентировочно итого: от ${fmtRub(total)}`,
  ];
  if (car) lines.push(`Автомобиль: ${car}`);
  if (contact) lines.push(`Контакт: ${contact}`);
  return { active, total, text: lines.join("\n") };
}

function syncConfigurator() {
  // Sync SVG paths
  document.querySelectorAll(".car-zone").forEach((path) => {
    path.classList.toggle("is-selected", selectedZones.has(path.dataset.zone));
  });

  // Render zone legend chips
  const legend = document.getElementById("zoneLegend");
  legend.innerHTML = ZONES.map((z) => {
    const on = selectedZones.has(z.id);
    const price = fmtRub(z.base * classMult);
    return `
      <button type="button" class="zone-chip ${on ? "is-selected" : ""}" data-toggle-zone="${z.id}">
        <span><strong>${z.name}</strong><small>${z.sub}</small></span>
        <span class="z-price">${price}</span>
      </button>`;
  }).join("");

  legend.querySelectorAll("[data-toggle-zone]").forEach((b) => {
    b.onclick = () => {
      const id = b.dataset.toggleZone;
      if (selectedZones.has(id)) selectedZones.delete(id);
      else selectedZones.add(id);
      syncConfigurator();
    };
  });

  const { active, total, text } = buildOrderMessage();
  const hrs = active.reduce((s, z) => s + z.hours, 0);
  document.getElementById("cfgTotal").textContent = active.length ? `от ${fmtRub(total)}` : "0 ₽";
  document.getElementById("cfgTime").textContent = formatDuration(hrs);
  document.getElementById("dockCount").textContent = String(active.length);

  const listEl = document.getElementById("cfgList");
  listEl.innerHTML = active.length
    ? active.map((z) => `<li><span>${z.name}${z.id === "tint" ? ` · ${activeTintPct}%` : ""}</span><span>${fmtRub(z.base * classMult)}</span></li>`).join("")
    : `<li><span>Нажмите на любую зону на схеме авто слева</span><span>0 ₽</span></li>`;

  document.getElementById("sendTgBtn").href = `https://t.me/MDYasenevo?text=${encodeURIComponent(text)}`;
  document.getElementById("sendWaBtn").href = `https://wa.me/79035494649?text=${encodeURIComponent(text)}`;
}

// Direct clicks on the SVG car blueprint zones
document.querySelectorAll(".car-zone").forEach((path) => {
  path.addEventListener("click", () => {
    const id = path.dataset.zone;
    if (selectedZones.has(id)) selectedZones.delete(id);
    else selectedZones.add(id);
    syncConfigurator();
  });
});

// Car class selector
document.querySelectorAll("#carClassPills .class-pill").forEach((b) => {
  b.addEventListener("click", () => {
    document.querySelectorAll("#carClassPills .class-pill").forEach((x) => x.classList.remove("is-active"));
    b.classList.add("is-active");
    classMult = Number(b.dataset.mult);
    className = b.dataset.cname;
    syncConfigurator();
  });
});

["inCar", "inContact"].forEach((id) => {
  document.getElementById(id).addEventListener("input", syncConfigurator);
});

document.getElementById("copyCfgBtn").addEventListener("click", async (e) => {
  const btn = e.currentTarget;
  try {
    await navigator.clipboard.writeText(buildOrderMessage().text);
    btn.textContent = "Смета скопирована ✓";
    setTimeout(() => (btn.textContent = "Скопировать смету"), 2000);
  } catch {}
});

applyTint("15");
