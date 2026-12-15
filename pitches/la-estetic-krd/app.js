/* ============================================================================
   LA ESTETIC v2 — LUMIÈRE & SOIE (HAUTE COUTURE CINEMA ENGINE)
   60fps Liquid Silk Ocean · Sparkle Trail · Scroll-Pinned Cinema Portal ·
   Interactive 3D Sapphire Prism M22 Lab · Draggable 3D Runway · 3D Foil VIP Card
   ============================================================================ */
(() => {
  'use strict';

  const WA_BASE = 'https://wa.me/79398817918?text=';
  const TG_URL = 'https://t.me/+79398817918';
  const isTouch = window.matchMedia('(hover: none), (pointer: coarse)').matches;
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fmtRub = (n) => new Intl.NumberFormat('ru-RU').format(Math.round(n)) + ' ₽';

  const $ = (id) => document.getElementById(id);

  /* --------------------------------------------------------------------------
     TOAST UTILITY
     -------------------------------------------------------------------------- */
  let toastTimer = null;
  function showToast(text) {
    const el = $('toast');
    if (!el) return;
    el.textContent = text;
    el.hidden = false;
    el.style.opacity = '1';
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.style.opacity = '0';
      setTimeout(() => { el.hidden = true; }, 260);
    }, 2600);
  }

  /* --------------------------------------------------------------------------
     0. FRAMELESS IRIS BLOOM INTRO & HERO ENTRANCE CHOREOGRAPHY
     -------------------------------------------------------------------------- */
  function runIntro() {
    const veil = $('irisVeil');
    if (!veil) return;

    const finish = () => {
      veil.style.display = 'none';
      veil.remove();
    };

    if (typeof gsap === 'undefined' || prefersReduced) {
      setTimeout(finish, 450);
      return;
    }

    gsap.set('.js-hero-ln', { yPercent: 112 });
    gsap.set('.js-hero-in', { y: 26, opacity: 0 });

    const tl = gsap.timeline({ delay: 1.05 });
    tl.to('.iris-core', { scale: 1.08, opacity: 0, duration: 0.45, ease: 'power2.in' })
      .to(veil, {
        clipPath: 'circle(0% at 50% 50%)',
        duration: 0.92,
        ease: 'power4.inOut',
        onComplete: finish
      }, '-=0.18')
      .to('.js-hero-ln', {
        yPercent: 0,
        duration: 1.0,
        stagger: 0.11,
        ease: 'power4.out'
      }, '-=0.52')
      .to('.js-hero-in', {
        y: 0,
        opacity: 1,
        duration: 0.85,
        stagger: 0.08,
        ease: 'power3.out'
      }, '-=0.72');
  }

  /* --------------------------------------------------------------------------
     1. TOP SILK PROGRESS BAR & NAV SCROLL STATE
     -------------------------------------------------------------------------- */
  function initScrollChrome() {
    const bar = $('lightProgress');
    const nav = $('coutureNav');

    const update = () => {
      const scrollY = window.scrollY || window.pageYOffset;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      if (bar) bar.style.transform = `scaleX(${Math.min(1, Math.max(0, scrollY / max))})`;
      if (nav) nav.classList.toggle('is-scrolled', scrollY > 40);
    };

    window.addEventListener('scroll', update, { passive: true });
    update();
  }

  /* --------------------------------------------------------------------------
     2. CUSTOM PEARL CURSOR + AMBIENT SPARKLE TRAIL CANVAS (DESKTOP)
     -------------------------------------------------------------------------- */
  function initCursorAndSparkles() {
    if (isTouch || prefersReduced) return;

    const dot = $('cursorDot');
    const halo = $('cursorHalo');
    const label = $('cursorLabel');
    const canvas = $('sparkleTrailCanvas');
    if (!dot || !halo || !canvas) return;

    const ctx = canvas.getContext('2d');
    let cw = 0, ch = 0;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cw = window.innerWidth;
      ch = window.innerHeight;
      canvas.width = Math.round(cw * dpr);
      canvas.height = Math.round(ch * dpr);
      canvas.style.width = cw + 'px';
      canvas.style.height = ch + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    let mx = cw / 2, my = ch / 2;
    let hx = mx, hy = my;
    let visible = false;
    const sparks = [];
    let lastSpawn = 0;

    window.addEventListener('pointermove', (e) => {
      mx = e.clientX;
      my = e.clientY;
      if (!visible) {
        visible = true;
        dot.style.opacity = '1';
        halo.style.opacity = '1';
      }
      dot.style.left = mx + 'px';
      dot.style.top = my + 'px';

      const now = performance.now();
      if (now - lastSpawn > 28 && sparks.length < 36) {
        lastSpawn = now;
        sparks.push({
          x: mx + (Math.random() - 0.5) * 10,
          y: my + (Math.random() - 0.5) * 10,
          vx: (Math.random() - 0.5) * 0.65,
          vy: -0.35 - Math.random() * 0.65,
          size: 1.4 + Math.random() * 2.4,
          life: 1,
          hue: Math.random() > 0.45 ? '240, 217, 181' : '167, 220, 250'
        });
      }
    }, { passive: true });

    document.addEventListener('pointerover', (e) => {
      if (e.target.closest('.lc-bottom-hud')) {
        halo.classList.remove('is-labeled');
        return;
      }
      const target = e.target.closest('[data-cursor]');
      if (target && label) {
        label.textContent = target.getAttribute('data-cursor') || '';
        halo.classList.add('is-labeled');
      }
    });

    document.addEventListener('pointerout', (e) => {
      const target = e.target.closest('[data-cursor]');
      if (target && !target.contains(e.relatedTarget)) {
        halo.classList.remove('is-labeled');
      }
    });

    const tick = () => {
      hx += (mx - hx) * 0.16;
      hy += (my - hy) * 0.16;
      halo.style.left = hx + 'px';
      halo.style.top = hy + 'px';

      ctx.clearRect(0, 0, cw, ch);
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.life -= 0.026;
        if (s.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = s.life * 0.85;
        ctx.fillStyle = `rgba(${s.hue}, 1)`;
        ctx.beginPath();
        // 4-point couture diamond star
        const r = s.size * s.life;
        ctx.moveTo(s.x, s.y - r * 2.1);
        ctx.quadraticCurveTo(s.x, s.y, s.x + r * 2.1, s.y);
        ctx.quadraticCurveTo(s.x, s.y, s.x, s.y + r * 2.1);
        ctx.quadraticCurveTo(s.x, s.y, s.x - r * 2.1, s.y);
        ctx.quadraticCurveTo(s.x, s.y, s.x, s.y - r * 2.1);
        ctx.fill();
        ctx.restore();
      }

      requestAnimationFrame(tick);
    };
    tick();
  }

  /* --------------------------------------------------------------------------
     3. MAGNETIC BUTTONS & 3D TILT CARDS
     -------------------------------------------------------------------------- */
  function initMagneticsAndTilt() {
    if (isTouch) return;

    document.querySelectorAll('[data-mag]').forEach((btn) => {
      btn.addEventListener('pointermove', (e) => {
        const r = btn.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) * 0.22;
        const dy = (e.clientY - (r.top + r.height / 2)) * 0.22;
        btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      });
      btn.addEventListener('pointerleave', () => {
        btn.style.transform = 'translate3d(0, 0, 0)';
      });
    });

    document.querySelectorAll('[data-tilt-3d]').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        const rx = (0.5 - py) * 10;
        const ry = (px - 0.5) * 11;
        card.style.setProperty('--mx', (px * 100).toFixed(1) + '%');
        card.style.setProperty('--my', (py * 100).toFixed(1) + '%');
        card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateZ(6px)`;
      });
      card.addEventListener('pointerleave', () => {
        card.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateZ(0)';
      });
    });
  }

  /* --------------------------------------------------------------------------
     4. SCENE 1: 60FPS LIQUID SAPPHIRE SILK & DIAMOND BOKEH OCEAN CANVAS
     -------------------------------------------------------------------------- */
  function initHeroSilkOcean() {
    const canvas = $('silkOceanCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let w = 0, h = 0;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth || window.innerWidth;
      h = canvas.clientHeight || window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    let ptrX = 0.62, ptrY = 0.42;
    let curX = ptrX, curY = ptrY;

    window.addEventListener('pointermove', (e) => {
      ptrX = e.clientX / Math.max(1, window.innerWidth);
      ptrY = e.clientY / Math.max(1, window.innerHeight);
    }, { passive: true });

    const orbs = Array.from({ length: 42 }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      r: 1.5 + Math.random() * 5.2,
      vy: 0.00018 + Math.random() * 0.00034,
      phase: Math.random() * Math.PI * 2,
      color: i % 3 === 0 ? '240, 217, 181' : i % 3 === 1 ? '167, 220, 250' : '246, 200, 214'
    }));

    const ribbons = [
      { y: 0.32, amp: 54, freq: 0.0032, speed: 0.55, color: 'rgba(124, 196, 238, 0.20)', width: 1.6 },
      { y: 0.46, amp: 72, freq: 0.0025, speed: -0.42, color: 'rgba(240, 217, 181, 0.22)', width: 1.8 },
      { y: 0.62, amp: 60, freq: 0.0038, speed: 0.68, color: 'rgba(246, 200, 214, 0.16)', width: 1.3 },
      { y: 0.74, amp: 44, freq: 0.0044, speed: -0.52, color: 'rgba(167, 220, 250, 0.14)', width: 1.1 }
    ];

    let t = 0;
    const draw = () => {
      t += prefersReduced ? 0.003 : 0.015;
      curX += (ptrX - curX) * 0.04;
      curY += (ptrY - curY) * 0.04;

      ctx.clearRect(0, 0, w, h);

      // Interactive moving serum-light caustic glow following pointer
      const gx = curX * w;
      const gy = curY * h;
      const g1 = ctx.createRadialGradient(gx, gy, 10, gx, gy, Math.max(w, h) * 0.42);
      g1.addColorStop(0, 'rgba(167, 220, 250, 0.19)');
      g1.addColorStop(0.42, 'rgba(240, 217, 181, 0.09)');
      g1.addColorStop(1, 'rgba(4, 9, 20, 0)');
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, w, h);

      // Liquid couture silk waves (layered luminous strokes)
      ribbons.forEach((rb, idx) => {
        for (let layer = 0; layer < 4; layer++) {
          ctx.beginPath();
          const baseY = rb.y * h + (curY - 0.5) * (65 + idx * 14) + layer * 9;
          for (let x = 0; x <= w; x += 18) {
            const dist = Math.abs(x - gx) / Math.max(1, w);
            const mouseLift = Math.exp(-dist * 4.5) * 42 * Math.sin(t * 2 + idx);
            const y = baseY
              + Math.sin(x * rb.freq + t * rb.speed + layer * 0.45) * rb.amp
              + Math.cos(x * rb.freq * 0.6 - t * 0.7 + idx) * (rb.amp * 0.38)
              + mouseLift;
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.strokeStyle = rb.color;
          ctx.lineWidth = rb.width * (1 - layer * 0.18);
          ctx.stroke();
        }
      });

      // Rising diamond bokeh & serum pearls
      orbs.forEach((o) => {
        o.y -= o.vy;
        if (o.y < -0.05) { o.y = 1.05; o.x = Math.random(); }
        const ox = o.x * w + Math.sin(t + o.phase) * 24 + (curX - 0.5) * 32;
        const oy = o.y * h;
        const pulse = 0.45 + 0.55 * Math.sin(t * 1.8 + o.phase);
        const rad = ctx.createRadialGradient(ox, oy, 0, ox, oy, o.r * 3.4);
        rad.addColorStop(0, `rgba(${o.color}, ${(0.72 * pulse).toFixed(3)})`);
        rad.addColorStop(0.5, `rgba(${o.color}, ${(0.22 * pulse).toFixed(3)})`);
        rad.addColorStop(1, `rgba(${o.color}, 0)`);
        ctx.fillStyle = rad;
        ctx.beginPath();
        ctx.arc(ox, oy, o.r * 3.4, 0, Math.PI * 2);
        ctx.fill();
      });

      requestAnimationFrame(draw);
    };
    draw();
  }

  /* --------------------------------------------------------------------------
     5. HERO LIVE COVER PORTRAIT SWITCHER + INFINITE RIBBON CLONE
     -------------------------------------------------------------------------- */
  function initHeroPortraitSwitcher() {
    const frames = [
      {
        src: 'assets/founder-secret.jpg',
        tag: '01 · СЕКРЕТ МОЛОДОСТИ',
        title: 'Эффект, который заметен только по сиянию кожи'
      },
      {
        src: 'assets/founder-m22.jpg',
        tag: '02 · ОРИГИНАЛЬНЫЙ LUMENIS M22',
        title: 'Израильская фототерапия от розацеа, сосудов и пигментации'
      },
      {
        src: 'assets/founder-resurfx.jpg',
        tag: '03 · ФРАКЦИОННЫЙ RESURFX',
        title: 'Обновление текстуры кожи и лифтинг без долгой реабилитации'
      }
    ];

    const img = $('heroMainImg');
    const tag = $('heroCapTag');
    const title = $('heroCapTitle');
    const flash = $('archFlash');
    const portal = $('heroPortal');
    const switcher = $('coverSwitcher');
    if (!img || !switcher) return;

    let current = 0;

    const setFrame = (idx) => {
      current = (idx + frames.length) % frames.length;
      const f = frames[current];

      switcher.querySelectorAll('.cs-pill').forEach((btn, i) => {
        btn.classList.toggle('is-active', i === current);
      });

      if (flash && typeof gsap !== 'undefined') {
        gsap.killTweensOf(flash);
        gsap.fromTo(flash, { opacity: 0.85 }, { opacity: 0, duration: 0.72, ease: 'power2.out' });
      }
      img.src = f.src;
      if (tag) tag.textContent = f.tag;
      if (title) title.textContent = f.title;
    };

    switcher.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-frame]');
      if (!btn) return;
      setFrame(Number(btn.dataset.frame));
    });

    if (portal) {
      portal.addEventListener('click', () => setFrame(current + 1));
    }

    // Clone ribbon once for seamless infinite marquee
    const ribbon = $('heroRibbonTrack');
    if (ribbon) ribbon.innerHTML += ribbon.innerHTML;
  }

  /* --------------------------------------------------------------------------
     6. SCENE 2: SCROLL-PINNED CINEMA PORTAL (3 ACTS METAMORPHOSIS)
     -------------------------------------------------------------------------- */
  function initCinemaPortal() {
    const acts = [
      {
        num: '01',
        badge: 'ОРИГИНАЛЬНАЯ ПЛАТФОРМА LUMENIS · ИЗРАИЛЬ',
        title: 'Спокойная, чистая кожа <em>без розацеа, сосудов и пигментации</em>',
        desc: 'Не «аналог», а оригинальный Lumenis M22. Деликатный световой фильтр подбирается точно под ваш фототип — кожа начинает светиться изнутри без боли и выпадения из ритма жизни.'
      },
      {
        num: '02',
        badge: 'RADIESSE 3 ML · CYTOCARE 715 · RESURFX',
        title: 'Естественная архитектура лица — <em>без эффекта маски</em>',
        desc: 'Коллагеностимуляция Radiesse, биоревитализация Cytocare S Line 715 и деликатная пластика Miraline Deep сохраняют живую мимику и возвращают чёткий молодой контур.'
      },
      {
        num: '03',
        badge: '20+ МЕЖДУНАРОДНЫХ ДИПЛОМОВ · ГЕРМАНИЯ И ИТАЛИЯ',
        title: 'Авторский почерк, <em>ради которого едут из других городов</em>',
        desc: 'Лариса Александровна постоянно проходит обучение в школах Германии и Италии (Vagheggi, Aptos, Hyalual) — постоянные гостьи приезжают к ней в Немецкую деревню даже из Новороссийска.'
      }
    ];

    const frame = $('portalFrame');
    const sticky = $('portalSticky');
    const actNum = $('portalActNum');
    const badge = $('portalBadge');
    const title = $('portalTitle');
    const desc = $('portalDesc');
    const rail = $('portalRailFill');
    const btns = $('portalActBtns');
    if (!frame || !sticky) return;

    const slides = Array.from(frame.querySelectorAll('.pf-slide'));
    let activeAct = 0;

    const showAct = (idx) => {
      if (idx === activeAct && slides[idx]?.classList.contains('is-active')) return;
      activeAct = idx;
      const a = acts[idx];
      slides.forEach((s, i) => s.classList.toggle('is-active', i === idx));
      if (btns) {
        btns.querySelectorAll('.ph-btn').forEach((b, i) => b.classList.toggle('is-active', i === idx));
      }
      if (actNum) actNum.textContent = a.num;
      if (badge) badge.textContent = a.badge;
      if (title) title.innerHTML = a.title;
      if (desc) desc.textContent = a.desc;
      if (rail) rail.style.height = ((idx + 1) / acts.length * 100) + '%';
    };

    if (btns) {
      btns.addEventListener('click', (e) => {
        const b = e.target.closest('[data-go-act]');
        if (!b) return;
        showAct(Number(b.dataset.goAct));
      });
    }

    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined' && window.innerWidth >= 1024 && !prefersReduced) {
      gsap.registerPlugin(ScrollTrigger);

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: '#cinema-portal',
          start: 'top top',
          end: '+=210%',
          pin: true,
          scrub: 0.7,
          onUpdate: (self) => {
            const p = self.progress;
            if (rail) rail.style.height = Math.max(12, p * 100).toFixed(1) + '%';
            const nextAct = p < 0.36 ? 0 : p < 0.70 ? 1 : 2;
            showAct(nextAct);
          }
        }
      });

      tl.fromTo(frame,
        { width: '78vw', height: '78vh', borderRadius: '44px' },
        { width: '100vw', height: '100vh', borderRadius: '0px', duration: 0.45, ease: 'power2.out' }
      ).to(frame, { duration: 0.55 });
    }
  }

  /* --------------------------------------------------------------------------
     7. SCENE 3: INTERACTIVE 3D SAPPHIRE PRISM LABORATORY (LUMENIS M22 CANVAS)
     -------------------------------------------------------------------------- */
  function initOpticalPrismLab() {
    const MODES = {
      rosacea: {
        wave: 'SPECTRUM · LUMENIS M22 · IPL 560–590 NM',
        tag: 'АВТОРСКИЙ ПРОТОКОЛ ЛАРИСЫ АЛЕКСАНДРОВНЫ',
        title: 'Фототерапия Lumenis M22 против розацеа, купероза и покраснений',
        desc: 'Избирательный световой импульс оригинальной платформы Lumenis M22 бережно закрывает расширенные сосуды и убирает красноту, не травмируя кожу. Именно за этой методикой приходят после лет безуспешных походов по другим клиникам.',
        price: '2 500 ₽ · курс 4 проц. — 8 000 ₽',
        glow: 'rgba(124, 196, 238, 0.36)',
        glow2: 'rgba(240, 217, 181, 0.26)',
        accent: '#8CD3FA',
        beamHue: [196, 40, 210],
        metrics: [96, 91, 98],
        steps: [
          ['Фотоомоложение Lumenis M22 (лицо)', '2 500 ₽'],
          ['Курс M22 из 4 процедур (выгода)', '8 000 ₽'],
          ['Реабилитация и комфорт', '0 дней простоя']
        ],
        waText: 'Здравствуйте! Интересует фотоомоложение на оригинальном Lumenis M22 (розацеа/ровный тон) в La Estetic.'
      },
      radiesse: {
        wave: 'COLLAGEN MATRIX · RADIESSE CaHA · 3.0 ML',
        tag: 'ВЕКТОРНЫЙ ЛИФТИНГ И КОЛЛАГЕНОСТИМУЛЯЦИЯ',
        title: 'Коллагеновый каркас Radiesse (3 мл) для чёткого овала лица',
        desc: 'Гидроксиапатит кальция запускает выработку собственного молодого коллагена, уплотняет ткани и подтягивает нижнюю треть лица без лишнего объёма и отёчности — эффект нарастает и держится 12–18 месяцев.',
        price: '35 000 ₽ (шприц 3 мл)',
        glow: 'rgba(240, 217, 181, 0.38)',
        glow2: 'rgba(207, 168, 114, 0.24)',
        accent: '#F0D9B5',
        beamHue: [38, 48, 28],
        metrics: [93, 99, 95],
        steps: [
          ['Коллагеностимуляция Radiesse (3 мл)', '35 000 ₽'],
          ['Ботулинотерапия Миотокс (доп.)', 'от 200 ₽ / ед'],
          ['Длительность лифтинг-эффекта', '12–18 месяцев']
        ],
        waText: 'Здравствуйте! Хочу записаться на консультацию и коллагеностимуляцию Radiesse (3 мл) к Ларисе Александровне.'
      },
      lips: {
        wave: 'HYALURONIC GLOW · CYTOCARE 715 & MIRALINE',
        tag: 'ДЕЛИКАТНАЯ ЭСТЕТИКА И СИЯНИЕ',
        title: 'Биоревитализация Cytocare 715 и деликатные естественные губы',
        desc: 'Французский коктейль Cytocare S Line 715 стирает следы усталости и наполняет кожу зеркальным блеском, а мягкий филлер Miraline Deep создаёт увлажнённые, аккуратные губы с идеальным контуром.',
        price: 'от 7 500 ₽ · Cytocare 715 — 13 000 ₽',
        glow: 'rgba(246, 200, 214, 0.36)',
        glow2: 'rgba(167, 220, 250, 0.24)',
        accent: '#F6C8D6',
        beamHue: [338, 355, 205],
        metrics: [97, 94, 99],
        steps: [
          ['Биоревитализация Cytocare S Line 715', '13 000 ₽'],
          ['Контурная пластика MIRALINE DEEP', '9 000 ₽'],
          ['Биоревитализация Миралайн гидро (2 мл)', '7 500 ₽']
        ],
        waText: 'Здравствуйте! Интересует биоревитализация Cytocare 715 или контурная пластика губ Miraline Deep в La Estetic.'
      },
      clean: {
        wave: 'PURE TEXTURE · HOLY LAND & RETINOL PEEL',
        tag: 'ПРОФЕССИОНАЛЬНЫЙ УХОД И ОБНОВЛЕНИЕ',
        title: 'Комплексная чистка Holy Land, ретиноевый пилинг и карбокситерапия',
        desc: 'Израильская космецевтика Holy Land бережно очищает поры без красноты и следов, а ретиноевый и миндальный пилинги выравнивают рельеф и возвращают коже свежий бархатный тон.',
        price: '2 500 – 4 000 ₽',
        glow: 'rgba(122, 232, 212, 0.34)',
        glow2: 'rgba(124, 196, 238, 0.26)',
        accent: '#8CF0DC',
        beamHue: [168, 190, 145],
        metrics: [98, 89, 97],
        steps: [
          ['Комплексная чистка лица (Holy Land)', '3 000 ₽'],
          ['Ретиноевый (жёлтый) пилинг', '4 000 ₽'],
          ['УЗ-чистка / Миндальный / Карбокси', '2 500 ₽']
        ],
        waText: 'Здравствуйте! Хочу записаться на чистку Holy Land или пилинг в La Estetic (Немецкая деревня).'
      },
      body: {
        wave: 'SILHOUETTE 360° · LPG EVOLITE & ЭНДОПРО',
        tag: 'СКУЛЬПТУРА ТЕЛА И ЛИМФОДРЕНАЖ',
        title: 'Аппаратное моделирование силуэта LPG Evolite и сфера-массаж Эндопро',
        desc: 'Микровибрация сфер Эндопро и вакуумно-роликовый LPG Evolite убирают отёчность уже после первого сеанса, подтягивают кожу и дарят ощущение невероятной лёгкости во всём теле.',
        price: 'от 1 000 ₽ · LPG — 1 700 ₽',
        glow: 'rgba(176, 152, 248, 0.35)',
        glow2: 'rgba(124, 196, 238, 0.26)',
        accent: '#C4B3FF',
        beamHue: [255, 215, 285],
        metrics: [92, 97, 94],
        steps: [
          ['LPG-массаж на аппарате Evolite', 'от 1 700 ₽'],
          ['Сфера-массаж тела Эндопро', '1 000 – 2 000 ₽'],
          ['Видимый лимфодренаж и лёгкость', 'с 1-го сеанса']
        ],
        waText: 'Здравствуйте! Интересует курс LPG Evolite и сфера-массажа Эндопро в La Estetic.'
      }
    };

    const sec = $('light-lab');
    const tabs = $('labTabs');
    const canvas = $('crystalLabCanvas');
    const wrap = $('labCanvasWrap');
    const fireBtn = $('firePulseBtn');
    if (!sec || !canvas || !wrap) return;

    const ctx = canvas.getContext('2d');
    let cw = 0, ch = 0;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cw = wrap.clientWidth || 720;
      ch = wrap.clientHeight || 520;
      canvas.width = Math.round(cw * dpr);
      canvas.height = Math.round(ch * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    let modeKey = 'rosacea';
    let mode = MODES[modeKey];
    let mouseNx = 0.5, mouseNy = 0.45;
    let curNx = 0.5, curNy = 0.45;
    let pulseWave = 0; // 0..1 active shockwave energy
    const bursts = [];

    // 3D collagen / serum cellular field nodes
    const nodes = Array.from({ length: 44 }, (_, i) => ({
      rx: (i % 11) / 10,
      ry: Math.floor(i / 11) / 3,
      phase: Math.random() * Math.PI * 2,
      glow: 0
    }));

    function spawnPulse(originX, originY) {
      pulseWave = 1.0;
      const cx = originX ?? cw * 0.46;
      const cy = originY ?? ch * 0.45;
      for (let i = 0; i < 42; i++) {
        const ang = (Math.PI * 2 * i) / 42 + Math.random() * 0.25;
        const spd = 2.0 + Math.random() * 5.2;
        bursts.push({
          x: cx,
          y: cy,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          r: 1.6 + Math.random() * 3.0,
          life: 1,
          hue: mode.beamHue[i % mode.beamHue.length]
        });
      }
      nodes.forEach((n) => { n.glow = 1; });

      // Animate metrics up dramatically on pulse
      const mIds = ['mTone', 'mFirm', 'mGlow'];
      mIds.forEach((id, idx) => {
        const el = $(id);
        if (!el) return;
        const target = mode.metrics[idx];
        const start = Math.max(70, target - 16);
        const startT = performance.now();
        const step = (now) => {
          const p = Math.min(1, (now - startT) / 680);
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent = Math.round(start + (target - start) * eased) + '%';
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      });
    }

    function applyMode(key) {
      if (!MODES[key]) return;
      modeKey = key;
      mode = MODES[key];
      sec.setAttribute('data-mode', key);
      sec.style.setProperty('--lab-glow', mode.glow);
      sec.style.setProperty('--lab-glow-2', mode.glow2);
      sec.style.setProperty('--lab-accent', mode.accent);

      if (tabs) {
        tabs.querySelectorAll('.crystal-tab').forEach((b) => {
          b.classList.toggle('is-active', b.dataset.mode === key);
        });
      }

      if ($('labWavePill')) $('labWavePill').textContent = mode.wave;
      if ($('labDossierTag')) $('labDossierTag').textContent = mode.tag;
      if ($('labTitle')) $('labTitle').textContent = mode.title;
      if ($('labDesc')) $('labDesc').textContent = mode.desc;
      if ($('labPrice')) $('labPrice').textContent = mode.price;
      if ($('labWaBtn')) $('labWaBtn').href = WA_BASE + encodeURIComponent(mode.waText);

      const stepsBox = $('labSteps');
      if (stepsBox) {
        stepsBox.innerHTML = mode.steps.map(([label, val]) => `
          <div class="ld-step"><span>${label}</span><strong>${val}</strong></div>
        `).join('');
      }

      spawnPulse(cw * 0.45, ch * 0.44);
    }

    if (tabs) {
      tabs.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-mode]');
        if (!btn) return;
        applyMode(btn.dataset.mode);
      });
    }

    if (fireBtn) {
      fireBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        spawnPulse(cw * 0.45, ch * 0.44);
        showToast(`✦ Импульс ${mode.wave.split('·')[1]?.trim() || 'M22'} активирован`);
      });
    }

    wrap.addEventListener('pointermove', (e) => {
      const r = wrap.getBoundingClientRect();
      mouseNx = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
      mouseNy = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
    });

    wrap.addEventListener('click', (e) => {
      if (e.target.closest('button')) return;
      const r = wrap.getBoundingClientRect();
      spawnPulse(e.clientX - r.left, e.clientY - r.top);
    });

    // 3D Octahedral Sapphire Crystal vertices
    const crystalVerts = [
      [0, -1.25, 0],
      [0.95, 0, 0],
      [0, 0, 0.95],
      [-0.95, 0, 0],
      [0, 0, -0.95],
      [0, 1.25, 0]
    ];
    const crystalFaces = [
      [0, 1, 2], [0, 2, 3], [0, 3, 4], [0, 4, 1],
      [5, 2, 1], [5, 3, 2], [5, 4, 3], [5, 1, 4]
    ];

    let t = 0;
    const render = () => {
      t += prefersReduced ? 0.005 : 0.018;
      curNx += (mouseNx - curNx) * 0.07;
      curNy += (mouseNy - curNy) * 0.07;
      pulseWave *= 0.945;

      ctx.clearRect(0, 0, cw, ch);

      const cx = cw * 0.44;
      const cy = ch * 0.44;
      const scale = Math.min(cw, ch) * 0.24;
      const hueMain = mode.beamHue[0];
      const hueSec = mode.beamHue[1];
      const hueThird = mode.beamHue[2];

      // Ambient sapphire energy nebula behind crystal
      const aura = ctx.createRadialGradient(cx, cy, 10, cx, cy, scale * (2.4 + pulseWave * 0.9));
      aura.addColorStop(0, `hsla(${hueMain}, 88%, 74%, ${(0.34 + pulseWave * 0.35).toFixed(3)})`);
      aura.addColorStop(0.45, `hsla(${hueSec}, 80%, 72%, ${(0.14 + pulseWave * 0.16).toFixed(3)})`);
      aura.addColorStop(1, 'rgba(5, 13, 28, 0)');
      ctx.fillStyle = aura;
      ctx.fillRect(0, 0, cw, ch);

      // 1. Incoming pure white optical laser beam from left
      const inY = cy + (curNy - 0.5) * 120;
      const beamGrad = ctx.createLinearGradient(0, inY, cx, cy);
      beamGrad.addColorStop(0, 'rgba(255, 255, 255, 0.05)');
      beamGrad.addColorStop(0.6, 'rgba(255, 252, 245, 0.72)');
      beamGrad.addColorStop(1, 'rgba(255, 255, 255, 0.98)');

      ctx.save();
      ctx.strokeStyle = beamGrad;
      ctx.lineWidth = 3.2 + pulseWave * 4.5;
      ctx.shadowColor = '#FFFFFF';
      ctx.shadowBlur = 18 + pulseWave * 24;
      ctx.beginPath();
      ctx.moveTo(0, inY);
      ctx.lineTo(cx - scale * 0.15, cy);
      ctx.stroke();
      ctx.restore();

      // 2. Refracted 7-strand spectral silk dispersion fan exiting right
      for (let i = 0; i < 7; i++) {
        const frac = (i - 3) / 3;
        const spreadY = cy + frac * (ch * 0.30) + (0.5 - curNy) * 70;
        const hue = i % 3 === 0 ? hueMain : i % 3 === 1 ? hueSec : hueThird;
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(cx + scale * 0.1, cy);
        for (let step = 1; step <= 24; step++) {
          const p = step / 24;
          const x = cx + scale * 0.1 + p * (cw - cx);
          const wave = Math.sin(p * 8.5 - t * 3.8 + i * 0.75) * (8 + p * 16 + pulseWave * 14);
          const y = cy + (spreadY - cy) * p + wave;
          ctx.lineTo(x, y);
        }
        const gRay = ctx.createLinearGradient(cx, cy, cw, spreadY);
        gRay.addColorStop(0, `hsla(${hue}, 95%, 84%, ${(0.72 + pulseWave * 0.25).toFixed(3)})`);
        gRay.addColorStop(0.65, `hsla(${hue}, 88%, 72%, ${(0.32 + pulseWave * 0.2).toFixed(3)})`);
        gRay.addColorStop(1, `hsla(${hue}, 85%, 65%, 0)`);
        ctx.strokeStyle = gRay;
        ctx.lineWidth = (2.4 - Math.abs(frac) * 0.9) + pulseWave * 2.2;
        ctx.stroke();
        ctx.restore();
      }

      // 3. 3D Dermis / Collagen Cellular Matrix in lower 30% of canvas
      const matTop = ch * 0.68;
      const matH = ch * 0.19;
      ctx.save();
      for (let row = 0; row < 4; row++) {
        ctx.beginPath();
        for (let col = 0; col < 11; col++) {
          const n = nodes[row * 11 + col];
          n.glow *= 0.965;
          const x = cw * 0.08 + n.rx * cw * 0.84;
          const lift = Math.sin(t * 2.2 + n.phase + col * 0.5) * (6 + n.glow * 10);
          const y = matTop + n.ry * matH + lift;
          if (col === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = `hsla(${hueSec}, 84%, 78%, ${(0.18 + pulseWave * 0.38).toFixed(3)})`;
        ctx.lineWidth = 1.15;
        ctx.stroke();
      }
      nodes.forEach((n, idx) => {
        const x = cw * 0.08 + n.rx * cw * 0.84;
        const y = matTop + n.ry * matH + Math.sin(t * 2.2 + n.phase + idx * 0.5) * (6 + n.glow * 10);
        const r = 2 + n.glow * 3.4;
        ctx.fillStyle = `hsla(${idx % 2 === 0 ? hueMain : hueSec}, 95%, 84%, ${(0.4 + n.glow * 0.55).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.restore();

      // 4. 3D Rotating Sapphire Crystal Prism (centerpiece!)
      const rotY = t * 0.65 + (curNx - 0.5) * 2.2;
      const rotX = 0.35 + (curNy - 0.5) * 1.1;
      const cosY = Math.cos(rotY), sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX), sinX = Math.sin(rotX);

      const projected = crystalVerts.map(([vx, vy, vz]) => {
        const x1 = vx * cosY - vz * sinY;
        const z1 = vx * sinY + vz * cosY;
        const y2 = vy * cosX - z1 * sinX;
        const z2 = vy * sinX + z1 * cosX;
        const persp = 3.4 / (3.4 + z2);
        return {
          x: cx + x1 * scale * persp,
          y: cy + y2 * scale * persp,
          z: z2
        };
      });

      const sortedFaces = crystalFaces.map((f, idx) => {
        const avgZ = (projected[f[0]].z + projected[f[1]].z + projected[f[2]].z) / 3;
        return { f, idx, avgZ };
      }).sort((a, b) => b.avgZ - a.avgZ);

      sortedFaces.forEach(({ f, idx, avgZ }) => {
        const p0 = projected[f[0]];
        const p1 = projected[f[1]];
        const p2 = projected[f[2]];
        const light = Math.max(0.15, Math.min(1, 0.55 - avgZ * 0.45 + pulseWave * 0.35));
        const faceHue = idx % 2 === 0 ? hueMain : hueSec;

        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y);
        ctx.lineTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.closePath();

        ctx.fillStyle = `hsla(${faceHue}, 82%, ${Math.round(52 + light * 36)}%, ${(0.18 + light * 0.26).toFixed(3)})`;
        ctx.fill();
        ctx.strokeStyle = `hsla(${faceHue}, 95%, 88%, ${(0.45 + light * 0.48).toFixed(3)})`;
        ctx.lineWidth = 1.25;
        ctx.stroke();
      });

      // Shockwave rings when pulse fires
      if (pulseWave > 0.03) {
        const ringR = (1 - pulseWave) * Math.max(cw, ch) * 0.52;
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, ringR, 0, Math.PI * 2);
        ctx.strokeStyle = `hsla(${hueSec}, 95%, 86%, ${(pulseWave * 0.72).toFixed(3)})`;
        ctx.lineWidth = 2.5 * pulseWave;
        ctx.stroke();
        ctx.restore();
      }

      // Burst particles
      for (let i = bursts.length - 1; i >= 0; i--) {
        const b = bursts[i];
        b.x += b.vx;
        b.y += b.vy;
        b.vx *= 0.97;
        b.vy *= 0.97;
        b.life -= 0.022;
        if (b.life <= 0) {
          bursts.splice(i, 1);
          continue;
        }
        ctx.fillStyle = `hsla(${b.hue}, 96%, 84%, ${b.life.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r * b.life, 0, Math.PI * 2);
        ctx.fill();
      }

      requestAnimationFrame(render);
    };

    applyMode('rosacea');
    render();
  }

  /* --------------------------------------------------------------------------
     8. SCENE 4: DRAGGABLE 3D RUNWAY LOOKBOOK + FULLSCREEN LIGHTBOX
     -------------------------------------------------------------------------- */
  function initRunwayAndLightbox() {
    const viewport = $('runwayViewport');
    const prevBtn = $('lbPrev');
    const nextBtn = $('lbNext');
    const lightbox = $('lightbox');
    const lbxImg = $('lbxImg');
    const lbxCaption = $('lbxCaption');
    const lbxCounter = $('lbxCounter');
    const lbxClose = $('lbxClose');
    const lbxPrev = $('lbxPrev');
    const lbxNext = $('lbxNext');
    if (!viewport) return;

    const cards = Array.from(viewport.querySelectorAll('.rw-card'));
    const gallery = cards.map((card) => ({
      src: card.querySelector('img')?.getAttribute('src') || '',
      alt: card.querySelector('img')?.getAttribute('alt') || '',
      title: card.querySelector('figcaption strong')?.textContent || ''
    }));

    // Drag to scroll with click protection
    let isDown = false;
    let startX = 0;
    let scrollStart = 0;
    let dragged = false;

    viewport.addEventListener('pointerdown', (e) => {
      isDown = true;
      dragged = false;
      startX = e.pageX;
      scrollStart = viewport.scrollLeft;
      viewport.classList.add('is-dragging');
    });

    window.addEventListener('pointermove', (e) => {
      if (!isDown) return;
      const dx = e.pageX - startX;
      if (Math.abs(dx) > 6) dragged = true;
      viewport.scrollLeft = scrollStart - dx * 1.25;
    });

    window.addEventListener('pointerup', () => {
      isDown = false;
      viewport.classList.remove('is-dragging');
    });

    if (prevBtn) prevBtn.addEventListener('click', () => viewport.scrollBy({ left: -400, behavior: 'smooth' }));
    if (nextBtn) nextBtn.addEventListener('click', () => viewport.scrollBy({ left: 400, behavior: 'smooth' }));

    // Lightbox modal
    let lbxIndex = 0;
    const openLightbox = (idx) => {
      if (!lightbox || !lbxImg) return;
      lbxIndex = (idx + gallery.length) % gallery.length;
      const item = gallery[lbxIndex];
      lbxImg.src = item.src;
      lbxImg.alt = item.alt;
      if (lbxCaption) lbxCaption.textContent = item.title;
      if (lbxCounter) lbxCounter.textContent = `${String(lbxIndex + 1).padStart(2, '0')} / ${String(gallery.length).padStart(2, '0')}`;
      lightbox.hidden = false;
      document.body.style.overflow = 'hidden';
    };

    const closeLightbox = () => {
      if (!lightbox) return;
      lightbox.hidden = true;
      document.body.style.overflow = '';
    };

    cards.forEach((card, idx) => {
      card.addEventListener('click', () => {
        if (dragged) return;
        openLightbox(idx);
      });
    });

    if (lbxClose) lbxClose.addEventListener('click', closeLightbox);
    if (lbxPrev) lbxPrev.addEventListener('click', () => openLightbox(lbxIndex - 1));
    if (lbxNext) lbxNext.addEventListener('click', () => openLightbox(lbxIndex + 1));
    if (lightbox) {
      lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
      });
    }

    window.addEventListener('keydown', (e) => {
      if (!lightbox || lightbox.hidden) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') openLightbox(lbxIndex - 1);
      if (e.key === 'ArrowRight') openLightbox(lbxIndex + 1);
    });
  }

  /* --------------------------------------------------------------------------
     9. SCENE 5: JEWELRY BEAUTY MENU + LIVE 3D HOLOGRAPHIC VIP CARD
     -------------------------------------------------------------------------- */
  function initRitualAndVipCard() {
    const MENU = [
      { id: 'radiesse', cat: 'inject', name: 'Коллагеностимуляция Radiesse (3 мл)', desc: 'Векторный лифтинг и плотный коллагеновый каркас на 12–18 месяцев', price: 35000, label: '35 000 ₽' },
      { id: 'cytocare', cat: 'inject', name: 'Биоревитализация Cytocare S Line 715', desc: 'Премиальный французский коктейль: мгновенное зеркальное сияние', price: 13000, label: '13 000 ₽' },
      { id: 'miraline_deep', cat: 'inject', name: 'Контурная пластика MIRALINE DEEP', desc: 'Деликатное увеличение и увлажнение губ или коррекция носогубных складок', price: 9000, label: '9 000 ₽' },
      { id: 'miraline_hydro', cat: 'inject', name: 'Биоревитализация Миралайн гидро (2 мл)', desc: 'Глубокое насыщение гиалуроновой кислотой, мягкость и упругость', price: 7500, label: '7 500 ₽' },
      { id: 'miotoks', cat: 'inject', name: 'Ботулинотерапия Миотокс (20 ед.)', desc: 'Расслабление мимических морщин с сохранением живого взгляда (от 200 ₽/ед)', price: 4000, label: 'от 200 ₽/ед' },

      { id: 'm22_course', cat: 'm22', name: 'Фотоомоложение Lumenis M22 (курс 4 проц.)', desc: 'Авторский протокол от розацеа, сосудов и пигментации на оригинальном M22', price: 8000, label: '8 000 ₽' },
      { id: 'm22_one', cat: 'm22', name: 'Фотоомоложение Lumenis M22 (1 сеанс · лицо)', desc: 'Деликатное выравнивание тона и сияние кожи без реабилитации', price: 2500, label: '2 500 ₽' },

      { id: 'hl_clean', cat: 'care', name: 'Комплексная чистка лица (Holy Land)', desc: 'Атравматичное очищение пор на израильской космецевтике Holy Land', price: 3000, label: '3 000 ₽' },
      { id: 'retinol', cat: 'care', name: 'Ретиноевый (жёлтый) пилинг', desc: 'Интенсивное обновление, осветление пигментации и лифтинг-эффект', price: 4000, label: '4 000 ₽' },
      { id: 'carboxy', cat: 'care', name: 'Карбокситерапия лица', desc: 'Мгновенный кислородный лифтинг и свежий цвет кожи перед важным выходом', price: 2500, label: '2 500 ₽' },
      { id: 'mandelic', cat: 'care', name: 'УЗ-чистка или миндальный пилинг', desc: 'Мягкое обновление даже для чувствительной и реактивной кожи', price: 2500, label: '2 500 ₽' },

      { id: 'lpg', cat: 'body', name: 'LPG-массаж тела на аппарате Evolite', desc: 'Подтяжка кожи, антицеллюлитный эффект и моделирование контуров', price: 1700, label: 'от 1 700 ₽' },
      { id: 'endopro', cat: 'body', name: 'Сфера-массаж тела Эндопро', desc: 'Глубокий лимфодренаж микросферами — лёгкость и минус отёки с 1-го раза', price: 1500, label: '1 000–2 000 ₽' }
    ];

    const picked = new Set(['m22_course', 'hl_clean']);
    let activeCat = 'inject';

    const tabsWrap = $('rmTabs');
    const tabGlow = $('rmTabGlow');
    const listWrap = $('rmList');
    const vipCard = $('vipCard3d');
    const vipStage = $('vipCardStage');
    const vipItems = $('vipItems');
    const vipCount = $('vipCount');
    const vipTotal = $('vipTotal');
    const vipTier = $('vipTierBadge');
    const vipPerkText = $('vipPerkText');
    const vipPerkPct = $('vipPerkPct');
    const vipPerkFill = $('vipPerkFill');
    const guestInput = $('guestNameInput');
    const guestLabel = $('vipGuestName');
    const waBtn = $('vipWaBtn');
    const tgBtn = $('vipTgBtn');

    if (!listWrap || !vipCard) return;

    function moveTabGlow(activeBtn) {
      if (!tabGlow || !activeBtn || !tabsWrap) return;
      const r = activeBtn.getBoundingClientRect();
      const pr = tabsWrap.getBoundingClientRect();
      tabGlow.style.width = r.width + 'px';
      tabGlow.style.transform = `translateX(${(r.left - pr.left - 6).toFixed(1)}px)`;
    }

    function launchSparkToCard(fromEl) {
      if (prefersReduced || !fromEl || !vipCard) return;
      const sr = fromEl.getBoundingClientRect();
      const tr = vipCard.getBoundingClientRect();
      const spark = document.createElement('div');
      spark.className = 'flying-spark';
      spark.style.left = (sr.left + sr.width / 2) + 'px';
      spark.style.top = (sr.top + sr.height / 2) + 'px';
      document.body.appendChild(spark);

      const dx = (tr.left + tr.width * 0.5) - (sr.left + sr.width / 2);
      const dy = (tr.top + tr.height * 0.45) - (sr.top + sr.height / 2);

      if (typeof gsap !== 'undefined') {
        gsap.to(spark, {
          x: dx,
          y: dy,
          scale: 0.3,
          opacity: 0,
          duration: 0.62,
          ease: 'power3.inOut',
          onComplete: () => {
            spark.remove();
            vipCard.classList.add('is-flash');
            setTimeout(() => vipCard.classList.remove('is-flash'), 420);
          }
        });
      } else {
        spark.remove();
      }
    }

    function updateVipCard() {
      const selected = MENU.filter((m) => picked.has(m.id));
      const sum = selected.reduce((acc, m) => acc + m.price, 0);
      const guest = (guestInput?.value || '').trim();

      if (vipCount) vipCount.textContent = String(selected.length);
      if (vipTotal) vipTotal.textContent = sum > 0 ? fmtRub(sum) : '0 ₽';
      if (guestLabel) guestLabel.textContent = guest ? `${guest.toUpperCase()} · PRIVILEGE` : 'ВАША КАРТА КРАСОТЫ';

      if (vipItems) {
        vipItems.innerHTML = selected.length
          ? selected.map((m) => `<li>✦ ${m.name.split('(')[0].trim()}</li>`).join('')
          : '<li>Выберите процедуры слева — они появятся на карте</li>';
      }

      // Privilege Tier Progress
      const pct = Math.min(100, Math.round((sum / 20000) * 100));
      if (vipPerkFill) vipPerkFill.style.width = pct + '%';
      if (vipPerkPct) vipPerkPct.textContent = pct + '%';

      if (sum >= 20000) {
        if (vipTier) vipTier.textContent = 'COUTURE VIP';
        if (vipPerkText) vipPerkText.textContent = '✦ Приоритетное окно у Ларисы Александровны + персональный план ухода';
      } else if (sum >= 8000) {
        if (vipTier) vipTier.textContent = 'GLOW PRIVILEGE';
        if (vipPerkText) vipPerkText.textContent = '✦ Включена персональная диагностика кожи перед процедурой';
      } else {
        if (vipTier) vipTier.textContent = 'BASE RITUAL';
        if (vipPerkText) vipPerkText.textContent = `✦ Ещё ${fmtRub(Math.max(0, 8000 - sum))} до статуса Glow Privilege`;
      }

      const namesList = selected.map((m) => `• ${m.name} (${m.label})`).join('\n');
      const msg = `Здравствуйте, Лариса Александровна!${guest ? ` Меня зовут ${guest}.` : ''}\nСобрала свою VIP-карту красоты на сайте La Estetic:\n${namesList || '• Хочу подобрать персональный протокол'}\nОриентир: ${fmtRub(sum)}. Подскажите ближайшие свободные окна в Немецкой деревне?`;

      if (waBtn) waBtn.href = WA_BASE + encodeURIComponent(msg);
      if (tgBtn) tgBtn.href = TG_URL;
    }

    function renderMenu() {
      const items = MENU.filter((m) => m.cat === activeCat);
      listWrap.innerHTML = items.map((m) => {
        const isOn = picked.has(m.id);
        return `
          <article class="rm-item ${isOn ? 'is-picked' : ''}" data-item-id="${m.id}">
            <div class="rmi-info">
              <h4>${m.name}</h4>
              <p>${m.desc}</p>
            </div>
            <div class="rmi-right">
              <span class="rmi-price">${m.label}</span>
              <span class="rmi-toggle" aria-hidden="true">${isOn ? '✓' : '+'}</span>
            </div>
          </article>
        `;
      }).join('');
    }

    listWrap.addEventListener('click', (e) => {
      const card = e.target.closest('[data-item-id]');
      if (!card) return;
      const id = card.dataset.itemId;
      if (picked.has(id)) {
        picked.delete(id);
      } else {
        picked.add(id);
        launchSparkToCard(card);
      }
      renderMenu();
      updateVipCard();
    });

    if (tabsWrap) {
      tabsWrap.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-cat]');
        if (!btn) return;
        activeCat = btn.dataset.cat;
        tabsWrap.querySelectorAll('.rm-tab').forEach((b) => b.classList.toggle('is-active', b === btn));
        moveTabGlow(btn);
        renderMenu();
      });

      const firstBtn = tabsWrap.querySelector('.rm-tab.is-active');
      requestAnimationFrame(() => moveTabGlow(firstBtn));
      window.addEventListener('resize', () => {
        const cur = tabsWrap.querySelector('.rm-tab.is-active');
        moveTabGlow(cur);
      });
    }

    if (guestInput) {
      guestInput.addEventListener('input', updateVipCard);
    }

    // 3D Foil Tilt Tracking on VIP Card
    if (vipStage && !isTouch) {
      vipStage.addEventListener('pointermove', (e) => {
        const r = vipStage.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        const rx = (0.5 - py) * 16;
        const ry = (px - 0.5) * 18;
        vipCard.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
        const foil = $('vipFoil');
        if (foil) {
          foil.style.setProperty('--fx', (px * 100).toFixed(1) + '%');
          foil.style.setProperty('--fy', (py * 100).toFixed(1) + '%');
        }
      });
      vipStage.addEventListener('pointerleave', () => {
        vipCard.style.transform = 'rotateX(0deg) rotateY(0deg)';
      });
    }

    renderMenu();
    updateVipCard();
  }

  /* --------------------------------------------------------------------------
     10. SCENE 6: DUAL MARQUEE CLONE, LAZY YANDEX MAP & BEAUTY CONCIERGE 24/7
     -------------------------------------------------------------------------- */
  function initFinaleAndConcierge() {
    // Seamless dual marquee cloning
    ['marqueeRow1', 'marqueeRow2'].forEach((id) => {
      const el = $(id);
      if (el) el.innerHTML += el.innerHTML;
    });

    // Lazy Yandex Map
    const mapBtn = $('ndMapToggle');
    const mapBox = $('ndMapBox');
    const mapFrame = $('ndMapFrame');
    if (mapBtn && mapBox && mapFrame) {
      mapBtn.addEventListener('click', () => {
        const willOpen = mapBox.hidden;
        mapBox.hidden = !willOpen;
        mapBtn.textContent = willOpen ? 'Скрыть Яндекс Карту' : 'Показать Яндекс Карту';
        if (willOpen && !mapFrame.getAttribute('src')) {
          mapFrame.setAttribute('src', mapFrame.getAttribute('data-src') || '');
        }
      });
    }

    // Concierge 24/7 Drawer
    const fab = $('conciergeFab');
    const drawer = $('conciergeDrawer');
    const closeBtn = $('conciergeClose');
    const feed = $('conciergeFeed');
    const pad = $('conciergePad');
    if (!fab || !drawer || !feed || !pad) return;

    const REPLIES = {
      m22: {
        q: 'Расскажите про фотоомоложение Lumenis M22',
        a: 'В La Estetic работает <strong>оригинальный израильский Lumenis M22</strong>. 1 сеанс на лицо — <strong>2 500 ₽</strong>, курс из 4 процедур — <strong>8 000 ₽</strong>. Идеально убирает розацеа, сосудики и пигментацию без простоя.',
        wa: 'Здравствуйте! Хочу записаться на фотоомоложение Lumenis M22 в La Estetic.'
      },
      radiesse: {
        q: 'Сколько стоит лифтинг Radiesse?',
        a: 'Коллагеностимуляция <strong>Radiesse (3 мл)</strong> — <strong>35 000 ₽</strong>. Запускает собственный коллаген, подтягивает овал лица без эффекта маски на 12–18 месяцев.',
        wa: 'Здравствуйте! Интересует коллагеностимуляция Radiesse (3 мл) у Ларисы Александровны.'
      },
      lips: {
        q: 'Интересуют губы и Cytocare 715',
        a: '<strong>Cytocare S Line 715</strong> — <strong>13 000 ₽</strong>, контурная пластика <strong>Miraline Deep</strong> — <strong>9 000 ₽</strong>, <strong>Миралайн гидро (2 мл)</strong> — <strong>7 500 ₽</strong>. Деликатно, мягко и абсолютно естественно.',
        wa: 'Здравствуйте! Хочу записаться на Cytocare 715 или контурную пластику Miraline Deep.'
      },
      body: {
        q: 'Какие аппараты для тела есть?',
        a: 'Работаем на <strong>LPG Evolite</strong> (от <strong>1 700 ₽</strong>) и сфера-массаже <strong>Эндопро</strong> (<strong>1 000–2 000 ₽</strong>). Снимаем отёчность и подтягиваем силуэт уже с первого визита.',
        wa: 'Здравствуйте! Хочу записаться на LPG Evolite / сфера-массаж Эндопро в La Estetic.'
      }
    };

    const toggleDrawer = (open) => {
      drawer.hidden = !open;
    };

    fab.addEventListener('click', () => toggleDrawer(drawer.hidden));
    if (closeBtn) closeBtn.addEventListener('click', () => toggleDrawer(false));

    pad.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-ck]');
      if (!btn) return;
      const item = REPLIES[btn.dataset.ck];
      if (!item) return;

      const uMsg = document.createElement('div');
      uMsg.className = 'cd-msg is-user';
      uMsg.innerHTML = `${item.q}<em>сейчас</em>`;
      feed.appendChild(uMsg);
      feed.scrollTop = feed.scrollHeight;

      const typing = document.createElement('div');
      typing.className = 'cd-msg is-bot';
      typing.textContent = 'Консьерж печатает...';
      feed.appendChild(typing);
      feed.scrollTop = feed.scrollHeight;

      setTimeout(() => {
        typing.innerHTML = `${item.a}<br><a href="${WA_BASE + encodeURIComponent(item.wa)}" target="_blank" rel="noopener noreferrer">Записаться в WhatsApp →</a><em>Лариса Александровна · La Estetic</em>`;
        feed.scrollTop = feed.scrollHeight;
      }, 480);
    });
  }

  /* --------------------------------------------------------------------------
     11. GSAP SCROLL REVEALS
     -------------------------------------------------------------------------- */
  function initScrollReveals() {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined' || prefersReduced) return;
    gsap.registerPlugin(ScrollTrigger);

    document.querySelectorAll('.js-reveal').forEach((el) => {
      gsap.from(el, {
        y: 36,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 86%',
          once: true
        }
      });
    });
  }

  /* --------------------------------------------------------------------------
     BOOT
     -------------------------------------------------------------------------- */
  document.addEventListener('DOMContentLoaded', () => {
    runIntro();
    initScrollChrome();
    initCursorAndSparkles();
    initMagneticsAndTilt();
    initHeroSilkOcean();
    initHeroPortraitSwitcher();
    initCinemaPortal();
    initOpticalPrismLab();
    initRunwayAndLightbox();
    initRitualAndVipCard();
    initFinaleAndConcierge();
    initScrollReveals();
  });
})();
