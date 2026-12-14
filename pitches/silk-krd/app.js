/* ==================== ШЁЛК · КРАСНОДАР (ЗАПАДНЫЙ ОБХОД, 45сБ) ==================== */

const HERO_DIRS = {
  women: {
    img: 'assets/hero-laser-legs.jpg',
    badge: 'АКЦИЯ НОВИЧКАМ · ЗНАКОМСТВО С МАСТЕРОМ −50%',
    label: 'НАПРАВЛЕНИЕ 01 · ЖЕНСКАЯ ЛАЗЕРНАЯ ЭПИЛЯЦИЯ',
    price: 'от 700 ₽',
    title: 'Нежная гладкая кожа без вросших волос и боли',
    desc: 'Подмышки 700 ₽ · Комплекс «Подмышки + Тотальное бикини» 3 000 ₽. На первое посещение действует спеццена −50%.',
  },
  men: {
    img: 'assets/laser-men.jpg',
    badge: 'МУЖСКОЙ ЛАЗЕР · БЕЗ РАЗДРАЖЕНИЯ ПОСЛЕ БРИТЬЯ −30%',
    label: 'НАПРАВЛЕНИЕ 02 · МУЖСКАЯ ЛАЗЕРНАЯ ЭПИЛЯЦИЯ',
    price: 'от 1 000 ₽',
    title: 'Чистая кожа шеи, спины и груди без вросших волос',
    desc: 'Убираем раздражение после бритья, уменьшаем потливость, создаём чёткий контур бороды. Скидка новичкам −30%.',
  },
  sphere: {
    img: 'assets/sphere-handpiece.png',
    badge: 'СФЕРА-МАССАЖ (ЭНДОСФЕРА / RSL) · −30% ПЕРВЫЙ СЕАНС',
    label: 'НАПРАВЛЕНИЕ 03 · ЛИМФОДРЕНАЖНЫЙ СФЕРА-МАССАЖ',
    price: 'от 1 000 ₽',
    title: 'Подтянутый силуэт и до −2 кг уже после 1 процедуры',
    desc: 'Вибро-компрессионный массаж золотыми сферами: снимает отёки, разглаживает целлюлит, укрепляет тонус кожи и мышц.',
  },
};

/* Interactive Body Silhouette Zones (Women & Men) */
const BODY_ZONES = {
  women: [
    { id: 'w_face', name: 'Лицо полностью', price: 2900, mins: 20, x: 50, y: 12, calcId: 'w_face' },
    { id: 'w_pits', name: 'Подмышки', price: 700, mins: 10, x: 35, y: 31, calcId: 'w_pits' },
    { id: 'w_arms', name: 'Руки полностью', price: 1600, mins: 20, x: 76, y: 40, calcId: 'w_arms' },
    { id: 'w_bikini', name: 'Тотальное бикини', price: 2300, mins: 20, x: 50, y: 55, calcId: 'w_bikini' },
    { id: 'w_thighs', name: 'Бёдра', price: 1600, mins: 20, x: 35, y: 69, calcId: 'w_legs_shins' },
    { id: 'w_legs', name: 'Ноги полностью', price: 2700, mins: 30, x: 64, y: 83, calcId: 'w_legs_full' },
  ],
  men: [
    { id: 'm_beard', name: 'Контур бороды и шея', price: 1200, mins: 15, x: 50, y: 16, calcId: 'm_beard' },
    { id: 'm_pits', name: 'Подмышки', price: 1000, mins: 10, x: 31, y: 31, calcId: 'm_pits' },
    { id: 'm_chest', name: 'Грудь', price: 1900, mins: 20, x: 53, y: 36, calcId: 'm_chest' },
    { id: 'm_arms', name: 'Руки полностью', price: 2200, mins: 25, x: 80, y: 46, calcId: 'm_arms' },
    { id: 'm_belly', name: 'Живот', price: 1800, mins: 18, x: 50, y: 48, calcId: 'm_belly' },
    { id: 'm_back', name: 'Спина полностью', price: 2900, mins: 30, x: 33, y: 58, calcId: 'm_back' },
  ],
};

const COURSE_STEPS = [
  { pct: '−25% волос', note: '1-й сеанс: через 10–14 дней первые обработанные волоски начинают выпадать самостоятельно.' },
  { pct: '−42% волос', note: '2-й сеанс: рост заметно замедляется, кожа остаётся гладкой намного дольше без колючести.' },
  { pct: '−58% волос', note: '3-й сеанс: уходят вросшие волосы и покраснение после бритья.' },
  { pct: '−72% волос · как шёлк', note: '4-й сеанс: волосы становятся тонкими и светлыми, бриться почти не требуется.' },
  { pct: '−80% волос', note: '5-й сеанс: выраженный чистый эффект на всех зонах, интервалы между визитами растут.' },
  { pct: '−86% волос', note: '6-й сеанс: пробуждаются последние «спящие» фолликулы, мастер точечно дорабатывает зоны.' },
  { pct: '−90% волос', note: '7-й сеанс: почти идеальная гладкость, кожа ровная и нежная.' },
  { pct: '−93% волос', note: '8-й сеанс: финишный этап основного курса, остаётся лишь единичный пушок.' },
  { pct: '−95% волос', note: '9-й сеанс: закрепление стойкого результата на месяцы вперёд.' },
  { pct: '−97% · идеальный шёлк', note: '10-й сеанс: курс завершён! Далее достаточно 1 поддерживающего визита раз в 6–12 месяцев.' },
];

const SPHERE_GOALS = [
  {
    title: 'Моделирование силуэта и сглаживание целлюлита',
    desc: 'Золотые вращающиеся сферы работают с кожей и глубокими мышцами: уменьшают объёмы, убирают «ушки» на бёдрах и сглаживают рельеф без синяков и боли.',
    price: 'Бёдра + ягодицы 1 700 ₽ · Ноги + ягодицы + бока + живот 2 500 ₽',
    targetCat: 'sphere_single',
  },
  {
    title: 'Снятие отёчности, спазмов и тяжести в ногах',
    desc: 'Глубокий лимфодренаж выводит лишнюю жидкость уже за 1 визит (клиенты отмечают до −2 кг!). Подходит после физнагрузок и при склонности к отёкам.',
    price: 'Тело полностью разово 2 800 ₽ (первый визит −30% → 1 960 ₽)',
    targetCat: 'sphere_single',
  },
  {
    title: 'Лифтинг лица и шеи · работа с птозом',
    desc: 'Деликатная насадка прорабатывает слабые мышцы лица, убирает утренние отёки, делает овал чётким, а кожу свежей и сияющей.',
    price: 'Лицо + шея разово 1 500 ₽ · Абонемент 10 процедур 11 000 ₽',
    targetCat: 'sphere_sub',
  },
  {
    title: 'Абонемент на курс 10 процедур — выгода до 6 000 ₽',
    desc: 'Рекомендовано проходить курсом 10–14 сеансов с интервалом 2–3 раза в неделю (дважды в год), а между курсами — 1 поддержка раз в 7–10 дней.',
    price: 'Ноги + ягодицы 15 000 ₽ · Всё тело (без лица) 23 000 ₽',
    targetCat: 'sphere_sub',
  },
];

const PROTOCOLS = [
  [
    '<strong>За 1 сутки тщательно сбрейте волосы</strong> станком на зонах процедуры (длина 1–2 мм; при использовании крема — за 2 дня).',
    '<strong>За месяц откажитесь от вырывания с корнем:</strong> шугаринг, воск, электроэпилятор и пинцет.',
    '<strong>За 7–14 дней</strong> воздержитесь от активного загара и автозагара.',
    '<strong>За 1 сутки до визита</strong> не наносите спиртовые/кислотные средства, масла, плотные кремы и дезодорант на зоны эпиляции.',
  ],
  [
    '<strong>Про бритьё:</strong> сбрейте волос ровно через 7 дней после процедуры и больше не брейте весь месяц.',
    '<strong>На 10–20 день</strong> начинается активное выпадение — можно мягко помочь коже лёгким скрабом или мочалкой.',
    '<strong>1–3 суток после визита</strong> исключите баню, сауну, горячую ванну, бассейн, активный спорт и спиртовые дезодоранты.',
    '<strong>7–10 дней после сеанса</strong> берегите кожу от солнца и носите свободную хлопковую одежду.',
  ],
  [
    '<strong>Показания к сфера-массажу:</strong> целлюлит, дряблость тела, застойные жировые отложения и «ушки» на бёдрах.',
    '<strong>Отёчность и тяжесть в ногах,</strong> мышечные зажимы, спазмы, восстановление после тренировок и пластики.',
    '<strong>Для лица:</strong> птоз, ослабленный тонус мышц, нечёткий овал и утренняя отёчность.',
    '<strong>Режим курса:</strong> 10–14 сеансов 2–3 раза в неделю — без боли, синяков и восстановительного периода.',
  ],
  [
    '<strong>Абсолютные:</strong> свежий сильный загар, острые инфекции, онкология, обострение кожных заболеваний, декомпенсированный диабет.',
    '<strong>Относительные:</strong> беременность и лактация, выраженный варикоз в зоне, свежие воспаления, тату в зоне вспышки.',
    '<strong>Фоточувствительные препараты:</strong> ретиноиды, антибиотики тетрациклинового ряда (уточняется на бесплатной консультации).',
    '<strong>Возраст до 18 лет:</strong> процедура проводится только с письменного согласия родителей.',
  ],
];

/* Exact real prices from silk-lazer-krd (Women + Men + 100% verbatim Sphere-massage s5.jpg!) */
const CATALOG = [
  // Women Laser (-50% on first visit!)
  { id: 'w_combo_hit', cat: 'women', tag: 'ХИТ · КОМПЛЕКС', name: 'Подмышки + Тотальное бикини', desc: 'Самый популярный женский комплекс · реальная цена студии', price: 3000, firstDisc: 0.5 },
  { id: 'w_pits', cat: 'women', tag: 'ЖЕНСКИЙ ЛАЗЕР', name: 'Подмышечные впадины', desc: 'Быстро и бережно за 10 минут с охлаждением', price: 700, firstDisc: 0.5 },
  { id: 'w_bikini', cat: 'women', tag: 'ЖЕНСКИЙ ЛАЗЕР', name: 'Тотальное бикини', desc: 'Деликатный протокол без боли и раздражения', price: 2300, firstDisc: 0.5 },
  { id: 'w_face', cat: 'women', tag: 'ЖЕНСКИЙ ЛАЗЕР', name: 'Лицо полностью', desc: 'Верхняя губа, подбородок, щёки, межбровье', price: 2900, firstDisc: 0.5 },
  { id: 'w_legs_shins', cat: 'women', tag: 'ЖЕНСКИЙ ЛАЗЕР', name: 'Голени (с коленями)', desc: 'Идеально гладкие голени без вросших волос', price: 1500, firstDisc: 0.5 },
  { id: 'w_legs_full', cat: 'women', tag: 'ЖЕНСКИЙ ЛАЗЕР', name: 'Ноги полностью', desc: 'Голени + бёдра + пальцы стоп', price: 2700, firstDisc: 0.5 },
  { id: 'w_arms', cat: 'women', tag: 'ЖЕНСКИЙ ЛАЗЕР', name: 'Руки полностью', desc: 'От плеча до кистей · нежная кожа', price: 1600, firstDisc: 0.5 },
  { id: 'w_total', cat: 'women', tag: 'КОМПЛЕКС TOTAL', name: 'Всё тело (Подмышки + Бикини + Ноги + Руки)', desc: 'Максимальная выгода комплекса в один визит', price: 5500, firstDisc: 0.5 },

  // Men Laser (-30% on first visit!)
  { id: 'm_beard', cat: 'men', tag: 'МУЖСКОЙ ЛАЗЕР', name: 'Контур бороды, щёки и шея', desc: 'Убираем раздражение после бритья и вросшие волосы', price: 1200, firstDisc: 0.3 },
  { id: 'm_pits', cat: 'men', tag: 'МУЖСКОЙ ЛАЗЕР', name: 'Подмышечные впадины', desc: 'Гигиена и заметное уменьшение потливости', price: 1000, firstDisc: 0.3 },
  { id: 'm_chest', cat: 'men', tag: 'МУЖСКОЙ ЛАЗЕР', name: 'Грудь полностью', desc: 'Комфортная процедура на мягкой кушетке', price: 1900, firstDisc: 0.3 },
  { id: 'm_belly', cat: 'men', tag: 'МУЖСКОЙ ЛАЗЕР', name: 'Живот полностью', desc: 'Ровная кожа без колючей щетины', price: 1800, firstDisc: 0.3 },
  { id: 'm_back', cat: 'men', tag: 'МУЖСКОЙ ЛАЗЕР', name: 'Спина полностью', desc: 'Мощный диодный протокол · быстрый сеанс', price: 2900, firstDisc: 0.3 },
  { id: 'm_arms', cat: 'men', tag: 'МУЖСКОЙ ЛАЗЕР', name: 'Руки полностью', desc: 'Плечи и предплечья до кистей', price: 2200, firstDisc: 0.3 },

  // Sphere-massage Single Visits (100% exact from s5.jpg! -30% first visit!)
  { id: 's_belly', cat: 'sphere_single', tag: 'СФЕРА · РАЗОВО', name: 'Сфера-массаж: Живот', desc: 'Тонус, лимфодренаж и уменьшение объёма талии', price: 1000, firstDisc: 0.3 },
  { id: 's_arms', cat: 'sphere_single', tag: 'СФЕРА · РАЗОВО', name: 'Сфера-массаж: Руки', desc: 'Подтяжка кожи и снятие мышечного напряжения', price: 1000, firstDisc: 0.3 },
  { id: 's_face', cat: 'sphere_single', tag: 'СФЕРА · РАЗОВО', name: 'Сфера-массаж: Лицо + шея', desc: 'Лифтинг овала, снятие отёков и свежий тон', price: 1500, firstDisc: 0.3 },
  { id: 's_hips', cat: 'sphere_single', tag: 'СФЕРА · РАЗОВО', name: 'Сфера-массаж: Бёдра + ягодицы', desc: 'Проработка целлюлита и «ушек» на бёдрах', price: 1700, firstDisc: 0.3 },
  { id: 's_legs', cat: 'sphere_single', tag: 'СФЕРА · РАЗОВО', name: 'Ноги полностью + ягодицы', desc: 'Глубокий лимфодренаж и лёгкость в ногах', price: 2000, firstDisc: 0.3 },
  { id: 's_legs_belly', cat: 'sphere_single', tag: 'СФЕРА · ХИТ', name: 'Ноги + ягодицы + бока + живот', desc: 'Ударная коррекция силуэта и антицеллюлит', price: 2500, firstDisc: 0.3 },
  { id: 's_full', cat: 'sphere_single', tag: 'СФЕРА · VIP', name: 'Тело полностью (разово)', desc: 'Максимальный дренаж всего тела — до −2 кг с 1 сеанса', price: 2800, firstDisc: 0.3 },

  // Sphere-massage 10-Session Subscriptions (100% exact from s5.jpg!)
  { id: 'sub_legs', cat: 'sphere_sub', tag: 'АБОНЕМЕНТ 10 СЕАНСОВ', name: 'Ноги полностью + ягодицы (10 шт.)', desc: 'Выгода 5 000 ₽ от базового прайса', price: 15000, oldPrice: 20000, firstDisc: 0 },
  { id: 'sub_legs_belly', cat: 'sphere_sub', tag: 'АБОНЕМЕНТ 10 СЕАНСОВ · ХИТ', name: 'Ноги + ягодицы + бока + живот (10 шт.)', desc: 'Выгода 6 000 ₽ · хит подготовки к сезону', price: 19000, oldPrice: 25000, firstDisc: 0 },
  { id: 'sub_full', cat: 'sphere_sub', tag: 'АБОНЕМЕНТ 10 СЕАНСОВ · VIP', name: 'Всё тело без лица (10 шт.)', desc: 'Выгода 5 000 ₽ · полный курс преображения', price: 23000, oldPrice: 28000, firstDisc: 0 },
  { id: 'sub_face', cat: 'sphere_sub', tag: 'АБОНЕМЕНТ 10 СЕАНСОВ', name: 'Лицо — курс лифтинга (10 шт.)', desc: 'Выгода 5 000 ₽ · стойкий эффект подтяжки', price: 11000, oldPrice: 16000, firstDisc: 0 },
];

/* ==================== STATE ==================== */
let curScreen = 0;
let curtainBusy = false;
let activeGender = 'women';
const bmSelected = {
  women: new Set(['w_pits', 'w_bikini']),
  men: new Set(['m_beard', 'm_pits']),
};
let activePriceCat = 'women';
const calcSelected = new Set(['w_combo_hit']);

const fmt = (n) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' ₽';

/* ==================== 1. FLUID SILK RIBBONS CANVAS ==================== */
function initSilkWaves() {
  const canvas = document.getElementById('silkWaveCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W = 1280, H = 800, dpr = 1;
  let mx = 0.5, my = 0.5, sx = 0.5, sy = 0.5;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = Math.floor(W * dpr);
    canvas.height = Math.floor(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  window.addEventListener('resize', resize);
  resize();

  window.addEventListener('pointermove', (e) => {
    mx = e.clientX / Math.max(1, W);
    my = e.clientY / Math.max(1, H);
  });

  let t = 0;
  function draw() {
    t += 0.008;
    sx += (mx - sx) * 0.04;
    sy += (my - sy) * 0.04;

    ctx.clearRect(0, 0, W, H);
    const ribbons = [
      { y: 0.28, amp: 48, freq: 0.0022, spd: 1.0, col: 'rgba(222, 162, 186, 0.22)' },
      { y: 0.52, amp: 64, freq: 0.0018, spd: -0.8, col: 'rgba(255, 255, 255, 0.45)' },
      { y: 0.72, amp: 52, freq: 0.0026, spd: 0.65, col: 'rgba(216, 172, 138, 0.16)' },
    ];

    for (const r of ribbons) {
      ctx.beginPath();
      const baseY = H * r.y + (sy - 0.5) * 35;
      ctx.moveTo(0, H);
      for (let x = 0; x <= W + 40; x += 36) {
        const y = baseY
          + Math.sin(x * r.freq + t * r.spd + sx * 2.2) * r.amp
          + Math.cos(x * r.freq * 0.55 - t * r.spd * 0.7) * (r.amp * 0.45);
        ctx.lineTo(x, y);
      }
      ctx.lineTo(W, H);
      ctx.closePath();
      ctx.fillStyle = r.col;
      ctx.fill();
    }
    requestAnimationFrame(draw);
  }
  draw();
}

/* ==================== 2. NAVIGATION + VERTICAL SILK CURTAIN ==================== */
function goToScreen(next) {
  const idx = Math.max(0, Math.min(4, Number(next)));
  if (idx === curScreen || curtainBusy) return;
  curtainBusy = true;

  const curtain = document.getElementById('silkCurtain');
  const screens = document.querySelectorAll('.screen');
  const tabs = document.querySelectorAll('.s-tab');

  if (curtain) curtain.classList.add('is-active');

  setTimeout(() => {
    screens.forEach((s, i) => s.classList.toggle('is-active', i === idx));
    tabs.forEach((t, i) => t.classList.toggle('is-active', i === idx));
    curScreen = idx;
    if (idx === 2 && window.__resizeSphereCanvas) {
      requestAnimationFrame(() => window.__resizeSphereCanvas());
    }
  }, 150);

  setTimeout(() => {
    if (curtain) curtain.classList.remove('is-active');
    curtainBusy = false;
  }, 420);
}

function initNavigation() {
  document.querySelectorAll('[data-go]').forEach((el) => {
    el.addEventListener('click', () => goToScreen(el.dataset.go));
  });
  window.addEventListener('keydown', (e) => {
    if (document.activeElement && document.activeElement.tagName === 'INPUT') return;
    if (e.key === 'ArrowRight' || e.key === 'PageDown') goToScreen(curScreen + 1);
    if (e.key === 'ArrowLeft' || e.key === 'PageUp') goToScreen(curScreen - 1);
  });
}

/* ==================== 3. HERO 3-DIRECTION ARCH SWITCHER ==================== */
function initHeroDirs() {
  const img = document.getElementById('heroArchImg');
  const setT = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };

  document.querySelectorAll('[data-dir]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const d = HERO_DIRS[btn.dataset.dir];
      if (!d) return;
      document.querySelectorAll('[data-dir]').forEach((b) => b.classList.toggle('is-active', b === btn));
      if (img) {
        img.style.opacity = '0.2';
        setTimeout(() => {
          img.src = d.img;
          img.style.opacity = '1';
        }, 160);
      }
      setT('heroFloatTag', d.badge);
      setT('heroCardLabel', d.label);
      setT('heroCardPrice', d.price);
      setT('heroCardTitle', d.title);
      setT('heroCardDesc', d.desc);
    });
  });
}

/* ==================== 4. INTERACTIVE BODY-ZONE SILHOUETTE STUDIO ==================== */
function renderBodyMap() {
  const zones = BODY_ZONES[activeGender];
  const sel = bmSelected[activeGender];
  const pinsLayer = document.getElementById('zonePinsLayer');
  const listEl = document.getElementById('zoneChipList');
  const svgW = document.getElementById('bodySvgWomen');
  const svgM = document.getElementById('bodySvgMen');
  const modePill = document.getElementById('silModePill');
  const discLabel = document.getElementById('bmDiscountLabel');

  if (svgW) svgW.style.display = activeGender === 'women' ? 'block' : 'none';
  if (svgM) svgM.style.display = activeGender === 'men' ? 'block' : 'none';
  if (modePill) {
    modePill.textContent = activeGender === 'women'
      ? 'РЕЖИМ: ЖЕНСКАЯ ЭПИЛЯЦИЯ · САПФИРОВОЕ ОХЛАЖДЕНИЕ −4°C'
      : 'РЕЖИМ: МУЖСКАЯ ЭПИЛЯЦИЯ · БЕЗ РАЗДРАЖЕНИЯ ПОСЛЕ БРИТЬЯ';
  }
  const disc = activeGender === 'women' ? 0.5 : 0.3;
  if (discLabel) discLabel.textContent = activeGender === 'women' ? 'Первый визит (−50%)' : 'Первый визит (−30%)';

  function toggleZone(z) {
    if (sel.has(z.id)) sel.delete(z.id);
    else sel.add(z.id);

    // Trigger sapphire laser cooling pulse beam at the clicked zone's vertical position!
    const beam = document.getElementById('laserScanBeam');
    if (beam) {
      beam.style.top = `${z.y}%`;
      beam.classList.remove('is-pulsing');
      void beam.offsetWidth;
      beam.classList.add('is-pulsing');
    }
    renderBodyMap();
  }

  if (pinsLayer) {
    pinsLayer.innerHTML = zones.map((z) => {
      const on = sel.has(z.id);
      return `
        <button class="z-pin ${on ? 'is-sel' : ''}" style="left:${z.x}%; top:${z.y}%;" data-zid="${z.id}">
          <span class="z-dot"></span>
          <span>${z.name}</span>
          <em>${fmt(z.price)}</em>
        </button>
      `;
    }).join('');
    pinsLayer.querySelectorAll('[data-zid]').forEach((b) => {
      const z = zones.find((x) => x.id === b.dataset.zid);
      if (z) b.addEventListener('click', () => toggleZone(z));
    });
  }

  if (listEl) {
    listEl.innerHTML = zones.map((z) => {
      const on = sel.has(z.id);
      const firstP = Math.round(z.price * (1 - disc));
      return `
        <button class="zc-row ${on ? 'is-sel' : ''}" data-lzid="${z.id}">
          <div><strong>${z.name}</strong><span>~${z.mins} мин · первый визит ${fmt(firstP)}</span></div>
          <span class="zc-price">${on ? '✓ ' : ''}${fmt(z.price)}</span>
        </button>
      `;
    }).join('');
    listEl.querySelectorAll('[data-lzid]').forEach((b) => {
      const z = zones.find((x) => x.id === b.dataset.lzid);
      if (z) b.addEventListener('click', () => toggleZone(z));
    });
  }

  let reg = 0, mins = 0;
  zones.forEach((z) => {
    if (sel.has(z.id)) { reg += z.price; mins += z.mins; }
  });
  const fin = Math.round(reg * (1 - disc));
  const setT = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
  setT('bmRegularTotal', fmt(reg));
  setT('bmDuration', mins ? `~${mins} мин` : 'Выберите зоны');
  setT('bmFinalTotal', fmt(fin));
}

function initBodyMapStudio() {
  document.querySelectorAll('[data-gender]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeGender = btn.dataset.gender;
      document.querySelectorAll('[data-gender]').forEach((b) => b.classList.toggle('is-active', b === btn));
      renderBodyMap();
    });
  });

  const resetBtn = document.getElementById('btnResetZones');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      bmSelected[activeGender].clear();
      renderBodyMap();
    });
  }

  const slider = document.getElementById('courseSlider');
  if (slider) {
    const updateCourse = () => {
      const idx = Math.max(0, Math.min(9, Number(slider.value) - 1));
      const st = COURSE_STEPS[idx];
      const elN = document.getElementById('sessionNumLabel');
      const elP = document.getElementById('smoothnessPctLabel');
      const elT = document.getElementById('sessionNoteText');
      if (elN) elN.textContent = `Сеанс ${idx + 1} из 10`;
      if (elP) elP.textContent = st.pct;
      if (elT) elT.textContent = st.note;
    };
    slider.addEventListener('input', updateCourse);
    updateCourse();
  }

  const sendBtn = document.getElementById('btnSendZonesToCalc');
  if (sendBtn) {
    sendBtn.addEventListener('click', () => {
      const zones = BODY_ZONES[activeGender];
      const picked = zones.filter((z) => bmSelected[activeGender].has(z.id));
      if (picked.length) {
        calcSelected.clear();
        picked.forEach((z) => calcSelected.add(z.calcId));
        activePriceCat = activeGender;
        document.querySelectorAll('[data-pcat]').forEach((b) => b.classList.toggle('is-active', b.dataset.pcat === activePriceCat));
        renderCalculator();
      }
      goToScreen(3);
    });
  }

  renderBodyMap();
}

/* ==================== 5. SPHERE-MASSAGE GOLDEN ROLLERS PLAYGROUND & PROTOCOLS ==================== */
function initSpherePlayground() {
  const stage = document.getElementById('sphereStage');
  const canvas = document.getElementById('sphereCanvas');
  if (stage && canvas) {
    const ctx = canvas.getContext('2d');
    let W = 600, H = 420, dpr = 1;
    const ripples = [];

    function resize() {
      const r = stage.getBoundingClientRect();
      if (r.width < 10 || r.height < 10) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = r.width;
      H = r.height;
      canvas.width = Math.floor(W * dpr);
      canvas.height = Math.floor(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    window.__resizeSphereCanvas = resize;
    window.addEventListener('resize', resize);

    function spawnSphereWave(x, y) {
      ripples.push({ x, y, r: 10, maxR: 78 + Math.random() * 44, a: 0.72 });
      if (ripples.length > 28) ripples.shift();
    }

    stage.addEventListener('pointermove', (e) => {
      const r = stage.getBoundingClientRect();
      if (Math.random() < 0.35) spawnSphereWave(e.clientX - r.left, e.clientY - r.top);
    });
    stage.addEventListener('pointerdown', (e) => {
      const r = stage.getBoundingClientRect();
      for (let i = 0; i < 3; i++) spawnSphereWave(e.clientX - r.left + (i - 1) * 18, e.clientY - r.top);
    });

    function draw() {
      if (curScreen === 2 && W > 20 && H > 20) {
        ctx.clearRect(0, 0, W, H);
        if (ripples.length < 3 && Math.random() < 0.04) {
          spawnSphereWave(W * (0.3 + Math.random() * 0.4), H * (0.28 + Math.random() * 0.3));
        }
        for (let i = ripples.length - 1; i >= 0; i--) {
          const rp = ripples[i];
          rp.r += 1.8;
          rp.a *= 0.962;
          if (rp.a < 0.03 || rp.r > rp.maxR) {
            ripples.splice(i, 1);
            continue;
          }
          // Golden micro-vibration concentric ring + lymphatic sparkle
          ctx.beginPath();
          ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(246, 206, 152, ${rp.a})`;
          ctx.lineWidth = 1.6;
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(rp.x, rp.y, rp.r * 0.55, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(255, 224, 236, ${rp.a * 0.7})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
      requestAnimationFrame(draw);
    }
    draw();
  }

  // Goal tabs
  let curGoalIdx = 0;
  document.querySelectorAll('[data-sgoal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      curGoalIdx = Number(btn.dataset.sgoal) || 0;
      const g = SPHERE_GOALS[curGoalIdx];
      document.querySelectorAll('[data-sgoal]').forEach((b) => b.classList.toggle('is-active', b === btn));
      const t = document.getElementById('sgTitle');
      const d = document.getElementById('sgDesc');
      const p = document.getElementById('sgPriceTag');
      if (t) t.textContent = g.title;
      if (d) d.textContent = g.desc;
      if (p) p.textContent = g.price;
    });
  });

  const goSp = document.getElementById('btnGoSpherePrice');
  if (goSp) {
    goSp.addEventListener('click', () => {
      const target = SPHERE_GOALS[curGoalIdx]?.targetCat || 'sphere_single';
      activePriceCat = target;
      document.querySelectorAll('[data-pcat]').forEach((b) => b.classList.toggle('is-active', b.dataset.pcat === activePriceCat));
      renderCalculator();
      goToScreen(3);
    });
  }

  // Protocol accordion tabs
  function renderProto(idx) {
    const ul = document.getElementById('protocolList');
    const arr = PROTOCOLS[idx] || PROTOCOLS[0];
    if (ul) ul.innerHTML = arr.map((item) => `<li>${item}</li>`).join('');
  }
  document.querySelectorAll('[data-proto]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-proto]').forEach((b) => b.classList.toggle('is-active', b === btn));
      renderProto(Number(btn.dataset.proto) || 0);
    });
  });
  renderProto(0);
}

/* ==================== 6. REAL PRICELIST & COURSE CALCULATOR ==================== */
function renderCalculator() {
  const grid = document.getElementById('catalogCards');
  const listEl = document.getElementById('btItemsList');
  const saveBadge = document.getElementById('btSaveBadge');
  const baseEl = document.getElementById('btBasePrice');
  const finEl = document.getElementById('btFinalPrice');
  const preEl = document.getElementById('btMsgPreview');
  const waBtn = document.getElementById('silkWaBtn');
  const inp = document.getElementById('silkClientInput');
  const isFirst = Boolean(document.getElementById('firstVisitChk')?.checked);

  if (grid) {
    const items = CATALOG.filter((c) => c.cat === activePriceCat);
    grid.innerHTML = items.map((item) => {
      const on = calcSelected.has(item.id);
      const effective = isFirst && item.firstDisc > 0 ? Math.round(item.price * (1 - item.firstDisc)) : item.price;
      const crossed = item.oldPrice ? item.oldPrice : (effective < item.price ? item.price : null);
      return `
        <button class="c-card ${on ? 'is-sel' : ''}" data-cid="${item.id}">
          <div>
            <div class="cc-head"><span class="cc-tag">${item.tag}</span><span class="cc-chk">✓</span></div>
            <div class="cc-title">${item.name}</div>
            <div class="cc-desc">${item.desc}</div>
          </div>
          <div class="cc-prices">
            <strong>${fmt(effective)}</strong>
            ${crossed ? `<s>${fmt(crossed)}</s>` : ''}
          </div>
        </button>
      `;
    }).join('');

    grid.querySelectorAll('[data-cid]').forEach((b) => {
      b.addEventListener('click', () => {
        const id = b.dataset.cid;
        if (calcSelected.has(id)) calcSelected.delete(id);
        else calcSelected.add(id);
        renderCalculator();
      });
    });
  }

  const picked = CATALOG.filter((c) => calcSelected.has(c.id));
  let baseSum = 0;
  let finalSum = 0;

  if (listEl) {
    if (!picked.length) {
      listEl.innerHTML = `<div class="bt-row"><span>Выберите зоны или абонемент слева</span><strong>0 ₽</strong></div>`;
    } else {
      listEl.innerHTML = picked.map((item) => {
        const bPrice = item.oldPrice || item.price;
        const fPrice = isFirst && item.firstDisc > 0 ? Math.round(item.price * (1 - item.firstDisc)) : item.price;
        baseSum += bPrice;
        finalSum += fPrice;
        return `<div class="bt-row"><span>${item.name}</span><strong>${fmt(fPrice)}</strong></div>`;
      }).join('');
    }
  }

  const saved = Math.max(0, baseSum - finalSum);
  if (saveBadge) saveBadge.textContent = saved > 0 ? `Экономия ${fmt(saved)}` : 'Базовый прайс';
  if (baseEl) baseEl.textContent = fmt(baseSum);
  if (finEl) finEl.textContent = fmt(finalSum);

  const clientTxt = inp && inp.value.trim() ? inp.value.trim() : 'подскажите ближайшие окна';
  const lines = picked.map((p) => `• ${p.name}`).join('\n') || '• Хочу консультацию по выбору процедур';
  const msg =
    `Здравствуйте! Хочу записаться в студию «Шёлк» (Краснодар, Западный Обход, 45сБ):\n` +
    `${lines}\n` +
    `${isFirst ? 'Первое посещение (акция новичкам)\n' : ''}` +
    `Ориентир по прайсу: ${fmt(finalSum)}.\n` +
    `Имя / удобное время: ${clientTxt}`;

  if (preEl) preEl.textContent = msg;
  if (waBtn) waBtn.href = `https://wa.me/79000010825?text=${encodeURIComponent(msg)}`;
}

function initCalculatorControls() {
  document.querySelectorAll('[data-pcat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activePriceCat = btn.dataset.pcat;
      document.querySelectorAll('[data-pcat]').forEach((b) => b.classList.toggle('is-active', b === btn));
      renderCalculator();
    });
  });

  const chk = document.getElementById('firstVisitChk');
  if (chk) chk.addEventListener('change', renderCalculator);

  const inp = document.getElementById('silkClientInput');
  if (inp) inp.addEventListener('input', renderCalculator);

  renderCalculator();
}

/* ==================== 7. LIVE INTERACTIVE TELEGRAM-BOT DEMO (DOUBLE TICKET UPSELL!) ==================== */
function initTgBotDemo() {
  const log = document.getElementById('tgChatLog');
  if (!log) return;

  const REPLIES = {
    laser: {
      user: '✨ Записаться на лазер (−50%)',
      bot: 'Привет! Я бот-помощник студии «Шёлк» (Западный Обход, 45сБ) 🌷\n\nНа первый визит действует скидка −50%:\n• Подмышки: 350 ₽ вместо 700 ₽\n• Подмышки + Тотальное бикини: 1 500 ₽ вместо 3 000 ₽\n\nНажмите «Свободные окна к Светлане», чтобы выбрать время без звонков!',
    },
    sphere: {
      user: '💫 Выбрать Сфера-массаж (−30%)',
      bot: 'Отличный выбор! На первый сфера-массаж дарим −30%:\n• Ноги + ягодицы + бока + живот: 1 750 ₽ (вместо 2 500 ₽)\n• Тело полностью: 1 960 ₽ (вместо 2 800 ₽)\n\nА на абонемент 10 процедур — экономия до 6 000 ₽ ✨',
    },
    slots: {
      user: '📅 Свободные окна к Светлане',
      bot: 'Ближайшие окна в ТЦ «Гастромаркет» (2 этаж):\n• Завтра: 11:30 · 14:00 · 18:30\n• Послезавтра: 10:00 · 16:00 · 19:30\n\nКлиент выбирает слот в 1 клик → заявка мгновенно падает мастеру в Telegram!',
    },
    remind: {
      user: '🔔 Пример авто-напоминания за 24 ч',
      bot: '⏰ Напоминание от студии «Шёлк»:\nЖдём вас завтра в 18:30 по адресу Западный Обход, 45сБ (2 этаж).\n\nПамятка перед лазером:\n✓ Сбрейте зоны сегодня вечером\n✓ Без кремов и дезодоранта в день визита\n\n[✅ Подтвердить]  [🔄 Перенести]',
    },
  };

  function addBubble(text, cls) {
    const div = document.createElement('div');
    div.className = `tg-msg ${cls}`;
    div.textContent = text;
    log.appendChild(div);
    log.scrollTop = log.scrollHeight;
  }

  addBubble('Здравствуйте! Это живой макет Telegram-бота для студии «Шёлк» 🌷\n\nОн принимает записи 24/7, считает скидки новичкам и сам шлёт памятку за 24 часа до визита. Нажмите любую кнопку ниже 👇', 'bot');

  document.querySelectorAll('[data-tga]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const r = REPLIES[btn.dataset.tga];
      if (!r) return;
      addBubble(r.user, 'user');
      setTimeout(() => addBubble(r.bot, 'bot'), 220);
    });
  });
}

/* ==================== BOOT ==================== */
document.addEventListener('DOMContentLoaded', () => {
  initSilkWaves();
  initNavigation();
  initHeroDirs();
  initBodyMapStudio();
  initSpherePlayground();
  initCalculatorControls();
  initTgBotDemo();
});
