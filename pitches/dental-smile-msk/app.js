/* ==========================================================================
   DENTAL & SMILE CENTRE · KOTELNIKI — INTERACTIVE ENGINE
   ========================================================================== */
(() => {
  'use strict';

  const TG_HANDLE = 'DentalSmilecentre';
  const WA_BASE = 'https://wa.me/79777588827';

  /* ==================== 1. INTRO & HEADER ==================== */
  const intro = document.getElementById('dsIntro');
  if (intro) {
    setTimeout(() => intro.classList.add('is-leaving'), 560);
    setTimeout(() => intro.classList.add('is-done'), 1260);
  }

  const header = document.getElementById('dsHeader');
  const fab = document.getElementById('dsFab');
  const toastEl = document.getElementById('dsToast');
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-show'), 3000);
  }

  function onScroll() {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 28);
    if (fab) fab.classList.toggle('is-visible', window.scrollY > 420);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ==================== 2. HERO FRAME SWITCHER ==================== */
  const frames = Array.from(document.querySelectorAll('.ds-stage-img'));
  const thumbs = Array.from(document.querySelectorAll('.ds-thumb'));
  let curFrame = 0;
  let frameTimer = null;

  function setFrame(idx) {
    curFrame = (idx + frames.length) % frames.length;
    frames.forEach((img, i) => img.classList.toggle('is-active', i === curFrame));
    thumbs.forEach((b, i) => {
      const act = i === curFrame;
      b.classList.toggle('is-active', act);
      b.setAttribute('aria-selected', String(act));
    });
  }

  thumbs.forEach((b) => b.addEventListener('click', () => {
    clearInterval(frameTimer);
    setFrame(Number(b.dataset.frame || 0));
  }));
  frameTimer = setInterval(() => setFrame(curFrame + 1), 6000);

  /* ==================== 3. 3D CBCT TOMOGRAPHY CANVAS ==================== */
  const CASES = {
    implant: {
      code: 'CBCT 3D · ТОЧНОСТЬ 0.1 ММ · КОСТНЫЙ ДЕФИЦИТ',
      readout: 'Протокол: Навигационная имплантация',
      tag: 'Хирургия и имплантология · Стаж 16 лет',
      title: 'Имплантация даже при дефиците костной ткани',
      desc: 'Планируем установку по данным собственного 3D КТ-томографа с точностью до десятой доли миллиметра. Работаем с проверенными системами имплантатов, проводим бережную костную пластику и даём гарантию до 5 лет на полный план лечения.',
      doc: 'Снигерев Сергей Андреевич',
      price: '15 000 ₽ (акция) / от 24 000 ₽',
      points: [
        '3D КТ-диагностика прямо в клинике в день визита',
        'Комфортная анестезия — удаление и установка без боли',
        'Фиксированный план лечения с прозрачной сметой заранее'
      ],
      svcId: 'implant-promo'
    },
    endo: {
      code: 'ОПТИЧЕСКОЕ УВЕЛИЧЕНИЕ ×16 · ЭНДОДОНТИЯ',
      readout: 'Протокол: Спасение зуба под увеличением',
      tag: 'Сложное перелечивание каналов',
      title: 'Перелечивание зубов под увеличением',
      desc: 'Сохраняем зубы, которые в других клиниках предлагали удалить. Работаем под оптическим увеличением, находим скрытые каналы, герметично пломбируем и восстанавливаем анатомию коронковой части.',
      doc: 'Смолякова Радана Сергеевна',
      price: 'Кариес от 4 000 ₽ · Пульпит от 15 000 ₽',
      points: [
        'Точная диагностика скрытых трещин и дополнительных каналов',
        'Безболезненное лечение с изоляцией рабочего поля',
        'Эстетические реставрации в цвет собственной эмали'
      ],
      svcId: 'pulpit'
    },
    gnatho: {
      code: 'ГНАТОЛОГИЯ ВНЧС · ОККЛЮЗИОННАЯ ДИАГНОСТИКА',
      readout: 'Протокол: Сустав ВНЧС и протезирование',
      tag: 'Ортопедия и гнатология · Стаж 8 лет',
      title: 'Лечение сустава (ВНЧС) и протезирование',
      desc: 'Устраняем щелчки, боли в челюстном суставе и стираемость зубов. Проектируем коронки и ортопедические конструкции с учётом правильной биомеханики челюсти — с комфортом на долгие годы.',
      doc: 'Шахгусейнов Анзор Робертович',
      price: 'Протезирование от 27 000 ₽',
      points: [
        'Комплексная диагностика прикуса и височно-нижнечелюстного сустава',
        'Протезирование на имплантатах и собственных зубах',
        'Гарантия до 5 лет на полный ортопедический план'
      ],
      svcId: 'prosthetics'
    },
    ortho: {
      code: 'ЦИФРОВАЯ ОРТОДОНТИЯ · БРЕКЕТЫ И ЭЛАЙНЕРЫ',
      readout: 'Протокол: Исправление прикуса',
      tag: 'Ортодонтия для взрослых и подростков',
      title: 'Исправление прикуса и установка брекетов',
      desc: 'Подбираем брекет-систему или прозрачные элайнеры с учётом состояния сустава и профиля лица. Подробно объясняем этапы перемещения зубов и фиксируем прозрачный график визитов.',
      doc: 'Самарина Маргарита Сергеевна',
      price: 'Установка брекетов от 50 000 ₽',
      points: [
        'Металлические, керамические и самолигирующие системы',
        'Совместный контроль ортодонта и гнатолога',
        'Понятная стоимость без скрытых доплат'
      ],
      svcId: 'braces'
    },
    kids: {
      code: '3D КТ ТОМОГРАФ + МЯГКИЙ ДЕТСКИЙ ПРИЁМ',
      readout: 'Протокол: Семейная диагностика и дети',
      tag: 'Для всей семьи · Без страха и слёз',
      title: '3D КТ в клинике и бережная детская стоматология',
      desc: 'Родители приводят к нам детей на первый визит к стоматологу — мягкая адаптация, добрые врачи, без боли и страха. А собственный 3D-томограф позволяет пройти диагностику всей семье за один визит.',
      doc: 'Житкова Мариам Сергеевна и команда',
      price: 'Детский приём от 1 000 ₽',
      points: [
        'Деликатная адаптация для первого визита ребёнка',
        'Снимок 3D КТ готов за 5 минут прямо на месте',
        'Профессиональная гигиена и защита эмали для всей семьи'
      ],
      svcId: 'kids-visit'
    }
  };

  let activeCase = 'implant';
  const caseTabs = Array.from(document.querySelectorAll('.ds-case-tab'));
  const ctModeCode = document.getElementById('ctModeCode');
  const ctReadout = document.getElementById('ctReadout');
  const ctTag = document.getElementById('ctTag');
  const ctTitle = document.getElementById('ctTitle');
  const ctDesc = document.getElementById('ctDesc');
  const ctDoc = document.getElementById('ctDoc');
  const ctPrice = document.getElementById('ctPrice');
  const ctPoints = document.getElementById('ctPoints');
  const ctAddBtn = document.getElementById('ctAddBtn');
  const ctScanBtn = document.getElementById('ctScanBtn');

  const canvas = document.getElementById('ctCanvas');
  const stage = document.getElementById('ctStage');
  const ctx = canvas ? canvas.getContext('2d') : null;
  let cw = 0, ch = 0, t = 0;
  let scanSweep = 0; // 0..1 active horizontal/vertical tomography sweep

  function resizeCT() {
    if (!canvas || !stage || !ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    cw = stage.clientWidth;
    ch = stage.clientHeight;
    canvas.width = Math.max(1, Math.floor(cw * dpr));
    canvas.height = Math.max(1, Math.floor(ch * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function triggerScan() {
    scanSweep = 0.01;
  }

  function selectCase(key) {
    if (!CASES[key]) return;
    activeCase = key;
    const c = CASES[key];
    caseTabs.forEach((b) => {
      const act = b.dataset.case === key;
      b.classList.toggle('is-active', act);
      b.setAttribute('aria-selected', String(act));
    });
    if (ctModeCode) ctModeCode.textContent = c.code;
    if (ctReadout) ctReadout.textContent = c.readout;
    if (ctTag) ctTag.textContent = c.tag;
    if (ctTitle) ctTitle.textContent = c.title;
    if (ctDesc) ctDesc.textContent = c.desc;
    if (ctDoc) ctDoc.textContent = c.doc;
    if (ctPrice) ctPrice.textContent = c.price;
    if (ctPoints) ctPoints.innerHTML = c.points.map((p) => `<li>${p}</li>`).join('');
    triggerScan();
  }

  caseTabs.forEach((b) => b.addEventListener('click', () => selectCase(b.dataset.case)));
  if (ctScanBtn) ctScanBtn.addEventListener('click', triggerScan);

  if (canvas && ctx) {
    resizeCT();
    window.addEventListener('resize', resizeCT);
    triggerScan();
    setInterval(() => { if (scanSweep === 0) triggerScan(); }, 4600);

    (function drawCT() {
      t += 0.016;
      if (!cw || !ch) { requestAnimationFrame(drawCT); return; }
      ctx.clearRect(0, 0, cw, ch);

      // Precision CBCT millimeter coordinate matrix
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.06)';
      ctx.lineWidth = 1;
      for (let x = 24; x < cw; x += 36) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, ch); ctx.stroke();
      }
      for (let y = 24; y < ch; y += 36) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(cw, y); ctx.stroke();
      }

      const cx = cw * 0.5;
      const cy = ch * 0.5;
      const rArch = Math.min(cw, ch) * 0.34;

      // Concentric CBCT gantry telemetry rings
      for (let k = 0; k < 3; k++) {
        ctx.beginPath();
        ctx.arc(cx, cy, rArch * (0.68 + k * 0.24), 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(56, 189, 248, ${0.12 - k * 0.025})`;
        ctx.setLineDash(k === 1 ? [6, 8] : []);
        ctx.stroke();
      }
      ctx.setLineDash([]);

      // Sleek architectural panoramic jaw arch parabola (14 precision CAD geometric nodes — architectural, NOT cartoon teeth!)
      ctx.beginPath();
      for (let i = -7; i <= 7; i++) {
        const u = i / 7;
        const px = cx + u * rArch * 0.92;
        const py = cy - rArch * 0.34 + (u * u) * rArch * 0.88 + Math.sin(t + i * 0.4) * 1.6;
        if (i === -7) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.strokeStyle = 'rgba(203, 213, 225, 0.42)';
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // Secondary lower arch spline
      ctx.beginPath();
      for (let i = -7; i <= 7; i++) {
        const u = i / 7;
        const px = cx + u * rArch * 0.84;
        const py = cy - rArch * 0.16 + (u * u) * rArch * 0.82;
        if (i === -7) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.25)';
      ctx.lineWidth = 1.1;
      ctx.stroke();

      // Plot 13 CAD node markers along arch + highlight active modality geometry
      for (let i = -6; i <= 6; i++) {
        const u = i / 6.6;
        const px = cx + u * rArch * 0.90;
        const py = cy - rArch * 0.34 + (u * u) * rArch * 0.88;
        const isFocus =
          (activeCase === 'implant' && (i === 3 || i === 4)) ||
          (activeCase === 'endo' && i === -2) ||
          (activeCase === 'gnatho' && (i === -6 || i === 6)) ||
          (activeCase === 'ortho' && Math.abs(i) <= 4) ||
          (activeCase === 'kids' && i === 0);

        ctx.beginPath();
        ctx.arc(px, py, isFocus ? 6 : 3, 0, Math.PI * 2);
        ctx.fillStyle = isFocus ? '#38BDF8' : 'rgba(203, 213, 225, 0.55)';
        ctx.fill();

        if (isFocus) {
          // Precision CAD crosshair & axis vector
          const pulseR = 14 + Math.sin(t * 3 + i) * 4;
          ctx.beginPath();
          ctx.arc(px, py, pulseR, 0, Math.PI * 2);
          ctx.strokeStyle = 'rgba(56, 189, 248, 0.72)';
          ctx.lineWidth = 1.3;
          ctx.stroke();

          if (activeCase === 'implant') {
            // Titanium implant screw vector axis line
            ctx.beginPath();
            ctx.moveTo(px, py - 24);
            ctx.lineTo(px, py + 34);
            ctx.strokeStyle = 'rgba(134, 239, 172, 0.85)';
            ctx.lineWidth = 1.6;
            ctx.stroke();
          }
          if (activeCase === 'endo') {
            // ×16 Optical microscope magnification reticle
            ctx.beginPath();
            ctx.arc(px, py, 36, 0, Math.PI * 2);
            ctx.strokeStyle = 'rgba(203, 213, 225, 0.45)';
            ctx.setLineDash([4, 4]);
            ctx.stroke();
            ctx.setLineDash([]);
          }
        }
      }

      // Active sweeping CBCT blue tomography beam
      if (scanSweep > 0) {
        scanSweep += 0.014;
        const sx = cw * (0.06 + scanSweep * 0.88);
        const fade = Math.sin(Math.min(1, scanSweep) * Math.PI);
        const grad = ctx.createLinearGradient(sx - 64, 0, sx + 12, 0);
        grad.addColorStop(0, 'rgba(56, 189, 248, 0)');
        grad.addColorStop(0.85, `rgba(56, 189, 248, ${0.34 * fade})`);
        grad.addColorStop(1, `rgba(255, 255, 255, ${0.65 * fade})`);
        ctx.fillStyle = grad;
        ctx.fillRect(sx - 64, 0, 76, ch);
        if (scanSweep >= 1) scanSweep = 0;
      }

      requestAnimationFrame(drawCT);
    })();
  }

  /* ==================== 4. REAL OFFICIAL PRICE LIST ==================== */
  const SERVICES = [
    // Терапия и гигиена
    { id: 'caries', cat: 'therapy', name: 'Лечение кариеса', desc: 'Комфортная анестезия, аккуратная реставрация в цвет эмали', price: 4000, label: 'от 4 000 ₽', mins: 45 },
    { id: 'pulpit', cat: 'therapy', name: 'Лечение пульпита / перелечивание под увеличением', desc: 'Эндодонтия с оптическим увеличением для сохранения сложных зубов', price: 15000, label: 'от 15 000 ₽', mins: 75 },
    { id: 'gums', cat: 'therapy', name: 'Лечение заболеваний дёсен', desc: 'Пародонтологическая терапия, снятие воспаления и кровоточивости', price: 2000, label: 'от 2 000 ₽', mins: 35 },
    { id: 'hygiene', cat: 'therapy', name: 'Профессиональная гигиена полости рта', desc: 'Бережное удаление налёта, полировка и реминерализация эмали', price: 4500, label: 'от 4 500 ₽', mins: 50 },

    // Имплантация и хирургия
    { id: 'implant-promo', cat: 'surgery', name: 'Установка дентального импланта (акция Котельники)', desc: 'Спецпредложение клиники на установку дентального импланта', price: 15000, label: '15 000 ₽', mins: 60 },
    { id: 'implant-std', cat: 'surgery', name: 'Имплантация зубов (в т.ч. при дефиците кости)', desc: 'Полный хирургический протокол по 3D КТ с гарантией до 5 лет', price: 24000, label: 'от 24 000 ₽', mins: 60 },
    { id: 'extract', cat: 'surgery', name: 'Удаление зуба (включая зубы мудрости)', desc: 'Атравматичное безболезненное удаление у хирурга со стажем 16 лет', price: 4000, label: 'от 4 000 ₽', mins: 30 },

    // Протезирование и брекеты
    { id: 'prosthetics', cat: 'ortho', name: 'Протезирование зубов и коронки', desc: 'Восстановление эстетики и жевательной функции, работа с суставом ВНЧС', price: 27000, label: 'от 27 000 ₽', mins: 60 },
    { id: 'braces', cat: 'ortho', name: 'Установка брекет-системы', desc: 'Исправление прикуса у ортодонта с точным поэтапным планом', price: 50000, label: 'от 50 000 ₽', mins: 90 },
    { id: 'gnatho-consult', cat: 'ortho', name: 'Консультация ортопеда-гнатолога (ВНЧС)', desc: 'Диагностика сустава, прикуса и составление комплексного плана', price: 1500, label: 'от 1 500 ₽', mins: 40 },

    // Детям и 3D КТ
    { id: 'kids-visit', cat: 'family', name: 'Детская стоматология (бережный приём)', desc: 'Мягкая адаптация для первого визита без слёз и боли', price: 1000, label: 'от 1 000 ₽', mins: 30 },
    { id: 'ct-scan', cat: 'family', name: 'Компьютерная томография (3D КТ) в клинике', desc: 'Точный 3D-снимок обеих челюстей прямо на месте за 5 минут', price: 3500, label: 'от 3 500 ₽', mins: 15 }
  ];

  let activeCat = 'therapy';
  const picked = new Set(['implant-promo']);
  const catBtns = Array.from(document.querySelectorAll('.ds-cat-btn'));
  const svcListEl = document.getElementById('dsSvcList');
  const planItemsEl = document.getElementById('dsPlanItems');
  const planMinsEl = document.getElementById('dsPlanMins');
  const planSumEl = document.getElementById('dsPlanSum');
  const planTg = document.getElementById('dsPlanTg');
  const planWa = document.getElementById('dsPlanWa');
  const planClear = document.getElementById('dsPlanClear');

  function fmtRub(n) {
    return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' ₽';
  }

  function renderSvcs() {
    if (!svcListEl) return;
    svcListEl.innerHTML = SERVICES.filter((s) => s.cat === activeCat).map((s) => {
      const sel = picked.has(s.id);
      return `
        <div class="ds-svc-row ${sel ? 'is-selected' : ''}" data-id="${s.id}">
          <div>
            <span class="ds-svc-name">${s.name}</span>
            <span class="ds-svc-desc">${s.desc}</span>
          </div>
          <div class="ds-svc-meta">
            <span class="ds-svc-price">${s.label}</span>
            <span class="ds-svc-mins">~ ${s.mins} мин</span>
          </div>
          <button type="button" class="ds-svc-add" aria-label="${sel ? 'Убрать' : 'Добавить'}">${sel ? '✓' : '+'}</button>
        </div>
      `;
    }).join('');
  }

  function renderPlan() {
    const arr = SERVICES.filter((s) => picked.has(s.id));
    if (!planItemsEl) return;
    if (!arr.length) {
      planItemsEl.innerHTML = '<p class="ds-plan-empty">Отметьте нужные направления слева для расчёта ориентировочного плана.</p>';
      if (planMinsEl) planMinsEl.textContent = '0 мин';
      if (planSumEl) planSumEl.textContent = '0 ₽';
      if (planClear) planClear.hidden = true;
      return;
    }
    planItemsEl.innerHTML = arr.map((s) => `
      <div class="ds-plan-item">
        <span>${s.name}</span>
        <b>${s.label}</b>
      </div>
    `).join('');
    const mins = arr.reduce((a, s) => a + s.mins, 0);
    const sum = arr.reduce((a, s) => a + s.price, 0);
    if (planMinsEl) planMinsEl.textContent = `~ ${mins} мин`;
    if (planSumEl) planSumEl.textContent = `от ${fmtRub(sum)}`;
    if (planClear) planClear.hidden = false;

    const msg = `Здравствуйте! Собрал(а) план на сайте Dental & Smile centre (Котельники): ${arr.map((s) => s.name).join(', ')} (ориентир от ${fmtRub(sum)}). Подскажите ближайшие окна для записи.`;
    if (planTg) planTg.href = `https://t.me/${TG_HANDLE}?text=${encodeURIComponent(msg)}`;
    if (planWa) planWa.href = `${WA_BASE}?text=${encodeURIComponent(msg)}`;
  }

  catBtns.forEach((b) => b.addEventListener('click', () => {
    activeCat = b.dataset.cat;
    catBtns.forEach((x) => {
      const act = x.dataset.cat === activeCat;
      x.classList.toggle('is-active', act);
      x.setAttribute('aria-selected', String(act));
    });
    renderSvcs();
  }));

  if (svcListEl) {
    svcListEl.addEventListener('click', (e) => {
      const row = e.target.closest('.ds-svc-row');
      if (!row) return;
      const id = row.dataset.id;
      if (picked.has(id)) picked.delete(id);
      else {
        picked.add(id);
        const s = SERVICES.find((x) => x.id === id);
        if (s) showToast(`Добавлено в план: ${s.name}`);
      }
      renderSvcs();
      renderPlan();
    });
  }

  if (planClear) {
    planClear.addEventListener('click', () => {
      picked.clear();
      renderSvcs();
      renderPlan();
    });
  }

  if (ctAddBtn) {
    ctAddBtn.addEventListener('click', () => {
      const c = CASES[activeCase];
      if (!c) return;
      picked.add(c.svcId);
      const s = SERVICES.find((x) => x.id === c.svcId);
      if (s) activeCat = s.cat;
      catBtns.forEach((x) => x.classList.toggle('is-active', x.dataset.cat === activeCat));
      renderSvcs();
      renderPlan();
      showToast(`Добавлено: ${c.title}`);
      const sec = document.getElementById('prices');
      if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  renderSvcs();
  renderPlan();

  /* ==================== 5. REAL 372 REVIEWS ==================== */
  const REVIEWS = [
    { author: 'Арина М.', text: 'Отличная стоматология: чисто, спокойно, без суеты. Лечила кариес — всё сделали быстро, аккуратно и без боли. Врач подробно объяснил каждый шаг, стоимость озвучили заранее. Теперь буду лечиться только здесь.' },
    { author: 'Галина Свирская', text: 'Была на приёме и вылечила зуб у Смоляковой Раданы Сергеевны — врач-профессионал своего дела! Спасибо за красивые зубки.' },
    { author: 'Екатерина', text: 'Откололся кусочек зуба, врач внимательно осмотрел, предложил несколько вариантов лечения и подробно всё объяснил. В клинике очень чисто, вежливый персонал, лечение прошло быстро и безболезненно!' },
    { author: 'Кирилл Лизунов', text: 'Пришли с дочерью 12 лет, это её первый опыт у стоматолога. Врачи очень хорошие и добрые. Я и дочь остались полностью довольны, придём сюда и в следующий раз.' },
    { author: 'Алексей С.', text: 'Сделал профессиональную гигиену полости рта у Житковой Мариам Сергеевны. Всё качественно, аккуратно и быстро. Спасибо!' },
    { author: 'Айка', text: 'Сделала компьютерную томографию (3D КТ) прямо в клинике — всё чётко и быстро! Очень удобно, что не нужно ехать в другое место.' },
    { author: 'Ирина Горячкина', text: 'Прохожу комплексное лечение в Dental & Smile centre. Всё на самом высоком уровне! Благодарю врачей и администраторов.' }
  ];

  const revTrack = document.getElementById('dsRevTrack');
  if (revTrack) {
    const html = REVIEWS.map((r) => `
      <article class="ds-rev-card">
        <div class="ds-rev-top">
          <span class="ds-stars">★★★★★</span>
          <span>Яндекс Карты · 5.0</span>
        </div>
        <p>«${r.text}»</p>
        <b>${r.author}</b>
      </article>
    `).join('');
    revTrack.innerHTML = html + html;
  }

  /* ==================== 6. DRAWER & LIGHTBOX ==================== */
  const drawer = document.getElementById('dsDrawer');
  const backdrop = document.getElementById('dsBackdrop');
  const openTop = document.getElementById('openBookTop');
  const closeBtn = document.getElementById('dsDrawerClose');
  const form = document.getElementById('dsForm');
  const dfName = document.getElementById('dfName');
  const dfTopic = document.getElementById('dfTopic');
  const dfNote = document.getElementById('dfNote');
  const dfWaBtn = document.getElementById('dfWaBtn');

  function openDrawer(preset) {
    if (preset && dfTopic) {
      let exists = Array.from(dfTopic.options).some((o) => o.value === preset);
      if (!exists) {
        const opt = document.createElement('option');
        opt.value = preset;
        opt.textContent = preset;
        dfTopic.prepend(opt);
      }
      dfTopic.value = preset;
    }
    if (backdrop) backdrop.hidden = false;
    if (drawer) drawer.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    if (backdrop) backdrop.hidden = true;
    if (drawer) drawer.hidden = true;
    document.body.style.overflow = '';
  }

  if (openTop) openTop.addEventListener('click', () => openDrawer());
  if (fab) fab.addEventListener('click', () => openDrawer());
  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
  if (backdrop) backdrop.addEventListener('click', closeDrawer);

  document.querySelectorAll('[data-book-preset]').forEach((b) => {
    b.addEventListener('click', () => openDrawer(b.getAttribute('data-book-preset')));
  });

  function buildMsg() {
    const n = (dfName && dfName.value.trim()) || 'Пациент с сайта';
    const tp = (dfTopic && dfTopic.value) || 'Консультация';
    const nt = (dfNote && dfNote.value.trim()) || '';
    return `Здравствуйте! Меня зовут ${n}. Хочу записаться в Dental & Smile centre (Котельники): ${tp}.${nt ? ' Комментарий: ' + nt : ''}`;
  }

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      window.open(`https://t.me/${TG_HANDLE}?text=${encodeURIComponent(buildMsg())}`, '_blank', 'noopener');
      showToast('Открываем Telegram @DentalSmilecentre...');
      closeDrawer();
    });
  }

  if (dfWaBtn) {
    dfWaBtn.addEventListener('click', () => {
      window.open(`${WA_BASE}?text=${encodeURIComponent(buildMsg())}`, '_blank', 'noopener');
      showToast('Открываем WhatsApp клиники...');
      closeDrawer();
    });
  }

  /* Lightbox */
  const lb = document.getElementById('dsLightbox');
  const lbImg = document.getElementById('dsLbImg');
  const lbCap = document.getElementById('dsLbCap');
  const lbClose = document.getElementById('dsLbClose');

  function closeLb() {
    if (lb) lb.hidden = true;
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-lightbox]').forEach((el) => {
    el.addEventListener('click', () => {
      const src = el.getAttribute('data-lightbox');
      const cap = el.getAttribute('data-caption') || '';
      if (!lb || !lbImg || !src) return;
      lbImg.src = src;
      lbImg.alt = cap;
      if (lbCap) lbCap.textContent = cap;
      lb.hidden = false;
      document.body.style.overflow = 'hidden';
    });
  });

  if (lbClose) lbClose.addEventListener('click', closeLb);
  if (lb) lb.addEventListener('click', (e) => { if (e.target === lb) closeLb(); });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { closeDrawer(); closeLb(); }
  });

  /* Subtle GSAP reveals */
  if (window.gsap && window.ScrollTrigger) {
    window.gsap.registerPlugin(window.ScrollTrigger);
    window.gsap.utils.toArray('.ds-tour-item, .ds-doc-card').forEach((el, i) => {
      window.gsap.from(el, {
        y: 22,
        opacity: 0,
        duration: 0.65,
        delay: (i % 3) * 0.05,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: el, start: 'top 92%', once: true }
      });
    });
  }
})();
