/* ==========================================================================
   AMK-DENTAL MOSCOW — THREE.JS WEBGL 3D ALL-ON-4 (4 ANGLED IMPLANTS) & ×25 ENGINE
   ========================================================================== */
(() => {
  'use strict';

  const WA_BASE = 'https://wa.me/79015346996';

  /* ==================== 1. APERTURE INTRO, SPLIT SHUTTER, CURSOR & RAIL ==================== */
  const intro = document.getElementById('amkIntro');
  if (intro) {
    setTimeout(() => intro.classList.add('is-leaving'), 520);
    setTimeout(() => intro.classList.add('is-done'), 1300);
  }

  const header = document.getElementById('amkHeader');
  const fab = document.getElementById('amkFab');
  const sec3d = document.getElementById('amk-3d');
  const secPrices = document.getElementById('prices');
  const secLoc = document.getElementById('location');
  const railIdx = document.getElementById('amkRailIdx');
  const railFill = document.getElementById('amkRailFill');
  const secList = Array.from(document.querySelectorAll('[data-sec]'));
  const toastEl = document.getElementById('amkToast');
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-show'), 3200);
  }

  function inView(el) {
    if (!el) return false;
    const r = el.getBoundingClientRect();
    return r.top < window.innerHeight - 100 && r.bottom > 100;
  }

  function onScroll() {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 28);
    const past3d = sec3d ? (sec3d.offsetTop + sec3d.offsetHeight - 140) : 1200;
    const hideFab = inView(secPrices) || inView(secLoc);
    if (fab) fab.classList.toggle('is-visible', window.scrollY > past3d && !hideFab);

    const maxS = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const pct = Math.min(100, Math.max(8, (window.scrollY / maxS) * 100));
    if (railFill) railFill.style.height = `${pct}%`;

    const mid = window.innerHeight * 0.42;
    let idx = '01';
    secList.forEach((s) => { if (s.getBoundingClientRect().top <= mid) idx = s.dataset.sec || idx; });
    if (railIdx) railIdx.textContent = idx;
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Horizontal Split-Shutter Optical Transition on Nav Clicks */
  const shutter = document.getElementById('amkShutter');
  const leafL = shutter ? shutter.querySelector('.amk-shutter-leaf--l') : null;
  const leafR = shutter ? shutter.querySelector('.amk-shutter-leaf--r') : null;
  const shutterLabel = document.getElementById('amkShutterLabel');
  let shutterBusy = false;

  function jumpWithShutter(hash, label) {
    const target = document.querySelector(hash);
    if (!target) return;
    if (!window.gsap || !shutter || !leafL || !leafR || shutterBusy) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    shutterBusy = true;
    if (shutterLabel) shutterLabel.textContent = label || 'AMK-DENTAL · OPTICS ×25';
    shutter.classList.add('is-running');

    const tl = window.gsap.timeline({
      onComplete: () => { shutter.classList.remove('is-running'); shutterBusy = false; }
    });
    tl.fromTo(leafL, { xPercent: -104 }, { xPercent: 0, duration: 0.34, ease: 'power3.inOut' }, 0)
      .fromTo(leafR, { xPercent: 104 }, { xPercent: 0, duration: 0.34, ease: 'power3.inOut' }, 0)
      .fromTo(shutterLabel, { opacity: 0, scale: 0.94 }, { opacity: 1, scale: 1, duration: 0.2 }, '-=0.12')
      .add(() => {
        const y = target.getBoundingClientRect().top + window.scrollY - 68;
        window.scrollTo({ top: Math.max(0, y), behavior: 'instant' });
      })
      .to(shutterLabel, { opacity: 0, duration: 0.16 }, '+=0.08')
      .to(leafL, { xPercent: -104, duration: 0.38, ease: 'power3.inOut' }, '-=0.06')
      .to(leafR, { xPercent: 104, duration: 0.38, ease: 'power3.inOut' }, '<');
  }

  document.querySelectorAll('.js-shutter-link').forEach((a) => {
    a.addEventListener('click', (e) => {
      const href = a.getAttribute('href');
      if (!href || !href.startsWith('#')) return;
      e.preventDefault();
      jumpWithShutter(href, a.dataset.shutter);
    });
  });

  /* Custom Optical Reticle Cursor (disabled automatically on controls!) */
  const cursorEl = document.getElementById('amkCursor');
  const cursorTag = document.getElementById('amkCursorTag');
  if (cursorEl && window.matchMedia('(pointer: fine)').matches) {
    let cx = -100, cy = -100, tx = -100, ty = -100;
    window.addEventListener('pointermove', (e) => {
      tx = e.clientX; ty = e.clientY;
      cursorEl.classList.add('is-active');
      const onCtrl = Boolean(e.target.closest('button, a, input, select, textarea'));
      const badgeEl = onCtrl ? null : e.target.closest('[data-cursor]');
      if (badgeEl) {
        cursorEl.classList.add('is-badge');
        if (cursorTag) cursorTag.textContent = badgeEl.getAttribute('data-cursor') || '';
      } else {
        cursorEl.classList.remove('is-badge');
      }
    });
    document.addEventListener('pointerleave', () => cursorEl.classList.remove('is-active'));
    (function loopCursor() {
      cx += (tx - cx) * 0.22;
      cy += (ty - cy) * 0.22;
      cursorEl.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%)`;
      requestAnimationFrame(loopCursor);
    })();
  }

  /* Hero 3-Scene Switcher + Subtle Emerald Optical Particles */
  const heroImgs = Array.from(document.querySelectorAll('.amk-hero-bg'));
  const sceneBtns = Array.from(document.querySelectorAll('.amk-scene-btn'));
  let curScene = 0, sceneTimer = null;

  function setHeroScene(i) {
    curScene = (i + heroImgs.length) % heroImgs.length;
    heroImgs.forEach((im, idx) => im.classList.toggle('is-active', idx === curScene));
    sceneBtns.forEach((b, idx) => {
      const act = idx === curScene;
      b.classList.toggle('is-active', act);
      b.setAttribute('aria-selected', String(act));
    });
  }
  sceneBtns.forEach((b) => b.addEventListener('click', () => { clearInterval(sceneTimer); setHeroScene(Number(b.dataset.scene || 0)); }));
  sceneTimer = setInterval(() => setHeroScene(curScene + 1), 6200);

  const laserC = document.getElementById('amkLaserCanvas');
  if (laserC) {
    const ctx = laserC.getContext('2d');
    let lw = 0, lh = 0;
    const pts = Array.from({ length: 34 }, () => ({
      x: Math.random(), y: Math.random(), r: 1 + Math.random() * 2,
      vx: (Math.random() - 0.5) * 0.00024, vy: -0.00018 - Math.random() * 0.00028,
      a: 0.16 + Math.random() * 0.44
    }));
    function resizeLC() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      lw = laserC.offsetWidth; lh = laserC.offsetHeight;
      laserC.width = Math.max(1, Math.floor(lw * dpr));
      laserC.height = Math.max(1, Math.floor(lh * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resizeLC(); window.addEventListener('resize', resizeLC);
    (function drawLC() {
      ctx.clearRect(0, 0, lw, lh);
      pts.forEach((p) => {
        p.x = (p.x + p.vx + 1) % 1; p.y = (p.y + p.vy + 1) % 1;
        ctx.beginPath(); ctx.arc(p.x * lw, p.y * lh, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(52, 211, 153, ${p.a})`; ctx.fill();
      });
      requestAnimationFrame(drawLC);
    })();
  }

  /* ==================== 2. REAL THREE.JS WEBGL 3D ALL-ON-4 & MICROSCOPE ENGINE ==================== */
  const MODES = {
    allon4: {
      tag: 'Хирургия и ортопедия · Акция под ключ',
      title: 'Всё на 4-х (All-on-4) — новые зубы на 4 имплантах Dentium',
      desc: 'Два передних импланта устанавливаются вертикально, а два боковых — под углом 35° в обход гайморовых пазух и нерва. Потяните ползунок, чтобы увидеть, как несъёмный мост на 12 зубов садится на 4 титановых опоры и бронзовые абатменты Multi-Unit.',
      doc: 'Асланян Ашот Гришаевич',
      price: '399\u00A0000\u00A0₽ под ключ',
      points: [
        '4 оригинальных импланта Dentium (2 прямых + 2 под углом 35°)',
        '4 угловых абатмента Multi-Unit и прочный несъёмный протез',
        'Восстановление всей челюсти без сложной костной пластики'
      ],
      svcId: 'allon4',
      cam: { yaw: 0.56, pitch: 0.22, zoom: 7.5 },
      open: 0.30,
      lift: 0.54,
      view: 'cutaway'
    },
    micro: {
      tag: 'Дентальный микроскоп ×25 · Стаж врача 30+ лет',
      title: 'Спасение зубов и сложные каналы под микроскопом ×25',
      desc: 'Оптическое увеличение ×25 открывает скрытые каналы и микротрещины, недоступные невооружённому глазу. На 3D-модели подсвечены три разветвлённых корневых канала внутри прозрачного моляра и вращающееся оптическое кольцо фокусировки.',
      doc: 'Фалалеева Елена Евгеньевна',
      price: 'от 12\u00A0000\u00A0₽ (микроскоп)',
      points: [
        'Перелечивание безнадёжных зубов вместо удаления',
        'Максимальное сохранение здоровых тканей зуба (точность 0.02 мм)',
        'Художественная реставрация Asteria со скидкой −10%'
      ],
      svcId: 'micro-caries',
      cam: { yaw: -0.66, pitch: 0.14, zoom: 7.4 },
      open: 0.30,
      lift: 0.0,
      view: 'cutaway'
    },
    systems: {
      tag: 'Корея и Швейцария · Оригинальные сертификаты',
      title: 'Имплантация Straumann, Nobel Biocare, Astra Tech и Osstem',
      desc: 'Подбираем имплантационную систему строго под плотность кости и ваш бюджет — от проверенных корейских Dentium и Osstem до премиальных швейцарских Straumann и шведских Astra Tech с пожизненной гарантией производителя.',
      doc: 'Асланян А.Г. & Абраамян Ю.В.',
      price: 'Честная смета на осмотре (0\u00A0₽)',
      points: [
        'Швейцария (Straumann, Nobel Biocare) и Швеция (Astra Tech)',
        'Южная Корея (Dentium, Osstem) — оптимальный баланс цены и качества',
        'Безметалловые коронки E-Max и диоксид циркония'
      ],
      svcId: 'implant-consult',
      cam: { yaw: -0.52, pitch: 0.24, zoom: 7.2 },
      open: 0.26,
      lift: 0.72,
      view: 'cutaway'
    },
    braces: {
      tag: 'Ортодонтия · Самолигирующие системы',
      title: 'Брекеты Damon Q / H4 и эстетическая керамика Clarity',
      desc: 'Исправляем прикус и выравниваем зубной ряд на современных самолигирующих брекетах Damon Q / H4 и малозаметной керамике Clarity Advanced. Чёткий срок и фиксированная стоимость каждого этапа.',
      doc: 'Отделение ортодонтии АМК-Дентал',
      price: 'от 60\u00A0000\u00A0₽ · керамика от 80\u00A0000\u00A0₽',
      points: [
        'Металлические брекеты Damon Q / H4 — от 60 000 ₽ за челюсть',
        'Керамические брекеты Clarity Advanced — от 80 000 ₽ за челюсть',
        'Снятие брекет-системы с 1 челюсти — 12 000 ₽'
      ],
      svcId: 'damon',
      cam: { yaw: 0.06, pitch: 0.08, zoom: 7.0 },
      open: 0.14,
      lift: 0.0,
      view: 'ceramic'
    }
  };

  let curMode = 'allon4';
  let curView = 'cutaway';
  let liftTarget = 0.54, liftCur = 0.54;
  let jawOpenTarget = 0.30, jawOpenCur = 0.30;
  let biteOpen = true;

  const stageEl = document.getElementById('amk3dStage');
  const canvasEl = document.getElementById('amk3dCanvas');
  const liftRange = document.getElementById('amkLiftRange');
  const liftPctEl = document.getElementById('amkLiftPct');
  const explodeWrap = document.getElementById('amkExplodeWrap');
  const biteBtn = document.getElementById('amkBiteBtn');
  const fixBtn = document.getElementById('amkFixBridgeBtn');
  const resetBtn = document.getElementById('amkResetBtn');

  let targetYaw = MODES.allon4.cam.yaw, curYaw = MODES.allon4.cam.yaw;
  let targetPitch = MODES.allon4.cam.pitch, curPitch = MODES.allon4.cam.pitch;
  let targetZoom = MODES.allon4.cam.zoom, curZoom = MODES.allon4.cam.zoom;
  let dragging = false, lastX = 0, lastY = 0;

  let upperBridgeGroup = null;
  let allon4ImplantsGroup = null;
  let microGroup = null;
  let microRingOuter = null;
  let microRingInner = null;
  let bracesUpper = null;
  let bracesLower = null;
  let upperBoneMesh = null;
  let bridgeRim = null;
  let lowerGumMesh = null;
  let lowerPivot = null;
  let toothMeshes = [];
  let threeReady = false;

  function createEnamelTex(isUpper) {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 256;
    const g = c.getContext('2d');
    const gr = g.createLinearGradient(0, isUpper ? 0 : 256, 0, isUpper ? 256 : 0);
    gr.addColorStop(0.0, '#DFD6C5');
    gr.addColorStop(0.25, '#FBF9F4');
    gr.addColorStop(0.78, '#FAF8F2');
    gr.addColorStop(1.0, '#E4F0EE');
    g.fillStyle = gr;
    g.fillRect(0, 0, 256, 256);
    const tex = new THREE.CanvasTexture(c);
    if (THREE.sRGBEncoding) tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  function createStudioEnv(renderer) {
    if (!THREE.PMREMGenerator) return null;
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color(0x07120E);
    const panels = [
      { pos: [0, 8, 4], rot: [Math.PI / 2, 0, 0], size: [14, 10], color: 0xFFFFFF },
      { pos: [-8, 3, 4], rot: [0, Math.PI / 2, 0], size: [12, 8], color: 0x6EE7B7 },
      { pos: [8, 2, 3], rot: [0, -Math.PI / 2, 0], size: [12, 8], color: 0xFDE6CE },
      { pos: [0, -7, 4], rot: [-Math.PI / 2, 0, 0], size: [12, 8], color: 0x064E3B },
      { pos: [0, 2, -8], rot: [0, 0, 0], size: [14, 8], color: 0x34D399 }
    ];
    panels.forEach((p) => {
      const m = new THREE.Mesh(
        new THREE.PlaneGeometry(p.size[0], p.size[1]),
        new THREE.MeshBasicMaterial({ color: p.color, side: THREE.DoubleSide })
      );
      m.position.set(p.pos[0], p.pos[1], p.pos[2]);
      m.rotation.set(p.rot[0], p.rot[1], p.rot[2]);
      envScene.add(m);
    });
    const rt = pmrem.fromScene(envScene, 0.04);
    pmrem.dispose();
    return rt.texture;
  }

  function createToothGeo(type, isUpper) {
    // Sealed anatomical tooth geometry (0.0 poles -> ZERO pinholes!)
    const pts = [];
    if (type === 'incisor') {
      pts.push(new THREE.Vector2(0.0, -0.42));
      pts.push(new THREE.Vector2(0.11, -0.28));
      pts.push(new THREE.Vector2(0.16, -0.04));
      pts.push(new THREE.Vector2(0.17, 0.04));
      pts.push(new THREE.Vector2(0.22, 0.22));
      pts.push(new THREE.Vector2(0.225, 0.43));
      pts.push(new THREE.Vector2(0.185, 0.50));
      pts.push(new THREE.Vector2(0.0, 0.51));
    } else if (type === 'canine') {
      pts.push(new THREE.Vector2(0.0, -0.46));
      pts.push(new THREE.Vector2(0.11, -0.30));
      pts.push(new THREE.Vector2(0.16, -0.04));
      pts.push(new THREE.Vector2(0.165, 0.04));
      pts.push(new THREE.Vector2(0.21, 0.20));
      pts.push(new THREE.Vector2(0.195, 0.39));
      pts.push(new THREE.Vector2(0.105, 0.50));
      pts.push(new THREE.Vector2(0.0, 0.53));
    } else if (type === 'premolar') {
      pts.push(new THREE.Vector2(0.0, -0.40));
      pts.push(new THREE.Vector2(0.12, -0.25));
      pts.push(new THREE.Vector2(0.175, -0.04));
      pts.push(new THREE.Vector2(0.18, 0.04));
      pts.push(new THREE.Vector2(0.23, 0.20));
      pts.push(new THREE.Vector2(0.235, 0.37));
      pts.push(new THREE.Vector2(0.18, 0.44));
      pts.push(new THREE.Vector2(0.0, 0.42));
    } else {
      pts.push(new THREE.Vector2(0.0, -0.40));
      pts.push(new THREE.Vector2(0.18, -0.25));
      pts.push(new THREE.Vector2(0.24, -0.04));
      pts.push(new THREE.Vector2(0.245, 0.04));
      pts.push(new THREE.Vector2(0.30, 0.20));
      pts.push(new THREE.Vector2(0.305, 0.36));
      pts.push(new THREE.Vector2(0.24, 0.43));
      pts.push(new THREE.Vector2(0.11, 0.39));
      pts.push(new THREE.Vector2(0.0, 0.405));
    }
    const geo = new THREE.LatheGeometry(pts, 24);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      let x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
      if (type === 'incisor') {
        const inc = Math.max(0, y / 0.51);
        z *= (0.64 - inc * 0.26);
        x *= 1.08;
      } else if (type === 'canine') { z *= 0.82; x *= 0.96; }
      else if (type === 'premolar') { x *= 0.95; }
      else { x *= 1.04; z *= 0.98; }
      pos.setXYZ(i, x, y, z);
    }
    geo.computeBoundingBox();
    const bb = geo.boundingBox, uv = geo.attributes.uv;
    for (let i = 0; i < pos.count; i++) {
      uv.setXY(i, (pos.getX(i) - bb.min.x) / Math.max(0.001, bb.max.x - bb.min.x), 1 - (pos.getY(i) - bb.min.y) / Math.max(0.001, bb.max.y - bb.min.y));
    }
    if (isUpper) geo.rotateX(Math.PI);
    geo.computeVertexNormals();
    return geo;
  }

  function buildArchTube(isUpper, radius, yOff) {
    const pts = [];
    for (let i = -8; i <= 8; i++) {
      const a = (i / 8) * Math.PI * 0.47;
      const rx = isUpper ? 2.12 : 2.00;
      const rz = isUpper ? 2.30 : 2.16;
      pts.push(new THREE.Vector3(Math.sin(a) * rx, yOff, Math.cos(a) * rz - 1.12));
    }
    const geo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 72, radius, 22, false);
    geo.scale(1.0, 1.06, 0.96);
    geo.computeVertexNormals();
    return geo;
  }

  function buildTitaniumImplant(tiltZ) {
    // Precision helical Titanium Grade-5 implant + Bronze Multi-Unit angled abutment + Emerald osseointegration ring!
    const g = new THREE.Group();
    const tiMat = new THREE.MeshStandardMaterial({ color: 0xCBD5E1, metalness: 0.92, roughness: 0.18, emissive: 0x0F172A, emissiveIntensity: 0.15 });
    const bronzeMat = new THREE.MeshStandardMaterial({ color: 0xD98E54, metalness: 0.90, roughness: 0.16, emissive: 0x5C2E10, emissiveIntensity: 0.22 });

    const screwPivot = new THREE.Group();
    screwPivot.rotation.z = tiltZ;

    // Helical threaded screw extending UP into upper alveolar bone
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.16, 0.86, 24), tiMat);
    body.position.y = 0.44;
    screwPivot.add(body);

    for (let th = 0; th < 8; th++) {
      const r = 0.172 - th * 0.0055;
      const ring = new THREE.Mesh(new THREE.TorusGeometry(r, 0.022, 10, 28), tiMat);
      ring.rotation.x = Math.PI / 2 + 0.08;
      ring.position.y = 0.14 + th * 0.092;
      screwPivot.add(ring);
    }

    // Glowing emerald osseointegration indicator halo
    const halo = new THREE.Mesh(
      new THREE.TorusGeometry(0.25, 0.014, 10, 32),
      new THREE.MeshBasicMaterial({ color: 0x34D399, transparent: true, opacity: 0.9, depthWrite: false })
    );
    halo.rotation.x = Math.PI / 2;
    halo.position.y = 0.42;
    screwPivot.add(halo);
    g.add(screwPivot);

    // Vertical Multi-Unit Bronze Prosthetic Collar (compensates the 35° implant tilt!)
    const multiUnit = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.11, 0.24, 24), bronzeMat);
    multiUnit.position.y = -0.06;
    g.add(multiUnit);

    // Micro titanium prosthetic fixing screw cap
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.18, 16), tiMat);
    cap.position.y = -0.22;
    g.add(cap);

    return g;
  }

  function applyViewStyle(view) {
    curView = view;
    document.querySelectorAll('.amk-cpill').forEach((b) => b.classList.toggle('is-active', b.dataset.view === view));
    if (!threeReady) return;

    if (upperBoneMesh) {
      if (view === 'cutaway') {
        upperBoneMesh.material.color.setHex(0x10B981);
        upperBoneMesh.material.opacity = 0.22;
        upperBoneMesh.material.transparent = true;
        upperBoneMesh.material.depthWrite = false;
        upperBoneMesh.material.wireframe = false;
        upperBoneMesh.material.emissive.setHex(0x064E3B);
      } else if (view === 'optic') {
        upperBoneMesh.material.color.setHex(0x34D399);
        upperBoneMesh.material.opacity = 0.26;
        upperBoneMesh.material.transparent = true;
        upperBoneMesh.material.depthWrite = false;
        upperBoneMesh.material.wireframe = true;
        upperBoneMesh.material.emissive.setHex(0x065F46);
      } else {
        upperBoneMesh.material.color.setHex(0xC97180);
        upperBoneMesh.material.opacity = 1.0;
        upperBoneMesh.material.transparent = false;
        upperBoneMesh.material.depthWrite = true;
        upperBoneMesh.material.wireframe = false;
        upperBoneMesh.material.emissive.setHex(0x340E18);
      }
      upperBoneMesh.material.needsUpdate = true;
    }

    if (lowerGumMesh) {
      if (view === 'optic') {
        lowerGumMesh.material.color.setHex(0x10B981);
        lowerGumMesh.material.opacity = 0.24;
        lowerGumMesh.material.transparent = true;
        lowerGumMesh.material.depthWrite = false;
        lowerGumMesh.material.wireframe = true;
      } else {
        lowerGumMesh.material.color.setHex(0xC97180);
        lowerGumMesh.material.opacity = 1.0;
        lowerGumMesh.material.transparent = false;
        lowerGumMesh.material.depthWrite = true;
        lowerGumMesh.material.wireframe = false;
      }
      lowerGumMesh.material.needsUpdate = true;
    }

    toothMeshes.forEach((m) => {
      if (m.userData.isMicroTooth && curMode === 'micro') {
        m.material.color.setHex(0xA7F3D0);
        m.material.opacity = 0.30;
        m.material.transparent = true;
        m.material.depthWrite = false;
        m.material.wireframe = false;
      } else if (view === 'optic') {
        m.material.color.setHex(0x6EE7B7);
        m.material.opacity = 0.45;
        m.material.transparent = true;
        m.material.depthWrite = false;
        m.material.wireframe = false;
      } else {
        m.material.color.setHex(0xFFFFFF);
        m.material.opacity = 1.0;
        m.material.transparent = false;
        m.material.depthWrite = true;
        m.material.wireframe = false;
      }
      m.material.needsUpdate = true;
    });
  }

  function initThreeAllOn4() {
    if (!window.THREE || !canvasEl || !stageEl) return;

    const renderer = new THREE.WebGLRenderer({ canvas: canvasEl, antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.22;

    const scene = new THREE.Scene();
    const env = createStudioEnv(renderer);
    if (env) scene.environment = env;

    const camera = new THREE.PerspectiveCamera(33, 1, 0.1, 60);

    scene.add(new THREE.AmbientLight(0xDCFCE7, 0.65));
    const keyLight = new THREE.DirectionalLight(0xFFFFFF, 1.48);
    keyLight.position.set(5, 8, 7);
    scene.add(keyLight);

    const rimEm = new THREE.DirectionalLight(0x34D399, 1.15);
    rimEm.position.set(-7, 3, -4);
    scene.add(rimEm);

    const warmBronze = new THREE.PointLight(0xFFE8D1, 0.85, 22);
    warmBronze.position.set(4, -3, 6);
    scene.add(warmBronze);

    const root = new THREE.Group();
    scene.add(root);

    // Emerald Pedestal Rings
    const rOut = new THREE.Mesh(
      new THREE.RingGeometry(2.55, 2.60, 80),
      new THREE.MeshBasicMaterial({ color: 0x34D399, transparent: true, opacity: 0.34, side: THREE.DoubleSide, depthWrite: false })
    );
    rOut.rotation.x = -Math.PI / 2; rOut.position.y = -1.96;
    root.add(rOut);

    const rIn = new THREE.Mesh(
      new THREE.RingGeometry(1.82, 1.85, 64),
      new THREE.MeshBasicMaterial({ color: 0xD98E54, transparent: true, opacity: 0.25, side: THREE.DoubleSide, depthWrite: false })
    );
    rIn.rotation.x = -Math.PI / 2; rIn.position.y = -1.96;
    root.add(rIn);

    // Upper Alveolar Bone + 4 Angled All-on-4 Implants + Separable 12-Tooth Monolithic Zirconia Bridge!
    const upperRoot = new THREE.Group();
    upperRoot.position.y = 0.56;
    root.add(upperRoot);

    const boneMat = new THREE.MeshPhysicalMaterial({
      color: 0x10B981, roughness: 0.22, clearcoat: 0.8,
      transparent: true, opacity: 0.22, depthWrite: false, emissive: 0x064E3B, emissiveIntensity: 0.35
    });
    upperBoneMesh = new THREE.Mesh(buildArchTube(true, 0.42, 0.40), boneMat);
    upperBoneMesh.renderOrder = 3;
    upperRoot.add(upperBoneMesh);

    // 4 TRUE ALL-ON-4 IMPLANTS (2 Vertical Front at ±16°, 2 Tilted 35° Posterior at ±54°!)
    allon4ImplantsGroup = new THREE.Group();
    const impSpec = [
      { angle: -0.26, tilt: 0.04 },   // Front-left vertical
      { angle: 0.26, tilt: -0.04 },   // Front-right vertical
      { angle: -0.92, tilt: -0.58 },  // Posterior-left 35° Malo tilt!
      { angle: 0.92, tilt: 0.58 }     // Posterior-right 35° Malo tilt!
    ];
    impSpec.forEach((im) => {
      const ix = Math.sin(im.angle) * 2.10;
      const iz = Math.cos(im.angle) * 2.28 - 1.12;
      const obj = buildTitaniumImplant(im.tilt);
      obj.position.set(ix, 0.20, iz);
      obj.rotation.y = im.angle;
      allon4ImplantsGroup.add(obj);
    });
    upperRoot.add(allon4ImplantsGroup);

    // Separable Upper Full-Arch Bridge (Sleek Smooth Prosthetic Gum Rim + 14 Sculpted Ceramic Crowns — zero protruding roots!)
    upperBridgeGroup = new THREE.Group();
    const bridgePinkMat = new THREE.MeshPhysicalMaterial({
      color: 0xD27A88, roughness: 0.28, clearcoat: 0.72, emissive: 0x350E18, emissiveIntensity: 0.2
    });
    bridgeRim = new THREE.Mesh(buildArchTube(true, 0.30, 0.24), bridgePinkMat);
    upperBridgeGroup.add(bridgeRim);
    upperRoot.add(upperBridgeGroup);

    // Articulating Lower Mandible Pivot
    lowerPivot = new THREE.Group();
    lowerPivot.position.set(0, 0.42, -1.62);
    root.add(lowerPivot);

    const lowerGroup = new THREE.Group();
    lowerGroup.position.set(0, -0.96, 1.62);
    lowerPivot.add(lowerGroup);

    const lowerGumMat = new THREE.MeshPhysicalMaterial({
      color: 0xC97180, roughness: 0.32, clearcoat: 0.58, emissive: 0x300C16, emissiveIntensity: 0.2
    });
    lowerGumMesh = new THREE.Mesh(buildArchTube(false, 0.40, -0.36), lowerGumMat);
    lowerGroup.add(lowerGumMesh);

    const archOrder = [
      { idx: -7, type: 'molar' }, { idx: -6, type: 'molar' },
      { idx: -5, type: 'premolar' }, { idx: -4, type: 'premolar' },
      { idx: -3, type: 'canine' }, { idx: -2, type: 'incisor' }, { idx: -1, type: 'incisor' },
      { idx: 1, type: 'incisor' }, { idx: 2, type: 'incisor' }, { idx: 3, type: 'canine' },
      { idx: 4, type: 'premolar' }, { idx: 5, type: 'premolar' },
      { idx: 6, type: 'molar' }, { idx: 7, type: 'molar' }
    ];

    const texUp = createEnamelTex(true);
    const texLo = createEnamelTex(false);
    const brMat = new THREE.MeshStandardMaterial({ color: 0xF8FAFC, metalness: 0.88, roughness: 0.14, emissive: 0x1E293B, emissiveIntensity: 0.22 });
    const tieMat = new THREE.MeshStandardMaterial({ color: 0x34D399, metalness: 0.35, roughness: 0.22, emissive: 0x10B981, emissiveIntensity: 0.42 });
    const wireMat = new THREE.MeshStandardMaterial({ color: 0xD1FAE5, metalness: 0.88, roughness: 0.14, emissive: 0x34D399, emissiveIntensity: 0.35 });

    bracesUpper = new THREE.Group();
    upperBridgeGroup.add(bracesUpper);
    bracesLower = new THREE.Group();
    lowerGroup.add(bracesLower);

    [true, false].forEach((isUpper) => {
      const parent = isUpper ? upperBridgeGroup : lowerGroup;
      const bParent = isUpper ? bracesUpper : bracesLower;
      const bPts = [];

      archOrder.forEach((slot) => {
        const sign = slot.idx > 0 ? 1 : -1;
        const posN = Math.abs(slot.idx) - 0.5;
        const angle = sign * (posN / 7.2) * Math.PI * 0.47;
        const rx = isUpper ? 2.12 : 2.00;
        const rz = isUpper ? 2.30 : 2.16;
        const x = Math.sin(angle) * rx;
        const z = Math.cos(angle) * rz - 1.12;
        const y = isUpper ? 0.04 : -0.06;

        const isMicroTooth = isUpper && slot.idx === -4;
        const mat = new THREE.MeshPhysicalMaterial({
          map: isUpper ? texUp : texLo,
          color: 0xFFFFFF, roughness: 0.16, metalness: 0.03, clearcoat: 0.94,
          emissive: 0x091611, emissiveIntensity: 0.14
        });
        const mesh = new THREE.Mesh(createToothGeo(slot.type, isUpper), mat);
        mesh.position.set(x, y, z);
        mesh.rotation.y = angle;
        mesh.userData.isMicroTooth = isMicroTooth;
        parent.add(mesh);
        toothMeshes.push(mesh);

        // Microscope ×25 Root Canals + Dual Rotating Leica Reticle on Upper-Left Molar!
        if (isMicroTooth) {
          microGroup = new THREE.Group();
          microGroup.position.set(x, y, z);
          microGroup.rotation.y = angle;
          const canalMat = new THREE.MeshBasicMaterial({ color: 0xFB923C });
          [[-0.08, -0.04], [0.08, -0.04], [0.0, 0.07]].forEach(([ox, oz]) => {
            const c = new THREE.CatmullRomCurve3([
              new THREE.Vector3(ox * 0.5, -0.18, oz * 0.5),
              new THREE.Vector3(ox, 0.14, oz),
              new THREE.Vector3(ox * 0.72, 0.52, oz * 0.62)
            ]);
            const canalMesh = new THREE.Mesh(new THREE.TubeGeometry(c, 22, 0.028, 10, false), canalMat);
            canalMesh.renderOrder = 6;
            microGroup.add(canalMesh);
          });
          microRingOuter = new THREE.Mesh(
            new THREE.TorusGeometry(0.56, 0.016, 12, 48),
            new THREE.MeshBasicMaterial({ color: 0x34D399, transparent: true, opacity: 0.92, depthWrite: false })
          );
          microRingOuter.position.set(0, 0.12, 0.34);
          microGroup.add(microRingOuter);

          microRingInner = new THREE.Mesh(
            new THREE.TorusGeometry(0.38, 0.012, 10, 36),
            new THREE.MeshBasicMaterial({ color: 0xD98E54, transparent: true, opacity: 0.85, depthWrite: false })
          );
          microRingInner.position.set(0, 0.12, 0.38);
          microGroup.add(microRingInner);
          parent.add(microGroup);
        }

        // Damon Q / Clarity Brackets
        if (Math.abs(slot.idx) <= 6) {
          const bx = Math.sin(angle) * (rx + 0.17);
          const bz = Math.cos(angle) * (rz + 0.17) - 1.12;
          const by = isUpper ? -0.18 : 0.18;
          const bg = new THREE.Group();
          bg.position.set(bx, by, bz); bg.rotation.y = angle;
          bg.add(new THREE.Mesh(new THREE.BoxGeometry(0.135, 0.105, 0.045), brMat));
          bg.add(new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.055, 0.062), tieMat));
          bParent.add(bg);
          bPts.push(new THREE.Vector3(bx, by, bz));
        }
      });

      if (bPts.length > 2) {
        bParent.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(bPts), 60, 0.018, 8, false), wireMat));
      }
    });

    threeReady = true;

    function resize3D() {
      const w = stageEl.clientWidth, h = stageEl.clientHeight;
      camera.aspect = w / Math.max(1, h);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    }
    resize3D();
    window.addEventListener('resize', resize3D);

    stageEl.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button') || e.target.closest('input')) return;
      dragging = true; lastX = e.clientX; lastY = e.clientY;
      stageEl.setPointerCapture(e.pointerId);
    });
    stageEl.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const dx = e.clientX - lastX, dy = e.clientY - lastY;
      lastX = e.clientX; lastY = e.clientY;
      targetYaw -= dx * 0.008;
      targetPitch = Math.max(-0.46, Math.min(0.68, targetPitch + dy * 0.006));
    });
    stageEl.addEventListener('pointerup', () => { dragging = false; });
    stageEl.addEventListener('pointercancel', () => { dragging = false; });

    let t = 0;
    (function loop3D() {
      t += 0.016;
      if (!dragging) targetYaw += 0.0018;

      curYaw += (targetYaw - curYaw) * 0.08;
      curPitch += (targetPitch - curPitch) * 0.08;
      curZoom += (targetZoom - curZoom) * 0.08;
      jawOpenCur += (jawOpenTarget - jawOpenCur) * 0.08;
      liftCur += (liftTarget - liftCur) * 0.09;

      camera.position.x = Math.sin(curYaw) * Math.cos(curPitch) * curZoom;
      camera.position.y = Math.sin(curPitch) * curZoom + 0.14;
      camera.position.z = Math.cos(curYaw) * Math.cos(curPitch) * curZoom;
      camera.lookAt(0, -0.02, 0.12);

      if (lowerPivot) lowerPivot.rotation.x = jawOpenCur;

      // Smooth All-on-4 Full-Arch Bridge Drop & Separation off the 4 Angled Titanium Implants!
      const isImplantMode = curMode === 'allon4' || curMode === 'systems';
      if (allon4ImplantsGroup) allon4ImplantsGroup.visible = isImplantMode;
      if (bridgeRim) bridgeRim.visible = isImplantMode && curView !== 'optic';
      if (upperBridgeGroup) {
        const drop = isImplantMode ? (-liftCur * 0.72) : 0;
        upperBridgeGroup.position.y = drop;
      }

      if (microGroup) {
        microGroup.visible = curMode === 'micro';
        if (microRingOuter) microRingOuter.rotation.z = t * 1.1;
        if (microRingInner) microRingInner.rotation.z = -t * 1.6;
      }
      if (bracesUpper && bracesLower) {
        const showBr = curMode === 'braces';
        bracesUpper.visible = showBr;
        bracesLower.visible = showBr;
      }

      root.position.y = Math.sin(t * 0.85) * 0.04;
      renderer.render(scene, camera);
      requestAnimationFrame(loop3D);
    })();
  }

  function setLiftUI(pctVal) {
    const p = Math.max(0, Math.min(100, Number(pctVal)));
    liftTarget = p / 100;
    if (liftRange) liftRange.value = String(p);
    if (liftPctEl) {
      liftPctEl.textContent = p <= 5 ? '0% · Мост зафиксирован на винтах' : `${p}% · Показ 4 имплантов`;
    }
    if (fixBtn) fixBtn.textContent = p <= 5 ? 'Разобрать All-on-4' : 'Зафиксировать мост';
  }

  function selectMode(key) {
    const m = MODES[key];
    if (!m) return;
    curMode = key;
    document.querySelectorAll('.amk-mtab').forEach((b) => {
      const act = b.dataset.mode === key;
      b.classList.toggle('is-active', act);
      b.setAttribute('aria-selected', String(act));
    });

    const tag = document.getElementById('amkDosTag');
    const title = document.getElementById('amkDosTitle');
    const desc = document.getElementById('amkDosDesc');
    const doc = document.getElementById('amkDosDoc');
    const price = document.getElementById('amkDosPrice');
    const list = document.getElementById('amkDosList');
    if (tag) tag.textContent = m.tag;
    if (title) title.textContent = m.title;
    if (desc) desc.textContent = m.desc;
    if (doc) doc.textContent = m.doc;
    if (price) price.textContent = m.price;
    if (list) list.innerHTML = m.points.map((x) => `<li>${x}</li>`).join('');

    targetYaw = m.cam.yaw; targetPitch = m.cam.pitch; targetZoom = m.cam.zoom;
    jawOpenTarget = m.open; biteOpen = m.open > 0.16;
    if (biteBtn) {
      biteBtn.classList.toggle('is-active', biteOpen);
      biteBtn.textContent = biteOpen ? 'Сомкнуть прикус' : 'Открыть прикус';
    }
    setLiftUI(Math.round(m.lift * 100));
    if (explodeWrap) explodeWrap.hidden = !(key === 'allon4' || key === 'systems');
    if (fixBtn) fixBtn.hidden = !(key === 'allon4' || key === 'systems');
    applyViewStyle(m.view);
  }

  initThreeAllOn4();
  selectMode('allon4');

  document.querySelectorAll('.amk-mtab').forEach((b) => b.addEventListener('click', () => selectMode(b.dataset.mode)));
  document.querySelectorAll('.amk-cpill').forEach((b) => b.addEventListener('click', () => applyViewStyle(b.dataset.view)));
  if (liftRange) liftRange.addEventListener('input', (e) => setLiftUI(e.target.value));
  if (biteBtn) {
    biteBtn.addEventListener('click', () => {
      biteOpen = !biteOpen;
      jawOpenTarget = biteOpen ? 0.36 : 0.04;
      biteBtn.classList.toggle('is-active', biteOpen);
      biteBtn.textContent = biteOpen ? 'Сомкнуть прикус' : 'Открыть прикус';
    });
  }
  if (fixBtn) fixBtn.addEventListener('click', () => setLiftUI(liftTarget > 0.12 ? 0 : 62));
  if (resetBtn) resetBtn.addEventListener('click', () => selectMode(curMode));

  /* ==================== 3. LIVE OPTICAL MICROSCOPE ×25 MAGNIFIER (2.2x REAL ZOOM) ==================== */
  const OPTIC_SCENES = [
    { src: './assets/allon4-implant.jpg', cap: 'Титан Grade-5 · Multi-Unit · Керамика E-Max' },
    { src: './assets/micro-optics.jpg', cap: 'Оптические лупы ×25 · Микроэндодонтия каналов' }
  ];
  const loupeBox = document.getElementById('amkLoupeBox');
  const loupeBase = document.getElementById('amkLoupeBase');
  const loupeLens = document.getElementById('amkLoupeLens');
  const loupeZoom = document.getElementById('amkLoupeZoom');
  const loupeHud = document.getElementById('amkLoupeHud');
  const loupeCap = document.getElementById('amkLoupeCap');
  const ZOOM_FACTOR = 2.2;

  function moveOpticLoupe(nx, ny) {
    if (!loupeBox || !loupeLens || !loupeZoom) return;
    const w = loupeBox.clientWidth, h = loupeBox.clientHeight;
    const x = Math.max(40, Math.min(w - 40, nx * w));
    const y = Math.max(40, Math.min(h - 40, ny * h));
    loupeLens.style.left = x + 'px';
    loupeLens.style.top = y + 'px';
    loupeZoom.style.width = (w * ZOOM_FACTOR) + 'px';
    loupeZoom.style.height = (h * ZOOM_FACTOR) + 'px';
    loupeZoom.style.left = (100 - x * ZOOM_FACTOR) + 'px';
    loupeZoom.style.top = (100 - y * ZOOM_FACTOR) + 'px';
    if (loupeHud) loupeHud.textContent = `×25 · ${(nx * 10).toFixed(1)}×${(ny * 10).toFixed(1)} мм`;
  }

  if (loupeBox) {
    moveOpticLoupe(0.52, 0.48);
    window.addEventListener('resize', () => moveOpticLoupe(0.52, 0.48));
    loupeBox.addEventListener('pointermove', (e) => {
      const r = loupeBox.getBoundingClientRect();
      moveOpticLoupe((e.clientX - r.left) / Math.max(1, r.width), (e.clientY - r.top) / Math.max(1, r.height));
    });
  }

  document.querySelectorAll('.amk-oswitch').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.optic || 0);
      const item = OPTIC_SCENES[idx];
      if (!item) return;
      document.querySelectorAll('.amk-oswitch').forEach((b, i) => {
        const act = i === idx;
        b.classList.toggle('is-active', act);
        b.setAttribute('aria-selected', String(act));
      });
      if (loupeBase) loupeBase.src = item.src;
      if (loupeZoom) loupeZoom.src = item.src;
      if (loupeCap) loupeCap.textContent = item.cap;
      moveOpticLoupe(0.52, 0.48);
    });
  });

  /* ==================== 4. OFFICIAL PRICE CONFIGURATOR ==================== */
  const SERVICES = [
    { id: 'allon4', cat: 'implants', name: 'Комплекс «Всё на 4-х» (All-on-4 Dentium под ключ)', desc: '4 импланта Dentium + абатменты Multi-Unit + несъёмный протез на винтовой фиксации', price: 399000, label: '399 000 ₽', mins: 90 },
    { id: 'implant-consult', cat: 'implants', name: 'Консультация имплантолога и план лечения (акция)', desc: 'Осмотр у Асланяна А.Г., подбор системы (Straumann / Nobel / Astra Tech / Dentium)', price: 0, label: '0 ₽ (акция)', mins: 35 },
    { id: 'crown-emax', cat: 'implants', name: 'Безметалловая коронка E-Max / диоксид циркония', desc: 'Точное протезирование на своих зубах или имплантах', price: 29000, label: 'от 29 000 ₽', mins: 60 },

    { id: 'micro-caries', cat: 'micro', name: 'Лечение кариеса под дентальным микроскопом ×25', desc: 'Бережное сохранение живых тканей с оптическим контролем 0.02 мм', price: 12000, label: 'от 12 000 ₽', mins: 60 },
    { id: 'asteria', cat: 'micro', name: 'Художественная реставрация Asteria (скидка −10%)', desc: 'Невидимое восстановление эстетики эмали японским композитом Asteria', price: 9500, label: 'от 9 500 ₽', mins: 50 },
    { id: 'hygiene', cat: 'micro', name: 'Профессиональная гигиена (Air Flow + ультразвук)', desc: 'Деликатное удаление налёта, полировка и укрепление эмали', price: 6500, label: 'от 6 500 ₽', mins: 45 },

    { id: 'damon', cat: 'ortho', name: 'Металлические брекеты Damon Q / H4 (1 челюсть)', desc: 'Современная самолигирующая система с комфортным сроком ношения', price: 60000, label: 'от 60 000 ₽', mins: 90 },
    { id: 'clarity', cat: 'ortho', name: 'Керамические брекеты Clarity Advanced (1 челюсть)', desc: 'Эстетичные малозаметные брекеты в цвет естественной эмали', price: 80000, label: 'от 80 000 ₽', mins: 90 },
    { id: 'zoom4', cat: 'ortho', name: 'Профессиональное отбеливание ZOOM 4', desc: 'Бережное осветление улыбки на несколько тонов за 1 визит', price: 30000, label: 'от 30 000 ₽', mins: 75 },
    { id: 'remove-braces', cat: 'ortho', name: 'Снятие брекет-системы (1 челюсть)', desc: 'Аккуратное снятие, полировка эмали и рекомендации по ретейнерам', price: 12000, label: '12 000 ₽', mins: 45 }
  ];

  let activeCat = 'implants';
  const picked = new Set(['allon4']);
  const catBtns = Array.from(document.querySelectorAll('.amk-ctab'));
  const svcListEl = document.getElementById('amkSvcList');
  const planItemsEl = document.getElementById('amkPlanItems');
  const planMinsEl = document.getElementById('amkPlanMins');
  const planSumEl = document.getElementById('amkPlanSum');
  const planWaEl = document.getElementById('amkPlanWa');
  const planClearEl = document.getElementById('amkPlanClear');

  function fmtRub(n) { return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' ₽'; }

  function renderSvcs() {
    if (!svcListEl) return;
    svcListEl.innerHTML = SERVICES.filter((s) => s.cat === activeCat).map((s) => {
      const sel = picked.has(s.id);
      return `
        <div class="amk-svc-row ${sel ? 'is-selected' : ''}" data-id="${s.id}">
          <div>
            <span class="amk-svc-name">${s.name}</span>
            <span class="amk-svc-desc">${s.desc}</span>
          </div>
          <div class="amk-svc-meta">
            <span class="amk-svc-price">${s.label}</span>
            <span class="amk-svc-mins">~ ${s.mins} мин</span>
          </div>
          <button type="button" class="amk-svc-add" aria-label="${sel ? 'Убрать' : 'Добавить'}">${sel ? '✓' : '+'}</button>
        </div>
      `;
    }).join('');
  }

  function renderPlan() {
    const arr = SERVICES.filter((s) => picked.has(s.id));
    if (!planItemsEl) return;
    if (!arr.length) {
      planItemsEl.innerHTML = '<p class="amk-plan-empty">Выберите процедуры слева — рассчитаем предварительный план визита.</p>';
      if (planMinsEl) planMinsEl.textContent = '0 мин';
      if (planSumEl) planSumEl.textContent = '0 ₽';
      if (planClearEl) planClearEl.hidden = true;
      return;
    }
    planItemsEl.innerHTML = arr.map((s) => `<div class="amk-plan-item"><span>${s.name}</span><b>${s.label}</b></div>`).join('');
    const mins = arr.reduce((a, s) => a + s.mins, 0);
    const sum = arr.reduce((a, s) => a + s.price, 0);
    if (planMinsEl) planMinsEl.textContent = `~ ${mins} мин`;
    if (planSumEl) planSumEl.textContent = sum === 0 ? '0 ₽ (акция)' : `от ${fmtRub(sum)}`;
    if (planClearEl) planClearEl.hidden = false;

    const msg = `Здравствуйте! Собрал(а) план лечения на сайте АМК-Дентал (пр-т Вернадского, 61к1): ${arr.map((s) => s.name).join(', ')} (ориентир ${sum === 0 ? '0 ₽' : 'от ' + fmtRub(sum)}). Подскажите ближайшие окна для записи.`;
    if (planWaEl) planWaEl.href = `${WA_BASE}?text=${encodeURIComponent(msg)}`;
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
      const row = e.target.closest('.amk-svc-row');
      if (!row) return;
      const id = row.dataset.id;
      if (picked.has(id)) picked.delete(id);
      else {
        picked.add(id);
        const s = SERVICES.find((x) => x.id === id);
        if (s) showToast(`Добавлено: ${s.name}`);
      }
      renderSvcs(); renderPlan();
    });
  }

  if (planClearEl) planClearEl.addEventListener('click', () => { picked.clear(); renderSvcs(); renderPlan(); });

  const dosAddBtn = document.getElementById('amkDosAddBtn');
  if (dosAddBtn) {
    dosAddBtn.addEventListener('click', () => {
      const m = MODES[curMode];
      if (!m) return;
      picked.add(m.svcId);
      const s = SERVICES.find((x) => x.id === m.svcId);
      if (s) activeCat = s.cat;
      catBtns.forEach((x) => x.classList.toggle('is-active', x.dataset.cat === activeCat));
      renderSvcs(); renderPlan();
      showToast(`Добавлено в план: ${m.title}`);
      jumpWithShutter('#prices', '05 · ПРАЙС И РАСЧЁТ');
    });
  }

  renderSvcs();
  renderPlan();

  /* ==================== 5. DRAWER, LIGHTBOX & GSAP CHOREOGRAPHY ==================== */
  const drawer = document.getElementById('amkDrawer');
  const backdrop = document.getElementById('amkBackdrop');
  const openTop = document.getElementById('openBookTop');
  const dosBook = document.getElementById('amkDosBookBtn');
  const planBook = document.getElementById('amkPlanBook');
  const closeBtn = document.getElementById('amkDrawerClose');
  const form = document.getElementById('amkForm');
  const afName = document.getElementById('afName');
  const afTopic = document.getElementById('afTopic');
  const afNote = document.getElementById('afNote');

  function openDrawer(preset) {
    if (preset && afTopic) {
      if (!Array.from(afTopic.options).some((o) => o.value === preset)) {
        const opt = document.createElement('option');
        opt.value = preset; opt.textContent = preset; afTopic.prepend(opt);
      }
      afTopic.value = preset;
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
  if (dosBook) dosBook.addEventListener('click', () => openDrawer(MODES[curMode].title));
  if (planBook) planBook.addEventListener('click', () => openDrawer('Консультация и осмотр (акция 0 ₽)'));
  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
  if (backdrop) backdrop.addEventListener('click', closeDrawer);
  document.querySelectorAll('[data-book-preset]').forEach((b) => b.addEventListener('click', () => openDrawer(b.getAttribute('data-book-preset'))));

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const n = (afName && afName.value.trim()) || 'Пациент с сайта';
      const tp = (afTopic && afTopic.value) || 'Консультация';
      const nt = (afNote && afNote.value.trim()) || '';
      const msg = `Здравствуйте! Меня зовут ${n}. Хочу записаться в АМК-Дентал (пр-т Вернадского, 61к1): ${tp}.${nt ? ' Комментарий: ' + nt : ''}`;
      window.open(`${WA_BASE}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
      showToast('Открываем WhatsApp клиники АМК-Дентал...');
      closeDrawer();
    });
  }

  const lb = document.getElementById('amkLightbox');
  const lbImg = document.getElementById('amkLbImg');
  const lbCap = document.getElementById('amkLbCap');
  const lbClose = document.getElementById('amkLbClose');
  function closeLb() { if (lb) lb.hidden = true; document.body.style.overflow = ''; }
  document.querySelectorAll('[data-lightbox]').forEach((el) => {
    el.addEventListener('click', () => {
      const src = el.getAttribute('data-lightbox');
      const cap = el.getAttribute('data-caption') || '';
      if (!lb || !lbImg || !src) return;
      lbImg.src = src; lbImg.alt = cap;
      if (lbCap) lbCap.textContent = cap;
      lb.hidden = false; document.body.style.overflow = 'hidden';
    });
  });
  if (lbClose) lbClose.addEventListener('click', closeLb);
  if (lb) lb.addEventListener('click', (e) => { if (e.target === lb) closeLb(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeDrawer(); closeLb(); } });

  if (window.gsap && window.ScrollTrigger) {
    const gsap = window.gsap;
    gsap.registerPlugin(window.ScrollTrigger);

    gsap.from('.amk-hero-h1 .amk-line > span', {
      yPercent: 110, duration: 0.9, stagger: 0.1, delay: 0.65, ease: 'power4.out', clearProps: 'transform'
    });
    gsap.to('#amkHeroMedia', {
      yPercent: 10, scale: 1.05, ease: 'none',
      scrollTrigger: { trigger: '.amk-hero', start: 'top top', end: 'bottom top', scrub: true }
    });
    gsap.utils.toArray('.amk-unfold').forEach((sec) => {
      gsap.fromTo(sec,
        { clipPath: 'inset(4% 3% 0% 3% round 28px)' },
        { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none', scrollTrigger: { trigger: sec, start: 'top 92%', end: 'top 38%', scrub: 0.6 } }
      );
    });
    gsap.utils.toArray('.js-reveal').forEach((el) => {
      gsap.from(el, { y: 30, opacity: 0, duration: 0.8, ease: 'power4.out', clearProps: 'transform,opacity', scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
    });
    gsap.utils.toArray('.amk-doc-card, .amk-rev-card, .amk-shot').forEach((el, i) => {
      gsap.from(el, { y: 26, opacity: 0, duration: 0.72, delay: (i % 3) * 0.06, ease: 'power3.out', clearProps: 'transform,opacity', scrollTrigger: { trigger: el, start: 'top 92%', once: true } });
    });
  }
})();
