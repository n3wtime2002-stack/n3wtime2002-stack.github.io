/* ============================================================================
   СЛОН AUTO DETAILING — CARBON TITANIUM × EMERALD RACING ENGINE
   Headlight Ignition · 4-Bay Supercar Hero Switcher · 60fps 3D Hydrophobic Bead Physics ·
   4-Class Garage Configurator (12 Box Services) · Supercar Showroom + Lightbox · Concierge 24/7
   ============================================================================ */
(() => {
  'use strict';

  const WA_BASE = 'https://wa.me/79182425324?text=';
  const TG_URL = 'https://t.me/+79182425324';
  const isTouch = window.matchMedia('(hover: none), (pointer: coarse)').matches;
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fmtRub = (n) => new Intl.NumberFormat('ru-RU').format(Math.round(n / 50) * 50) + ' ₽';
  const $ = (id) => document.getElementById(id);

  let toastTimer = null;
  function showToast(msg) {
    const el = $('toast');
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    el.style.opacity = '1';
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.style.opacity = '0';
      setTimeout(() => { el.hidden = true; }, 240);
    }, 2400);
  }

  /* --------------------------------------------------------------------------
     0. HEADLIGHT IGNITION INTRO
     -------------------------------------------------------------------------- */
  function runIntro() {
    const veil = $('ignitionVeil');
    if (!veil) return;
    const done = () => { veil.style.display = 'none'; veil.remove(); };

    if (typeof gsap === 'undefined' || prefersReduced) {
      setTimeout(done, 350);
      return;
    }

    gsap.set('.js-ln', { yPercent: 112 });
    gsap.set('.js-in', { y: 22, opacity: 0 });

    const tl = gsap.timeline({ delay: 0.9 });
    tl.to('.ig-core', { scale: 1.06, opacity: 0, duration: 0.36, ease: 'power2.in' })
      .to(veil, { yPercent: -102, duration: 0.82, ease: 'power4.inOut', onComplete: done }, '-=0.1')
      .to('.js-ln', { yPercent: 0, duration: 0.9, stagger: 0.09, ease: 'power4.out' }, '-=0.48')
      .to('.js-in', { y: 0, opacity: 1, duration: 0.78, stagger: 0.07, ease: 'power3.out' }, '-=0.62');
  }

  /* --------------------------------------------------------------------------
     1. SCROLL PROGRESS + NAV + CUSTOM RETICLE CURSOR + MAGNETICS
     -------------------------------------------------------------------------- */
  function initChromeAndCursor() {
    const bar = $('raceProgress');
    const nav = $('carbonNav');
    const onScroll = () => {
      const sy = window.scrollY || window.pageYOffset;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      if (bar) bar.style.transform = `scaleX(${Math.min(1, Math.max(0, sy / max))})`;
      if (nav) nav.classList.toggle('is-scrolled', sy > 36);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (isTouch) return;

    const dot = $('raceDot');
    const ring = $('raceRing');
    const lbl = $('raceRingLbl');

    if (dot && ring && !prefersReduced) {
      let mx = window.innerWidth / 2, my = window.innerHeight / 2;
      let rx = mx, ry = my, shown = false;

      window.addEventListener('pointermove', (e) => {
        mx = e.clientX;
        my = e.clientY;
        if (!shown) { shown = true; dot.style.opacity = '1'; ring.style.opacity = '1'; }
        dot.style.left = mx + 'px';
        dot.style.top = my + 'px';
      }, { passive: true });

      document.addEventListener('pointerover', (e) => {
        if (e.target.closest('.hs-bottom')) { ring.classList.remove('is-labeled'); return; }
        const t = e.target.closest('[data-cursor]');
        if (t && lbl) {
          lbl.textContent = t.getAttribute('data-cursor') || '';
          ring.classList.add('is-labeled');
        }
      });

      document.addEventListener('pointerout', (e) => {
        const t = e.target.closest('[data-cursor]');
        if (t && !t.contains(e.relatedTarget)) ring.classList.remove('is-labeled');
      });

      const loop = () => {
        rx += (mx - rx) * 0.18;
        ry += (my - ry) * 0.18;
        ring.style.left = rx + 'px';
        ring.style.top = ry + 'px';
        requestAnimationFrame(loop);
      };
      loop();
    }

    document.querySelectorAll('[data-mag]').forEach((btn) => {
      btn.addEventListener('pointermove', (e) => {
        const r = btn.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) * 0.2;
        const dy = (e.clientY - (r.top + r.height / 2)) * 0.2;
        btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      });
      btn.addEventListener('pointerleave', () => { btn.style.transform = 'translate3d(0,0,0)'; });
    });

    document.querySelectorAll('[data-tilt-car]').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        card.style.transform = `perspective(900px) rotateX(${((0.5 - py) * 7).toFixed(2)}deg) rotateY(${((px - 0.5) * 8).toFixed(2)}deg)`;
      });
      card.addEventListener('pointerleave', () => {
        card.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg)';
      });
    });
  }

  /* --------------------------------------------------------------------------
     2. SCENE 1: 4-SUPERCAR PIT-STOP HERO SWITCHER + HIGH-SPEED STREAKS CANVAS
     -------------------------------------------------------------------------- */
  function initHeroBayAndRain() {
    const BAYS = [
      {
        img: 'assets/hero-smoke.jpg',
        code: 'BAY 01 · SMOKE SHOWCASE',
        car: 'Mercedes-Benz C-Class · Детейлинг & Кварц',
        work: '3-х фазная мойка, очистка кузова от смолы и битума, кварцевое гидрофобное покрытие и анти-дождь на все стёкла.',
        gloss: '99%', angle: '114°', dur: 'до 12 мес'
      },
      {
        img: 'assets/bmw-m4.jpg',
        code: 'BAY 02 · CERAMIC 9H',
        car: 'BMW M4 Competition G82 · Полировка + Керамика',
        work: 'Деликатная 2-этапная полировка, защита кузова керамикой 9H, химчистка кованых дисков и чернение резины.',
        gloss: '100%', angle: '116°', dur: 'до 24 мес'
      },
      {
        img: 'assets/maserati.jpg',
        code: 'BAY 03 · CHROME & POLISH',
        car: 'Maserati Levante · Чистка хрома & Полимер',
        work: 'Глубокая чистка решётки радиатора и хрома с защитным покрытием, 2-х компонентный полимер и уход за кожей.',
        gloss: '98%', angle: '108°', dur: 'до 6 мес'
      },
      {
        img: 'assets/g63-amg.jpg',
        code: 'BAY 04 · VIP COMPLEX',
        car: 'Mercedes-AMG G63 · Комплекс & Консервация',
        work: 'Полный комплекс мойки с проёмами, чистка от металлических вкраплений, кварцевый щит и силикон резинок.',
        gloss: '99%', angle: '112°', dur: 'до 12 мес'
      }
    ];

    const dock = $('pitDock');
    const bgImg = $('heroBgImg');
    const strobe = $('heroStrobe');

    const switchBay = (idx) => {
      const b = BAYS[idx];
      if (!b || !bgImg) return;
      if (dock) {
        dock.querySelectorAll('.pit-btn').forEach((btn, i) => btn.classList.toggle('is-active', i === idx));
      }
      if (strobe && typeof gsap !== 'undefined') {
        gsap.killTweensOf(strobe);
        gsap.fromTo(strobe, { opacity: 0.72 }, { opacity: 0, duration: 0.58, ease: 'power2.out' });
      }
      bgImg.src = b.img;
      if ($('bayCode')) $('bayCode').textContent = b.code;
      if ($('bayCar')) $('bayCar').textContent = b.car;
      if ($('bayWork')) $('bayWork').textContent = b.work;
      if ($('bayGloss')) $('bayGloss').textContent = b.gloss;
      if ($('bayAngle')) $('bayAngle').textContent = b.angle;
      if ($('bayDur')) $('bayDur').textContent = b.dur;
    };

    if (dock) {
      dock.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-bay]');
        if (!btn) return;
        switchBay(Number(btn.dataset.bay));
      });
    }

    // Subtle 60fps hydrophobic wind streaks canvas in Hero
    const canvas = $('rainHydroCanvas');
    if (!canvas || prefersReduced) return;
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

    let mx = 0.5;
    window.addEventListener('pointermove', (e) => { mx = e.clientX / Math.max(1, window.innerWidth); }, { passive: true });

    const streaks = Array.from({ length: 42 }, () => ({
      x: Math.random() * 1400,
      y: Math.random() * 900,
      len: 18 + Math.random() * 48,
      spd: 2.2 + Math.random() * 4.5,
      em: Math.random() > 0.6
    }));

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const wind = (mx - 0.5) * 3.2;
      streaks.forEach((s) => {
        s.x += s.spd + wind;
        s.y += s.spd * 0.24;
        if (s.x > w + 60) { s.x = -60; s.y = Math.random() * h; }
        if (s.x < -80) { s.x = w + 40; s.y = Math.random() * h; }
        if (s.y > h + 40) { s.y = -20; }
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(s.x - s.len, s.y - s.len * 0.22);
        ctx.strokeStyle = s.em ? 'rgba(0, 224, 142, 0.22)' : 'rgba(232, 238, 245, 0.16)';
        ctx.lineWidth = s.em ? 1.4 : 1.0;
        ctx.stroke();
      });
      requestAnimationFrame(draw);
    };
    draw();
  }

  /* --------------------------------------------------------------------------
     3. SCENE 2: 60FPS INTERACTIVE 3D HYDROPHOBIC & CERAMIC PHYSICS SIMULATOR!
     -------------------------------------------------------------------------- */
  function initHydroSimulator() {
    const COATS = {
      raw: {
        pill: 'UNPROTECTED CLEARCOAT · CONTACT ANGLE 42°',
        tag: 'СОСТОЯНИЕ «ДО ВИЗИТА В БОКС СЛОН»',
        title: 'Голый лак без защиты — вода, смола и реагенты въедаются в кузов',
        desc: 'Без полимера или керамики капли растекаются плоской мутной плёнкой, собирают дорожную пыль и оставляют водяной камень уже после первого дождя в Краснодаре.',
        price: 'от 1 200 ₽ (комплекс)',
        chip: 'Рекомендуем защиту',
        gauges: ['42°', '+45%', '2–3 дн.'],
        repel: 0.22,
        gravity: 0.14,
        sheen: 0.25,
        flatten: 1.55,
        specs: [
          ['Снятие битума и смолы деревьев', 'от 1 500 ₽'],
          ['Удаление металлических вкраплений', 'от 1 500 ₽'],
          ['Эффект самоочистки', 'Отсутствует']
        ],
        wa: 'Здравствуйте! Хочу приехать в СЛОН Auto Detailing на комплексную мойку и снятие смолы/налёта.'
      },
      polymer: {
        pill: '2-COMPONENT POLYMER · CONTACT ANGLE 94°',
        tag: 'БЫСТРАЯ ЗАЩИТА ПОСЛЕ 3-Х ФАЗНОЙ МОЙКИ',
        title: '2-х компонентный полимер — сочный блеск и лёгкая мойка',
        desc: 'Наносим сразу после бережной мойки: кузов приобретает насыщенный мокрый глянец, вода собирается в крупные капли, а машина остаётся чистой в 3 раза дольше.',
        price: 'от 1 500 ₽',
        chip: 'Хит к мойке (+20 мин)',
        gauges: ['94°', '+82%', '14 дн.'],
        repel: 0.95,
        gravity: 0.55,
        sheen: 0.65,
        flatten: 1.15,
        specs: [
          ['2-х компонентный полимер кузова', 'от 1 500 ₽'],
          ['Комплексная 3-х фазная мойка', 'от 1 200 ₽'],
          ['Срок работы слоя', 'до 1 месяца']
        ],
        wa: 'Здравствуйте! Хочу записаться на 3-х фазную мойку + 2-х компонентный полимер в СЛОН Auto Detailing.'
      },
      quartz: {
        pill: 'QUARTZ SiO2 SHIELD · CONTACT ANGLE 106°',
        tag: 'УСИЛЕННЫЙ ГИДРОФОБНЫЙ ЩИТ SiO2',
        title: 'Кварцевое покрытие — «один раз помыл, месяц можно не трогать»',
        desc: 'Мощный кремниевый состав создаёт скользкую плёнку на лаке: грязь и влага скатываются уже на скорости 60 км/ч, защищая кузов от выгорания и реагентов.',
        price: 'от 2 500 ₽',
        chip: 'Выбор постоянных гостей',
        gauges: ['106°', '+92%', '30 дн.'],
        repel: 1.75,
        gravity: 1.05,
        sheen: 0.85,
        flatten: 1.0,
        specs: [
          ['Кварцевое покрытие кузова', 'от 2 500 ₽'],
          ['Анти-дождь на переднюю полусферу', 'от 1 500 ₽'],
          ['Устойчивость к мойкам', '2–3 месяца']
        ],
        wa: 'Здравствуйте! Интересует кварцевое покрытие и анти-дождь в СЛОН Auto Detailing.'
      },
      ceramic: {
        pill: 'CERAMIC 9H + ANTI-RAIN · CONTACT ANGLE 116°',
        tag: 'ФЛАГМАНСКАЯ ЗАЩИТА БОКСА СЛОН',
        title: 'Восстановительная полировка + Керамика 9H + Анти-дождь',
        desc: 'Убираем паутинку, затёртости и голограммы, возвращаем кузову глубину нового авто и закрываем твёрдым керамическим щитом. Грязь, битум и смола деревьев просто не прилипают к лаку.',
        price: 'от 14 000 ₽',
        chip: 'Максимум глянца 9H',
        gauges: ['116°', '+98%', '30+ дн.'],
        repel: 2.8,
        gravity: 1.55,
        sheen: 1.0,
        flatten: 0.96,
        specs: [
          ['Полировка кузова + Керамика 9H', 'от 14 000 ₽'],
          ['Чистка хрома с защитным покрытием', 'от 1 800 ₽'],
          ['Полировка фар (пара)', 'от 2 500 ₽']
        ],
        wa: 'Здравствуйте! Интересует полировка кузова и керамика 9H в СЛОН Auto Detailing (ул. 1 Мая, 292).'
      }
    };

    const sec = $('hydro-lab');
    const bar = $('coatBar');
    const stage = $('hydroStage');
    const canvas = $('hydroSimCanvas');
    const blastBtn = $('jetBlastBtn');
    if (!sec || !stage || !canvas) return;

    const ctx = canvas.getContext('2d');
    let cw = 0, ch = 0;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cw = stage.clientWidth || 740;
      ch = stage.clientHeight || 550;
      canvas.width = Math.round(cw * dpr);
      canvas.height = Math.round(ch * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    let coatKey = 'ceramic';
    let coat = COATS[coatKey];
    let ptrX = -200, ptrY = -200, ptrActive = false;
    let jetWave = 0;

    const beads = Array.from({ length: 128 }, () => ({
      x: Math.random() * 800,
      y: Math.random() * 550,
      vx: 0,
      vy: 0,
      r: 3 + Math.random() * 8.5
    }));

    function triggerBlast() {
      jetWave = 1.0;
      beads.forEach((b) => {
        b.vx += (Math.random() - 0.5) * 4.5 * coat.repel;
        b.vy += (2.5 + Math.random() * 6.5) * coat.gravity;
      });
    }

    function applyCoat(key) {
      if (!COATS[key]) return;
      coatKey = key;
      coat = COATS[key];
      sec.setAttribute('data-coat', key);
      if (bar) {
        bar.querySelectorAll('.coat-btn').forEach((b) => b.classList.toggle('is-active', b.dataset.coat === key));
      }
      if ($('hydroSpecPill')) $('hydroSpecPill').textContent = coat.pill;
      if ($('hdTag')) $('hdTag').textContent = coat.tag;
      if ($('hdTitle')) $('hdTitle').textContent = coat.title;
      if ($('hdDesc')) $('hdDesc').textContent = coat.desc;
      if ($('hdPrice')) $('hdPrice').textContent = coat.price;
      if ($('hdChip')) $('hdChip').textContent = coat.chip;
      if ($('gAngle')) $('gAngle').textContent = coat.gauges[0];
      if ($('gGloss')) $('gGloss').textContent = coat.gauges[1];
      if ($('gDays')) $('gDays').textContent = coat.gauges[2];
      if ($('hdWaBtn')) $('hdWaBtn').href = WA_BASE + encodeURIComponent(coat.wa);

      const specs = $('hdSpecs');
      if (specs) {
        specs.innerHTML = coat.specs.map(([k, v]) => `
          <div class="hd-spec-row"><span>${k}</span><strong>${v}</strong></div>
        `).join('');
      }
      triggerBlast();
    }

    if (bar) {
      bar.addEventListener('click', (e) => {
        const b = e.target.closest('[data-coat]');
        if (!b) return;
        applyCoat(b.dataset.coat);
      });
    }

    if (blastBtn) {
      blastBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        triggerBlast();
        showToast(`💧 Тест напора: угол скатывания ${coat.gauges[0]}`);
      });
    }

    stage.addEventListener('pointermove', (e) => {
      const r = stage.getBoundingClientRect();
      ptrX = e.clientX - r.left;
      ptrY = e.clientY - r.top;
      ptrActive = true;
    });
    stage.addEventListener('pointerleave', () => { ptrActive = false; });
    stage.addEventListener('click', (e) => { if (!e.target.closest('button')) triggerBlast(); });

    const render = () => {
      jetWave *= 0.94;
      ctx.clearRect(0, 0, cw, ch);

      // Emerald hydrophobic air-jet ring around pointer
      if (ptrActive) {
        const g = ctx.createRadialGradient(ptrX, ptrY, 4, ptrX, ptrY, 115);
        g.addColorStop(0, `rgba(0, 224, 142, ${(0.22 * coat.sheen).toFixed(3)})`);
        g.addColorStop(1, 'rgba(0, 224, 142, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(ptrX, ptrY, 115, 0, Math.PI * 2);
        ctx.fill();
      }

      // Sweep wave during jet blast
      if (jetWave > 0.04) {
        const wy = (1 - jetWave) * ch;
        const wg = ctx.createLinearGradient(0, wy - 36, 0, wy + 24);
        wg.addColorStop(0, 'rgba(0, 224, 142, 0)');
        wg.addColorStop(0.5, `rgba(0, 224, 142, ${(jetWave * 0.45).toFixed(3)})`);
        wg.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = wg;
        ctx.fillRect(0, wy - 36, cw, 60);
      }

      // 3D Water Beads Physics
      beads.forEach((b) => {
        if (ptrActive) {
          const dx = b.x - ptrX;
          const dy = b.y - ptrY;
          const d = Math.hypot(dx, dy);
          if (d < 135 && d > 1) {
            const force = ((135 - d) / 135) * coat.repel * 1.65;
            b.vx += (dx / d) * force;
            b.vy += (dy / d) * force + coat.gravity * 0.45;
          }
        }

        b.vy += 0.04 * coat.gravity;
        b.vx *= 0.94;
        b.vy *= 0.95;
        b.x += b.vx;
        b.y += b.vy;

        if (b.y > ch + 20 || b.x < -30 || b.x > cw + 30) {
          b.x = Math.random() * cw;
          b.y = -12 - Math.random() * 40;
          b.vx = 0;
          b.vy = 0.2 * coat.gravity;
        }

        const rx = b.r * coat.flatten;
        const ry = b.r;

        // Shadow under droplet
        ctx.fillStyle = 'rgba(0, 0, 0, 0.44)';
        ctx.beginPath();
        ctx.ellipse(b.x + 1.5, b.y + 2.5, rx, ry * 0.9, 0, 0, Math.PI * 2);
        ctx.fill();

        // Translucent refractive droplet body
        const bg = ctx.createRadialGradient(b.x - rx * 0.3, b.y - ry * 0.3, 0.5, b.x, b.y, rx * 1.1);
        bg.addColorStop(0, `rgba(255, 255, 255, ${(0.55 * coat.sheen + 0.15).toFixed(2)})`);
        bg.addColorStop(0.45, `rgba(180, 245, 224, ${(0.22 * coat.sheen + 0.08).toFixed(2)})`);
        bg.addColorStop(1, 'rgba(10, 26, 24, 0.45)');
        ctx.fillStyle = bg;
        ctx.beginPath();
        ctx.ellipse(b.x, b.y, rx, ry, 0, 0, Math.PI * 2);
        ctx.fill();

        // Crisp specular highlight
        ctx.fillStyle = `rgba(255, 255, 255, ${(0.88 * coat.sheen + 0.12).toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(b.x - rx * 0.32, b.y - ry * 0.32, Math.max(1, b.r * 0.24), 0, Math.PI * 2);
        ctx.fill();
      });

      requestAnimationFrame(render);
    };

    applyCoat('ceramic');
    render();
  }

  /* --------------------------------------------------------------------------
     4. SCENE 3: 4-CLASS GARAGE CONFIGURATOR (12 REAL BOX COLUMN SERVICES!)
     -------------------------------------------------------------------------- */
  function initGarageConfigurator() {
    const CLASSES = {
      sedan: { label: 'Категория 1 · Седан / Купе', mult: 1.0 },
      crossover: { label: 'Категория 2 · Кроссовер / Бизнес', mult: 1.2 },
      suv: { label: 'Категория 3 · Внедорожник / Гелик', mult: 1.4 },
      moto: { label: 'Moto Detailing · Мотоцикл', mult: 0.65 }
    };

    const SERVICES = [
      // wash
      { id: 'complex_wash', cat: 'wash', name: 'Комплексная 3-х фазная мойка', desc: 'Бесконтакт, ручная мягкая пена, проёмы, коврики, пылесос, стёкла и сушка турбосушкой', base: 1400, hrs: 1.0 },
      { id: 'polymer2k', cat: 'wash', name: '2-х компонентный полимер', desc: 'Глубокий мокрый блеск и гидрофоб сразу после мойки', base: 1600, hrs: 0.5 },
      { id: 'quartz', cat: 'wash', name: 'Кварцевое покрытие кузова', desc: 'Плотный кремниевый гидрофоб SiO2 — чистота кузова до 30 дней', base: 2500, hrs: 1.0 },
      { id: 'antirain', cat: 'wash', name: 'Анти-дождь на стёкла', desc: 'Идеальный обзор в ливень без дворников на скорости от 60 км/ч', base: 1500, hrs: 0.5 },
      { id: 'resin_clean', cat: 'wash', name: 'Очистка от смолы, битума и металла', desc: 'Безопасное удаление древесной смолы, битума и металлических вкраплений', base: 1600, hrs: 0.7 },

      // detail
      { id: 'polish_ceram', cat: 'detail', name: 'Полировка кузова + Керамика 9H', desc: 'Удаление паутинки и голограмм + стойкий керамический щит 9H', base: 14000, hrs: 10.0 },
      { id: 'headlights', cat: 'detail', name: 'Полировка фар (пара)', desc: 'Возвращаем оптике заводскую прозрачность и чёткий пучок света', base: 2500, hrs: 1.0 },
      { id: 'presale', cat: 'detail', name: 'Предпродажная подготовка под ключ', desc: 'Освежаем кузов, салон, пластик, диски и подкапотное пространство к продаже', base: 12000, hrs: 7.0 },

      // interior
      { id: 'chem_salon', cat: 'interior', name: 'Глубокая химчистка салона', desc: 'Бережная чистка сидений, потолка, ковролина и багажника гипоаллергенной химией', base: 7500, hrs: 6.0 },
      { id: 'chrome', cat: 'interior', name: 'Чистка хрома с защитным покрытием', desc: 'Удаляем налёт и окислы с решётки и молдингов + защитный состав', base: 1800, hrs: 0.7 },
      { id: 'leather_plast', cat: 'interior', name: 'Кондиционер кожи + пластик + силикон', desc: 'Матовая пропитка кожи, чистка пластика и силикон всех уплотнителей', base: 2000, hrs: 0.8 },
      { id: 'engine_wheels', cat: 'interior', name: 'Мойка двигателя + химчистка дисков', desc: 'Безопасный детейлинг ДВС с консервацией + очистка дисков и чернение резины', base: 2600, hrs: 1.2 }
    ];

    let activeCls = 'sedan';
    let activeCat = 'wash';
    const picked = new Set(['complex_wash', 'polymer2k']);

    const clsGrid = $('classGrid');
    const tabsWrap = $('svcTabs');
    const listWrap = $('svcList');
    const carInput = $('carModelInput');
    if (!listWrap) return;

    const priceOf = (s) => Math.round((s.base * CLASSES[activeCls].mult) / 50) * 50;

    function renderOrder() {
      const sel = SERVICES.filter((s) => picked.has(s.id));
      const total = sel.reduce((a, s) => a + priceOf(s), 0);
      const hrs = sel.reduce((a, s) => a + s.hrs, 0);
      const car = (carInput?.value || '').trim();

      if ($('orderClassLabel')) $('orderClassLabel').textContent = CLASSES[activeCls].label;
      if ($('orderTime')) $('orderTime').textContent = hrs > 0 ? `~${hrs.toFixed(1).replace('.0', '')} ч` : '0 ч';
      if ($('orderTotal')) $('orderTotal').textContent = fmtRub(total);

      const ul = $('orderItems');
      if (ul) {
        ul.innerHTML = sel.length
          ? sel.map((s) => `<li><span>${s.name}</span><b>${fmtRub(priceOf(s))}</b></li>`).join('')
          : '<li><span>Выберите услуги слева для расчёта</span><b>0 ₽</b></li>';
      }

      const lines = sel.map((s) => `• ${s.name} (${fmtRub(priceOf(s))})`).join('\n');
      const msg = `Здравствуйте! Хочу занять бокс в СЛОН Auto Detailing (ул. 1 Мая, 292).\nКласс: ${CLASSES[activeCls].label}${car ? `\nАвто: ${car}` : ''}\nУслуги:\n${lines || '• Нужна консультация мастера'}\nОриентир: ${fmtRub(total)}. Подскажите свободное окно?`;

      if ($('orderWaBtn')) $('orderWaBtn').href = WA_BASE + encodeURIComponent(msg);
      if ($('orderTgBtn')) $('orderTgBtn').href = TG_URL;
    }

    function renderList() {
      const items = SERVICES.filter((s) => s.cat === activeCat);
      listWrap.innerHTML = items.map((s) => {
        const on = picked.has(s.id);
        return `
          <article class="svc-item ${on ? 'is-picked' : ''}" data-sid="${s.id}">
            <div>
              <h4>${s.name}</h4>
              <p>${s.desc}</p>
            </div>
            <div class="svci-right">
              <span class="svci-price">${fmtRub(priceOf(s))}</span>
              <span class="svci-check" aria-hidden="true">${on ? '✓' : '+'}</span>
            </div>
          </article>
        `;
      }).join('');
    }

    listWrap.addEventListener('click', (e) => {
      const card = e.target.closest('[data-sid]');
      if (!card) return;
      const id = card.dataset.sid;
      if (picked.has(id)) picked.delete(id);
      else picked.add(id);
      renderList();
      renderOrder();
    });

    if (clsGrid) {
      clsGrid.addEventListener('click', (e) => {
        const b = e.target.closest('[data-cls]');
        if (!b) return;
        activeCls = b.dataset.cls;
        clsGrid.querySelectorAll('.class-card').forEach((x) => x.classList.toggle('is-active', x === b));
        renderList();
        renderOrder();
        showToast(`Класс авто: ${CLASSES[activeCls].label}`);
      });
    }

    if (tabsWrap) {
      tabsWrap.addEventListener('click', (e) => {
        const b = e.target.closest('[data-scat]');
        if (!b) return;
        activeCat = b.dataset.scat;
        tabsWrap.querySelectorAll('.sv-tab').forEach((x) => x.classList.toggle('is-active', x === b));
        renderList();
      });
    }

    if (carInput) carInput.addEventListener('input', renderOrder);

    renderList();
    renderOrder();
  }

  /* --------------------------------------------------------------------------
     5. SCENE 4: SUPERCAR SHOWROOM FILTER + LIGHTBOX
     -------------------------------------------------------------------------- */
  function initShowroomAndLightbox() {
    const filters = $('srFilters');
    const grid = $('srGrid');
    const lbx = $('lightbox');
    const lbxImg = $('lbxImg');
    const lbxTitle = $('lbxTitle');
    const lbxCount = $('lbxCount');
    const lbxClose = $('lbxClose');
    const lbxPrev = $('lbxPrev');
    const lbxNext = $('lbxNext');
    if (!grid) return;

    const cards = Array.from(grid.querySelectorAll('.sr-card'));
    const gallery = cards.map((c) => ({
      src: c.querySelector('img')?.getAttribute('src') || '',
      alt: c.querySelector('img')?.getAttribute('alt') || '',
      title: c.querySelector('figcaption strong')?.textContent || ''
    }));

    if (filters) {
      filters.addEventListener('click', (e) => {
        const b = e.target.closest('[data-filter]');
        if (!b) return;
        const f = b.dataset.filter;
        filters.querySelectorAll('.srf-btn').forEach((x) => x.classList.toggle('is-active', x === b));
        cards.forEach((c) => {
          c.hidden = f !== 'all' && c.dataset.cat !== f;
        });
      });
    }

    let idx = 0;
    const open = (i) => {
      if (!lbx || !lbxImg) return;
      idx = (i + gallery.length) % gallery.length;
      lbxImg.src = gallery[idx].src;
      lbxImg.alt = gallery[idx].alt;
      if (lbxTitle) lbxTitle.textContent = gallery[idx].title;
      if (lbxCount) lbxCount.textContent = `${String(idx + 1).padStart(2, '0')} / ${String(gallery.length).padStart(2, '0')}`;
      lbx.hidden = false;
      document.body.style.overflow = 'hidden';
    };
    const close = () => { if (lbx) { lbx.hidden = true; document.body.style.overflow = ''; } };

    cards.forEach((c, i) => c.addEventListener('click', () => open(i)));
    if (lbxClose) lbxClose.addEventListener('click', close);
    if (lbxPrev) lbxPrev.addEventListener('click', () => open(idx - 1));
    if (lbxNext) lbxNext.addEventListener('click', () => open(idx + 1));
    if (lbx) lbx.addEventListener('click', (e) => { if (e.target === lbx) close(); });
    window.addEventListener('keydown', (e) => {
      if (!lbx || lbx.hidden) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') open(idx - 1);
      if (e.key === 'ArrowRight') open(idx + 1);
    });
  }

  /* --------------------------------------------------------------------------
     6. SCENE 5: REVIEWS CLONE, LAZY MAP & MASTER CONCIERGE 24/7
     -------------------------------------------------------------------------- */
  function initFinaleAndConcierge() {
    ['slonRev1', 'slonRev2'].forEach((id) => {
      const el = $(id);
      if (el) el.innerHTML += el.innerHTML;
    });

    const mapBtn = $('slonMapToggle');
    const mapBox = $('slonMapBox');
    const mapFrame = $('slonMapFrame');
    if (mapBtn && mapBox && mapFrame) {
      mapBtn.addEventListener('click', () => {
        const willOpen = mapBox.hidden;
        mapBox.hidden = !willOpen;
        mapBtn.textContent = willOpen ? 'Скрыть карту' : 'Яндекс Карта';
        if (willOpen && !mapFrame.getAttribute('src')) {
          mapFrame.setAttribute('src', mapFrame.getAttribute('data-src') || '');
        }
      });
    }

    const fab = $('slonFab');
    const drawer = $('slonDrawer');
    const close = $('slonClose');
    const feed = $('slonFeed');
    const pad = $('slonPad');
    if (!fab || !drawer || !feed || !pad) return;

    const ANS = {
      wash: {
        q: 'Сколько стоит 3-х фазная мойка и кварц?',
        a: 'Комплексная мойка — <strong>от 1 200 – 1 400 ₽</strong>, 2-х компонентный полимер — <strong>от 1 500 ₽</strong>, кварцевое покрытие — <strong>от 2 500 ₽</strong>. Машина держит чистоту до месяца!',
        wa: 'Здравствуйте! Хочу записаться на комплексную мойку и кварц в СЛОН Auto Detailing.'
      },
      ceramic: {
        q: 'Интересует полировка и керамика 9H',
        a: 'Восстановительная полировка + керамика 9H — <strong>от 14 000 ₽</strong> (зависит от класса кузова и состояния лака). Полировка пары фар — <strong>от 2 500 ₽</strong>.',
        wa: 'Здравствуйте! Интересует полировка кузова и керамика в СЛОН Auto Detailing.'
      },
      chem: {
        q: 'Химчистка салона и мойка двигателя?',
        a: 'Глубокая химчистка салона — <strong>от 7 500 ₽</strong>, безопасная детейлинг-мойка двигателя с консервацией + диски — <strong>от 2 600 ₽</strong>.',
        wa: 'Здравствуйте! Хочу уточнить цену химчистки салона / мойки двигателя в СЛОН Auto Detailing.'
      },
      resin: {
        q: 'Отмоете смолу от деревьев и хром?',
        a: 'Да! Бережно убираем древесную смолу, битум и металл с кузова и стёкол (<strong>от 1 600 ₽</strong>), чистим хром с защитным составом (<strong>от 1 800 ₽</strong>).',
        wa: 'Здравствуйте! Нужно убрать смолу с кузова / почистить хром в СЛОН Auto Detailing.'
      }
    };

    fab.addEventListener('click', () => { drawer.hidden = !drawer.hidden; });
    if (close) close.addEventListener('click', () => { drawer.hidden = true; });

    pad.addEventListener('click', (e) => {
      const k = e.target.closest('[data-sk]');
      if (!k) return;
      const item = ANS[k.dataset.sk];
      if (!item) return;

      const u = document.createElement('div');
      u.className = 'sd-msg is-user';
      u.innerHTML = `${item.q}<em>сейчас</em>`;
      feed.appendChild(u);
      feed.scrollTop = feed.scrollHeight;

      const bot = document.createElement('div');
      bot.className = 'sd-msg is-bot';
      bot.textContent = 'Мастер печатает...';
      feed.appendChild(bot);
      feed.scrollTop = feed.scrollHeight;

      setTimeout(() => {
        bot.innerHTML = `${item.a}<br><a href="${WA_BASE + encodeURIComponent(item.wa)}" target="_blank" rel="noopener noreferrer">Занять пост в WhatsApp →</a><em>СЛОН Auto Detailing · 1 Мая, 292</em>`;
        feed.scrollTop = feed.scrollHeight;
      }, 420);
    });
  }

  function initReveals() {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined' || prefersReduced) return;
    gsap.registerPlugin(ScrollTrigger);
    document.querySelectorAll('.js-reveal').forEach((el) => {
      gsap.from(el, {
        y: 32,
        opacity: 0,
        duration: 0.85,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 86%', once: true }
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    runIntro();
    initChromeAndCursor();
    initHeroBayAndRain();
    initHydroSimulator();
    initGarageConfigurator();
    initShowroomAndLightbox();
    initFinaleAndConcierge();
    initReveals();
  });
})();
