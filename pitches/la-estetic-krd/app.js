/* ==========================================================================
   LA ESTETIC — Parisian Haute Cosmetology & Lumenis M22 Atelier Engine
   Frameless Azure Silk Intro · Pearl Cursor · Hyaluronic Light Aura Canvas
   Live Lumenis M22 Optical Wavelength Prism Canvas · Personal Beauty Card
   Silk Marquee Reviews · On-Demand Nemetskaya Derevnya Map · Concierge 24/7
   ========================================================================== */

(() => {
  'use strict';

  const WA_BASE = 'https://wa.me/79398817918';
  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouch = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;

  /* ------------------------------------------------------------------------
     1. Frameless Azure Silk Veil Intro & Sticky Header + Secret Card Parallax
     ------------------------------------------------------------------------ */
  const azureVeil = document.getElementById('azureVeil');
  function dismissVeil() {
    if (!azureVeil || azureVeil.classList.contains('is-gone')) return;
    azureVeil.classList.add('is-gone');
    setTimeout(() => { azureVeil.hidden = true; }, 840);
  }
  if (azureVeil) {
    if (prefersReduced) {
      azureVeil.hidden = true;
    } else {
      azureVeil.addEventListener('click', dismissVeil);
      setTimeout(dismissVeil, 1340);
    }
  }

  const parisNav = document.getElementById('parisNav');
  const secretCard = document.getElementById('secretCard');
  function onScroll() {
    const y = window.scrollY || 0;
    if (parisNav) parisNav.classList.toggle('is-scrolled', y > 36);
    if (secretCard && !prefersReduced && y < window.innerHeight * 1.3) {
      secretCard.style.transform = `translate3d(0, ${(-y * 0.085).toFixed(1)}px, 0)`;
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ------------------------------------------------------------------------
     2. Pearl Cursor + Magnetic Buttons + 3D Glass Tilt
     ------------------------------------------------------------------------ */
  if (!isTouch && !prefersReduced) {
    const pc = document.getElementById('pearlCursor');
    let mx = -100, my = -100, cx = -100, cy = -100;

    window.addEventListener('pointermove', (e) => {
      mx = e.clientX;
      my = e.clientY;
      if (pc && !pc.classList.contains('is-on')) pc.classList.add('is-on');
    });
    function movePearl() {
      cx += (mx - cx) * 0.16;
      cy += (my - cy) * 0.16;
      if (pc) {
        pc.style.left = `${cx.toFixed(1)}px`;
        pc.style.top = `${cy.toFixed(1)}px`;
      }
      requestAnimationFrame(movePearl);
    }
    requestAnimationFrame(movePearl);

    const sel = 'a, button, .pr-tab, .b-card';
    document.addEventListener('pointerover', (e) => {
      if (pc && e.target.closest(sel)) pc.classList.add('is-big');
    });
    document.addEventListener('pointerout', (e) => {
      if (pc && e.target.closest(sel)) pc.classList.remove('is-big');
    });

    document.querySelectorAll('[data-mag]').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) * 0.15;
        const dy = (e.clientY - (r.top + r.height / 2)) * 0.17;
        el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      });
      el.addEventListener('pointerleave', () => { el.style.transform = ''; });
    });

    document.querySelectorAll('[data-tilt-glass]').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(1100px) rotateX(${(-py * 8).toFixed(2)}deg) rotateY(${(px * 9).toFixed(2)}deg) translateY(-4px)`;
      });
      card.addEventListener('pointerleave', () => { card.style.transform = ''; });
    });
  }

  /* ------------------------------------------------------------------------
     3. SCENE 1: Hyaluronic Pearl Light Drops Canvas (#silkAuraCanvas)
     ------------------------------------------------------------------------ */
  (function initSilkAura() {
    const canvas = document.getElementById('silkAuraCanvas');
    if (!canvas || prefersReduced) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0, h = 0, vis = true;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const orbs = [];

    function resize() {
      const r = canvas.getBoundingClientRect();
      w = Math.max(1, r.width);
      h = Math.max(1, r.height);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function seed() {
      orbs.length = 0;
      for (let i = 0; i < 18; i++) {
        orbs.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: 22 + Math.random() * 76,
          vx: (Math.random() - 0.5) * 0.25,
          vy: -0.12 - Math.random() * 0.22,
          phase: Math.random() * Math.PI * 2,
          alpha: 0.08 + Math.random() * 0.12
        });
      }
    }
    resize();
    seed();
    window.addEventListener('resize', () => { resize(); seed(); });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver((e) => { vis = e[0].isIntersecting; }, { threshold: 0.02 }).observe(canvas);
    }

    let t = 0;
    function frame() {
      if (vis) {
        t += 0.012;
        ctx.clearRect(0, 0, w, h);
        for (let i = 0; i < orbs.length; i++) {
          const o = orbs[i];
          o.y += o.vy;
          o.x += o.vx + Math.sin(t + o.phase) * 0.25;
          if (o.y + o.r < -20) { o.y = h + o.r; o.x = Math.random() * w; }
          const grad = ctx.createRadialGradient(o.x - o.r * 0.25, o.y - o.r * 0.25, 2, o.x, o.y, o.r);
          grad.addColorStop(0, `rgba(255, 255, 255, ${(o.alpha * 1.4).toFixed(3)})`);
          grad.addColorStop(0.55, `rgba(118, 176, 210, ${o.alpha.toFixed(3)})`);
          grad.addColorStop(1, 'rgba(118, 176, 210, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(o.x, o.y, o.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  })();

  /* ------------------------------------------------------------------------
     4. SCENE 2: Live Optical Lumenis M22 Wavelength Prism Canvas (#m22PrismCanvas)
     ------------------------------------------------------------------------ */
  const SKIN_PROTOCOLS = {
    rosacea: {
      waveLabel: 'SPECTRUM · LUMENIS M22 IPL 515–590 NM',
      title: 'Фототерапия Lumenis M22 против розацеа, купероза и сосудов',
      desc: 'Авторская методика Ларисы Александровны на оригинальной платформе Lumenis M22 деликатно убирает сосудистую сетку, покраснения и следы розацеа без повреждения кожи.',
      items: [
        ['Фотоомоложение M22 (лицо, 1 процедура)', '2 500 ₽'],
        ['Курс M22 (4 процедуры — стойкий ровный тон)', '8 000 ₽'],
        ['Успокаивающая карбокситерапия', 'от 2 000 ₽']
      ],
      price: '2 500 ₽ · курс 8 000 ₽',
      c1: '#76B0D2',
      c2: '#38BDF8',
      c3: '#F472B6',
      freq: 0.024
    },
    lifting: {
      waveLabel: 'COLLAGEN ARCHITECTURE · RADIESSE CaHA 3 ML',
      title: 'Коллагеностимуляция Radiesse и чёткий овал лица',
      desc: 'Гидроксиапатит кальция запускает выработку собственного молодого коллагена, возвращая коже плотность, чёткий контур и естественный лифтинг без эффекта отёчности.',
      items: [
        ['Коллагеностимуляция Радиесс (3 мл)', '35 000 ₽'],
        ['Ботулинотерапия Миотокс (мягкая мимика)', 'от 200 ₽ / ед'],
        ['Фракционное обновление ResurFX M22', 'по плану врача']
      ],
      price: '35 000 ₽ (Radiesse 3 мл)',
      c1: '#A8D5EE',
      c2: '#E2C290',
      c3: '#60A5FA',
      freq: 0.017
    },
    lips: {
      waveLabel: 'HYALURONIC GLOW · CYTOCARE 715 & MIRALINE',
      title: 'Биоревитализация сияния и деликатные естественные губы',
      desc: 'Аккуратная работа без гиперкоррекции: глубокое увлажнение, упругость кожи и красивые натуральные контуры губ с подробным разбором всех этапов до процедуры.',
      items: [
        ['Биоревитализация Cytocare S Line 715', '13 000 ₽'],
        ['Контурная пластика MIRALINE DEEP', '9 000 ₽'],
        ['Биоревитализация Миралайн гидро (2 мл)', '7 500 ₽']
      ],
      price: 'от 7 500 до 13 000 ₽',
      c1: '#A8D5EE',
      c2: '#F9A8D4',
      c3: '#C084FC',
      freq: 0.021
    },
    clean: {
      waveLabel: 'DERMA RENEWAL · HOLY LAND & PEELS',
      title: 'Глубокая чистота пор, сияние и обновление кожи',
      desc: 'Деликатная чистка на профессиональной косметике Holy Land и современные пилинги возвращают коже свежесть, ровный рельеф и здоровое сияние без долгого шелушения.',
      items: [
        ['Комплексная чистка лица (Holy Land)', '3 000 ₽'],
        ['Ретиноевый (жёлтый) пилинг', '4 000 ₽'],
        ['Ультразвуковая чистка / Миндальный пилинг', '2 500 ₽']
      ],
      price: 'от 2 500 до 4 000 ₽',
      c1: '#BAE6FD',
      c2: '#76B0D2',
      c3: '#5EEAD4',
      freq: 0.028
    },
    body: {
      waveLabel: 'BODY CONTOURING · LPG EVOLITE & ENDOPRO',
      title: 'Аппаратное моделирование силуэта и лимфодренаж',
      desc: 'Оригинальные аппараты LPG Evolite и сфера-массаж Эндопро снимают отёчность, возвращают упругость коже тела и мягко моделируют контуры с комфортным стартом.',
      items: [
        ['LPG-массаж на аппарате Evolite', 'от 1 700 ₽'],
        ['Массаж сферами Эндопро (пробная 30 мин)', 'от 1 000 ₽'],
        ['Полный сеанс сфера-массажа Эндопро', '2 000 ₽']
      ],
      price: 'от 1 000 до 2 000 ₽',
      c1: '#76B0D2',
      c2: '#818CF8',
      c3: '#38BDF8',
      freq: 0.019
    }
  };

  let curSkin = 'rosacea';
  let prismPulse = 0;

  const prismWaveLabel = document.getElementById('prismWaveLabel');
  const prismTitle = document.getElementById('prismTitle');
  const prismDesc = document.getElementById('prismDesc');
  const prismItems = document.getElementById('prismItems');
  const prismPrice = document.getElementById('prismPrice');
  const prismWaBtn = document.getElementById('prismWaBtn');

  function selectSkin(key) {
    const p = SKIN_PROTOCOLS[key];
    if (!p) return;
    curSkin = key;
    prismPulse = 1;

    document.querySelectorAll('#prismTabs .pr-tab').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.skin === key);
    });

    if (prismWaveLabel) prismWaveLabel.textContent = p.waveLabel;
    if (prismTitle) prismTitle.textContent = p.title;
    if (prismDesc) prismDesc.textContent = p.desc;
    if (prismPrice) prismPrice.textContent = p.price;
    if (prismItems) {
      prismItems.innerHTML = p.items.map(([n, pr]) => `<div><span>${n}</span><b>${pr}</b></div>`).join('');
    }
    const msg = `Здравствуйте, Лариса Александровна! Выбрала на сайте La Estetic протокол «${p.title}» (${p.price}). Подскажите, пожалуйста, ближайшие свободные окна в Немецкой деревне?`;
    if (prismWaBtn) prismWaBtn.href = `${WA_BASE}?text=${encodeURIComponent(msg)}`;
  }

  document.querySelectorAll('#prismTabs .pr-tab').forEach((btn) => {
    btn.addEventListener('click', () => selectSkin(btn.dataset.skin));
  });
  selectSkin('rosacea');

  (function initPrismCanvas() {
    const canvas = document.getElementById('m22PrismCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let vis = true;
    if ('IntersectionObserver' in window) {
      new IntersectionObserver((e) => { vis = e[0].isIntersecting; }, { threshold: 0.02 }).observe(canvas);
    }

    let t = 0;
    function loop() {
      if (vis) {
        prismPulse *= 0.94;
        t += prefersReduced ? 0 : (0.025 + prismPulse * 0.06);
        const W = 560, H = 230;
        ctx.clearRect(0, 0, W, H);
        const p = SKIN_PROTOCOLS[curSkin] || SKIN_PROTOCOLS.rosacea;

        // Luminous spectrum glow behind optical beam
        const bg = ctx.createRadialGradient(W * 0.55, H * 0.42, 10, W * 0.55, H * 0.42, 230);
        bg.addColorStop(0, `${p.c1}44`);
        bg.addColorStop(0.55, `${p.c3}1C`);
        bg.addColorStop(1, 'rgba(8, 18, 28, 0)');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, W, H);

        // 5 Smooth Optical Light Waves (Lumenis M22 IPL Spectrum)
        const colors = [p.c1, p.c2, p.c3, '#FFFFFF', p.c1];
        for (let k = 0; k < 5; k++) {
          ctx.beginPath();
          const baseY = 76 + k * 14;
          const amp = 16 + k * 4 + prismPulse * 14;
          for (let x = 0; x <= W; x += 8) {
            const env = Math.sin((x / W) * Math.PI);
            const y = baseY + Math.sin(x * p.freq + t * (1 + k * 0.18) + k * 0.9) * amp * env;
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.strokeStyle = colors[k];
          ctx.globalAlpha = k === 3 ? 0.55 : 0.36;
          ctx.lineWidth = k === 3 ? 1.8 : 1.3;
          ctx.stroke();
        }
        ctx.globalAlpha = 1;
      }
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
  })();

  /* ------------------------------------------------------------------------
     5. SCENE 4: Parisian Beauty Menu (12 Real Exact Prices) + Beauty Card
     ------------------------------------------------------------------------ */
  const SERVICES = [
    // inject
    { id: 'radiesse', cat: 'inject', tag: 'КОЛЛАГЕН · ПРЕМИУМ', title: 'Радиесс (Radiesse 3 мл)', desc: 'Мощная коллагеностимуляция, уплотнение кожи и чёткий естественный овал лица.', price: 35000, label: '35 000 ₽' },
    { id: 'cytocare', cat: 'inject', tag: 'БИОРЕВИТАЛИЗАЦИЯ', title: 'Cytocare S Line 715', desc: 'Французский комплекс гиалуроновой кислоты для сияния, тонуса и свежести кожи.', price: 13000, label: '13 000 ₽' },
    { id: 'miraline_deep', cat: 'inject', tag: 'КОНТУРНАЯ ПЛАСТИКА', title: 'Контурная пластика MIRALINE DEEP', desc: 'Деликатная гармонизация губ и черт лица без эффекта перегрузки.', price: 9000, label: '9 000 ₽' },
    { id: 'miraline_hydro', cat: 'inject', tag: 'УВЛАЖНЕНИЕ 2 МЛ', title: 'Миралайн гидро (2 мл)', desc: 'Глубокое насыщение влагой, разглаживание мелкой сетки и мягкий блеск.', price: 7500, label: '7 500 ₽' },
    { id: 'miotoks', cat: 'inject', tag: 'БОТУЛИНОТЕРАПИЯ', title: 'Миотокс (за единицу)', desc: 'Мягкое расслабление мимических морщин с сохранением живой выразительности.', price: 200, label: 'от 200 ₽ / ед' },
    // m22
    { id: 'm22_course', cat: 'm22', tag: 'ХИТ · РОЗАЦЕА И ТОН', title: 'Фотоомоложение M22 (курс 4 процедуры)', desc: 'Оригинальный Lumenis M22: убирает сосуды, розацеа, пигментацию и выравнивает кожу.', price: 8000, label: '8 000 ₽' },
    { id: 'm22_one', cat: 'm22', tag: 'LUMENIS M22 · ЛИЦО', title: 'Фотоомоложение M22 (1 процедура)', desc: 'Быстрое обновление тона и сияние кожи без реабилитации.', price: 2500, label: '2 500 ₽' },
    { id: 'carboxy', cat: 'm22', tag: 'АППАРАТНЫЙ УХОД', title: 'Карбокситерапия лица', desc: 'Насыщение тканей кислородом, свежий цвет лица и снятие отёчности.', price: 2500, label: '2 000 – 2 500 ₽' },
    // care
    { id: 'hl_clean', cat: 'care', tag: 'HOLY LAND', title: 'Комплексная чистка лица (HL)', desc: 'Атравматичное очищение пор, успокаивающие маски и сияющий финиш.', price: 3000, label: '3 000 ₽' },
    { id: 'retinol', cat: 'care', tag: 'ОБНОВЛЕНИЕ КОЖИ', title: 'Ретиноевый пилинг', desc: 'Выраженный anti-age эффект, сужение пор и ровный бархатный рельеф.', price: 4000, label: '4 000 ₽' },
    { id: 'uz_peel', cat: 'care', tag: 'ДЕЛИКАТНЫЙ УХОД', title: 'Ультразвуковая чистка / Миндальный пилинг', desc: 'Мягкое обновление даже для самой чувствительной кожи.', price: 2500, label: '2 500 ₽' },
    // body
    { id: 'lpg', cat: 'body', tag: 'LPG EVOLITE', title: 'LPG-массаж тела (Evolite)', desc: 'Лимфодренаж, упругость кожи и моделирование стройного силуэта.', price: 1700, label: 'от 1 700 ₽' },
    { id: 'spheres', cat: 'body', tag: 'ЭНДОПРО', title: 'Сфера-массаж Эндопро (пробный / полный)', desc: 'Глубокая проработка тканей сферами: лёгкость в ногах и подтянутые контуры.', price: 2000, label: '1 000 – 2 000 ₽' }
  ];

  const SRV_MAP = Object.fromEntries(SERVICES.map((s) => [s.id, s]));
  const pickedSrv = new Set(['m22_course', 'hl_clean']);
  let curBcat = 'inject';

  const beautyGrid = document.getElementById('beautyGrid');
  const bcCount = document.getElementById('bcCount');
  const bcPicked = document.getElementById('bcPicked');
  const bcTotal = document.getElementById('bcTotal');
  const bcWaBtn = document.getElementById('bcWaBtn');

  function fmt(n) {
    return `${n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} ₽`;
  }

  function syncBeautyCard() {
    const list = Array.from(pickedSrv).map((id) => SRV_MAP[id]).filter(Boolean);
    const sum = list.reduce((a, b) => a + b.price, 0);

    if (bcCount) bcCount.textContent = String(list.length);
    if (bcPicked) {
      bcPicked.textContent = list.length
        ? list.map((it) => it.title).join(' · ')
        : 'Нажмите на процедуры выше, чтобы собрать свою карту красоты';
    }
    if (bcTotal) bcTotal.textContent = fmt(sum);

    const lines = list.length
      ? list.map((it) => `• ${it.title} (${it.label})`).join('\n')
      : '• Первичная консультация косметолога';

    const msg =
      `Здравствуйте, Лариса Александровна! Собрала карту процедур на сайте La Estetic:\n${lines}\n` +
      `Ориентир: ${fmt(sum)}.\nПодскажите, пожалуйста, свободные окна в Немецкой деревне (ул. Скандинавская, 1к4)?`;

    if (bcWaBtn) bcWaBtn.href = `${WA_BASE}?text=${encodeURIComponent(msg)}`;
  }

  function renderBeautyGrid(cat) {
    curBcat = cat;
    if (!beautyGrid) return;
    const list = SERVICES.filter((s) => s.cat === cat);
    beautyGrid.innerHTML = list.map((s) => {
      const on = pickedSrv.has(s.id);
      return `
        <button type="button" class="b-card ${on ? 'is-picked' : ''}" data-sid="${s.id}">
          <div>
            <div class="bc-top">
              <span>${s.tag}</span>
              <span class="bc-plus">${on ? '✓' : '+'}</span>
            </div>
            <h3 style="margin-top: 12px;">${s.title}</h3>
            <p style="margin-top: 8px;">${s.desc}</p>
          </div>
          <div class="bc-price">${s.label}</div>
        </button>
      `;
    }).join('');

    beautyGrid.querySelectorAll('.b-card').forEach((card) => {
      card.addEventListener('click', () => {
        const id = card.dataset.sid;
        if (pickedSrv.has(id)) pickedSrv.delete(id);
        else pickedSrv.add(id);
        renderBeautyGrid(curBcat);
        syncBeautyCard();
      });
    });
  }

  document.querySelectorAll('#bmTabs .bm-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#bmTabs .bm-tab').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      renderBeautyGrid(btn.dataset.bcat || 'inject');
    });
  });

  renderBeautyGrid('inject');
  syncBeautyCard();

  /* ------------------------------------------------------------------------
     6. Seamless Marquee Duplications + On-Demand Nemetskaya Derevnya Map
     ------------------------------------------------------------------------ */
  const coutureRibbon = document.getElementById('coutureRibbon');
  if (coutureRibbon) coutureRibbon.innerHTML += coutureRibbon.innerHTML;

  const silkMarquee = document.getElementById('silkMarquee');
  if (silkMarquee) silkMarquee.innerHTML += silkMarquee.innerHTML;

  const ndMapToggle = document.getElementById('ndMapToggle');
  const ndMapBox = document.getElementById('ndMapBox');
  const ndMapFrame = document.getElementById('ndMapFrame');

  if (ndMapToggle && ndMapBox && ndMapFrame) {
    ndMapToggle.addEventListener('click', () => {
      const show = ndMapBox.hidden;
      if (show && !ndMapFrame.src && ndMapFrame.dataset.src) {
        ndMapFrame.src = ndMapFrame.dataset.src;
      }
      ndMapBox.hidden = !show;
      ndMapToggle.textContent = show ? 'Скрыть Яндекс Карту' : 'Показать Яндекс Карту';
    });
  }

  /* ------------------------------------------------------------------------
     7. Floating Beauty Concierge 24/7
     ------------------------------------------------------------------------ */
  const beautyFab = document.getElementById('beautyFab');
  const beautyDrawer = document.getElementById('beautyDrawer');
  const beautyClose = document.getElementById('beautyClose');
  const beautyFeed = document.getElementById('beautyFeed');
  const beautyPad = document.getElementById('beautyPad');

  if (beautyFab && beautyDrawer) beautyFab.addEventListener('click', () => { beautyDrawer.hidden = !beautyDrawer.hidden; });
  if (beautyClose && beautyDrawer) beautyClose.addEventListener('click', () => { beautyDrawer.hidden = true; });

  const BEAUTY_QA = {
    m22: {
      q: 'Фотоомоложение M22',
      a: '✨ Работаем на оригинальном аппарате Lumenis M22 (IPL + ResurFX): фотоомоложение лица — 2 500 ₽, выгодный курс из 4 процедур — 8 000 ₽.\nОтлично справляется с розацеа, сосудами и пигментацией!'
    },
    radiesse: {
      q: 'Коллаген Radiesse (3 мл)',
      a: '💎 Препарат Радиесс 3 мл — 35 000 ₽. Запускает собственный коллаген, укрепляет овал лица и дарит естественный свежий лифтинг без эффекта маски.'
    },
    lips: {
      q: 'Губы и Cytocare 715',
      a: '🌸 Деликатная контурная пластика Miraline Deep — 9 000 ₽, биоревитализация Cytocare S Line 715 — 13 000 ₽, Миралайн гидро (2 мл) — 7 500 ₽. Лариса Александровна всегда подробно разбирает каждый шаг перед процедурой.'
    },
    body: {
      q: 'LPG Evolite и Сферы',
      a: '🦋 LPG-массаж на аппарате Evolite — от 1 700 ₽, сфера-массаж Эндопро — от 1 000 ₽ (пробный 30 мин) / 2 000 ₽ полный сеанс.\nНапишите в WhatsApp +7 (939) 881-79-18 — подберём удобное окно!'
    }
  };

  let busy = false;
  function hhmm() {
    const d = new Date();
    return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  }

  if (beautyPad && beautyFeed) {
    beautyPad.querySelectorAll('.bdr-key').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (busy) return;
        const item = BEAUTY_QA[btn.dataset.bk];
        if (!item) return;
        busy = true;

        const u = document.createElement('div');
        u.className = 'bdr-msg is-user';
        u.innerHTML = `${item.q}<em>${hhmm()}</em>`;
        beautyFeed.appendChild(u);
        beautyFeed.scrollTop = beautyFeed.scrollHeight;

        setTimeout(() => {
          const b = document.createElement('div');
          b.className = 'bdr-msg is-bot';
          b.innerHTML = `${item.a.replace(/\n/g, '<br>')}<em>${hhmm()}</em>`;
          beautyFeed.appendChild(b);
          beautyFeed.scrollTop = beautyFeed.scrollHeight;
          busy = false;
        }, 460);
      });
    });
  }

  /* ------------------------------------------------------------------------
     8. GSAP 3.12 + ScrollTrigger Editorial Motion
     ------------------------------------------------------------------------ */
  function initGsap() {
    if (prefersReduced || !window.gsap) return;
    const gsap = window.gsap;
    if (window.ScrollTrigger) gsap.registerPlugin(window.ScrollTrigger);

    gsap.from('.js-ln', {
      yPercent: 118,
      duration: 1.0,
      stagger: 0.11,
      delay: 0.88,
      ease: 'power4.out'
    });
    gsap.from('.js-in', {
      y: 24,
      opacity: 0,
      duration: 0.9,
      stagger: 0.09,
      delay: 1.0,
      ease: 'power3.out',
      clearProps: 'transform,opacity'
    });

    if (window.ScrollTrigger) {
      document.querySelectorAll('.js-clip').forEach((el, i) => {
        gsap.from(el, {
          clipPath: 'inset(12% 0% 12% 0% round 26px)',
          y: 30,
          opacity: 0,
          duration: 0.88,
          delay: i * 0.06,
          ease: 'power3.out',
          clearProps: 'clipPath,transform,opacity',
          scrollTrigger: { trigger: el, start: 'top 86%', once: true }
        });
      });

      document.querySelectorAll('.js-reveal').forEach((el) => {
        gsap.from(el, {
          y: 30,
          opacity: 0,
          duration: 0.84,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: el, start: 'top 86%', once: true }
        });
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGsap);
  } else {
    initGsap();
  }
})();
