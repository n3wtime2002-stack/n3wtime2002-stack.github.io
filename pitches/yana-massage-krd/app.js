/* ============================================================================
   YANA MASSAGE — VENUS SCULPTURE & VELVET ENGINE (KRASNODAR FMR)
   60fps Contour Silk Hero · Interactive 3D Venus Body Sculptor (INDIBA / HIEMT / LPG / Magic Roll)
   Real Results Timeline · Draggable Space Gallery & Lightbox · 3D Unboxing Gift Certificate ·
   Dynamic 1/5/10 Course Estimator · Dual 5.0★ Reviews Marquee · Concierge 24/7
   ============================================================================ */
(() => {
  'use strict';

  const WA_BASE = 'https://wa.me/79182508789?text=';
  const TG_URL = 'https://t.me/yana_massage_studia';
  const isTouch = window.matchMedia('(hover: none), (pointer: coarse)').matches;
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fmtRub = (n) => new Intl.NumberFormat('ru-RU').format(Math.round(n)) + ' ₽';
  const $ = (id) => document.getElementById(id);

  /* --------------------------------------------------------------------------
     TOAST
     -------------------------------------------------------------------------- */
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
      setTimeout(() => { el.hidden = true; }, 260);
    }, 2500);
  }

  /* --------------------------------------------------------------------------
     0. VELVET NEON CURTAIN INTRO + HERO CHOREOGRAPHY
     -------------------------------------------------------------------------- */
  function runIntro() {
    const curtain = $('velvetCurtain');
    if (!curtain) return;

    const cleanup = () => {
      curtain.style.display = 'none';
      curtain.remove();
    };

    if (typeof gsap === 'undefined' || prefersReduced) {
      setTimeout(cleanup, 400);
      return;
    }

    gsap.set('.js-h-ln', { yPercent: 112 });
    gsap.set('.js-h-in', { y: 24, opacity: 0 });

    const tl = gsap.timeline({ delay: 1.0 });
    tl.to('.vc-stage', { y: -24, opacity: 0, duration: 0.42, ease: 'power2.in' })
      .to(curtain, {
        yPercent: -102,
        duration: 0.9,
        ease: 'power4.inOut',
        onComplete: cleanup
      }, '-=0.14')
      .to('.js-h-ln', {
        yPercent: 0,
        duration: 0.95,
        stagger: 0.1,
        ease: 'power4.out'
      }, '-=0.52')
      .to('.js-h-in', {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.08,
        ease: 'power3.out'
      }, '-=0.68');
  }

  /* --------------------------------------------------------------------------
     1. SCROLL PROGRESS + NAV CHROME
     -------------------------------------------------------------------------- */
  function initScrollChrome() {
    const bar = $('velvetProgress');
    const nav = $('velvetNav');
    const onScroll = () => {
      const sy = window.scrollY || window.pageYOffset;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      if (bar) bar.style.transform = `scaleX(${Math.min(1, Math.max(0, sy / max))})`;
      if (nav) nav.classList.toggle('is-scrolled', sy > 36);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* --------------------------------------------------------------------------
     2. CUSTOM SCULPTOR CURSOR + MAGNETICS + 3D CARD TILT
     -------------------------------------------------------------------------- */
  function initCursorAndMotion() {
    if (isTouch) return;

    const dot = $('sculptDot');
    const ring = $('sculptRing');
    const txt = $('sculptRingTxt');

    if (dot && ring && !prefersReduced) {
      let mx = window.innerWidth / 2, my = window.innerHeight / 2;
      let rx = mx, ry = my;
      let shown = false;

      window.addEventListener('pointermove', (e) => {
        mx = e.clientX;
        my = e.clientY;
        if (!shown) {
          shown = true;
          dot.style.opacity = '1';
          ring.style.opacity = '1';
        }
        dot.style.left = mx + 'px';
        dot.style.top = my + 'px';
      }, { passive: true });

      document.addEventListener('pointerover', (e) => {
        if (e.target.closest('.sc-bottom-bar') || e.target.closest('.zone-hotspots')) {
          ring.classList.remove('is-labeled');
          return;
        }
        const t = e.target.closest('[data-cursor]');
        if (t && txt) {
          txt.textContent = t.getAttribute('data-cursor') || '';
          ring.classList.add('is-labeled');
        }
      });

      document.addEventListener('pointerout', (e) => {
        const t = e.target.closest('[data-cursor]');
        if (t && !t.contains(e.relatedTarget)) {
          ring.classList.remove('is-labeled');
        }
      });

      const loop = () => {
        rx += (mx - rx) * 0.16;
        ry += (my - ry) * 0.16;
        ring.style.left = rx + 'px';
        ring.style.top = ry + 'px';
        requestAnimationFrame(loop);
      };
      loop();
    }

    // Magnetic buttons
    document.querySelectorAll('[data-mag]').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) * 0.2;
        const dy = (e.clientY - (r.top + r.height / 2)) * 0.2;
        el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      });
      el.addEventListener('pointerleave', () => {
        el.style.transform = 'translate3d(0, 0, 0)';
      });
    });

    // 3D Tilt + Glare cards
    document.querySelectorAll('[data-tilt-card]').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        const rx = (0.5 - py) * 9;
        const ry = (px - 0.5) * 10;
        card.style.setProperty('--mx', (px * 100).toFixed(1) + '%');
        card.style.setProperty('--my', (py * 100).toFixed(1) + '%');
        card.style.transform = `perspective(920px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateZ(5px)`;
      });
      card.addEventListener('pointerleave', () => {
        card.style.transform = 'perspective(920px) rotateX(0deg) rotateY(0deg) translateZ(0)';
      });
    });
  }

  /* --------------------------------------------------------------------------
     3. SCENE 1: 60FPS TOPOGRAPHIC BODY-CONTOUR SILK WAVES CANVAS
     -------------------------------------------------------------------------- */
  function initHeroContourSilk() {
    const canvas = $('contourSilkCanvas');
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

    let px = 0.65, py = 0.45, cx = px, cy = py;
    window.addEventListener('pointermove', (e) => {
      px = e.clientX / Math.max(1, window.innerWidth);
      py = e.clientY / Math.max(1, window.innerHeight);
    }, { passive: true });

    const motes = Array.from({ length: 34 }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      r: 1.4 + Math.random() * 4.2,
      vy: 0.00016 + Math.random() * 0.0003,
      phase: Math.random() * Math.PI * 2,
      rgb: i % 3 === 0 ? '225, 194, 148' : i % 3 === 1 ? '231, 169, 179' : '122, 224, 189'
    }));

    let t = 0;
    const tick = () => {
      t += prefersReduced ? 0.003 : 0.014;
      cx += (px - cx) * 0.045;
      cy += (py - cy) * 0.045;
      ctx.clearRect(0, 0, w, h);

      // Warm velvet spotlight tracking pointer
      const gx = cx * w, gy = cy * h;
      const g = ctx.createRadialGradient(gx, gy, 10, gx, gy, Math.max(w, h) * 0.44);
      g.addColorStop(0, 'rgba(201, 124, 137, 0.2)');
      g.addColorStop(0.45, 'rgba(225, 194, 148, 0.08)');
      g.addColorStop(1, 'rgba(16, 11, 13, 0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);

      // Sculptural body-contour topographic silk curves
      for (let i = 0; i < 11; i++) {
        ctx.beginPath();
        const yBase = h * (0.14 + i * 0.078) + (cy - 0.5) * (40 + i * 5);
        for (let x = 0; x <= w; x += 20) {
          const dist = Math.hypot((x - gx) / Math.max(1, w), (yBase - gy) / Math.max(1, h));
          const warp = Math.exp(-dist * 4.2) * 56 * Math.sin(t * 1.6 + i * 0.4);
          const y = yBase
            + Math.sin(x * 0.0032 + t * 0.55 + i * 0.52) * 34
            + Math.cos(x * 0.0018 - t * 0.4 + i * 0.3) * 24
            + warp;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        const alpha = 0.07 + (i % 3 === 0 ? 0.11 : 0.05);
        ctx.strokeStyle = i % 2 === 0
          ? `rgba(225, 194, 148, ${alpha})`
          : `rgba(231, 169, 179, ${alpha})`;
        ctx.lineWidth = i % 3 === 0 ? 1.45 : 0.95;
        ctx.stroke();
      }

      // Floating warm gold / rose motes
      motes.forEach((m) => {
        m.y -= m.vy;
        if (m.y < -0.05) { m.y = 1.05; m.x = Math.random(); }
        const ox = m.x * w + Math.sin(t + m.phase) * 20;
        const oy = m.y * h;
        const p = 0.45 + 0.55 * Math.sin(t * 1.9 + m.phase);
        const rad = ctx.createRadialGradient(ox, oy, 0, ox, oy, m.r * 3.2);
        rad.addColorStop(0, `rgba(${m.rgb}, ${(0.7 * p).toFixed(3)})`);
        rad.addColorStop(1, `rgba(${m.rgb}, 0)`);
        ctx.fillStyle = rad;
        ctx.beginPath();
        ctx.arc(ox, oy, m.r * 3.2, 0, Math.PI * 2);
        ctx.fill();
      });

      requestAnimationFrame(tick);
    };
    tick();

    // Clone bottom ticker for seamless loop
    const ticker = $('velvetTicker');
    if (ticker) ticker.innerHTML += ticker.innerHTML;
  }

  /* --------------------------------------------------------------------------
     4. SCENE 2: INTERACTIVE 3D VENUS BODY SCULPTURE LABORATORY (60FPS CANVAS!)
     -------------------------------------------------------------------------- */
  function initBodySculptorLab() {
    const TECHS = {
      indiba: {
        name: 'INDIBA 448 KHZ',
        kicker: 'ИСПАНСКАЯ РАДИОЧАСТОТНАЯ ТЕРАПИЯ 448 КГЦ',
        title: 'INDIBA — глубокое омоложение тканей и подтяжка силуэта без боли',
        desc: 'Фирменная частота 448 кГц мягко прогревает ткани на клеточном уровне, мгновенно запускает лимфодренаж, синтез коллагена и подтягивает кожу даже там, где бессилен спортзал.',
        price: '4 990 ₽ · 50 мин',
        bonus: 'Анализ тела включён',
        aura: 'rgba(225, 194, 148, 0.36)',
        aura2: 'rgba(201, 124, 137, 0.28)',
        accent: '#E1C294',
        hue: 35,
        hue2: 348,
        stats: ['−6 см', '−88%', '+96%'],
        facts: [
          ['Длительность сеанса INDIBA', '50 минут'],
          ['Рекомендуемый курс', '6–10 процедур'],
          ['Эффект после 1-го визита', 'Лифтинг и лёгкость']
        ],
        wa: 'Здравствуйте! Интересует INDIBA 448 кГц (4 990 ₽) и индивидуальный анализ тела в Yana Massage.'
      },
      hiemt: {
        name: 'HIEMT PRO · EMS',
        kicker: 'ЭЛЕКТРОМАГНИТНОЕ МОДЕЛИРОВАНИЕ МЫШЦ НОВОГО ПОКОЛЕНИЯ',
        title: 'HIEMT PRO — 20 000 супрамаксимальных сокращений за 30 минут',
        desc: 'Глубокое электромагнитное поле прорабатывает пресс, ягодицы и внутреннюю поверхность бёдер, одновременно сжигая локальный жир и формируя спортивный, подтянутый рельеф.',
        price: '2 990 ₽ · 30 мин',
        bonus: 'Эффект 20 000 приседаний',
        aura: 'rgba(47, 134, 107, 0.38)',
        aura2: 'rgba(225, 194, 148, 0.24)',
        accent: '#76E2BE',
        hue: 158,
        hue2: 40,
        stats: ['−5 см', '−76%', '+98%'],
        facts: [
          ['Аппарат в кабинете', 'HIEMT PRO'],
          ['Длительность импульсной сессии', '30 минут'],
          ['Сочетание в курсе', 'Идеально с LPG / Magic Roll']
        ],
        wa: 'Здравствуйте! Хочу записаться на HIEMT PRO / EMS-моделирование (2 990 ₽) в Yana Massage.'
      },
      lpg: {
        name: 'LPG VACUUM ROLL',
        kicker: 'ВАКУУМНО-РОЛИКОВАЯ КОРРЕКЦИЯ И АНТИЦЕЛЛЮЛИТ',
        title: 'Аппаратный LPG — гладкая кожа, упругие бёдра и мощный дренаж',
        desc: 'Деликатный вакуумно-роликовый массаж прорабатывает проблемные зоны без синяков, выводит лишнюю жидкость, сглаживает «апельсиновую корку» и заметно уменьшает объёмы.',
        price: '3 490 ₽ · 30 мин',
        bonus: 'Курс со скидкой до −15%',
        aura: 'rgba(201, 124, 137, 0.38)',
        aura2: 'rgba(176, 134, 210, 0.24)',
        accent: '#E7A9B3',
        hue: 348,
        hue2: 295,
        stats: ['−7 см', '−92%', '+94%'],
        facts: [
          ['Длительность сеанса LPG', '30 минут'],
          ['Рекомендуемый курс', '8–10 визитов'],
          ['Комфорт и безопасность', 'Без синяков и боли']
        ],
        wa: 'Здравствуйте! Хочу записаться на аппаратный LPG-массаж (3 490 ₽) и разбор курса в Yana Massage.'
      },
      magic: {
        name: 'MAGIC ROLL · −60%',
        kicker: 'ХИТ СТУДИИ · ЗАМЕНЯЕТ 3 МАНУАЛЬНЫХ МАССАЖА ЗА 1 ЧАС',
        title: 'Magic Roll — вихревой лимфодренаж и Безлимит за 19 990 ₽',
        desc: 'Мощнейший роликовый массаж на всё тело: снимает мышечные зажимы, выгоняет отёки и сжигает сантиметры. По акции «Безлимит −60%» можно ходить до 5 раз в неделю!',
        price: '1 990 ₽ · Безлимит 19 990 ₽',
        bonus: 'Выгода −60% (вместо 45 990 ₽)',
        aura: 'rgba(232, 174, 112, 0.38)',
        aura2: 'rgba(201, 124, 137, 0.26)',
        accent: '#F2C58A',
        hue: 28,
        hue2: 345,
        stats: ['−8 см', '−95%', '+95%'],
        facts: [
          ['Разовый сеанс (50–60 мин)', '1 990 ₽'],
          ['АКЦИЯ: Безлимит до 5 раз/нед', '19 990 ₽ (−60%)'],
          ['Мощность проработки', 'Заменяет 3 ручных массажа']
        ],
        wa: 'Здравствуйте! Интересует Magic Roll (1 990 ₽) и акция Безлимит за 19 990 ₽ (−60%) в Yana Massage!'
      }
    };

    const ZONES = {
      face: { label: 'ЛИЦО И ОВАЛ', yRatio: 0.17 },
      waist: { label: 'ТАЛИЯ И ЖИВОТ', yRatio: 0.43 },
      hips: { label: 'БЁДРА И ЯГОДИЦЫ', yRatio: 0.59 },
      full: { label: 'ЛЁГКОСТЬ ВСЕГО ТЕЛА', yRatio: 0.77 }
    };

    const sec = $('sculpt-lab');
    const stage = $('sculptStage');
    const canvas = $('bodySculptCanvas');
    const techBar = $('techBar');
    const hotspots = $('zoneHotspots');
    const fireBtn = $('fireSculptBtn');
    if (!sec || !stage || !canvas) return;

    const ctx = canvas.getContext('2d');
    let cw = 0, ch = 0;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cw = stage.clientWidth || 720;
      ch = stage.clientHeight || 550;
      canvas.width = Math.round(cw * dpr);
      canvas.height = Math.round(ch * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    let techKey = 'indiba';
    let zoneKey = 'waist';
    let tech = TECHS[techKey];
    let scanPulse = 0;
    const sparks = [];

    // Sculptural Venus feminine silhouette profile width(u) for u in [0..1]
    function venusHalfWidth(u) {
      if (u < 0.08) return Math.sin((u / 0.08) * Math.PI * 0.5) * 0.24; // head top
      if (u < 0.16) return 0.24 - ((u - 0.08) / 0.08) * 0.12; // jaw -> neck
      if (u < 0.25) return 0.12 + Math.sin(((u - 0.16) / 0.09) * Math.PI * 0.5) * 0.46; // shoulders
      if (u < 0.36) return 0.58 - ((u - 0.25) / 0.11) * 0.14; // bust -> ribcage
      if (u < 0.48) return 0.44 - Math.sin(((u - 0.36) / 0.12) * Math.PI) * 0.13; // hourglass waist!
      if (u < 0.64) return 0.42 + Math.sin(((u - 0.48) / 0.16) * Math.PI * 0.72) * 0.34; // sculpted hips
      return Math.max(0.18, 0.68 - ((u - 0.64) / 0.36) * 0.46); // graceful legs
    }

    function triggerWave() {
      scanPulse = 1.0;
      const zY = ch * ZONES[zoneKey].yRatio;
      const cx = cw * 0.5;
      for (let i = 0; i < 42; i++) {
        const a = (Math.PI * 2 * i) / 42 + Math.random() * 0.2;
        const spd = 1.8 + Math.random() * 4.6;
        sparks.push({
          x: cx + (Math.random() - 0.5) * 32,
          y: zY + (Math.random() - 0.5) * 18,
          vx: Math.cos(a) * spd,
          vy: Math.sin(a) * spd - 0.4,
          r: 1.5 + Math.random() * 2.8,
          life: 1,
          hue: i % 2 === 0 ? tech.hue : tech.hue2
        });
      }
    }

    function syncUI() {
      tech = TECHS[techKey];
      const z = ZONES[zoneKey];
      sec.setAttribute('data-tech', techKey);
      sec.style.setProperty('--lab-aura', tech.aura);
      sec.style.setProperty('--lab-aura-2', tech.aura2);
      sec.style.setProperty('--lab-accent', tech.accent);

      if (techBar) {
        techBar.querySelectorAll('.tech-pill').forEach((b) => b.classList.toggle('is-active', b.dataset.tech === techKey));
      }
      if (hotspots) {
        hotspots.querySelectorAll('.zone-pin').forEach((p) => p.classList.toggle('is-active', p.dataset.zone === zoneKey));
      }

      if ($('sculptSpecBadge')) $('sculptSpecBadge').textContent = `${tech.name} · ЗОНА: ${z.label}`;
      if ($('sdKicker')) $('sdKicker').textContent = tech.kicker;
      if ($('sdTitle')) $('sdTitle').textContent = tech.title;
      if ($('sdDesc')) $('sdDesc').textContent = tech.desc;
      if ($('sdPrice')) $('sdPrice').textContent = tech.price;
      if ($('sdBonus')) $('sdBonus').textContent = tech.bonus;
      if ($('stCm')) $('stCm').textContent = tech.stats[0];
      if ($('stDrain')) $('stDrain').textContent = tech.stats[1];
      if ($('stTone')) $('stTone').textContent = tech.stats[2];

      const factsBox = $('sdFacts');
      if (factsBox) {
        factsBox.innerHTML = tech.facts.map(([k, v]) => `
          <div class="sd-fact"><span>${k}</span><strong>${v}</strong></div>
        `).join('');
      }

      const fullMsg = `${tech.wa} Желаемая зона: ${z.label.toLowerCase()}.`;
      if ($('sdWaBtn')) $('sdWaBtn').href = WA_BASE + encodeURIComponent(fullMsg);
      if ($('sdTgBtn')) $('sdTgBtn').href = TG_URL;

      triggerWave();
    }

    if (techBar) {
      techBar.addEventListener('click', (e) => {
        const b = e.target.closest('[data-tech]');
        if (!b) return;
        techKey = b.dataset.tech;
        syncUI();
      });
    }

    if (hotspots) {
      hotspots.addEventListener('click', (e) => {
        const p = e.target.closest('[data-zone]');
        if (!p) return;
        zoneKey = p.dataset.zone;
        syncUI();
      });
    }

    if (fireBtn) {
      fireBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        triggerWave();
        showToast(`✦ Сеанс ${tech.name} запущен — зона: ${ZONES[zoneKey].label.toLowerCase()}`);
      });
    }

    stage.addEventListener('click', (e) => {
      if (e.target.closest('button')) return;
      triggerWave();
    });

    let t = 0;
    const render = () => {
      t += prefersReduced ? 0.004 : 0.022;
      scanPulse *= 0.955;
      ctx.clearRect(0, 0, cw, ch);

      const cx = cw * 0.5;
      const topY = ch * 0.11;
      const bodyH = ch * 0.72;
      const maxW = Math.min(cw * 0.24, 150);
      const focusY = ch * ZONES[zoneKey].yRatio;

      // 1. Ambient energy aura centered on selected body zone
      const aura = ctx.createRadialGradient(cx, focusY, 12, cx, focusY, maxW * (2.2 + scanPulse * 0.8));
      aura.addColorStop(0, `hsla(${tech.hue}, 78%, 68%, ${(0.34 + scanPulse * 0.34).toFixed(3)})`);
      aura.addColorStop(0.5, `hsla(${tech.hue2}, 70%, 60%, ${(0.12 + scanPulse * 0.16).toFixed(3)})`);
      aura.addColorStop(1, 'rgba(16, 11, 13, 0)');
      ctx.fillStyle = aura;
      ctx.fillRect(0, 0, cw, ch);

      // 2. Concentric RF / EMS / Spiral Energy Waves around target zone
      for (let r = 0; r < 5; r++) {
        const phase = ((t * 0.7 + r * 0.2) % 1);
        const radX = maxW * (0.35 + phase * 1.65);
        const radY = radX * (techKey === 'hiemt' ? 0.38 : 0.52);
        ctx.save();
        ctx.beginPath();
        ctx.ellipse(cx, focusY, radX, radY, techKey === 'magic' ? Math.sin(t + r) * 0.25 : 0, 0, Math.PI * 2);
        ctx.strokeStyle = `hsla(${r % 2 === 0 ? tech.hue : tech.hue2}, 85%, 76%, ${((1 - phase) * (0.45 + scanPulse * 0.4)).toFixed(3)})`;
        ctx.lineWidth = techKey === 'hiemt' ? 2.0 : 1.3;
        ctx.stroke();
        ctx.restore();
      }

      // 3. 3D Sculpted Topographic Ribbons across Venus Silhouette
      const slices = 34;
      for (let i = 0; i <= slices; i++) {
        const u = i / slices;
        const y = topY + u * bodyH;
        const distToFocus = Math.abs(y - focusY) / bodyH;
        const energy = Math.exp(-distToFocus * 6.5);
        const sculptTighten = 1 - (energy * (0.06 + scanPulse * 0.08));
        const hw = venusHalfWidth(u) * maxW * sculptTighten;

        ctx.beginPath();
        const waveShift = Math.sin(t * 2.4 - u * 10) * (3 + energy * 6 + scanPulse * 5);
        ctx.ellipse(cx, y, Math.max(8, hw), Math.max(3, hw * 0.16), 0, 0, Math.PI * 2);
        ctx.strokeStyle = `hsla(${energy > 0.35 ? tech.hue : 34}, 72%, ${Math.round(68 + energy * 22)}%, ${(0.14 + energy * 0.52 + scanPulse * 0.2).toFixed(3)})`;
        ctx.lineWidth = energy > 0.35 ? 1.55 : 0.85;
        ctx.stroke();

        // Flowing lymphatic / collagen particles along silhouette outline
        if (i % 3 === 0) {
          const pxL = cx - hw + waveShift * 0.35;
          const pxR = cx + hw - waveShift * 0.35;
          ctx.fillStyle = `hsla(${tech.hue}, 92%, 82%, ${(0.28 + energy * 0.65).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(pxL, y, 1.5 + energy * 2.2, 0, Math.PI * 2);
          ctx.arc(pxR, y, 1.5 + energy * 2.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 4. Continuous One-Line Illuminated Couture Contour (left & right arcs)
      [-1, 1].forEach((side) => {
        ctx.save();
        ctx.beginPath();
        for (let i = 0; i <= 60; i++) {
          const u = i / 60;
          const y = topY + u * bodyH;
          const distToFocus = Math.abs(y - focusY) / bodyH;
          const energy = Math.exp(-distToFocus * 6.5);
          const hw = venusHalfWidth(u) * maxW * (1 - energy * (0.06 + scanPulse * 0.08));
          const x = cx + side * hw;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = `hsla(${tech.hue}, 90%, 84%, 0.9)`;
        ctx.lineWidth = 2.0;
        ctx.shadowColor = `hsla(${tech.hue}, 90%, 72%, 0.85)`;
        ctx.shadowBlur = 16 + scanPulse * 18;
        ctx.stroke();
        ctx.restore();
      });

      // 5. Rising Gold Scan Beam when pulse fires
      if (scanPulse > 0.04) {
        const beamY = topY + (1 - scanPulse) * bodyH;
        const bg = ctx.createLinearGradient(cx - maxW * 1.4, beamY, cx + maxW * 1.4, beamY);
        bg.addColorStop(0, 'rgba(255,255,255,0)');
        bg.addColorStop(0.5, `hsla(${tech.hue}, 96%, 86%, ${(scanPulse * 0.95).toFixed(3)})`);
        bg.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.strokeStyle = bg;
        ctx.lineWidth = 3 * scanPulse;
        ctx.beginPath();
        ctx.moveTo(cx - maxW * 1.4, beamY);
        ctx.lineTo(cx + maxW * 1.4, beamY);
        ctx.stroke();
      }

      // 6. Burst sparks
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.965;
        s.vy *= 0.965;
        s.life -= 0.022;
        if (s.life <= 0) { sparks.splice(i, 1); continue; }
        ctx.fillStyle = `hsla(${s.hue}, 95%, 82%, ${s.life.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r * s.life, 0, Math.PI * 2);
        ctx.fill();
      }

      requestAnimationFrame(render);
    };

    syncUI();
    render();
  }

  /* --------------------------------------------------------------------------
     5. SCENE 3: REAL TRANSFORMATION MILESTONES
     -------------------------------------------------------------------------- */
  function initMilestones() {
    const MS = [
      {
        t: 'Разбор тела + минус отёчность и лёгкость уже после 1-го сеанса',
        d: 'Проводим анализ тела, подбираем сочетание аппаратных и ручных методик под ваш ритм и даём комфортные рекомендации без жёстких голодовок.'
      },
      {
        t: '5 сеансов — заметно подтягивается кожа и уходят первые сантиметры',
        d: 'По отзывам наших гостий, уже на середине курса исчезает тяжесть в ногах, сглаживается рельеф кожи, а любимые вещи сидят ощутимо свободнее.'
      },
      {
        t: 'Полный курс 10+ — минус размеры в джинсах и стойкий скульптурный результат',
        d: 'Закрепляем метаболический отклик, убираем локальные объёмы и целлюлит, а дальше достаточно поддерживающих визитов 1–2 раза в месяц.'
      }
    ];
    const tabs = $('milestoneTabs');
    if (!tabs) return;

    tabs.addEventListener('click', (e) => {
      const b = e.target.closest('[data-ms]');
      if (!b) return;
      const idx = Number(b.dataset.ms);
      tabs.querySelectorAll('.ct-pill').forEach((x, i) => x.classList.toggle('is-active', i === idx));
      if ($('msTitle')) $('msTitle').textContent = MS[idx].t;
      if ($('msDesc')) $('msDesc').textContent = MS[idx].d;
    });
  }

  /* --------------------------------------------------------------------------
     6. SCENE 4: DRAGGABLE SPACE GALLERY & LIGHTBOX
     -------------------------------------------------------------------------- */
  function initSpaceGallery() {
    const vp = $('spaceViewport');
    const prev = $('spPrev');
    const next = $('spNext');
    const lbx = $('lightbox');
    const lbxImg = $('lbxImg');
    const lbxTitle = $('lbxTitle');
    const lbxCount = $('lbxCount');
    const lbxClose = $('lbxClose');
    const lbxPrev = $('lbxPrev');
    const lbxNext = $('lbxNext');
    if (!vp) return;

    const cards = Array.from(vp.querySelectorAll('.sp-card'));
    const items = cards.map((c) => ({
      src: c.querySelector('img')?.getAttribute('src') || '',
      alt: c.querySelector('img')?.getAttribute('alt') || '',
      title: c.querySelector('figcaption strong')?.textContent || ''
    }));

    let down = false, startX = 0, startScroll = 0, dragged = false;
    vp.addEventListener('pointerdown', (e) => {
      down = true;
      dragged = false;
      startX = e.pageX;
      startScroll = vp.scrollLeft;
      vp.classList.add('is-dragging');
    });
    window.addEventListener('pointermove', (e) => {
      if (!down) return;
      const dx = e.pageX - startX;
      if (Math.abs(dx) > 6) dragged = true;
      vp.scrollLeft = startScroll - dx * 1.25;
    });
    window.addEventListener('pointerup', () => {
      down = false;
      vp.classList.remove('is-dragging');
    });

    if (prev) prev.addEventListener('click', () => vp.scrollBy({ left: -380, behavior: 'smooth' }));
    if (next) next.addEventListener('click', () => vp.scrollBy({ left: 380, behavior: 'smooth' }));

    let cur = 0;
    const open = (idx) => {
      if (!lbx || !lbxImg) return;
      cur = (idx + items.length) % items.length;
      lbxImg.src = items[cur].src;
      lbxImg.alt = items[cur].alt;
      if (lbxTitle) lbxTitle.textContent = items[cur].title;
      if (lbxCount) lbxCount.textContent = `${String(cur + 1).padStart(2, '0')} / ${String(items.length).padStart(2, '0')}`;
      lbx.hidden = false;
      document.body.style.overflow = 'hidden';
    };
    const close = () => {
      if (!lbx) return;
      lbx.hidden = true;
      document.body.style.overflow = '';
    };

    cards.forEach((c, i) => c.addEventListener('click', () => { if (!dragged) open(i); }));
    if (lbxClose) lbxClose.addEventListener('click', close);
    if (lbxPrev) lbxPrev.addEventListener('click', () => open(cur - 1));
    if (lbxNext) lbxNext.addEventListener('click', () => open(cur + 1));
    if (lbx) lbx.addEventListener('click', (e) => { if (e.target === lbx) close(); });
    window.addEventListener('keydown', (e) => {
      if (!lbx || lbx.hidden) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') open(cur - 1);
      if (e.key === 'ArrowRight') open(cur + 1);
    });
  }

  /* --------------------------------------------------------------------------
     7. SCENE 5: INTERACTIVE 3D GIFT BOX & PERSONALIZED CERTIFICATE
     -------------------------------------------------------------------------- */
  function initGiftBox() {
    const scene = $('giftBoxScene');
    const toggleBtn = $('giftToggleBtn');
    const amounts = $('certAmounts');
    const nameInput = $('certNameInput');
    const recOut = $('certRecipientOut');
    const amtOut = $('certAmountOut');
    const waBtn = $('certWaBtn');
    const tgBtn = $('certTgBtn');
    if (!scene) return;

    let isOpen = false;
    let selectedVal = '5 000 ₽';

    const updateGift = () => {
      const rec = (nameInput?.value || '').trim();
      if (recOut) recOut.textContent = rec ? rec.toUpperCase() : 'ЛЮБИМОЙ ГОСТЬИ';
      if (amtOut) amtOut.textContent = selectedVal;
      const msg = `Здравствуйте! Хочу оформить фирменный подарочный сертификат Yana Massage в коробке.\nНоминал/программа: ${selectedVal}${rec ? `\nКому подписать: ${rec}` : ''}.`;
      if (waBtn) waBtn.href = WA_BASE + encodeURIComponent(msg);
      if (tgBtn) tgBtn.href = TG_URL;
    };

    const setOpen = (open) => {
      isOpen = open;
      scene.classList.toggle('is-open', isOpen);
      if (toggleBtn) {
        toggleBtn.innerHTML = isOpen
          ? '<span>Закрыть коробку</span>'
          : '<span>Открыть подарочную коробку ✦</span>';
      }
      if (isOpen) showToast('✦ Сертификат Yana Massage готов к подписи!');
    };

    scene.addEventListener('click', () => setOpen(!isOpen));
    if (toggleBtn) toggleBtn.addEventListener('click', () => setOpen(!isOpen));

    if (amounts) {
      amounts.addEventListener('click', (e) => {
        const b = e.target.closest('[data-val]');
        if (!b) return;
        selectedVal = b.dataset.val;
        amounts.querySelectorAll('.gc-amt').forEach((x) => x.classList.toggle('is-active', x === b));
        if (!isOpen) setOpen(true);
        updateGift();
      });
    }

    if (nameInput) {
      nameInput.addEventListener('input', () => {
        if (!isOpen) setOpen(true);
        updateGift();
      });
    }

    updateGift();
  }

  /* --------------------------------------------------------------------------
     8. SCENE 6: FULL INTERACTIVE COURSE & ACADEMY MENU (1 / 5 / 10 MULTIPLIER)
     -------------------------------------------------------------------------- */
  function initCourseMenu() {
    const CATALOG = [
      // Hardware
      { id: 'indiba', cat: 'hardware', name: 'Массаж INDIBA (448 кГц)', desc: 'Клеточная RF-терапия: глубокий лифтинг, тонус кожи и дренаж · 50 мин', price: 4990, multi: true },
      { id: 'lpg', cat: 'hardware', name: 'Аппаратный массаж LPG', desc: 'Вакуумно-роликовая коррекция фигуры и антицеллюлит · 30 мин', price: 3490, multi: true },
      { id: 'hiemt', cat: 'hardware', name: 'HIEMT PRO / EMS-моделирование', desc: 'Электромагнитная стимуляция мышц (20 000 сокращений) · 30 мин', price: 2990, multi: true },
      { id: 'magic_roll', cat: 'hardware', name: 'Массаж Magic Roll', desc: 'Мощный лимфодренаж, заменяет 3 мануальных массажа · 50 мин', price: 1990, multi: true },
      { id: 'press', cat: 'hardware', name: 'Прессотерапия и биботинг', desc: 'Снятие отёков и тяжести в ногах, запуск лимфотока · 40 мин', price: 1800, multi: true },

      // Manual & Author
      { id: 'tornado', cat: 'manual', name: 'Авторский массаж «Торнадо»', desc: 'Интенсивная скульптурная проработка проблемных зон и объёмов · 60 мин', price: 3200, multi: true },
      { id: 'energy', cat: 'manual', name: 'Массаж Energy (восстановление)', desc: 'Глубокое снятие мышечных зажимов и перезагрузка энергии · 60 мин', price: 2900, multi: true },
      { id: 'model', cat: 'manual', name: 'Моделирующий / Антицеллюлитный', desc: 'Точная ручная проработка силуэта и упругости кожи · 50 мин', price: 2600, multi: true },
      { id: 'honey', cat: 'manual', name: 'Медовый и вакуумный лимфодренаж', desc: 'Детокс кожи, выведение лишней жидкости и бархатная гладкость · 50 мин', price: 2500, multi: true },

      // SPA & Couples
      { id: 'spa_duo', cat: 'spa', name: 'СПА-программа для двоих', desc: 'Полное расслабление вдвоём: массаж, обёртывание, свечи и детокс-чай · 120 мин', price: 8900, multi: false },
      { id: 'wrap_detox', cat: 'spa', name: 'СПА-обёртывание «Альганика»', desc: 'Горячий шоколад / холодный криогель / водорослевое моделирование · 60 мин', price: 2800, multi: true },
      { id: 'relax_spa', cat: 'spa', name: 'Расслабляющий ритуал гармонии', desc: 'Аромамасла, медленный релакс-массаж всего тела и тишина · 75 мин', price: 3500, multi: true },

      // Academy
      { id: 'acad_pro', cat: 'academy', name: 'Обучение мастеров коррекции фигуры', desc: 'Авторская практика на реальных аппаратах студии + постановка рук от Яны', price: 25000, multi: false },
      { id: 'acad_hw', cat: 'academy', name: 'Повышение квалификации: INDIBA & LPG', desc: 'Разбор протоколов, комбинирования методик и ведения клиентов до результата', price: 15000, multi: false }
    ];

    const picked = new Set(['indiba', 'magic_roll']);
    let activeCat = 'hardware';
    let pack = 1; // 1, 5 (-10%), 10 (-15%)

    const packWrap = $('packSwitcher');
    const catsWrap = $('menuCats');
    const cardsWrap = $('menuCards');
    const cbCount = $('cbCount');
    const cbPackLbl = $('cbPackLbl');
    const cbPicked = $('cbPicked');
    const cbSaveHint = $('cbSaveHint');
    const cbTotal = $('cbTotal');
    const cbWaBtn = $('cbWaBtn');
    if (!cardsWrap) return;

    const discountFor = (p) => (p === 5 ? 0.10 : p === 10 ? 0.15 : 0);
    const calcItem = (item) => {
      if (!item.multi || pack === 1) return { total: item.price, saved: 0, note: 'за 1 визит' };
      const raw = item.price * pack;
      const disc = Math.round(raw * discountFor(pack));
      return { total: raw - disc, saved: disc, note: `курс ${pack} сеансов` };
    };

    function renderBar() {
      const sel = CATALOG.filter((i) => picked.has(i.id));
      let total = 0, saved = 0;
      sel.forEach((i) => {
        const c = calcItem(i);
        total += c.total;
        saved += c.saved;
      });

      const packText = pack === 1 ? '1 визит' : pack === 5 ? 'Абонемент 5 (−10%)' : 'Курс 10 (−15%)';
      if (cbCount) cbCount.textContent = String(sel.length);
      if (cbPackLbl) cbPackLbl.textContent = packText;
      if (cbPicked) cbPicked.textContent = sel.length ? sel.map((i) => i.name).join(' · ') : 'Выберите процедуры выше';
      if (cbTotal) cbTotal.textContent = fmtRub(total);
      if (cbSaveHint) {
        cbSaveHint.textContent = saved > 0
          ? `Ваша экономия по курсу: ${fmtRub(saved)} + анализ тела включён`
          : 'Бесплатный анализ тела перед началом курса';
      }

      const lines = sel.map((i) => `• ${i.name} — ${fmtRub(calcItem(i).total)}`).join('\n');
      const msg = `Здравствуйте! Собрала программу на сайте Yana Massage (${packText}):\n${lines || '• Нужна консультация и анализ тела'}\nОриентир: ${fmtRub(total)}. Подскажите ближайшие окна на 1-м Пластунском, 144?`;
      if (cbWaBtn) cbWaBtn.href = WA_BASE + encodeURIComponent(msg);
    }

    function renderCards() {
      const list = CATALOG.filter((i) => i.cat === activeCat);
      cardsWrap.innerHTML = list.map((item) => {
        const on = picked.has(item.id);
        const c = calcItem(item);
        return `
          <article class="m-card ${on ? 'is-picked' : ''}" data-cid="${item.id}">
            <div>
              <h4>${item.name}</h4>
              <p>${item.desc}</p>
            </div>
            <div class="mc-right">
              <div class="mc-price">
                <strong>${fmtRub(c.total)}</strong>
                <span>${c.note}</span>
              </div>
              <span class="mc-check" aria-hidden="true">${on ? '✓' : '+'}</span>
            </div>
          </article>
        `;
      }).join('');
    }

    cardsWrap.addEventListener('click', (e) => {
      const card = e.target.closest('[data-cid]');
      if (!card) return;
      const id = card.dataset.cid;
      if (picked.has(id)) picked.delete(id);
      else picked.add(id);
      renderCards();
      renderBar();
    });

    if (catsWrap) {
      catsWrap.addEventListener('click', (e) => {
        const b = e.target.closest('[data-mcat]');
        if (!b) return;
        activeCat = b.dataset.mcat;
        catsWrap.querySelectorAll('.mc-tab').forEach((x) => x.classList.toggle('is-active', x === b));
        renderCards();
      });
    }

    if (packWrap) {
      packWrap.addEventListener('click', (e) => {
        const b = e.target.closest('[data-pack]');
        if (!b) return;
        pack = Number(b.dataset.pack);
        packWrap.querySelectorAll('.ps-btn').forEach((x) => x.classList.toggle('is-active', x === b));
        renderCards();
        renderBar();
      });
    }

    renderCards();
    renderBar();
  }

  /* --------------------------------------------------------------------------
     9. SCENE 7: DUAL REVIEWS MARQUEE, LAZY MAP & CONCIERGE 24/7
     -------------------------------------------------------------------------- */
  function initFinaleAndConcierge() {
    ['rvTrack1', 'rvTrack2'].forEach((id) => {
      const el = $(id);
      if (el) el.innerHTML += el.innerHTML;
    });

    // Lazy Yandex Map
    const mapBtn = $('fmrMapToggle');
    const mapBox = $('fmrMapBox');
    const mapFrame = $('fmrMapFrame');
    if (mapBtn && mapBox && mapFrame) {
      mapBtn.addEventListener('click', () => {
        const open = mapBox.hidden;
        mapBox.hidden = !open;
        mapBtn.textContent = open ? 'Скрыть Яндекс Карту' : 'Показать Яндекс Карту';
        if (open && !mapFrame.getAttribute('src')) {
          mapFrame.setAttribute('src', mapFrame.getAttribute('data-src') || '');
        }
      });
    }

    // Concierge Drawer
    const fab = $('yanaFab');
    const drawer = $('yanaDrawer');
    const close = $('yanaClose');
    const feed = $('yanaFeed');
    const pad = $('yanaPad');
    if (!fab || !drawer || !feed || !pad) return;

    const ANS = {
      magic: {
        q: 'Расскажите про Безлимит Magic Roll −60%',
        a: 'Сейчас действует хит-акция: <strong>Безлимит на Magic Roll — 19 990 ₽ вместо 45 990 ₽ (−60%)</strong>! Посещение до 5 раз в неделю по 1 часу, отдельная запись. Один сеанс заменяет 3 ручных массажа!',
        wa: 'Здравствуйте! Хочу забронировать Безлимит на Magic Roll за 19 990 ₽ (−60%)!'
      },
      indiba: {
        q: 'Сколько стоят INDIBA и HIEMT PRO?',
        a: '<strong>INDIBA (448 кГц, 50 мин)</strong> — <strong>4 990 ₽</strong>, <strong>HIEMT PRO / EMS (30 мин)</strong> — <strong>2 990 ₽</strong>, <strong>LPG (30 мин)</strong> — <strong>3 490 ₽</strong>. Перед курсом проводим индивидуальный анализ тела!',
        wa: 'Здравствуйте! Хочу записаться на INDIBA / HIEMT PRO и анализ тела в Yana Massage.'
      },
      cert: {
        q: 'Как оформить подарочный сертификат?',
        a: 'Оформим именной сертификат в нашей <strong>фирменной матовой коробке Yana Massage</strong> на любой номинал (от 3 000 ₽) или программу «СПА для двоих». Можно забрать на 1-м Пластунском, 144 или получить электронно за 5 минут.',
        wa: 'Здравствуйте! Хочу заказать подарочный сертификат в коробке Yana Massage.'
      },
      academy: {
        q: 'Интересует обучение мастеров',
        a: 'Проводим практическое <strong>обучение мастеров коррекции фигуры</strong> для салонов красоты на аппаратах и ручных техниках студии с постановкой рук и разбором реальных кейсов.',
        wa: 'Здравствуйте! Расскажите подробнее про обучение мастеров в Yana Massage.'
      }
    };

    fab.addEventListener('click', () => { drawer.hidden = !drawer.hidden; });
    if (close) close.addEventListener('click', () => { drawer.hidden = true; });

    pad.addEventListener('click', (e) => {
      const k = e.target.closest('[data-yk]');
      if (!k) return;
      const item = ANS[k.dataset.yk];
      if (!item) return;

      const u = document.createElement('div');
      u.className = 'yd-msg is-user';
      u.innerHTML = `${item.q}<em>сейчас</em>`;
      feed.appendChild(u);
      feed.scrollTop = feed.scrollHeight;

      const bot = document.createElement('div');
      bot.className = 'yd-msg is-bot';
      bot.textContent = 'Печатает...';
      feed.appendChild(bot);
      feed.scrollTop = feed.scrollHeight;

      setTimeout(() => {
        bot.innerHTML = `${item.a}<br><a href="${WA_BASE + encodeURIComponent(item.wa)}" target="_blank" rel="noopener noreferrer">Написать в WhatsApp →</a><em>Yana Massage · @yana_massage_studia</em>`;
        feed.scrollTop = feed.scrollHeight;
      }, 460);
    });
  }

  /* --------------------------------------------------------------------------
     10. GSAP SCROLL REVEALS
     -------------------------------------------------------------------------- */
  function initReveals() {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined' || prefersReduced) return;
    gsap.registerPlugin(ScrollTrigger);

    document.querySelectorAll('.js-reveal').forEach((el) => {
      gsap.from(el, {
        y: 34,
        opacity: 0,
        duration: 0.88,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 86%', once: true }
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    runIntro();
    initScrollChrome();
    initCursorAndMotion();
    initHeroContourSilk();
    initBodySculptorLab();
    initMilestones();
    initSpaceGallery();
    initGiftBox();
    initCourseMenu();
    initFinaleAndConcierge();
    initReveals();
  });
})();
