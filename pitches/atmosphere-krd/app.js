/* ==================== АТМОСФЕРА DETAILING · КРАСНОДАР ==================== */

const HOTSPOTS = [
  {
    tag: 'ЗОНА 01 · КУЗОВ И ОПТИКА',
    price: 'от 800 ₽',
    title: 'Двухфазная мойка кузова + бронеплёнка PPF',
    desc: 'Бережная бесконтактная и ручная фаза с продувкой ручек и зеркал. По запросу бронируем зоны риска полиуретаном и тонируем стёкла.',
  },
  {
    tag: 'ЗОНА 02 · ДИСКИ И РЕЗИНА',
    price: 'в 3-фазной от 1 500 ₽',
    title: 'Очистка дисков + премиальное чернение',
    desc: 'Удаляем тормозную пыль и дорожный налёт безопасным составом, наносим глубокое стойкое чернение резины.',
  },
  {
    tag: 'ЗОНА 03 · САЛОН, КОЖА И АРОМА',
    price: 'от 500 ₽',
    title: 'Уборка салона, полироль пластика и лосьон кожи',
    desc: 'Сухая и влажная уборка (500 ₽), восстановление пластика (300 ₽), питательный лосьон для кожи от трещин (600 ₽) и аромат на выбор.',
  },
  {
    tag: 'ЗОНА 04 · ТРЕТЬЯ ФАЗА ЗАЩИТЫ',
    price: '300 – 1 200 ₽',
    title: 'Воск, Полимер, Кварц и Твёрдый воск (до 6 мес.)',
    desc: 'Мощный гидрофобный капельный эффект: грязь и дождь Краснодара скатываются сами, а кузов горит глубоким глянцем.',
  },
];

const PHASES = [
  {
    badge: 'ФАЗА 0 · ДОРОЖНАЯ ГРЯЗЬ И НАЛЁТ',
    hint: 'Кузов в дорожной пыли и статике — нажмите «1. Активная пена», чтобы начать мойку',
    glossText: '18% · ТРЕБУЕТСЯ 2-ФАЗНАЯ МОЙКА',
    glossPct: 18,
    filter: 'saturate(0.62) brightness(0.76) contrast(0.92) sepia(0.18)',
  },
  {
    badge: 'ФАЗА 1 · БЕСКОНТАКТНАЯ АКТИВНАЯ ПЕНА',
    hint: 'Плотная пена размягчает песок и дорожную плёнку без касания губкой',
    glossText: '56% · СНЯТИЕ СТАТИЧЕСКОЙ ГРЯЗИ',
    glossPct: 56,
    filter: 'saturate(0.86) brightness(0.95) contrast(0.98)',
  },
  {
    badge: 'ФАЗА 2 · РУЧНАЯ МОЙКА + ОЧИСТКА ДИСКОВ',
    hint: 'Крупнопористая губка, проработка дисков, стыков и продувка замков воздухом',
    glossText: '85% · ЧИСТЫЙ ЛАК БЕЗ РАЗВОДОВ',
    glossPct: 85,
    filter: 'saturate(1.08) brightness(1.02) contrast(1.06)',
  },
  {
    badge: 'ФАЗА 3 · ГИДРОФОБНЫЙ КВАРЦ / ТВЁРДЫЙ ВОСК',
    hint: 'Двигайте или кликайте по Porsche — капли мгновенно собираются в шарики и скатываются!',
    glossText: '98% · КАПЕЛЬНЫЙ ГИДРОФОБ',
    glossPct: 98,
    filter: 'saturate(1.22) brightness(1.08) contrast(1.14) drop-shadow(0 26px 32px rgba(229,26,46,0.28))',
  },
];

const COATS = {
  wax: { name: 'Воск (до 3 моек)', calcId: 'wax', repel: 1.0, badge: 'ФАЗА 3 · ВОСК (СТОЙКОСТЬ ДО 3 МОЕК)' },
  polymer: { name: 'Полимер (до 7 моек)', calcId: 'polymer', repel: 1.35, badge: 'ФАЗА 3 · ПОЛИМЕР (БЛЕСК ДО 7 МОЕК)' },
  quartz: { name: 'Кварц (капельный эффект)', calcId: 'quartz', repel: 1.75, badge: 'ФАЗА 3 · КВАРЦ (КАПЕЛЬНЫЙ ГИДРОФОБ)' },
  hardwax: { name: 'Твёрдый воск (до 6 мес.)', calcId: 'hardwax', repel: 2.1, badge: 'ФАЗА 3 · ТВЁРДЫЙ ВОСК (ЗАЩИТА ДО 6 МЕС.)' },
};

// Exact 4-class real pricelist from Atmosphere Detailing's price1.png, price2.png, price3.png!
const CLASS_NAMES = ['1 класс · Седан', '2 класс · Кроссовер', '3 класс · Внедорожник', '4 класс · Большой SUV'];

const PRICE_LIST = [
  { id: 'std_wash', cat: 'wash', catLbl: 'КОМПЛЕКС', name: 'Стандартная мойка', desc: '2 фазы + чернение + коврики + стёкла + уборка салона', prices: [1200, 1300, 1500, 1500], group: 'complex' },
  { id: '3phase_wash', cat: 'wash', catLbl: 'КОМПЛЕКС · ХИТ', name: 'Трёхфазная мойка', desc: '2 фазы + воск + очистка дисков + премиум-чернение + коврики + стёкла + салон', prices: [1500, 1600, 1800, 1800], group: 'complex' },
  { id: 'detail_wash', cat: 'wash', catLbl: 'КОМПЛЕКС · VIP', name: 'Детейлинг-мойка', desc: '2 фазы + воск + диски + премиум-чернение + арома + салон + полироль пластика', prices: [2100, 2200, 2500, 2500], group: 'complex' },
  { id: 'body_wash', cat: 'wash', catLbl: 'МОЙКА', name: 'Мойка кузова (2 фазы)', desc: '2 фазы + очистка дисков + чернение + коврики + стёкла', prices: [800, 900, 1000, 1000] },
  { id: 'salon_clean', cat: 'wash', catLbl: 'МОЙКА', name: 'Уборка салона', desc: 'Сухая и влажная уборка салона и пластика', prices: [500, 500, 600, 600] },
  { id: 'engine_wash', cat: 'wash', catLbl: 'МОЙКА', name: 'Мойка двигателя', desc: 'Деликатное удаление грязи и масла для эффективной работы ДВС', prices: [2500, 2500, 2500, 2500] },
  { id: 'wax', cat: 'phase3', catLbl: 'ТРЕТЬЯ ФАЗА', name: 'Воск (до 3 моек)', desc: 'Придаёт кузову лёгкий блеск и гидрофобный эффект', prices: [300, 300, 400, 400] },
  { id: 'polymer', cat: 'phase3', catLbl: 'ТРЕТЬЯ ФАЗА', name: 'Полимер (до 7 моек)', desc: 'Насыщенный блеск и усиленный гидрофоб', prices: [500, 500, 600, 600] },
  { id: 'quartz', cat: 'phase3', catLbl: 'ТРЕТЬЯ ФАЗА', name: 'Кварц (до 7 моек)', desc: 'Выраженный гидрофобный капельный эффект', prices: [600, 600, 700, 700] },
  { id: 'hardwax', cat: 'phase3', catLbl: 'ТРЕТЬЯ ФАЗА', name: 'Твёрдый воск (до 6 мес.)', desc: 'Глубокий зеркальный блеск и защита лака на полгода', prices: [1200, 1300, 1500, 1500] },
  { id: 'plastic_pol', cat: 'extra', catLbl: 'ДОП. УХОД', name: 'Полироль пластика', desc: 'Восстанавливает глубокий цвет и ухоженный вид пластика', prices: [300, 300, 400, 400] },
  { id: 'leather_lot', cat: 'extra', catLbl: 'ДОП. УХОД', name: 'Лосьон для кожи', desc: 'Питает кожу салона, предотвращает пересыхание и трещины', prices: [600, 600, 700, 700] },
  { id: 'ppf_tint', cat: 'extra', catLbl: 'ОКЛЕЙКА', name: 'Бронеплёнка PPF / Тонировка', desc: 'Оценка под модель авто — укажите марку ниже для точного расчёта', prices: [8000, 9000, 10000, 11000] },
];

/* ==================== STATE ==================== */
let curScreen = 0;
let shiftBusy = false;
let washPhase = 3;
let activeCoat = 'quartz';
let classIdx = 0;
let catFilter = 'all';
const selectedIds = new Set(['detail_wash', 'quartz']);

const fmt = (n) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' ₽';

/* ==================== 1. NAVIGATION + RACING SHIFT WIPE ==================== */
function goToScreen(next) {
  const idx = Math.max(0, Math.min(4, Number(next)));
  if (idx === curScreen || shiftBusy) return;
  shiftBusy = true;

  const wipe = document.getElementById('shiftWipe');
  const screens = document.querySelectorAll('.screen');
  const tabs = document.querySelectorAll('.shift-tab');

  if (wipe) wipe.classList.add('is-shifting');

  setTimeout(() => {
    screens.forEach((s, i) => s.classList.toggle('is-active', i === idx));
    tabs.forEach((t, i) => t.classList.toggle('is-active', i === idx));
    curScreen = idx;

    if (idx === 1 && window.__resizeWashBay) {
      requestAnimationFrame(() => window.__resizeWashBay());
    }
  }, 130);

  setTimeout(() => {
    if (wipe) wipe.classList.remove('is-shifting');
    shiftBusy = false;
  }, 370);
}

function initNav() {
  document.querySelectorAll('[data-go]').forEach((el) => {
    el.addEventListener('click', () => goToScreen(el.dataset.go));
  });

  window.addEventListener('keydown', (e) => {
    if (document.activeElement && document.activeElement.tagName === 'INPUT') return;
    if (e.key === 'ArrowRight' || e.key === 'PageDown') goToScreen(curScreen + 1);
    if (e.key === 'ArrowLeft' || e.key === 'PageUp') goToScreen(curScreen - 1);
  });
}

/* ==================== 2. HERO PORSCHE HOTSPOTS & 3D TILT ==================== */
function initHeroPedestal() {
  const pedestal = document.getElementById('heroPedestal');
  const carImg = document.getElementById('macanHeroImg');

  if (pedestal && carImg) {
    pedestal.addEventListener('pointermove', (e) => {
      const r = pedestal.getBoundingClientRect();
      const nx = (e.clientX - r.left) / Math.max(1, r.width) - 0.5;
      const ny = (e.clientY - r.top) / Math.max(1, r.height) - 0.5;
      carImg.style.transform = `translateY(-48px) translate(${nx * -14}px, ${ny * -8}px) scale(1.015)`;
    });
    pedestal.addEventListener('pointerleave', () => {
      carImg.style.transform = 'translateY(-48px)';
    });
  }

  function setHotspot(i) {
    const h = HOTSPOTS[i];
    if (!h) return;
    document.querySelectorAll('.hotspot').forEach((b, idx) => b.classList.toggle('is-active', idx === i));
    const setT = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    setT('hsTag', h.tag);
    setT('hsPrice', h.price);
    setT('hsTitle', h.title);
    setT('hsDesc', h.desc);
  }

  document.querySelectorAll('.hotspot').forEach((btn) => {
    const idx = Number(btn.dataset.hs);
    btn.addEventListener('click', () => setHotspot(idx));
    btn.addEventListener('mouseenter', () => setHotspot(idx));
  });

  setHotspot(0);
}

/* ==================== 3. LIVE 3-PHASE WASH & HYDROPHOBIC PHYSICS CANVAS ==================== */
function initWashSimulator() {
  const frame = document.getElementById('washBayFrame');
  const canvas = document.getElementById('washCanvas');
  const carImg = document.getElementById('washCarImg');
  if (!frame || !canvas) return;
  const ctx = canvas.getContext('2d');

  let W = 800, H = 450, dpr = 1;
  let mudSpots = [];
  let foamBubbles = [];
  let waterDrops = [];

  function resize() {
    const r = frame.getBoundingClientRect();
    if (r.width < 10 || r.height < 10) return;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = r.width;
    H = r.height;
    canvas.width = Math.floor(W * dpr);
    canvas.height = Math.floor(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    seedParticles();
  }
  window.__resizeWashBay = resize;
  window.addEventListener('resize', resize);

  function seedParticles() {
    // Helper: points strictly hugging the Porsche Macan GTS body contour
    function randomOnCar(minY, maxY) {
      const nx = 0.21 + Math.random() * 0.56; // 0.21..0.77
      // Roof arc is higher in the middle (0.45..0.65), lower at front nose (0.21..0.35)
      const hoodDrop = nx < 0.36 ? (0.36 - nx) * 0.45 : 0;
      const tailDrop = nx > 0.68 ? (nx - 0.68) * 0.35 : 0;
      const topBound = minY + hoodDrop + tailDrop;
      const ny = topBound + Math.random() * Math.max(0.06, maxY - topBound);
      return { x: W * nx, y: H * ny };
    }

    mudSpots = Array.from({ length: 65 }, () => {
      const pt = randomOnCar(0.50, 0.65);
      return { x: pt.x, y: pt.y, r: 4 + Math.random() * 11, a: 0.28 + Math.random() * 0.36 };
    });

    // Dense creamy snow-foam clinging closely to the car bodywork
    foamBubbles = Array.from({ length: 170 }, () => {
      const pt = randomOnCar(0.36, 0.63);
      return {
        x: pt.x,
        y: pt.y,
        r: 3.5 + Math.random() * 9.5,
        vy: 0.18 + Math.random() * 0.45,
        a: 0.48 + Math.random() * 0.42,
      };
    });

    spawnWaterBurst(W * 0.5, H * 0.48, 52);
  }

  function spawnWaterBurst(cx, cy, count) {
    const coat = COATS[activeCoat] || COATS.quartz;
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spread = Math.random() * 110;
      waterDrops.push({
        x: Math.max(W * 0.22, Math.min(W * 0.77, cx + Math.cos(ang) * spread)),
        y: Math.max(H * 0.36, Math.min(H * 0.63, cy + Math.sin(ang) * spread * 0.48)),
        vx: (Math.random() - 0.5) * 0.9 * coat.repel,
        vy: (0.7 + Math.random() * 1.5) * coat.repel,
        r: 2 + Math.random() * 3.2,
        life: 1.0,
      });
    }
    if (waterDrops.length > 220) waterDrops.splice(0, waterDrops.length - 220);
  }

  function applyPhase(pIdx) {
    washPhase = Number(pIdx);
    const meta = PHASES[washPhase];
    if (!meta) return;

    document.querySelectorAll('.phase-btn').forEach((b) => {
      b.classList.toggle('is-active', Number(b.dataset.phase) === washPhase);
    });

    if (carImg) carImg.style.filter = meta.filter;
    const badge = document.getElementById('phaseStatusBadge');
    const hint = document.getElementById('phaseHintText');
    const score = document.getElementById('glossScore');
    const bar = document.getElementById('glossBar');

    if (badge) {
      badge.textContent = washPhase === 3 ? (COATS[activeCoat] || COATS.quartz).badge : meta.badge;
    }
    if (hint) hint.textContent = meta.hint;
    if (score) score.textContent = meta.glossText;
    if (bar) bar.style.width = `${meta.glossPct}%`;

    if (washPhase === 3 && W > 20) spawnWaterBurst(W * 0.5, H * 0.42, 55);
  }

  frame.addEventListener('pointermove', (e) => {
    if (washPhase !== 3 && washPhase !== 2) return;
    const r = frame.getBoundingClientRect();
    spawnWaterBurst(e.clientX - r.left, e.clientY - r.top, 4);
  });

  frame.addEventListener('pointerdown', (e) => {
    const r = frame.getBoundingClientRect();
    if (washPhase === 0) applyPhase(1);
    else if (washPhase === 1) applyPhase(2);
    else spawnWaterBurst(e.clientX - r.left, e.clientY - r.top, 26);
  });

  function draw() {
    if (W > 20 && H > 20 && curScreen === 1) {
      ctx.clearRect(0, 0, W, H);

      if (washPhase === 0) {
        // Grime / mud splatters along lower car panels
        for (const m of mudSpots) {
          const g = ctx.createRadialGradient(m.x, m.y, 1, m.x, m.y, m.r);
          g.addColorStop(0, `rgba(74, 58, 44, ${m.a})`);
          g.addColorStop(1, 'transparent');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (washPhase === 1) {
        // Creamy sliding snow-foam bubbles
        for (const b of foamBubbles) {
          b.y += b.vy;
          if (b.y > H * 0.65) {
            const nx = 0.21 + Math.random() * 0.56;
            const drop = nx < 0.36 ? (0.36 - nx) * 0.45 : nx > 0.68 ? (nx - 0.68) * 0.35 : 0;
            b.y = H * (0.36 + drop);
            b.x = W * nx;
          }
          const g = ctx.createRadialGradient(b.x - b.r * 0.3, b.y - b.r * 0.3, 1, b.x, b.y, b.r);
          g.addColorStop(0, `rgba(255, 255, 255, ${b.a})`);
          g.addColorStop(0.7, `rgba(230, 236, 245, ${b.a * 0.7})`);
          g.addColorStop(1, 'transparent');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (washPhase === 2 || washPhase === 3) {
        // Hydrophobic beads rolling cleanly down the gleaming Porsche!
        const coat = COATS[activeCoat] || COATS.quartz;
        if (washPhase === 3 && waterDrops.length < 36 && Math.random() < 0.22) {
          spawnWaterBurst(W * (0.26 + Math.random() * 0.48), H * (0.3 + Math.random() * 0.16), 3);
        }

        for (let i = waterDrops.length - 1; i >= 0; i--) {
          const d = waterDrops[i];
          d.x += d.vx;
          d.y += d.vy;
          d.vy += washPhase === 3 ? 0.085 * coat.repel : 0.03;
          d.life -= 0.014;

          if (d.life <= 0 || d.y > H * 0.78) {
            waterDrops.splice(i, 1);
            continue;
          }

          ctx.save();
          // Crisp glassy spherical bead with specular highlight
          const g = ctx.createRadialGradient(d.x - d.r * 0.32, d.y - d.r * 0.32, 0.5, d.x, d.y, d.r);
          g.addColorStop(0, `rgba(255, 255, 255, ${d.life})`);
          g.addColorStop(0.55, `rgba(195, 232, 255, ${d.life * 0.55})`);
          g.addColorStop(1, `rgba(229, 26, 46, ${d.life * 0.15})`);
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = `rgba(255, 255, 255, ${d.life * 0.65})`;
          ctx.lineWidth = 0.7;
          ctx.stroke();
          ctx.restore();
        }
      }
    }
    requestAnimationFrame(draw);
  }
  draw();

  document.querySelectorAll('.phase-btn').forEach((btn) => {
    btn.addEventListener('click', () => applyPhase(btn.dataset.phase));
  });

  document.querySelectorAll('.coat-card').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCoat = btn.dataset.coat;
      document.querySelectorAll('.coat-card').forEach((b) => b.classList.toggle('is-active', b === btn));
      applyPhase(3);
      if (W > 20) spawnWaterBurst(W * 0.5, H * 0.42, 48);
    });
  });

  const btnSpray = document.getElementById('btnSprayWater');
  if (btnSpray) {
    btnSpray.addEventListener('click', () => {
      if (washPhase < 2) applyPhase(3);
      spawnWaterBurst(W * 0.5, H * 0.4, 64);
    });
  }

  const btnToCalc = document.getElementById('btnWashToCalc');
  if (btnToCalc) {
    btnToCalc.addEventListener('click', () => {
      selectedIds.clear();
      selectedIds.add('detail_wash');
      const coat = COATS[activeCoat];
      if (coat) selectedIds.add(coat.calcId);
      renderPriceCalc();
      goToScreen(3);
    });
  }

  applyPhase(3);
}

/* ==================== 4. EXACT 4-CLASS PRICELIST CALCULATOR ==================== */
function renderPriceCalc() {
  const grid = document.getElementById('priceCardsGrid');
  const listEl = document.getElementById('ticketItems');
  const clsBadge = document.getElementById('ticketClassBadge');
  const countEl = document.getElementById('ticketCount');
  const totalEl = document.getElementById('ticketTotal');
  const preEl = document.getElementById('atmoMsgPreview');
  const tgLink = document.getElementById('atmoTgLink');
  const waLink = document.getElementById('atmoWaLink');
  const carIn = document.getElementById('atmoCarInput');

  const isFromClass = classIdx === 3;

  if (grid) {
    const visible = catFilter === 'all' ? PRICE_LIST : PRICE_LIST.filter((p) => p.cat === catFilter);
    grid.innerHTML = visible.map((item) => {
      const sel = selectedIds.has(item.id);
      const pr = item.prices[classIdx];
      const prefix = isFromClass || item.id === 'ppf_tint' ? 'от ' : '';
      return `
        <button class="p-card ${sel ? 'is-sel' : ''}" data-pid="${item.id}">
          <div>
            <div class="pc-top"><span class="pc-cat">${item.catLbl}</span><span class="pc-chk">✓</span></div>
            <div class="pc-name">${item.name}</div>
            <div class="pc-desc">${item.desc}</div>
          </div>
          <div class="pc-price">${prefix}${fmt(pr)}</div>
        </button>
      `;
    }).join('');

    grid.querySelectorAll('[data-pid]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.pid;
        const item = PRICE_LIST.find((x) => x.id === id);
        if (selectedIds.has(id)) {
          selectedIds.delete(id);
        } else {
          if (item && item.group === 'complex') {
            PRICE_LIST.filter((x) => x.group === 'complex').forEach((x) => selectedIds.delete(x.id));
          }
          selectedIds.add(id);
        }
        renderPriceCalc();
      });
    });
  }

  const picked = PRICE_LIST.filter((p) => selectedIds.has(p.id));
  let total = 0;

  if (listEl) {
    if (!picked.length) {
      listEl.innerHTML = `<div class="ti-row"><span>Выберите услуги слева</span><strong>0 ₽</strong></div>`;
    } else {
      listEl.innerHTML = picked.map((p) => {
        const pr = p.prices[classIdx];
        total += pr;
        return `<div class="ti-row"><span>${p.name}</span><strong>${isFromClass ? 'от ' : ''}${fmt(pr)}</strong></div>`;
      }).join('');
    }
  }

  if (clsBadge) clsBadge.textContent = CLASS_NAMES[classIdx];
  if (countEl) countEl.textContent = String(picked.length);
  if (totalEl) totalEl.textContent = `${isFromClass ? 'от ' : ''}${fmt(total)}`;

  const carTxt = carIn && carIn.value.trim() ? carIn.value.trim() : 'не указано';
  const lines = picked.map((p) => `• ${p.name}`).join('\n') || '• Консультация по мойке / детейлингу';
  const msg =
    `Здравствуйте! Хочу записаться в «Атмосфера Detailing» (Красных Партизан, 1К):\n` +
    `Авто / время: ${carTxt} (${CLASS_NAMES[classIdx]})\n` +
    `${lines}\n` +
    `По прайсу: ${isFromClass ? 'от ' : ''}${fmt(total)}. Есть свободный бокс?`;

  if (preEl) preEl.textContent = msg;
  const enc = encodeURIComponent(msg);
  if (tgLink) tgLink.href = `https://t.me/AtmosphereDetailing?text=${enc}`;
  if (waLink) waLink.href = `https://wa.me/79892112488?text=${enc}`;
}

function initPriceControls() {
  document.querySelectorAll('[data-cls-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      classIdx = Number(btn.dataset.clsIdx) || 0;
      document.querySelectorAll('[data-cls-idx]').forEach((b) => b.classList.toggle('is-active', b === btn));
      renderPriceCalc();
    });
  });

  document.querySelectorAll('[data-cf]').forEach((btn) => {
    btn.addEventListener('click', () => {
      catFilter = btn.dataset.cf;
      document.querySelectorAll('[data-cf]').forEach((b) => b.classList.toggle('is-active', b === btn));
      renderPriceCalc();
    });
  });

  const inp = document.getElementById('atmoCarInput');
  if (inp) inp.addEventListener('input', renderPriceCalc);

  renderPriceCalc();
}

/* ==================== BOOT ==================== */
document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initHeroPedestal();
  initWashSimulator();
  initPriceControls();
});
