/* ==================== GENTLEMEN'S BARBER SHOP · 4 ФИЛИАЛА КРАСНОДАРА ==================== */

const HERO_SCENES = {
  emerald: {
    bg: 'assets/interior-emerald.jpg',
    focus: 'assets/interior-emerald.jpg',
    tag: 'ИЗУМРУДНЫЙ ЗАЛ · НЕМЕЦКАЯ ДЕРЕВНЯ',
    sub: 'АТМОСФЕРА БРИТАНСКОГО КЛУБА · 10:00 – 21:00',
    title: 'Комфортные кресла, зеркальный свет, кофе и 10+ мастеров',
  },
  fade: {
    bg: 'assets/interior-emerald.jpg',
    focus: 'assets/fade-beard.jpg',
    tag: 'РЕАЛЬНАЯ РАБОТА · НЕМЕЦКАЯ ДЕРЕВНЯ',
    sub: 'ТОЧНЫЙ ФЕЙД + ОФОРМЛЕНИЕ БОРОДЫ · 2 400 ₽',
    title: 'Идеальный переход и чёткий контур опасной бритвой',
  },
  classic: {
    bg: 'assets/interior-hall.jpg',
    focus: 'assets/classic-cut.jpg',
    tag: 'КЛАССИКА В КРЕСЛЕ · ГОРЯЧЕЕ ПОЛОТЕНЦЕ OKIRO',
    sub: 'МУЖСКАЯ СТРИЖКА + УКЛАДКА MORGAN\'S · 1 500 ₽',
    title: 'Аккуратная форма, которая идеально лежит даже через 3 недели',
  },
  morgans: {
    bg: 'assets/interior-hall.jpg',
    focus: 'assets/morgans-box.jpg',
    tag: 'ОРИГИНАЛЬНАЯ КОСМЕТИКА · MADE IN ENGLAND',
    sub: 'MORGAN\'S POMADE (SINCE 1873) · В НАЛИЧИИ',
    title: 'Подарочные наборы, матовые пасты, масла и шампуни Morgan\'s',
  },
};

const STYLES = [
  {
    img: 'assets/fade-beard.jpg',
    time: 'ВРЕМЯ В КРЕСЛЕ: ~60 МИН',
    price: '2 400 ₽',
    title: 'Skin Fade + Чёткая архитектура бороды',
    desc: 'Чистый переход в ноль, работа с макушкой по форме головы, распаривание горячим полотенцем Okiro, контур опасной бритвой и финишная укладка матовой пастой Morgan\'s.',
    calcId: 'combo_cut_beard',
  },
  {
    img: 'assets/classic-cut.jpg',
    time: 'ВРЕМЯ В КРЕСЛЕ: ~45 МИН',
    price: '1 500 ₽',
    title: 'Классическая стрижка + Укладка Morgan\'s',
    desc: 'Стрижка ножницами и машинкой под рост волос, мытьё головы, массаж и стойкая естественная укладка с лёгким ароматом бразильского апельсина Morgan\'s.',
    calcId: 'men_cut',
  },
  {
    img: 'assets/interior-hall.jpg',
    time: 'ВРЕМЯ В КРЕСЛЕ: ~40 МИН',
    price: '1 100 ₽',
    title: 'Оформление бороды и Королевское бритьё',
    desc: 'Распаривание двумя горячими полотенцами, густая пена, опасная бритва, холодный компресс и питательное масло Morgan\'s Luxury Beard Oil.',
    calcId: 'beard',
  },
  {
    img: 'assets/interior-emerald.jpg',
    time: 'ВРЕМЯ В КРЕСЛЕ: ~75 МИН',
    price: '2 300 ₽',
    title: 'Комплекс «Отец + Сын» (взрослая + детская)',
    desc: 'Наши мастера отлично ладят с детьми и аккуратно стригут даже сложные вихры — папа и сын выходят стильными за один визит!',
    calcId: 'father_son',
  },
];

const BARBERS = [
  {
    id: 'rodion',
    name: 'Родион',
    role: 'Топ-барбер · Skin Fade и геометрия',
    branch: 'Венецианская, 8',
    author: 'ЮЛИЯ СИДОРЧУК · ЯНДЕКС КАРТЫ 5 ★',
    quote: '«Приходим уже второй раз к Родиону. Всё замечательно, мастер учитывает все пожелания, уточняет и скрупулёзно подходит к работе — огромный плюс!»',
  },
  {
    id: 'artem',
    name: 'Артём',
    role: 'Барбер · Фейды и борода',
    branch: 'Венецианская, 8',
    author: 'ДАНИИЛ ПАЦКЕВИЧ · ЯНДЕКС КАРТЫ 5 ★',
    quote: '«Посетил сегодня мастера Артёма — и это просто вау, надо сделать его старшим барбером! Человек явно знает своё дело.»',
  },
  {
    id: 'natalia',
    name: 'Наталья',
    role: 'Мастер-универсал · Классика и дети',
    branch: 'Венецианская, 8',
    author: 'ДЕНИС КОТОВ · ЯНДЕКС КАРТЫ 5 ★',
    quote: '«Всё круто, я остался очень доволен. Спасибо большое Наташе за проведённое время, атмосферу и хорошую работу.»',
  },
  {
    id: 'violetta',
    name: 'Виолетта',
    role: 'Барбер · Удлинённые и укладка',
    branch: 'Немецкая деревня',
    author: 'ГОСТЬ КЛУБА · 2ГИС 5 ★',
    quote: '«Внимательный мастер, идеально подобрала форму под удлинённые волосы, дала рекомендации по укладке пастой Morgan\'s. Вернусь снова!»',
  },
];

const BRANCHES = [
  {
    id: 0,
    short: 'Венецианская, 8',
    tag: 'ФИЛИАЛ 01 · ФЛАГМАН В НЕМЕЦКОЙ ДЕРЕВНЕ',
    title: 'Немецкая деревня · Венецианская, 8',
    address: 'Краснодар, ул. Венецианская, 8 (1 этаж)',
    rating: '5.0 ★ · 192 отзыва',
    note: 'Главный флагман сети с изумрудным залом, парковкой у входа и вкусным кофе. Мастера: Родион, Артём, Наталья, Виолетта.',
    lon: '38.927481',
    lat: '45.114450',
  },
  {
    id: 1,
    short: 'Византийская, 7',
    tag: 'ФИЛИАЛ 02 · ЖК «ЕВРОПЕЯ» / НЕМЕЦКАЯ ДЕРЕВНЯ',
    title: 'Европея · ул. Византийская, 7',
    address: 'Краснодар, ул. Византийская, 7',
    rating: '5.0 ★ · Хорошее место',
    note: 'Удобный филиал для жителей «Европеи» и Западного Обхода. Работает ежедневно 10:00 – 21:00, полная линейка Morgan\'s 1873.',
    lon: '38.919520',
    lat: '45.110140',
  },
  {
    id: 2,
    short: 'Шоссе Нефтяников, 17',
    tag: 'ФИЛИАЛ 03 · ФМР / ЦЕНТР КРАСНОДАРА',
    title: 'Шоссе Нефтяников, 17',
    address: 'Краснодар, Шоссе Нефтяников, 17',
    rating: '5.0 ★ · Сеть GENTLEMEN\'S',
    note: 'Удобный заезд по пути из центра или с работы. Быстрые фейды, оформление бороды и мужской уход в фирменном стандарте клуба.',
    lon: '38.983860',
    lat: '45.060410',
  },
  {
    id: 3,
    short: 'Яблоновский, Гагарина 93',
    tag: 'ФИЛИАЛ 04 · ПГТ. ЯБЛОНОВСКИЙ',
    title: 'пгт. Яблоновский · Гагарина, 93',
    address: 'пгт. Яблоновский, ул. Гагарина, 93',
    rating: '5.0 ★ · Сеть GENTLEMEN\'S',
    note: 'Уютный барбершоп для жителей Яблоновского и ЮМР: взрослые и детские стрижки, борода, кофе и косметика Morgan\'s.',
    lon: '38.940320',
    lat: '44.987520',
  },
];

const MENU = [
  { id: 'men_cut', cat: 'cut', tag: 'СТРИЖКА', name: 'Мужская стрижка', desc: 'Классика, фейд или удлинённая + мытьё головы и укладка', price: 1500, mins: 45 },
  { id: 'beard', cat: 'cut', tag: 'БОРОДА', name: 'Оформление бороды', desc: 'Моделирование, горячее полотенце Okiro, опасная бритва', price: 1100, mins: 30 },
  { id: 'combo_cut_beard', cat: 'combo', tag: 'ХИТ · КОМПЛЕКС', name: 'Стрижка + Оформление бороды', desc: 'Главный комплекс клуба + распаривание и укладка Morgan\'s', price: 2400, mins: 60 },
  { id: 'buzz_cut', cat: 'cut', tag: 'СТРИЖКА', name: 'Стрижка машинкой (1–2 насадки)', desc: 'Быстро, чисто, с окантовкой и мытьём головы', price: 700, mins: 25 },
  { id: 'edging', cat: 'cut', tag: 'УХОД', name: 'Окантовка головы / висков', desc: 'Освежить контур между основными стрижками', price: 700, mins: 20 },
  { id: 'kid_cut', cat: 'cut', tag: 'ДЕТСКАЯ', name: 'Детская стрижка', desc: 'Бережный подход, стильная форма даже на сложных волосах', price: 1000, mins: 35 },
  { id: 'father_son', cat: 'combo', tag: 'СЕМЕЙНЫЙ КОМПЛЕКС', name: 'Отец + Сын', desc: 'Взрослая + детская стрижка со скидкой в один визит', price: 2300, mins: 75 },
  { id: 'grey_camo', cat: 'combo', tag: 'УХОД', name: 'Камуфляж седины (голова / борода)', desc: 'Естественный мужской тон без эффекта окрашивания', price: 1200, mins: 25 },
  { id: 'black_mask', cat: 'combo', tag: 'SPA-УХОД', name: 'Чёрная маска + воск (уши / нос)', desc: 'Глубокое очищение кожи лица и точечная депиляция воском', price: 900, mins: 20 },
  { id: 'mg_paste', cat: 'shop', tag: 'MORGAN\'S 1873', name: 'Morgan\'s Matt Paste (матовая паста)', desc: 'Оригинал из Англии · аромат бразильского апельсина', price: 1650, mins: 0 },
  { id: 'mg_oil', cat: 'shop', tag: 'MORGAN\'S 1873', name: 'Morgan\'s Luxury Beard Oil', desc: 'Питательное масло для мягкой и ухоженной бороды', price: 1850, mins: 0 },
  { id: 'mg_box', cat: 'shop', tag: 'ПОДАРОЧНЫЙ БОКС', name: 'Подарочный набор Morgan\'s 1873', desc: 'Шампунь + Кондиционер + Matt Paste в крафтовой коробке', price: 4500, mins: 0 },
];

/* ==================== STATE ==================== */
let curScreen = 0;
let wipeBusy = false;
let activeBranchIdx = 0;
let activeBarberId = 'rodion';
let activeStyleIdx = 0;
let activeCat = 'all';
const pickedMenu = new Set(['combo_cut_beard']);

const fmt = (n) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' ₽';

/* ==================== 1. WARM BRASS EMBERS CANVAS ==================== */
function initClubEmbers() {
  const canvas = document.getElementById('clubEmbersCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W = 1280, H = 800, dpr = 1;
  const motes = Array.from({ length: 42 }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: 0.9 + Math.random() * 2.1,
    vx: (Math.random() - 0.5) * 0.00025,
    vy: -0.00018 - Math.random() * 0.0003,
    a: 0.14 + Math.random() * 0.36,
  }));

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

  function draw() {
    ctx.clearRect(0, 0, W, H);
    for (const m of motes) {
      m.x += m.vx;
      m.y += m.vy;
      if (m.y < -0.02) { m.y = 1.02; m.x = Math.random(); }
      if (m.x < -0.02) m.x = 1.02;
      if (m.x > 1.02) m.x = -0.02;
      ctx.beginPath();
      ctx.arc(m.x * W, m.y * H, m.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(235, 196, 128, ${m.a})`;
      ctx.fill();
    }
    requestAnimationFrame(draw);
  }
  draw();
}

/* ==================== 2. NAVIGATION + RAZOR WIPE ==================== */
function goToScreen(next) {
  const idx = Math.max(0, Math.min(4, Number(next)));
  if (idx === curScreen || wipeBusy) return;
  wipeBusy = true;

  const wipe = document.getElementById('razorWipe');
  const screens = document.querySelectorAll('.screen');
  const tabs = document.querySelectorAll('.r-tab');

  if (wipe) wipe.classList.add('is-on');
  setTimeout(() => {
    screens.forEach((s, i) => s.classList.toggle('is-active', i === idx));
    tabs.forEach((t, i) => t.classList.toggle('is-active', i === idx));
    curScreen = idx;
  }, 135);

  setTimeout(() => {
    if (wipe) wipe.classList.remove('is-on');
    wipeBusy = false;
  }, 380);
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

/* ==================== 3. HERO SCENES & 4-BRANCH QUICK SWITCH ==================== */
function initHero() {
  const bg = document.getElementById('heroBgPhoto');
  const focus = document.getElementById('heroFocusImg');
  const setT = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };

  document.querySelectorAll('[data-scene]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const sc = HERO_SCENES[btn.dataset.scene];
      if (!sc) return;
      document.querySelectorAll('[data-scene]').forEach((b) => b.classList.toggle('is-active', b === btn));
      if (focus) {
        focus.style.opacity = '0.2';
        setTimeout(() => {
          focus.src = sc.focus;
          focus.style.opacity = '1';
        }, 150);
      }
      if (bg && bg.src.indexOf(sc.bg) === -1) bg.src = sc.bg;
      setT('heroSceneTag', sc.tag);
      setT('heroSceneSub', sc.sub);
      setT('heroSceneTitle', sc.title);
    });
  });

  document.querySelectorAll('[data-hbranch]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeBranchIdx = Number(btn.dataset.hbranch) || 0;
      document.querySelectorAll('[data-hbranch]').forEach((b) => b.classList.toggle('is-active', b === btn));
      syncBranchSelection();
      goToScreen(2);
    });
  });
}

/* ==================== 4. STYLE & BARBER STUDIO ==================== */
function initStyleStudio() {
  const mainImg = document.getElementById('styleMainImg');
  const setT = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };

  function applyStyle(idx) {
    activeStyleIdx = idx;
    const st = STYLES[idx] || STYLES[0];
    document.querySelectorAll('[data-st]').forEach((b) => b.classList.toggle('is-active', Number(b.dataset.st) === idx));
    if (mainImg) {
      mainImg.style.opacity = '0.25';
      setTimeout(() => { mainImg.src = st.img; mainImg.style.opacity = '1'; }, 140);
    }
    setT('styleTimeBadge', st.time);
    setT('stylePriceBadge', st.price);
    setT('styleTitle', st.title);
    setT('styleDesc', st.desc);
  }

  document.querySelectorAll('[data-st]').forEach((btn) => {
    btn.addEventListener('click', () => applyStyle(Number(btn.dataset.st) || 0));
  });

  document.querySelectorAll('[data-mg]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-mg]').forEach((b) => b.classList.toggle('is-active', b === btn));
    });
  });

  function renderBarbers() {
    const box = document.getElementById('barbersList');
    if (!box) return;
    box.innerHTML = BARBERS.map((b) => `
      <button class="barber-card ${b.id === activeBarberId ? 'is-sel' : ''}" data-bid="${b.id}">
        <strong>${b.name}</strong>
        <span>${b.role}</span>
        <small>${b.branch}</small>
      </button>
    `).join('');
    box.querySelectorAll('[data-bid]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeBarberId = btn.dataset.bid;
        const bar = BARBERS.find((x) => x.id === activeBarberId);
        if (bar) {
          setT('bqAuthor', bar.author);
          setT('bqText', bar.quote);
        }
        renderBarbers();
        renderPriceCalc();
      });
    });
  }
  renderBarbers();

  const btnToPrice = document.getElementById('btnStyleToPrice');
  if (btnToPrice) {
    btnToPrice.addEventListener('click', () => {
      const st = STYLES[activeStyleIdx];
      if (st && st.calcId) {
        pickedMenu.clear();
        pickedMenu.add(st.calcId);
      }
      renderPriceCalc();
      goToScreen(3);
    });
  }
}

/* ==================== 5. 4-BRANCH UNIFIED HUB ==================== */
function syncBranchSelection() {
  const b = BRANCHES[activeBranchIdx] || BRANCHES[0];
  const col = document.getElementById('branchesCardsCol');
  if (col) {
    col.innerHTML = BRANCHES.map((item, i) => `
      <button class="br-card ${i === activeBranchIdx ? 'is-active' : ''}" data-br-idx="${i}">
        <div class="brc-top"><span>0${i + 1} · КРАСНОДАР</span><em>${item.rating}</em></div>
        <h3>${item.title}</h3>
        <p>${item.note}</p>
      </button>
    `).join('');
    col.querySelectorAll('[data-br-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeBranchIdx = Number(btn.dataset.brIdx) || 0;
        syncBranchSelection();
      });
    });
  }

  const setT = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
  setT('bdTag', b.tag);
  setT('bdAddress', b.address);
  setT('bdNote', b.note);

  const iframe = document.getElementById('branchMapIframe');
  const nextSrc = `https://yandex.ru/map-widget/v1/?ll=${b.lon}%2C${b.lat}&z=16&pt=${b.lon}%2C${b.lat}%2Cpm2gnm`;
  if (iframe && iframe.getAttribute('src') !== nextSrc) {
    iframe.setAttribute('src', nextSrc);
  }

  document.querySelectorAll('[data-pbr]').forEach((btn) => {
    btn.classList.toggle('is-active', Number(btn.dataset.pbr) === activeBranchIdx);
  });
  renderPriceCalc();
}

function initBranchesHub() {
  syncBranchSelection();
  const btn = document.getElementById('btnBranchToCalc');
  if (btn) btn.addEventListener('click', () => goToScreen(3));
}

/* ==================== 6. PRICELIST CALCULATOR ==================== */
function renderPriceCalc() {
  const grid = document.getElementById('priceGrid2');
  const itemsEl = document.getElementById('ctItems');
  const brLbl = document.getElementById('ctBranchLbl');
  const mPill = document.getElementById('ctMasterPill');
  const timeEl = document.getElementById('ctTime');
  const totEl = document.getElementById('ctTotal');
  const preEl = document.getElementById('ctMsgPreview');
  const tgLink = document.getElementById('ctTgLink');
  const waLink = document.getElementById('ctWaLink');
  const inp = document.getElementById('clubClientInput');

  const branch = BRANCHES[activeBranchIdx] || BRANCHES[0];
  const barber = BARBERS.find((b) => b.id === activeBarberId) || BARBERS[0];

  if (grid) {
    const visible = activeCat === 'all' ? MENU : MENU.filter((m) => m.cat === activeCat);
    grid.innerHTML = visible.map((m) => {
      const on = pickedMenu.has(m.id);
      return `
        <button class="p-item ${on ? 'is-sel' : ''}" data-mid="${m.id}">
          <div>
            <div class="pi-top"><span class="pi-tag">${m.tag}</span><span class="pi-chk">✓</span></div>
            <div class="pi-name">${m.name}</div>
            <div class="pi-desc">${m.desc}</div>
          </div>
          <div class="pi-foot">
            <strong>${fmt(m.price)}</strong>
            <span>${m.mins ? `~${m.mins} мин` : 'в наличии'}</span>
          </div>
        </button>
      `;
    }).join('');
    grid.querySelectorAll('[data-mid]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.mid;
        if (pickedMenu.has(id)) pickedMenu.delete(id);
        else pickedMenu.add(id);
        renderPriceCalc();
      });
    });
  }

  const chosen = MENU.filter((m) => pickedMenu.has(m.id));
  let sum = 0, mins = 0;
  if (itemsEl) {
    if (!chosen.length) {
      itemsEl.innerHTML = `<div class="cti-row"><span>Выберите услуги слева</span><strong>0 ₽</strong></div>`;
    } else {
      itemsEl.innerHTML = chosen.map((m) => {
        sum += m.price;
        mins += m.mins;
        return `<div class="cti-row"><span>${m.name}</span><strong>${fmt(m.price)}</strong></div>`;
      }).join('');
    }
  }

  if (brLbl) brLbl.textContent = `КЛУБНЫЙ ТАЛОН · ${branch.short.toUpperCase()}`;
  if (mPill) mPill.textContent = `Барбер: ${barber.name}`;
  if (timeEl) timeEl.textContent = mins ? `~${mins} мин` : 'Самовывоз / уход';
  if (totEl) totEl.textContent = fmt(sum);

  const cTxt = inp && inp.value.trim() ? inp.value.trim() : 'подскажите ближайшие окна';
  const lines = chosen.map((c) => `• ${c.name}`).join('\n') || '• Хочу записаться на стрижку';
  const msg =
    `Здравствуйте! Хочу записаться в GENTLEMEN'S (${branch.short}):\n` +
    `Барбер: ${barber.name} · Гость / время: ${cTxt}\n` +
    `${lines}\n` +
    `Итого ориентир: ${fmt(sum)}. Есть свободное кресло?`;

  if (preEl) preEl.textContent = msg;
  const enc = encodeURIComponent(msg);
  if (tgLink) tgLink.href = `https://t.me/gentelemens_barbershop?text=${enc}`;
  if (waLink) waLink.href = `https://wa.me/79189612020?text=${enc}`;
}

function initPriceControls() {
  document.querySelectorAll('[data-pbr]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeBranchIdx = Number(btn.dataset.pbr) || 0;
      syncBranchSelection();
    });
  });

  document.querySelectorAll('[data-pcat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCat = btn.dataset.pcat;
      document.querySelectorAll('[data-pcat]').forEach((b) => b.classList.toggle('is-active', b === btn));
      renderPriceCalc();
    });
  });

  const inp = document.getElementById('clubClientInput');
  if (inp) inp.addEventListener('input', renderPriceCalc);

  renderPriceCalc();
}

/* ==================== 7. LIVE TELEGRAM-BOT DEMO FOR 4-BRANCH NETWORK ==================== */
function initGentBot() {
  const chat = document.getElementById('gentBotChat');
  if (!chat) return;

  const REPLIES = {
    branch: {
      user: '📍 Выбрать из 4 филиалов',
      bot: 'Добро пожаловать в GENTLEMEN\'S! Выберите удобный филиал:\n\n1️⃣ Венецианская, 8 (Немецкая деревня)\n2️⃣ Византийская, 7 (Европея)\n3️⃣ Шоссе Нефтяников, 17\n4️⃣ пгт. Яблоновский, Гагарина, 93\n\nГость выбирает точку в 1 клик и сразу видит свободные кресла!',
    },
    master: {
      user: '✂️ Окна к Родиону / Артёму',
      bot: 'Свободные окна на Венецианской, 8:\n• Родион: завтра 12:30 · 16:00 · 19:00\n• Артём: сегодня 19:30 · завтра 11:00 · 17:30\n• Наталья (взрослые + дети): завтра 10:30 · 15:00\n\nЗаявка уходит напрямую в график филиала без звонков!',
    },
    gift: {
      user: '🎁 Бокс Morgan\'s 1873',
      bot: 'Подарочный бокс Morgan\'s England (Since 1873) в наличии во всех 4 филиалах:\n• Шампунь + Кондиционер + Matt Paste — 4 500 ₽\n• Или электронный сертификат на любую стрижку за 1 минуту прямо в боте 🎁',
    },
    rebook: {
      user: '🔁 Авто-возврат через 21 день',
      bot: '💈 Привет от GENTLEMEN\'S!\nПрошло ровно 3 недели после стрижки у Родиона — пора освежить фейд и бороду.\n\nНажмите кнопку ниже, чтобы забронировать ваше любимое время в 1 клик (кофе уже греется ☕️)\n\n[✂️ Повторить визит к Родиону]',
    },
  };

  function addBubble(text, cls) {
    const el = document.createElement('div');
    el.className = `gb-msg ${cls}`;
    el.textContent = text;
    chat.appendChild(el);
    chat.scrollTop = chat.scrollHeight;
  }

  addBubble('Привет! Это живой макет Telegram-бота для сети GENTLEMEN\'S (4 филиала) 💈\n\nБот разводит гостей по 4 точкам, записывает к любимому барберу и сам возвращает клиентов каждые 21 день. Потыкайте кнопки ниже 👇', 'bot');

  document.querySelectorAll('[data-gb]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const r = REPLIES[btn.dataset.gb];
      if (!r) return;
      addBubble(r.user, 'user');
      setTimeout(() => addBubble(r.bot, 'bot'), 200);
    });
  });
}

/* ==================== BOOT ==================== */
document.addEventListener('DOMContentLoaded', () => {
  initClubEmbers();
  initNav();
  initHero();
  initStyleStudio();
  initBranchesHub();
  initPriceControls();
  initGentBot();
});
