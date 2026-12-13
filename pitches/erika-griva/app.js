// --- 1. Flowing Golden Silk Ribbon Canvas ---
const cv = document.getElementById("silkCanvas");
const ctx = cv.getContext("2d");
let mx = 0.5, my = 0.5, t = 0;

window.addEventListener("pointermove", (e) => {
  mx = e.clientX / Math.max(1, window.innerWidth);
  my = e.clientY / Math.max(1, window.innerHeight);
}, { passive: true });

function resizeSilk() {
  cv.width = window.innerWidth;
  cv.height = window.innerHeight;
}
window.addEventListener("resize", resizeSilk);
resizeSilk();

function drawSilk() {
  t += 0.008;
  ctx.clearRect(0, 0, cv.width, cv.height);
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    const baseY = cv.height * (0.2 + i * 0.22);
    ctx.moveTo(0, baseY);
    for (let x = 0; x <= cv.width; x += 36) {
      const wave =
        Math.sin(x * 0.0032 + t + i * 1.3) * 34 +
        Math.cos(x * 0.0018 - t * 0.7 + mx * 2.2) * 22 +
        (my - 0.5) * 32;
      ctx.lineTo(x, baseY + wave);
    }
    ctx.strokeStyle = i % 2 === 0 ? "rgba(184, 139, 88, 0.14)" : "rgba(199, 150, 138, 0.11)";
    ctx.lineWidth = 1.4;
    ctx.stroke();
  }
  requestAnimationFrame(drawSilk);
}
drawSilk();

// --- 2. Champagne Silk Veil Chapter Router ---
let curChapter = "atelier";
let busy = false;
const veil = document.getElementById("silkVeil");

function openChapter(name, instant = false) {
  const valid = ["atelier", "shades", "calc", "reviews", "studio"];
  if (!valid.includes(name) || (name === curChapter && !instant)) return;

  const swap = () => {
    curChapter = name;
    document.querySelectorAll(".chapter").forEach((c) => c.classList.toggle("is-active", c.id === `ch-${name}`));
    document.querySelectorAll(".rail-btn").forEach((b) => b.classList.toggle("is-active", b.dataset.ch === name));
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  if (instant) { swap(); return; }
  if (busy) return;
  busy = true;
  veil.classList.remove("is-running");
  void veil.offsetWidth;
  veil.classList.add("is-running");
  setTimeout(swap, 260);
  setTimeout(() => {
    veil.classList.remove("is-running");
    busy = false;
  }, 640);
}

document.querySelectorAll("[data-ch]").forEach((el) => {
  el.addEventListener("click", (e) => {
    e.preventDefault();
    openChapter(el.dataset.ch);
  });
});

// --- 3. Interactive Real Before/After Hair Curtain Mirror (Chapter I) ---
const CASES = [
  {
    before: "assets/ponytail-before.jpg",
    after: "assets/ponytail-after.jpg",
    title: "Высокий хвост · Холодный блонд",
    sub: "Невидимые микрокапсулы — 140 прядей · Тариф Люкс",
  },
  {
    before: "assets/bob-before.jpg",
    after: "assets/bob-after.jpg",
    title: "Преображение с каре · Тёплый шоколад",
    sub: "Плавный срез и 150 микрокапсул · 60 см",
  },
  {
    before: "assets/platinum-before.jpg",
    after: "assets/platinum-after.jpg",
    title: "Платиновый шёлк · Подбор тон-в-тон",
    sub: "Без окрашивания · 140 прядей славянского люкса",
  },
  {
    before: "assets/pearl-before.jpg",
    after: "assets/pearl-after.jpg",
    title: "Жемчужный блонд · Длина и густота",
    sub: "160 микрокапсул · 60 см · не чувствуются с 1-го дня",
  },
  {
    before: "assets/brunette-before.jpg",
    after: "assets/brunette-after.jpg",
    title: "Глубокий эспрессо · Зеркальное полотно",
    sub: "130 прядей · мягкое слияние по структуре",
  },
];

const mirrorStage = document.getElementById("mirrorStage");
const mAfterWrap = document.getElementById("mAfterWrap");
const mDivider = document.getElementById("mDivider");
let dragging = false;

function setMirrorPct(pct) {
  const cl = Math.max(8, Math.min(92, pct));
  mAfterWrap.style.clipPath = `inset(0 0 0 ${cl}%)`;
  mDivider.style.left = `${cl}%`;
}
function moveMirror(clientX) {
  const r = mirrorStage.getBoundingClientRect();
  setMirrorPct(((clientX - r.left) / r.width) * 100);
}
mirrorStage.addEventListener("pointerdown", (e) => {
  dragging = true;
  moveMirror(e.clientX);
  mirrorStage.setPointerCapture(e.pointerId);
});
mirrorStage.addEventListener("pointermove", (e) => { if (dragging) moveMirror(e.clientX); });
mirrorStage.addEventListener("pointerup", () => (dragging = false));

document.querySelectorAll("#caseThumbs .thumb-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const c = CASES[Number(btn.dataset.case)];
    document.querySelectorAll("#caseThumbs .thumb-btn").forEach((x) => x.classList.remove("is-active"));
    btn.classList.add("is-active");
    document.getElementById("mBefore").src = c.before;
    document.getElementById("mAfter").src = c.after;
    document.getElementById("mTitle").textContent = c.title;
    document.getElementById("mSub").textContent = c.sub;
    setMirrorPct(46);
  });
});

// --- 4. Interactive Hair Shade Wall & Safety Proof (Chapter II) ---
const SHADE_TEXT = [
  "<strong>Холодная платина:</strong> в наличии детские и славянские срезы без желтизны — подбираем тон-в-тон под ваш блонд, смешивая до 3 оттенков для невидимого перехода.",
  "<strong>Жемчужный блонд:</strong> мягкий сливочный перелив, идеально сливается со сложным окрашиванием и не требует тонирования в день наращивания.",
  "<strong>Карамельный русый / AirTouch:</strong> мастера подбирают многогранный микс оттенков прямо со стены волос — граница абсолютно незаметна.",
  "<strong>Тёплый шоколад:</strong> плотные, блестящие срезы с живым концом — отлично перекрывают каре и тонкие кончики.",
  "<strong>Глубокий эспрессо:</strong> зеркальное гладкое полотно славянского волоса, держит блеск и мягкость много коррекций подряд.",
  "<strong>Природная волна:</strong> специальный тариф «Волны» (260 ₽/прядь) — донорские пряди повторяют ваш естественный завиток даже после мытья без утюжка.",
];
document.querySelectorAll("#shadeSwatches .hair-swatch").forEach((b) => {
  b.addEventListener("click", () => {
    document.querySelectorAll("#shadeSwatches .hair-swatch").forEach((x) => x.classList.remove("is-active"));
    b.classList.add("is-active");
    document.getElementById("shadeAdvice").innerHTML = SHADE_TEXT[Number(b.dataset.shade)];
  });
});

const SAFETY_TEXT = {
  erika: "<strong>Микрокапсулы Erika Griva (0.3 г):</strong> плоские, прозрачные под тон корня, абсолютно не ощущаются во сне и не перегружают фолликулы. Клиентки отращивают свои волосы с каре до лопаток!",
  usual: "<strong>Обычные крупные капсулы (0.8–1 г):</strong> тяжёлые, заметны в высоком хвосте и часто тянут кожу головы в первую неделю, травмируя тонкие корни.",
  school: "<strong>Обучение мастеров Erika Griva:</strong> передаём нашу авторскую технику безопасного микрокапсульного наращивания, капсуляции и подбора тона для мастеров и салонов Москвы.",
};
document.querySelectorAll("#safetyToggle .safety-pill").forEach((b) => {
  b.addEventListener("click", () => {
    document.querySelectorAll("#safetyToggle .safety-pill").forEach((x) => x.classList.remove("is-active"));
    b.classList.add("is-active");
    document.getElementById("safetyText").innerHTML = SAFETY_TEXT[b.dataset.safe];
  });
});

document.querySelectorAll("[data-tariff]").forEach((btn) => {
  btn.addEventListener("click", () => {
    curService = "ext";
    curTariff = btn.dataset.tariff;
    syncCalcUI();
    openChapter("calc");
  });
});

// --- 5. Interactive Live Animated Hair Length Silhouette & Strand Calculator (Chapter III) ---
let curService = "ext";
let curTariff = "lux";
let curLen = 60;
let curCount = 130;

const TARIFF_RATES = { std: 180, lux: 240, wave: 260 };
const TARIFF_NAMES = { std: "Стандарт", lux: "Люкс", wave: "Волны" };
const SVC_NAMES = { ext: "Наращивание", vol: "Загущение", corr: "Коррекция", rem: "Снятие" };
const LEN_DESC = {
  45: "45 см · до плеч",
  50: "50 см · до ключиц",
  55: "55 см · до лопаток",
  60: "60 см · ниже лопаток",
  65: "65 см · до середины спины",
  70: "70 см · до талии",
  75: "75 см · королевская длина",
};
const fmt = (n) => new Intl.NumberFormat("ru-RU").format(n) + " ₽";

function updateHairSvg(len, count) {
  const yBottom = 158 + ((len - 45) / 30) * 140; // 158..298
  const spread = 38 + ((count - 60) / 160) * 18; // fuller volume with more strands
  const lx = 130 - spread;
  const rx = 130 + spread;
  const d = `M90 88 C90 42, 170 42, 170 88 C${rx + 6} ${128 + (yBottom - 158) * 0.35}, ${rx + 8} ${yBottom - 26}, ${rx - 2} ${yBottom} C152 ${yBottom + 12}, 108 ${yBottom + 12}, ${lx + 2} ${yBottom} C${lx - 8} ${yBottom - 26}, ${lx - 6} ${128 + (yBottom - 158) * 0.35}, 90 88 Z`;
  document.getElementById("hairSvgPath").setAttribute("d", d);
  document.getElementById("hairShinePath").setAttribute("d", `M112 72 C108 ${115 + (yBottom - 158) * 0.3}, 106 ${yBottom - 36}, 110 ${yBottom - 10}`);
}

function syncCalcUI() {
  document.querySelectorAll("#serviceSeg .seg-chip").forEach((b) => b.classList.toggle("is-active", b.dataset.svc === curService));
  document.querySelectorAll("#tariffSeg .seg-chip").forEach((b) => b.classList.toggle("is-active", b.dataset.t === curTariff));

  const needsHair = curService === "ext" || curService === "vol";
  document.getElementById("tariffWrap").style.display = needsHair ? "block" : "none";
  document.getElementById("lenWrap").style.display = curService === "ext" ? "block" : "none";

  let unit = 20;
  if (needsHair) {
    unit = TARIFF_RATES[curTariff] + (curLen >= 70 && curService === "ext" ? 20 : 0);
  } else if (curService === "corr") {
    unit = 95;
  }
  const total = unit * curCount;

  document.getElementById("tariffPriceTag").textContent = `${unit} ₽ / прядь`;
  document.getElementById("lenVal").textContent = `${curLen} см`;
  document.getElementById("cntVal").textContent = `${curCount} прядей`;
  document.getElementById("lenLabel").textContent = curService === "ext" ? LEN_DESC[curLen] : `${SVC_NAMES[curService]} · ${curCount} прядей`;
  document.getElementById("strandHint").textContent = needsHair
    ? `${curCount} микрокапсул · тариф «${TARIFF_NAMES[curTariff]}»`
    : `${SVC_NAMES[curService]} · бережная работа с родными волосами`;
  document.getElementById("calcTotal").textContent = fmt(total);
  document.getElementById("calcNote").innerHTML = needsHair ? "Работа + волосы<br/>подбор тона 0 ₽" : "Бережная работа<br/>мастера студии";

  updateHairSvg(curService === "ext" ? curLen : 55, curCount);

  const client = document.getElementById("clientName").value.trim();
  const lines = [
    `Здравствуйте! Расчёт с сайта Erika.griva:`,
    `• Услуга: ${SVC_NAMES[curService]}`,
    needsHair ? `• Тариф: ${TARIFF_NAMES[curTariff]} (${unit} ₽/прядь)` : null,
    curService === "ext" ? `• Длина: ${curLen} см` : null,
    `• Количество: ${curCount} микрокапсул`,
    `Ориентировочно итого: ${fmt(total)}`,
    client ? `Клиент / оттенок: ${client}` : null,
  ].filter(Boolean);

  document.getElementById("waBookBtn").href = `https://wa.me/79266369952?text=${encodeURIComponent(lines.join("\n"))}`;
}

document.querySelectorAll("#serviceSeg .seg-chip").forEach((b) => {
  b.addEventListener("click", () => {
    curService = b.dataset.svc;
    if (curService === "vol" && curCount > 100) {
      curCount = 80;
      document.getElementById("cntRange").value = "80";
    }
    syncCalcUI();
  });
});
document.querySelectorAll("#tariffSeg .seg-chip").forEach((b) => {
  b.addEventListener("click", () => { curTariff = b.dataset.t; syncCalcUI(); });
});
document.getElementById("lenRange").addEventListener("input", (e) => { curLen = Number(e.target.value); syncCalcUI(); });
document.getElementById("cntRange").addEventListener("input", (e) => { curCount = Number(e.target.value); syncCalcUI(); });
document.getElementById("clientName").addEventListener("input", syncCalcUI);

syncCalcUI();
