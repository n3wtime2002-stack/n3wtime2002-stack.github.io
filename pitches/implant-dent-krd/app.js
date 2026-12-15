/* ==========================================================================
   ИМПЛАНТ ДЕНТ — Titanium & Emerald Surgical Architectural Engine
   Frameless Laser Intro · Real-Time 3D Exploding Titanium Implant Canvas
   Surgical Reticle Cursor · Implant Protocol Architect · Expanding Glass Blades
   4.9 ★ Infinite Marquee · On-Demand Center Map · Concierge 24/7 · GSAP
   ========================================================================== */

(() => {
  'use strict';

  const WA_BASE = 'https://wa.me/79180277714';
  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouch = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;

  /* ------------------------------------------------------------------------
     1. Frameless Laser Intro & Sticky Header
     ------------------------------------------------------------------------ */
  const introEl = document.getElementById('laserIntro');
  function dismissIntro() {
    if (!introEl || introEl.classList.contains('is-done')) return;
    introEl.classList.add('is-done');
    setTimeout(() => { introEl.hidden = true; }, 820);
  }
  if (introEl) {
    if (prefersReduced) {
      introEl.hidden = true;
    } else {
      introEl.addEventListener('click', dismissIntro);
      setTimeout(dismissIntro, 1320);
    }
  }

  const tiHeader = document.getElementById('tiHeader');
  function syncHeader() {
    if (tiHeader) tiHeader.classList.toggle('is-scrolled', (window.scrollY || 0) > 36);
  }
  window.addEventListener('scroll', syncHeader, { passive: true });
  syncHeader();

  /* ------------------------------------------------------------------------
     2. Surgical Precision Reticle Cursor + Magnetic Buttons + Card Tilt
     ------------------------------------------------------------------------ */
  if (!isTouch && !prefersReduced) {
    const outer = document.getElementById('reticleOuter');
    const core = document.getElementById('reticleCore');
    let mx = -100, my = -100, ox = -100, oy = -100;

    window.addEventListener('pointermove', (e) => {
      mx = e.clientX;
      my = e.clientY;
      if (outer && !outer.classList.contains('is-on')) {
        outer.classList.add('is-on');
        if (core) core.classList.add('is-on');
      }
      if (core) {
        core.style.left = `${mx}px`;
        core.style.top = `${my}px`;
      }
    });

    function followReticle() {
      ox += (mx - ox) * 0.18;
      oy += (my - oy) * 0.18;
      if (outer) {
        outer.style.left = `${ox.toFixed(1)}px`;
        outer.style.top = `${oy.toFixed(1)}px`;
      }
      requestAnimationFrame(followReticle);
    }
    requestAnimationFrame(followReticle);

    const focusSel = 'a, button, .glass-blade, .case-btn';
    document.addEventListener('pointerover', (e) => {
      if (outer && e.target.closest(focusSel)) outer.classList.add('is-focus');
    });
    document.addEventListener('pointerout', (e) => {
      if (outer && e.target.closest(focusSel)) outer.classList.remove('is-focus');
    });

    document.querySelectorAll('[data-mag]').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) * 0.16;
        const dy = (e.clientY - (r.top + r.height / 2)) * 0.18;
        el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      });
      el.addEventListener('pointerleave', () => { el.style.transform = ''; });
    });

    document.querySelectorAll('[data-tilt]').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(1000px) rotateX(${(-py * 8).toFixed(2)}deg) rotateY(${(px * 9).toFixed(2)}deg) translateY(-4px)`;
      });
      card.addEventListener('pointerleave', () => { card.style.transform = ''; });
    });
  }

  /* ------------------------------------------------------------------------
     3. SCENE 1: REAL-TIME 3D EXPLODING TITANIUM IMPLANT CANVAS STUDIO!
     ------------------------------------------------------------------------ */
  const implantCanvas = document.getElementById('implant3dCanvas');
  const explodeSwitch = document.getElementById('explodeSwitch');
  const implantModeTag = document.getElementById('implantModeTag');

  let explodeTarget = 0;
  let explodeCur = 0;
  let targetYaw = 0;
  let curYaw = 0;
  let targetPitch = 0.08;
  let curPitch = 0.08;

  if (explodeSwitch) {
    explodeSwitch.querySelectorAll('.ex-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        explodeSwitch.querySelectorAll('.ex-btn').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        explodeTarget = Number(btn.dataset.explode) === 1 ? 1 : 0;
        if (implantModeTag) {
          implantModeTag.textContent = explodeTarget ? 'РЕЖИМ: ВЗРЫВ-СХЕМА 3 СЛОЯ' : 'РЕЖИМ: В СБОРЕ';
        }
      });
    });
  }

  (function initImplant3D() {
    if (!implantCanvas) return;
    const ctx = implantCanvas.getContext('2d');
    if (!ctx) return;

    const chamber = document.getElementById('implantChamber');
    let visible = true;
    let hovering = false;

    if (chamber) {
      chamber.addEventListener('pointermove', (e) => {
        hovering = true;
        const r = chamber.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5;
        const ny = (e.clientY - r.top) / r.height - 0.5;
        targetYaw = nx * 1.15;
        targetPitch = ny * 0.35;
      });
      chamber.addEventListener('pointerleave', () => {
        hovering = false;
        targetPitch = 0.06;
      });
    }

    if ('IntersectionObserver' in window) {
      new IntersectionObserver((e) => { visible = e[0].isIntersecting; }, { threshold: 0.02 }).observe(implantCanvas);
    }

    let t = 0;

    function drawCallout(ax, ay, bx, by, title, sub, alignRight, alpha) {
      if (alpha <= 0.02) return;
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = '#34D399';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.lineTo(bx, by);
      ctx.lineTo(bx + (alignRight ? 28 : -28), by);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(ax, ay, 3.2, 0, Math.PI * 2);
      ctx.fillStyle = '#34D399';
      ctx.fill();

      const tx = bx + (alignRight ? 34 : -34);
      ctx.textAlign = alignRight ? 'left' : 'right';
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '600 11px "Fira Code", monospace';
      ctx.fillText(title, tx, by - 3);
      ctx.fillStyle = '#8FA3B1';
      ctx.font = '400 10.5px "Jost", sans-serif';
      ctx.fillText(sub, tx, by + 12);
      ctx.restore();
    }

    function renderFrame() {
      if (visible) {
        t += prefersReduced ? 0 : 0.018;
        if (!hovering && !prefersReduced) {
          targetYaw = Math.sin(t * 0.65) * 0.55;
        }
        curYaw += (targetYaw - curYaw) * 0.09;
        curPitch += (targetPitch - curPitch) * 0.09;
        explodeCur += (explodeTarget - explodeCur) * 0.095;

        const W = 540, H = 540;
        const cx = W * 0.48;
        const cy = H * 0.5;
        ctx.clearRect(0, 0, W, H);

        // 1. Surgical Emerald Ambient Glow & Precision CAD Circle
        const bgGlow = ctx.createRadialGradient(cx, cy, 18, cx, cy, 210);
        bgGlow.addColorStop(0, 'rgba(16, 185, 129, 0.19)');
        bgGlow.addColorStop(0.55, 'rgba(16, 185, 129, 0.04)');
        bgGlow.addColorStop(1, 'rgba(7, 11, 14, 0)');
        ctx.fillStyle = bgGlow;
        ctx.beginPath();
        ctx.arc(cx, cy, 210, 0, Math.PI * 2);
        ctx.fill();

        // Outer subtle rotating surgical dial
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(t * 0.1 + curYaw * 0.25);
        ctx.strokeStyle = 'rgba(228, 235, 240, 0.09)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(0, 0, 198, 0, Math.PI * 2);
        ctx.stroke();
        for (let i = 0; i < 48; i++) {
          const a = (i / 48) * Math.PI * 2;
          const maj = i % 6 === 0;
          ctx.beginPath();
          ctx.moveTo(Math.cos(a) * (maj ? 186 : 192), Math.sin(a) * (maj ? 186 : 192));
          ctx.lineTo(Math.cos(a) * 198, Math.sin(a) * 198);
          ctx.strokeStyle = maj ? 'rgba(52, 211, 153, 0.45)' : 'rgba(228, 235, 240, 0.14)';
          ctx.stroke();
        }
        ctx.restore();

        // Central float + vertical explode offsets
        const floatY = Math.sin(t * 1.4) * 5;
        const crownShift = -explodeCur * 56;
        const rootShift = explodeCur * 58;
        const lightShift = Math.sin(curYaw) * 32; // specular sheen tracks 3D rotation!

        ctx.save();
        ctx.translate(cx, cy + floatY);
        ctx.rotate(curYaw * 0.12);

        // Central Dashed CAD Axis (visible when exploding)
        if (explodeCur > 0.04) {
          ctx.save();
          ctx.globalAlpha = explodeCur * 0.55;
          ctx.setLineDash([4, 6]);
          ctx.strokeStyle = '#34D399';
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(0, -180);
          ctx.lineTo(0, 196);
          ctx.stroke();
          ctx.restore();
        }

        // ====================================================================
        // LAYER 3 (BOTTOM): GRADE-5 TITANIUM THREADED IMPLANT ROOT
        // ====================================================================
        const rootTop = 18 + rootShift;
        const rootH = 142;

        // Tapered titanium body core
        const tiGrad = ctx.createLinearGradient(-46 + lightShift * 0.5, rootTop, 46 + lightShift * 0.5, rootTop);
        tiGrad.addColorStop(0, '#1E2933');
        tiGrad.addColorStop(0.28, '#7A8E9E');
        tiGrad.addColorStop(0.46, '#E8F0F5');
        tiGrad.addColorStop(0.62, '#9CB0BE');
        tiGrad.addColorStop(0.84, '#2A3945');
        tiGrad.addColorStop(1, '#121A21');

        ctx.fillStyle = tiGrad;
        ctx.beginPath();
        ctx.moveTo(-36, rootTop);
        ctx.lineTo(36, rootTop);
        ctx.lineTo(22, rootTop + rootH - 16);
        ctx.quadraticCurveTo(0, rootTop + rootH + 10, -22, rootTop + rootH - 16);
        ctx.closePath();
        ctx.fill();

        // Top internal hex socket ellipse (revealed in exploded view!)
        ctx.fillStyle = '#0B1217';
        ctx.beginPath();
        ctx.ellipse(0, rootTop, 36, 9 + curPitch * 10, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#9FB2C0';
        ctx.lineWidth = 1.4;
        ctx.stroke();

        ctx.fillStyle = '#10B981';
        ctx.beginPath();
        ctx.ellipse(0, rootTop, 16, 4.5 + curPitch * 4, 0, 0, Math.PI * 2);
        ctx.fill();

        // 10 Precision Helical Titanium Threads with 3D Specular Highlights
        const threads = 10;
        for (let i = 0; i < threads; i++) {
          const frac = i / (threads - 1);
          const ty = rootTop + 15 + frac * (rootH - 32);
          const halfW = 39 - frac * 15;
          const tilt = 4.5 + curPitch * 8;

          // Thread metallic highlight bar
          const thGrad = ctx.createLinearGradient(-halfW + lightShift * 0.6, ty, halfW + lightShift * 0.6, ty);
          thGrad.addColorStop(0, '#202E38');
          thGrad.addColorStop(0.32, '#9EB4C4');
          thGrad.addColorStop(0.5, '#FFFFFF');
          thGrad.addColorStop(0.7, '#647989');
          thGrad.addColorStop(1, '#162028');

          ctx.strokeStyle = thGrad;
          ctx.lineWidth = 5.4 - frac * 1.2;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(-halfW, ty - tilt * 0.5);
          ctx.quadraticCurveTo(0, ty + tilt * 1.15, halfW, ty - tilt * 0.2);
          ctx.stroke();

          // Dark underside groove shadow
          ctx.strokeStyle = 'rgba(7, 11, 14, 0.72)';
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.moveTo(-halfW + 3, ty - tilt * 0.5 + 4);
          ctx.quadraticCurveTo(0, ty + tilt * 1.15 + 4, halfW - 3, ty - tilt * 0.2 + 4);
          ctx.stroke();
        }

        // Subtle emerald bio-osseointegration rim aura at base
        ctx.strokeStyle = 'rgba(52, 211, 153, 0.35)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(-36, rootTop + 4);
        ctx.lineTo(-22, rootTop + rootH - 16);
        ctx.quadraticCurveTo(0, rootTop + rootH + 10, 22, rootTop + rootH - 16);
        ctx.lineTo(36, rootTop + 4);
        ctx.stroke();

        // ====================================================================
        // LAYER 2 (MIDDLE): PRECISION TITANIUM ABUTMENT + ANODIZED COLLAR
        // ====================================================================
        const abY = -8;
        // Connecting internal hex post (visible when exploded)
        if (explodeCur > 0.05) {
          ctx.fillStyle = tiGrad;
          ctx.fillRect(-13, abY + 18, 26, 28 * explodeCur);
          ctx.strokeStyle = '#34D399';
          ctx.lineWidth = 1;
          ctx.strokeRect(-13, abY + 18, 26, 28 * explodeCur);
        }

        // Anodized emerald-titanium gingival collar
        const colGrad = ctx.createLinearGradient(-34 + lightShift * 0.5, abY, 34 + lightShift * 0.5, abY);
        colGrad.addColorStop(0, '#064E3B');
        colGrad.addColorStop(0.35, '#10B981');
        colGrad.addColorStop(0.55, '#A7F3D0');
        colGrad.addColorStop(0.8, '#047857');
        colGrad.addColorStop(1, '#022C22');

        ctx.fillStyle = colGrad;
        ctx.beginPath();
        ctx.moveTo(-34, abY + 18);
        ctx.lineTo(-30, abY + 2);
        ctx.lineTo(30, abY + 2);
        ctx.lineTo(34, abY + 18);
        ctx.closePath();
        ctx.fill();

        // Upper chrome abutment cone
        const abGrad = ctx.createLinearGradient(-28 + lightShift * 0.6, abY - 36, 28 + lightShift * 0.6, abY);
        abGrad.addColorStop(0, '#2B3A46');
        abGrad.addColorStop(0.35, '#B7C8D4');
        abGrad.addColorStop(0.52, '#FFFFFF');
        abGrad.addColorStop(0.75, '#728796');
        abGrad.addColorStop(1, '#1A242C');

        ctx.fillStyle = abGrad;
        ctx.beginPath();
        ctx.moveTo(-28, abY + 2);
        ctx.lineTo(-20, abY - 38);
        ctx.quadraticCurveTo(0, abY - 45, 20, abY - 38);
        ctx.lineTo(28, abY + 2);
        ctx.closePath();
        ctx.fill();

        // ====================================================================
        // LAYER 1 (TOP): SCULPTURAL PORCELAIN IPS E-MAX CROWN
        // ====================================================================
        const crBase = -12 + crownShift;
        ctx.save();
        ctx.shadowColor = 'rgba(255, 255, 255, 0.22)';
        ctx.shadowBlur = 24;

        const crGrad = ctx.createLinearGradient(-56 + lightShift * 0.7, crBase - 110, 58 + lightShift * 0.7, crBase + 10);
        crGrad.addColorStop(0, '#C5CFD6');
        crGrad.addColorStop(0.24, '#F4F7F9');
        crGrad.addColorStop(0.46, '#FFFFFF');
        crGrad.addColorStop(0.74, '#E7EDF1');
        crGrad.addColorStop(1, '#AAB8C2');

        ctx.fillStyle = crGrad;
        ctx.beginPath();
        // Refined sculptural molar/premolar silhouette (clean, architectural, jewelry-like!)
        ctx.moveTo(-36, crBase);
        ctx.bezierCurveTo(-56, crBase - 22, -62, crBase - 78, -46, crBase - 106);
        ctx.bezierCurveTo(-34, crBase - 126, -12, crBase - 122, 0, crBase - 112);
        ctx.bezierCurveTo(12, crBase - 122, 34, crBase - 126, 46, crBase - 106);
        ctx.bezierCurveTo(62, crBase - 78, 56, crBase - 22, 36, crBase);
        ctx.quadraticCurveTo(0, crBase + 12, -36, crBase);
        ctx.closePath();
        ctx.fill();
        ctx.restore();

        // Delicate specular softbox highlight along left-center porcelain lobe
        const sheenGrad = ctx.createLinearGradient(-22 + lightShift * 0.4, crBase - 106, -4 + lightShift * 0.4, crBase - 20);
        sheenGrad.addColorStop(0, 'rgba(255, 255, 255, 0.85)');
        sheenGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = sheenGrad;
        ctx.beginPath();
        ctx.ellipse(-18 + lightShift * 0.35, crBase - 62, 11, 34, -0.14, 0, Math.PI * 2);
        ctx.fill();

        // Subtle anatomical valley line & porcelain edge reflection
        ctx.strokeStyle = 'rgba(130, 152, 168, 0.28)';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(0, crBase - 112);
        ctx.quadraticCurveTo(lightShift * 0.15, crBase - 76, 0, crBase - 48);
        ctx.stroke();

        // Live Laser Scan Sweep Across 3D Model
        const scanY = -140 + ((t * 42) % 330);
        const scanGrad = ctx.createLinearGradient(-75, scanY, 75, scanY);
        scanGrad.addColorStop(0, 'rgba(52, 211, 153, 0)');
        scanGrad.addColorStop(0.5, 'rgba(52, 211, 153, 0.55)');
        scanGrad.addColorStop(1, 'rgba(52, 211, 153, 0)');
        ctx.strokeStyle = scanGrad;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(-78, scanY);
        ctx.lineTo(78, scanY);
        ctx.stroke();

        ctx.restore();

        // CAD Callouts in Exploded Mode
        drawCallout(cx + 46, cy + floatY + crBase - 64, cx + 92, cy + floatY - 132, '01 · IPS E-MAX', 'Керамика от 18 000 ₽', true, explodeCur);
        drawCallout(cx + 34, cy + floatY - 8, cx + 92, cy + floatY - 6, '02 · АБАТМЕНТ Ti', 'Микронная герметика', true, explodeCur);
        drawCallout(cx + 36, cy + floatY + rootTop + 62, cx + 92, cy + floatY + 126, '03 · GRADE 5 Ti', 'Приживаемость 99.2%', true, explodeCur);
      }
      requestAnimationFrame(renderFrame);
    }

    requestAnimationFrame(renderFrame);
  })();

  /* ------------------------------------------------------------------------
     4. SCENE 2: Interactive Implantology Protocol Architect
     ------------------------------------------------------------------------ */
  const CASES = {
    single: {
      code: 'ПРОТОКОЛ 01 · SINGLE IMPLANT',
      title: 'Имплантация одного зуба с коронкой E-Max / цирконий',
      desc: 'Идеальное решение при потере одного зуба: устанавливаем биосовместимый титановый корень, сохраняем костную ткань от атрофии и ставим анатомическую коронку без обточки соседних здоровых зубов.',
      life: 'Пожизненный ресурс',
      heal: 'от 2 до 4 месяцев',
      pain: 'Под 100% анестезией',
      steps: [
        ['ЭТАП 01 · ДЕНЬ 1', 'Диагностика и планирование', 'Осмотр хирурга-ортопеда, оценка снимка КТ и точный подбор размера имплантата.'],
        ['ЭТАП 02 · 30–40 МИН', 'Бережная установка корня', 'Безболезненная установка титанового корня Grade 5 с контролем стерильности Liston.'],
        ['ЭТАП 03 · ФИНАЛ', 'Коронка E-Max / цирконий', 'Установка индивидуального абатмента и прочной коронки точно в тон вашей эмали.']
      ]
    },
    bridge: {
      code: 'ПРОТОКОЛ 02 · IMPLANT BRIDGE',
      title: 'Восстановление 2–4 зубов подряд (мост на имплантах)',
      desc: 'Оптимальное распределение жевательной нагрузки без съёмных конструкций и без обточки живых опорных зубов: два титановых корня надёжно держат 3–4 керамические коронки.',
      life: '20+ лет и пожизненно',
      heal: 'от 3 до 4 месяцев',
      pain: 'Комфортно, за 1 визит',
      steps: [
        ['ЭТАП 01 · ПЛАН', 'Расчёт биомеханики', 'Определяем оптимальное число опор (обычно 2 импланта под 3 зуба) без переплаты.'],
        ['ЭТАП 02 · ХИРУРГИЯ', 'Установка опорных имплантов', 'Атравматичный протокол с быстрым заживлением и временным решением при необходимости.'],
        ['ЭТАП 03 · ОРТОПЕДИЯ', 'Циркониевый мостовидный протез', 'Идеальная анатомия жевательных бугров и надёжная фиксация.']
      ]
    },
    fullarch: {
      code: 'ПРОТОКОЛ 03 · ALL-ON-4 / ALL-ON-6',
      title: 'Полное восстановление челюсти на 4 или 6 имплантах',
      desc: 'Возвращаем уверенную улыбку и полноценное жевание при полном или почти полном отсутствии зубов — надёжная несъёмная конструкция без натирания и страха выпадения.',
      life: 'Долгосрочная гарантия',
      heal: 'Адаптация с 1-й недели',
      pain: 'Щадящий протокол',
      steps: [
        ['ЭТАП 01 · ЦИФРОВОЙ ПЛАН', 'Комплексный консилиум', 'Главный врач Сахарова Л.И. и хирург-ортопед составляют пошаговый фиксированный план.'],
        ['ЭТАП 02 · ОПОРЫ', 'Установка 4 или 6 имплантов', 'Точное позиционирование опор в плотных участках кости с минимальной травматичностью.'],
        ['ЭТАП 03 · НОВАЯ УЛЫБКА', 'Несъёмный эстетический протез', 'Естественная форма зубов, чёткая дикция и возвращение вкуса любимой еды.']
      ]
    },
    sinus: {
      code: 'ПРОТОКОЛ 04 · SINUS LIFT & AUGMENTATION',
      title: 'Костная пластика и бережный синус-лифтинг',
      desc: 'Если зуб отсутствовал давно и кость истончилась — деликатно восстанавливаем необходимый объём, чтобы имплантат стоял монолитно и безопасно десятилетиями.',
      life: 'Надёжный фундамент',
      heal: 'от 4 до 6 месяцев',
      pain: 'Микрохирургически',
      steps: [
        ['ЭТАП 01 · ОЦЕНКА КТ', 'Точный замер объёма кости', 'Выбираем закрытый (одномоментный) или открытый синус-лифтинг по показаниям.'],
        ['ЭТАП 02 · ПЛАСТИКА', 'Биосовместимый материал', 'Бережное пополнение объёма костной ткани в стерильной операционной.'],
        ['ЭТАП 03 · ИМПЛАНТАЦИЯ', 'Установка импланта и коронки', 'После созревания кости (или сразу одномоментно) ставим титановый корень и коронку.']
      ]
    }
  };

  const TIERS = {
    swiss: {
      label: 'Премиум (Швейцария / Швеция)',
      note: 'Швейцарские / шведские системы с гидрофильной поверхностью: ускоренная остеоинтеграция и максимальный прогноз даже в сложной кости.'
    },
    korea: {
      label: 'Оптимум (Южная Корея)',
      note: 'Проверенные корейские имплантационные системы: высокий процент приживаемости (98.5%+) при оптимальном бюджете лечения.'
    },
    doctor: {
      label: 'Подобрать с хирургом',
      note: 'На очной консультации хирург-имплантолог сравнит 2–3 системы под вашу плотность кости и бюджет — без навязывания лишних опций.'
    }
  };

  let curCase = 'single';
  let curTier = 'swiss';

  const pbCode = document.getElementById('pbCode');
  const pbTitle = document.getElementById('pbTitle');
  const pbDesc = document.getElementById('pbDesc');
  const pbTimeline = document.getElementById('pbTimeline');
  const pbLife = document.getElementById('pbLife');
  const pbHeal = document.getElementById('pbHeal');
  const pbPain = document.getElementById('pbPain');
  const pbTierNote = document.getElementById('pbTierNote');
  const pbWaBtn = document.getElementById('pbWaBtn');
  const protocolBoard = document.getElementById('protocolBoard');

  function syncProtocol(animate) {
    const c = CASES[curCase];
    const tr = TIERS[curTier];
    if (!c || !tr) return;

    if (pbCode) pbCode.textContent = c.code;
    if (pbTitle) pbTitle.textContent = c.title;
    if (pbDesc) pbDesc.textContent = c.desc;
    if (pbLife) pbLife.textContent = c.life;
    if (pbHeal) pbHeal.textContent = c.heal;
    if (pbPain) pbPain.textContent = c.pain;
    if (pbTierNote) pbTierNote.textContent = tr.note;

    if (pbTimeline) {
      pbTimeline.innerHTML = c.steps
        .map(([k, t, d]) => `<div class="st-step"><b>${k}</b><strong>${t}</strong><span>${d}</span></div>`)
        .join('');
    }

    const msg =
      `Здравствуйте! Хочу рассчитать план в клинике «Имплант Дент» (ул. Горького, 139):\n` +
      `• Случай: ${c.title}\n` +
      `• Система имплантов: ${tr.label}\n` +
      `Подскажите ближайшие окна на консультацию хирурга-имплантолога?`;

    if (pbWaBtn) pbWaBtn.href = `${WA_BASE}?text=${encodeURIComponent(msg)}`;

    if (animate && protocolBoard && window.gsap && !prefersReduced) {
      window.gsap.fromTo(protocolBoard, { opacity: 0.78, y: 8 }, { opacity: 1, y: 0, duration: 0.38, ease: 'power2.out' });
    }
  }

  document.querySelectorAll('#caseStrip .case-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#caseStrip .case-btn').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      curCase = btn.dataset.case;
      syncProtocol(true);
    });
  });

  document.querySelectorAll('#tierPills .tp-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#tierPills .tp-btn').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      curTier = btn.dataset.tier;
      syncProtocol(false);
    });
  });

  syncProtocol(false);

  /* ------------------------------------------------------------------------
     5. SCENE 3: Expanding Glass Blades (5 Directions)
     ------------------------------------------------------------------------ */
  const bladesStage = document.getElementById('bladesStage');
  if (bladesStage) {
    const blades = Array.from(bladesStage.querySelectorAll('.glass-blade'));
    function openBlade(target) {
      blades.forEach((b) => b.classList.toggle('is-open', b === target));
    }
    blades.forEach((b) => {
      b.addEventListener('click', () => openBlade(b));
      b.addEventListener('mouseenter', () => {
        if (window.innerWidth > 1120) openBlade(b);
      });
    });
  }

  /* ------------------------------------------------------------------------
     6. Infinite 4.9 ★ Marquee Duplication + On-Demand Center Yandex Map
     ------------------------------------------------------------------------ */
  const rvMarquee = document.getElementById('rvMarquee');
  if (rvMarquee) {
    rvMarquee.innerHTML += rvMarquee.innerHTML;
  }

  const tiBlueprint = document.getElementById('tiBlueprint');
  const centerYandexFrame = document.getElementById('centerYandexFrame');
  const loadCenterMapBtn = document.getElementById('loadCenterMapBtn');
  const openYandexOverlayBtn = document.getElementById('openYandexOverlayBtn');

  function activateMap() {
    if (!tiBlueprint || !centerYandexFrame) return;
    if (!centerYandexFrame.src && centerYandexFrame.dataset.src) {
      centerYandexFrame.src = centerYandexFrame.dataset.src;
    }
    tiBlueprint.hidden = true;
    centerYandexFrame.hidden = false;
    if (loadCenterMapBtn) loadCenterMapBtn.textContent = 'Карта открыта ✓';
  }
  if (loadCenterMapBtn) loadCenterMapBtn.addEventListener('click', activateMap);
  if (openYandexOverlayBtn) openYandexOverlayBtn.addEventListener('click', activateMap);

  /* ------------------------------------------------------------------------
     7. Floating Implantology Concierge 24/7 Drawer
     ------------------------------------------------------------------------ */
  const concFab = document.getElementById('concFab');
  const concDrawer = document.getElementById('concDrawer');
  const concClose = document.getElementById('concClose');
  const concChat = document.getElementById('concChat');
  const concPad = document.getElementById('concPad');

  if (concFab && concDrawer) {
    concFab.addEventListener('click', () => { concDrawer.hidden = !concDrawer.hidden; });
  }
  if (concClose && concDrawer) {
    concClose.addEventListener('click', () => { concDrawer.hidden = true; });
  }

  const REPLIES = {
    implant: {
      q: 'Этапы и системы имплантов',
      a: '🔩 Проводим классическую, одномоментную имплантацию и синус-лифтинг. Подбираем систему (Швейцария / Швеция / Корея) индивидуально под ваш объём кости на очной консультации — без навязывания лишних опций.'
    },
    emax: {
      q: 'Виниры IPS E-Max (от 18 000 ₽)',
      a: '💎 Ультратонкие цельнокерамические виниры IPS E-Max — от 18 000 ₽. Идеальная полупрозрачность эмали и точный подбор оттенка. Записать на осмотр к ортопеду?'
    },
    wisdom: {
      q: 'Удаление зуба мудрости',
      a: '🩺 Ведущий хирург Сергей Евгеньевич специализируется на бережном атравматичном удалении зубов мудрости без боли и долгой реабилитации. Подобрать ближайшее окно на ул. Горького, 139?'
    },
    book: {
      q: 'Записаться к главврачу',
      a: '📋 Главный врач Сахарова Любовь Ионовна принимает в центре Краснодара, ул. Максима Горького, 139 (Пн–Пт 09:00–20:00, Сб 10:00–16:00).\nНапишите в WhatsApp +7 (918) 027-77-14 — закрепим удобное время!'
    }
  };

  let busy = false;
  function timeLabel() {
    const d = new Date();
    return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  }

  if (concPad && concChat) {
    concPad.querySelectorAll('.cd-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (busy) return;
        const item = REPLIES[btn.dataset.q];
        if (!item) return;
        busy = true;

        const u = document.createElement('div');
        u.className = 'cd-bub is-user';
        u.innerHTML = `${item.q}<em>${timeLabel()}</em>`;
        concChat.appendChild(u);
        concChat.scrollTop = concChat.scrollHeight;

        setTimeout(() => {
          const b = document.createElement('div');
          b.className = 'cd-bub is-bot';
          b.innerHTML = `${item.a.replace(/\n/g, '<br>')}<em>${timeLabel()}</em>`;
          concChat.appendChild(b);
          concChat.scrollTop = concChat.scrollHeight;
          busy = false;
        }, 460);
      });
    });
  }

  /* ------------------------------------------------------------------------
     8. GSAP 3.12 + ScrollTrigger Surgical Choreography
     ------------------------------------------------------------------------ */
  function initGsap() {
    if (prefersReduced || !window.gsap) return;
    const gsap = window.gsap;
    if (window.ScrollTrigger) gsap.registerPlugin(window.ScrollTrigger);

    gsap.from('.js-reveal-line', {
      yPercent: 118,
      duration: 1.0,
      stagger: 0.12,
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
      document.querySelectorAll('.js-reveal').forEach((el) => {
        gsap.from(el, {
          y: 34,
          opacity: 0,
          duration: 0.85,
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
