// --- 1. Reactive Dragon Embers & Flame Glow Canvas ---
const cv = document.getElementById("emberCanvas");
const ctx = cv.getContext("2d");
let mx = window.innerWidth * 0.5, my = window.innerHeight * 0.25;
let embers = [];

window.addEventListener("pointermove", (e) => { mx = e.clientX; my = e.clientY; }, { passive: true });
function resizeCanvas() {
  cv.width = window.innerWidth;
  cv.height = window.innerHeight;
  embers = Array.from({ length: 34 }, () => ({
    x: Math.random() * cv.width,
    y: Math.random() * cv.height,
    r: 0.9 + Math.random() * 2,
    vy: -0.25 - Math.random() * 0.55,
    vx: (Math.random() - 0.5) * 0.3,
    a: 0.14 + Math.random() * 0.42,
  }));
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

function animateBg() {
  ctx.clearRect(0, 0, cv.width, cv.height);
  const g = ctx.createRadialGradient(mx, my, 10, mx, my, 460);
  g.addColorStop(0, "rgba(255, 90, 20, 0.14)");
  g.addColorStop(0.5, "rgba(255, 138, 0, 0.04)");
  g.addColorStop(1, "transparent");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, cv.width, cv.height);

  for (const p of embers) {
    p.y += p.vy;
    p.x += p.vx + Math.sin(p.y * 0.012) * 0.18;
    if (p.y < -8) { p.y = cv.height + 8; p.x = Math.random() * cv.width; }
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 115, 36, ${p.a})`;
    ctx.fill();
  }
  requestAnimationFrame(animateBg);
}
animateBg();

// --- 2. Multi-Screen SPA View Router (Zero Endless Scroll!) ---
function switchView(name) {
  const valid = ["home", "catalog", "calc", "reviews", "contacts"];
  const target = valid.includes(name) ? name : "home";
  document.querySelectorAll(".view").forEach((v) => v.classList.toggle("is-active", v.id === `view-${target}`));
  document.querySelectorAll(".view-tab").forEach((t) => t.classList.toggle("is-active", t.dataset.go === target));
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll("[data-go]").forEach((el) => {
  el.addEventListener("click", (e) => {
    e.preventDefault();
    switchView(el.dataset.go);
  });
});

// --- 3. Switchable 360° Turntable + Before/After Stage ---
const imgs = [...document.querySelectorAll(".stage-img")];
const angleBtns = [...document.querySelectorAll("#angleBtns .angle-btn")];
const stage3d = document.getElementById("stage3d");
const flameSweep = document.getElementById("flameSweep");
const hudDeg = document.getElementById("hudDeg");
const hudNeedle = document.getElementById("hudNeedle");
const hudLabel = document.getElementById("hudLabel");
const LABELS = ["СПЕРЕДИ", "ПРОФИЛЬ", "ОПТИКА", "САЛОН"];

let curProgress = 0;
let dragging = false, startX = 0;

function setAngle(raw) {
  curProgress = ((raw % 1) + 1) % 1;
  const deg = Math.round(curProgress * 360);
  const idx = Math.min(3, Math.floor(curProgress * 4));
  imgs.forEach((im, i) => im.classList.toggle("is-active", i === idx));
  angleBtns.forEach((b, i) => b.classList.toggle("is-active", i === idx));
  hudDeg.textContent = `${deg}°`;
  hudNeedle.style.transform = `rotate(${deg}deg)`;
  hudLabel.textContent = LABELS[idx];
  const phase = curProgress * 4 - idx;
  stage3d.style.transform = `rotateY(${((phase - 0.5) * 6).toFixed(2)}deg) scale(${(1.01 + Math.sin(phase * Math.PI) * 0.025).toFixed(3)})`;
  flameSweep.style.transform = `translateX(${(-45 + curProgress * 95).toFixed(1)}%)`;
}

const stage360 = document.getElementById("stage360");
stage360.addEventListener("pointerdown", (e) => {
  if (e.target.closest("button")) return;
  dragging = true; startX = e.clientX; stage360.setPointerCapture(e.pointerId);
});
stage360.addEventListener("pointermove", (e) => {
  if (!dragging) return;
  const dx = e.clientX - startX;
  startX = e.clientX;
  setAngle(curProgress + dx / 440);
});
stage360.addEventListener("pointerup", () => (dragging = false));

angleBtns.forEach((b) => {
  b.onclick = () => {
    setStageMode("360");
    setAngle(Number(b.dataset.i) / 4 + 0.04);
  };
});

const SPOTS = [
  { tag: "ЗОНЫ РИСКА · 65 000 ₽", title: "Бронеплёнка PPF", text: "Бампер, капот, крылья, фары, зеркала, полоса на крышу, пороги и под ручками." },
  { tag: "ПОЛИРОВКА + КЕРАМИКА · ОТ 9 900 ₽", title: "3 уровня полировки + 2–5 слоёв керамики", text: "Лёгкая 9 900 ₽, средняя 15 400 ₽, восстановительная 23 800 ₽. Немецкие пасты." },
  { tag: "СВЕТ И ОПТИКА · 15 000 ₽", title: "Замена линз и Bi-LED модули", text: "Полный разбор, чистка, установка Bi-LED, регулировка на стенде. Диагностика 0 ₽." },
  { tag: "ХИМЧИСТКА · ОТ 13 500 ₽", title: "Химчистка салона + озонирование", text: "Удаление пятен, запахов и шерсти животных. Уход за кожей и пластиком." },
];
document.querySelectorAll(".spot").forEach((s) => {
  s.onclick = () => {
    document.querySelectorAll(".spot").forEach((x) => x.classList.remove("is-open"));
    s.classList.add("is-open");
    const it = SPOTS[Number(s.dataset.s)];
    document.getElementById("spotCard").innerHTML = `<span class="mono">${it.tag}</span><strong>${it.title}</strong><p>${it.text}</p>`;
  };
});

// Switch between 360° and Before/After
const stageBA = document.getElementById("stageBA");
const stageTip = document.getElementById("stageTip");
function setStageMode(mode) {
  document.querySelectorAll("[data-stage-mode]").forEach((b) => b.classList.toggle("is-active", b.dataset.stageMode === mode));
  stage360.style.display = mode === "360" ? "block" : "none";
  stageBA.classList.toggle("is-shown", mode === "ba");
  stageTip.textContent = mode === "360" ? "Тяни авто мышкой или кликай ракурсы" : "Потяни оранжевую шторку влево / вправо";
}
document.querySelectorAll("[data-stage-mode]").forEach((b) => (b.onclick = () => setStageMode(b.dataset.stageMode)));

const baAfter = document.getElementById("baAfter");
const baLine = document.getElementById("baLine");
let baDrag = false;
function moveBA(x) {
  const r = stageBA.getBoundingClientRect();
  const pct = Math.max(5, Math.min(95, ((x - r.left) / r.width) * 100));
  baAfter.style.clipPath = `inset(0 0 0 ${pct}%)`;
  baLine.style.left = `${pct}%`;
}
stageBA.addEventListener("pointerdown", (e) => { baDrag = true; moveBA(e.clientX); stageBA.setPointerCapture(e.pointerId); });
stageBA.addEventListener("pointermove", (e) => { if (baDrag) moveBA(e.clientX); });
stageBA.addEventListener("pointerup", () => (baDrag = false));
setAngle(0);

// --- 4. ALL 31 REAL SERVICES (DARK MASTER-DETAIL CATALOG) ---
const SERVICES_31 = [
  { id: "wrap_full", cat: "wrap", catName: "Оклейка и броня", name: "Оклейка авто плёнкой (полная)", price: 160000, priceText: "от 160 000 ₽", full: "Полный комплекс защитной и виниловой оклейки автомобиля с гарантией: антигравийный полиуретан, цветной и матовый винил, атермальная плёнка и индивидуальный стайлинг.\n\nИтоговая цена зависит от типа плёнки, класса авто и сложности кузовных элементов." },
  { id: "wrap_risk", cat: "wrap", catName: "Оклейка и броня", name: "Оклейка зон риска автомобиля", price: 65000, priceText: "от 65 000 ₽", tiers: "Бампер · Капот · Крылья · Полоса на крышу · Зеркала · Фары · Пороги · Под ручками", full: "Комплексная защита бронеплёнкой самых уязвимых зон кузова от сколов и пескоструя на трассе. Включает мойку, обезжиривание, полировку при необходимости, раскрой и монтаж полиуретана с официальной гарантией." },
  { id: "wrap_wind", cat: "wrap", catName: "Оклейка и броня", name: "Бронирование лобового стекла", price: 25000, priceText: "от 25 000 ₽", full: "Защита лобового стекла от сколов, трещин, града и 99% УФ-излучения полиуретановой плёнкой или PET. Честно предупреждаем о сроке службы под дворниками (1–2 года) и даём памятку по уходу." },
  { id: "wrap_hood", cat: "wrap", catName: "Оклейка и броня", name: "Оклейка капота", price: 20000, priceText: "от 20 000 ₽", tiers: "Срок выполнения: 4–6 часов · можно подождать в клиентской зоне", full: "Защита капота самовосстанавливающейся полиуретановой плёнкой — царапины затягиваются от тепла. Выполнение за 4–6 часов." },
  { id: "wrap_bump", cat: "wrap", catName: "Оклейка и броня", name: "Оклейка бампера", price: 20000, priceText: "от 20 000 ₽", full: "Защита переднего или заднего бампера полиуретановой плёнкой с эффектом самозаживления и гарантией на работу." },
  { id: "wrap_hl", cat: "wrap", catName: "Оклейка и броня", name: "Оклейка фар авто (пара)", price: 5000, priceText: "5 000 ₽", tiers: "Комплекс «Полировка + оклейка»: от 3 500 ₽ за фару", full: "Бронирование 2 фар самовосстанавливающейся полиуретановой плёнкой от сколов и пескоструя." },
  { id: "wrap_mir", cat: "wrap", catName: "Оклейка и броня", name: "Оклейка зеркал", price: 4000, priceText: "от 4 000 ₽", full: "Защита корпусов боковых зеркал антигравийной плёнкой с гарантией." },
  { id: "wrap_fix", cat: "wrap", catName: "Оклейка и броня", name: "Коррекция плёнки", price: 2000, priceText: "от 2 000 ₽", full: "Исправление подрывов, краёв и пузырей на ранее оклеенных авто и мотоциклах." },

  { id: "det_auto", cat: "detail", catName: "Детейлинг комплекс", name: "Полный детейлинг авто", price: 34000, priceText: "от 34 000 ₽", tiers: "Базовый комплекс от 34 000 ₽ · Премиум-комплекс от 48 000 ₽", full: "Бережная мойка кузова, глубокая химчистка салона, полировка ЛКП и нанесение защитных покрытий (керамика, антидождь) в студии у м. ВДНХ." },
  { id: "det_sale", cat: "detail", catName: "Детейлинг комплекс", name: "Предпродажная подготовка", price: 15000, priceText: "от 15 000 ₽", full: "Экстерьер (мойка, диски, арки, полировка кузова и фар, чернение пластика) + интерьер (потолок, сиденья, пол, дверные карты, багажник, уход за кожей и озонирование от запахов). Пакеты от Базового до Премиум." },
  { id: "det_chim", cat: "detail", catName: "Химчистка", name: "Химчистка автомобиля", price: 15800, priceText: "от 13 500 ₽", tiers: "Купе 13 500 ₽ · Седан 15 800 ₽ · Кроссовер 18 900 ₽ · Фургон 25 000 ₽", full: "Полная глубокая очистка ткани, кожи, потолка, пола, пластика и багажника немецкой химией. Убираем запахи, пятна и шерсть животных." },
  { id: "det_pol", cat: "detail", catName: "Полировка", name: "Полировка автомобиля", price: 15400, priceText: "от 9 900 ₽", tiers: "Лёгкая 9 900 ₽ · Средняя 15 400 ₽ · Восстановительная 23 800 ₽", full: "Многоэтапная полировка кузова немецкими пастами: удаление «паутинки», голограмм и царапин до зеркального глянца." },
  { id: "det_cer", cat: "detail", catName: "Керамика", name: "Керамика автомобиля", price: 10000, priceText: "от 10 000 ₽", tiers: "2 слоя 10 000 ₽ · 3 слоя 13 000 ₽ · 5 слоёв 15 000 ₽ (со скидкой при полировке)", full: "Надёжная гидрофобная защита и глубокий зеркальный блеск кузова от реагентов и ультрафиолета." },
  { id: "det_fara", cat: "detail", catName: "Полировка", name: "Полировка фар", price: 4000, priceText: "от 4 000 ₽", full: "Мойка, маскировка, абразивная и финишная полировка мутных/пожелтевших фар. Рекомендуем сразу забронировать оптику плёнкой." },
  { id: "det_chr", cat: "detail", catName: "Полировка", name: "Полировка хрома на авто", price: 3500, priceText: "от 3 500 ₽", full: "4 этапа: глубокая химия от окислов и налёта, механическая полировка, финишная доводка и защита молдингов, решёток, ручек и выхлопа." },
  { id: "det_rain2", cat: "detail", catName: "Антидождь", name: "Антидождь передней полусферы", price: 3650, priceText: "3 650 ₽", full: "Гидрофоб на лобовое и передние боковые стёкла: капли скатываются с 50–60 км/ч, меньше бликов ночью, лёгкая очистка ото льда и мошек." },
  { id: "det_rain1", cat: "detail", catName: "Антидождь", name: "Антидождь на лобовое стекло", price: 2500, priceText: "2 500 ₽", full: "Очистка, обезжиривание, нанесение стойкого гидрофобного состава и располировка лобового стекла." },

  { id: "m_full", cat: "moto", catName: "Мото-детейлинг", name: "Комплексный детейлинг мото", price: 33000, priceText: "от 33 000 ₽", full: "Двухфазная бережная мойка, химчистка (мотор, колёса, пластик, сиденье, хром), полировка ЛКП и хрома + керамическая защита." },
  { id: "m_wrap", cat: "moto", catName: "Оклейка мото", name: "Оклейка мотоцикла плёнкой", price: 18000, priceText: "от 18 000 ₽", full: "Полная или частичная оклейка байка полиуретаном или винилом (глянец, мат, индивидуальная графика): бак, обтекатели, зеркала." },
  { id: "m_wash", cat: "moto", catName: "Мото-детейлинг", name: "Детейлинг-мойка мотоцикла", price: 15000, priceText: "от 15 000 ₽", full: "Ручная мойка без высокого давления на деликатных узлах (электрика, подшипники), чистка мотора/колёс/кофров, восстановление хрома и кондиционер кожи." },
  { id: "m_pol", cat: "moto", catName: "Мото-детейлинг", name: "Полировка мотоцикла", price: 10000, priceText: "от 10 000 ₽", tiers: "Полировка бака отдельно — от 4 000–5 000 ₽ · Комплекс мото — от 10 000 ₽", full: "Многоэтапная бережная полировка пластика, бака, хрома, алюминия, ветровых стёкол и визоров с защитным слоем." },
  { id: "m_tankw", cat: "moto", catName: "Оклейка мото", name: "Оклейка бака мотоцикла", price: 7000, priceText: "от 7 000 ₽", full: "Защита бака от молний куртки и коленей глянцевым или матовым полиуретаном." },
  { id: "m_hl", cat: "moto", catName: "Оклейка мото", name: "Оклейка фары мотоцикла", price: 5000, priceText: "5 000 ₽", full: "Бронирование фары мотоцикла самовосстанавливающейся полиуретановой плёнкой." },
  { id: "m_chr", cat: "moto", catName: "Мото-детейлинг", name: "Полировка хрома мотоцикла", price: 5000, priceText: "от 5 000 ₽", full: "Удаление битума, нагара и металлических вкраплений — убирает до 95% дефектов на хроме и выхлопе." },
  { id: "m_tankp", cat: "moto", catName: "Мото-детейлинг", name: "Полировка бака мотоцикла", price: 4000, priceText: "от 4 000 ₽", full: "Локальная восстановительная полировка бака мотоцикла с возможностью последующей керамики или плёнки." },
  { id: "m_wind", cat: "moto", catName: "Мото-детейлинг", name: "Полировка ветрового стекла мото", price: 3000, priceText: "от 3 000 ₽", full: "Восстановление прозрачности ветрового стекла байка (следы песка, камней и мошек)." },
  { id: "m_cer", cat: "moto", catName: "Мото-детейлинг", name: "Керамика на мотоцикл", price: 2800, priceText: "от 2 800 ₽", full: "Керамическая защита бака, обтекателей, рамы, пластика, оптики и колёсных дисков." },

  { id: "t_biled", cat: "tech", catName: "Оптика и свет", name: "Замена линз и Bi-LED в фарах", price: 15000, priceText: "от 15 000 ₽", tiers: "🔥 Акция Nissan Qashqai J10 под ключ — 15 000 ₽ · Диагностика света 0 ₽", full: "Полный разбор фар, удаление старого герметика, чистка, установка Bi-LED модулей, полировка, бронирование и регулировка на стенде. Бесплатная диагностика света прибором!" },
  { id: "t_retro", cat: "tech", catName: "Дооснащение", name: "Дооснащение автомобиля", price: 9900, priceText: "от 9 900 ₽", full: "Аккуратная штатная установка сигнализаций с автозапуском, парктроников, камер заднего вида, Android-магнитол, автозвука и доп. света." },
  { id: "t_diag", cat: "tech", catName: "Электрика", name: "Выездная диагностика и электрика", price: 7400, priceText: "от 7 400 ₽", tiers: "VAG (RCD 330) · Ford/Mazda · Peugeot/Citroen (Lexia 3) · StarLine · АКПП AL4/DP0", full: "Диагностика блоков и поиск КЗ, ремонт рулевых шлейфов и приборных панелей (в т.ч. Ford), прописка брелков StarLine, кодирование скрытых функций VAG / Ford / Mazda / Citroen (Lexia 3), замена соленоидов АКПП AL4 DP0." },
  { id: "t_glass", cat: "tech", catName: "Автостёкла", name: "Замена лобового стекла (работа)", price: 6000, priceText: "от 6 000 ₽", tiers: "Седан 6 000 ₽ · Кроссовер 7 000 ₽ · Минивэн 8 000 ₽ · Ремонт сколов от 2 000 ₽", full: "Аккуратная замена лобового стекла за 2 часа (стекло отдельно). Работаем с брендами Pilkington, AGC, Fuyao, Benson, Securit, Lemson, КМК." },
];

const fmtRub = (n) => new Intl.NumberFormat("ru-RU").format(n) + " ₽";
let curCat = "all";
let curQuery = "";
let selectedSvcId = "wrap_risk";
const customCart = new Map();

function renderMasterDetail() {
  const q = curQuery.trim().toLowerCase();
  const list = SERVICES_31.filter((s) => {
    const okCat = curCat === "all" || s.cat === curCat;
    const okQ = !q || `${s.name} ${s.full} ${s.tiers || ""}`.toLowerCase().includes(q);
    return okCat && okQ;
  });

  if (list.length && !list.some((s) => s.id === selectedSvcId)) {
    selectedSvcId = list[0].id;
  }

  const listEl = document.getElementById("svcList");
  if (!list.length) {
    listEl.innerHTML = `<div style="padding:24px;color:var(--muted);text-align:center">Ничего не найдено по запросу «${curQuery}».</div>`;
    return;
  }

  listEl.innerHTML = list
    .map((s) => {
      const sel = s.id === selectedSvcId ? "is-selected" : "";
      const added = customCart.has(s.id);
      return `
      <button type="button" class="svc-row ${sel}" data-pick="${s.id}">
        <span class="svc-row__left">
          <strong>${s.name}</strong>
          <span class="mono">${s.catName}</span>
        </span>
        <span class="svc-row__right">
          <span class="svc-row__price">${s.priceText}</span>
          ${added ? '<span class="svc-row__mark mono">✓ в смете</span>' : ""}
        </span>
      </button>`;
    })
    .join("");

  listEl.querySelectorAll("[data-pick]").forEach((b) => {
    b.onclick = () => {
      selectedSvcId = b.dataset.pick;
      renderMasterDetail();
    };
  });

  const active = SERVICES_31.find((s) => s.id === selectedSvcId) || list[0];
  document.getElementById("insCat").textContent = active.catName.toUpperCase();
  document.getElementById("insTitle").textContent = active.name;
  document.getElementById("insPrice").textContent = active.priceText;
  const tiersEl = document.getElementById("insTiers");
  if (active.tiers) {
    tiersEl.style.display = "block";
    tiersEl.textContent = active.tiers;
  } else {
    tiersEl.style.display = "none";
  }
  document.getElementById("insDesc").textContent = active.full;

  const addBtn = document.getElementById("insAddBtn");
  const isIn = customCart.has(active.id);
  addBtn.classList.toggle("btn--added", isIn);
  addBtn.textContent = isIn ? "✓ Добавлено в смету (убрать)" : "➕ Добавить в смету";
  addBtn.onclick = () => {
    if (customCart.has(active.id)) customCart.delete(active.id);
    else customCart.set(active.id, active);
    renderMasterDetail();
    recalc();
  };
}

document.querySelectorAll("#catPills .cat-pill").forEach((p) => {
  p.onclick = () => {
    document.querySelectorAll("#catPills .cat-pill").forEach((x) => x.classList.remove("is-active"));
    p.classList.add("is-active");
    curCat = p.dataset.cat;
    renderMasterDetail();
  };
});
document.getElementById("catSearch").addEventListener("input", (e) => {
  curQuery = e.target.value;
  renderMasterDetail();
});

document.querySelectorAll("[data-jump-svc]").forEach((el) => {
  el.onclick = () => {
    selectedSvcId = el.dataset.jumpSvc;
    curCat = "all";
    curQuery = "";
    document.getElementById("catSearch").value = "";
    document.querySelectorAll("#catPills .cat-pill").forEach((x) => x.classList.toggle("is-active", x.dataset.cat === "all"));
    renderMasterDetail();
    switchView("catalog");
  };
});

// --- 5. Class-Aware Calculator ---
let veh = "auto";
let carClass = "sedan";
const CLASS_NAMES = { coupe: "Купе/Хэтчбек", sedan: "Седан", suv: "Кроссовер", van: "Фургон" };
const CHIM_PRICE = { coupe: 13500, sedan: 15800, suv: 18900, van: 25000 };
const GLASS_PRICE = { coupe: 6000, sedan: 6000, suv: 7000, van: 8000 };
const checkedCalc = new Set(["pol_mid", "cer_2"]);

function getCalcOptions() {
  if (veh === "moto") {
    return [
      { id: "m_pol", name: "Полировка мотоцикла", sub: "10 000 ₽ · пластик, бак, хром", price: 10000 },
      { id: "m_cer", name: "Керамика на мотоцикл", sub: "2 800 ₽ · гидрофобная защита", price: 2800 },
      { id: "m_tank", name: "Оклейка бака плёнкой", sub: "7 000 ₽ · полиуретан / винил", price: 7000 },
      { id: "m_wash", name: "Детейлинг-мойка мото", sub: "15 000 ₽ · без АВД на электрику", price: 15000 },
      { id: "m_wrap", name: "Оклейка мотоцикла", sub: "18 000 ₽ · полная / частичная", price: 18000 },
      { id: "m_full", name: "Детейлинг мото (комплекс)", sub: "33 000 ₽ · всё под ключ", price: 33000 },
    ];
  }
  return [
    { id: "pol_mid", name: "Полировка (средняя)", sub: "15 400 ₽ · немецкие пасты", price: 15400 },
    { id: "pol_full", name: "Полировка восстановительная", sub: "23 800 ₽ · глубокий глянец", price: 23800 },
    { id: "cer_2", name: "Керамика (2 слоя)", sub: "10 000 ₽ · спеццена с полировкой", price: 10000 },
    { id: "cer_3", name: "Керамика (3 слоя)", sub: "13 000 ₽ · усиленная защита", price: 13000 },
    { id: "risk", name: "Оклейка зон риска PPF", sub: "65 000 ₽ · капот, бампер, крылья, фары", price: 65000 },
    { id: "chim", name: `Химчистка (${CLASS_NAMES[carClass]})`, sub: `${fmtRub(CHIM_PRICE[carClass])} · полная + озон`, price: CHIM_PRICE[carClass] },
    { id: "biled", name: "Замена линз / Bi-LED", sub: "15 000 ₽ · диагностика света 0 ₽", price: 15000 },
    { id: "glass", name: `Замена лобового (${CLASS_NAMES[carClass]})`, sub: `${fmtRub(GLASS_PRICE[carClass])} · за 2 часа`, price: GLASS_PRICE[carClass] },
  ];
}

function renderCalcTiles() {
  document.getElementById("classGroup").style.display = veh === "auto" ? "inline-flex" : "none";
  const box = document.getElementById("calcTiles");
  box.innerHTML = getCalcOptions()
    .map(
      (o) => `
      <label class="tile">
        <input type="checkbox" value="${o.id}" ${checkedCalc.has(o.id) ? "checked" : ""} />
        <span><strong>${o.name}</strong><small>${o.sub}</small></span>
      </label>`
    )
    .join("");
  box.querySelectorAll("input").forEach((inp) => {
    inp.onchange = () => {
      if (inp.checked) checkedCalc.add(inp.value);
      else checkedCalc.delete(inp.value);
      recalc();
    };
  });
  recalc();
}

function buildEstimate() {
  const opts = getCalcOptions().filter((o) => checkedCalc.has(o.id));
  const extra = [...customCart.values()];
  const total = opts.reduce((s, o) => s + o.price, 0) + extra.reduce((s, o) => s + o.price, 0);
  const model = document.getElementById("fModel").value.trim();
  const phone = document.getElementById("fPhone").value.trim();
  const lines = [
    `Здравствуйте! Расчёт с сайта 3С Детейлинг (${veh === "auto" ? "Авто · " + CLASS_NAMES[carClass] : "Мотоцикл"}):`,
    ...opts.map((o) => `• ${o.name} — ${fmtRub(o.price)}`),
    ...extra.map((o) => `• ${o.name} — ${o.priceText}`),
    `Ориентировочно итого: ${fmtRub(total)}`,
  ];
  if (model) lines.push(`Техника: ${model}`);
  if (phone) lines.push(`Контакт: ${phone}`);
  return { total, opts, extra, text: lines.join("\n") };
}

function recalc() {
  const { total, opts, extra, text } = buildEstimate();
  document.getElementById("sumTotal").textContent = fmtRub(total);
  document.getElementById("calcBadge").textContent = String(opts.length + extra.length);
  const ul = document.getElementById("sumList");
  const rows = [
    ...opts.map((o) => `<li><span>${o.name}</span><span>${fmtRub(o.price)}</span></li>`),
    ...extra.map((o) => `<li><span>+ ${o.name}</span><span>${o.priceText}<button type="button" class="rm-chip" data-rm="${o.id}">✕</button></span></li>`),
  ];
  ul.innerHTML = rows.length ? rows.join("") : `<li><span>Выберите услуги слева или в каталоге</span><span>0 ₽</span></li>`;
  ul.querySelectorAll("[data-rm]").forEach((b) => {
    b.onclick = () => { customCart.delete(b.dataset.rm); renderMasterDetail(); recalc(); };
  });
  document.getElementById("tgSendBtn").href = `https://t.me/detailing_3c?text=${encodeURIComponent(text)}`;
}

document.querySelectorAll("#vehGroup button").forEach((b) => {
  b.onclick = () => {
    document.querySelectorAll("#vehGroup button").forEach((x) => x.classList.remove("is-active"));
    b.classList.add("is-active");
    veh = b.dataset.v;
    checkedCalc.clear();
    if (veh === "auto") { checkedCalc.add("pol_mid"); checkedCalc.add("cer_2"); }
    else { checkedCalc.add("m_pol"); checkedCalc.add("m_cer"); }
    renderCalcTiles();
  };
});
document.querySelectorAll("#classGroup button").forEach((b) => {
  b.onclick = () => {
    document.querySelectorAll("#classGroup button").forEach((x) => x.classList.remove("is-active"));
    b.classList.add("is-active");
    carClass = b.dataset.c;
    renderCalcTiles();
  };
});
["fModel", "fPhone"].forEach((id) => document.getElementById(id).addEventListener("input", recalc));
document.getElementById("copySumBtn").onclick = async (e) => {
  const btn = e.currentTarget;
  try {
    await navigator.clipboard.writeText(buildEstimate().text);
    btn.textContent = "Смета скопирована ✓";
    setTimeout(() => (btn.textContent = "Скопировать смету"), 2000);
  } catch {}
};

renderMasterDetail();
renderCalcTiles();
