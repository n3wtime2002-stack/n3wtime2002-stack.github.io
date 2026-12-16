/* ==========================================================================
   DENTAL & SMILE CENTRE v2 — REAL THREE.JS WEBGL 3D JAW & IMPLANT ENGINE
   ========================================================================== */
(() => {
  'use strict';

  const TG_HANDLE = 'DentalSmilecentre';
  const WA_BASE = 'https://wa.me/79777588827';

  /* ==================== 1. INTRO, HEADER, HERO OPTICS & SCENES ==================== */
  const intro = document.getElementById('dsIntro');
  if (intro) {
    setTimeout(() => intro.classList.add('is-leaving'), 560);
    setTimeout(() => intro.classList.add('is-done'), 1220);
  }

  const header = document.getElementById('dsHeader');
  const fab = document.getElementById('dsFab');
  const jawSection = document.getElementById('jaw-3d');
  const pricesSection = document.getElementById('prices');
  const locationSection = document.getElementById('location');
  const toastEl = document.getElementById('dsToast');
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-show'), 3000);
  }

  function isInViewport(el) {
    if (!el) return false;
    const r = el.getBoundingClientRect();
    return r.top < window.innerHeight - 120 && r.bottom > 120;
  }

  function onScroll() {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 28);
    // Show FAB cleanly only past 3D theater and hide when Prices or Contacts CTAs are already on screen
    const threshold = jawSection ? (jawSection.offsetTop + jawSection.offsetHeight - 160) : 900;
    const hideOnCtaSections = isInViewport(pricesSection) || isInViewport(locationSection);
    if (fab) fab.classList.toggle('is-visible', window.scrollY > threshold && !hideOnCtaSections);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Hero 4-Scene Cinema Switcher */
  const bgImgs = Array.from(document.querySelectorAll('.ds-hero-bg-img'));
  const sceneBtns = Array.from(document.querySelectorAll('.ds-scene-btn'));
  let curScene = 0;
  let sceneTimer = null;

  function setScene(i) {
    curScene = (i + bgImgs.length) % bgImgs.length;
    bgImgs.forEach((im, idx) => im.classList.toggle('is-active', idx === curScene));
    sceneBtns.forEach((b, idx) => {
      const act = idx === curScene;
      b.classList.toggle('is-active', act);
      b.setAttribute('aria-selected', String(act));
    });
  }
  sceneBtns.forEach((b) => b.addEventListener('click', () => {
    clearInterval(sceneTimer);
    setScene(Number(b.dataset.scene || 0));
  }));
  sceneTimer = setInterval(() => setScene(curScene + 1), 5800);

  /* Hero Ambient Optical Particles */
  const heroCanvas = document.getElementById('heroOpticsCanvas');
  if (heroCanvas) {
    const hctx = heroCanvas.getContext('2d');
    let hw = 0, hh = 0;
    const pts = Array.from({ length: 42 }, () => ({
      x: Math.random(), y: Math.random(),
      r: 1.2 + Math.random() * 2.4,
      vx: (Math.random() - 0.5) * 0.00035,
      vy: -0.0002 - Math.random() * 0.0004,
      a: 0.2 + Math.random() * 0.5
    }));
    function resizeHeroC() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      hw = heroCanvas.offsetWidth; hh = heroCanvas.offsetHeight;
      heroCanvas.width = Math.max(1, Math.floor(hw * dpr));
      heroCanvas.height = Math.max(1, Math.floor(hh * dpr));
      hctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resizeHeroC();
    window.addEventListener('resize', resizeHeroC);
    (function loopHero() {
      hctx.clearRect(0, 0, hw, hh);
      pts.forEach((p) => {
        p.x = (p.x + p.vx + 1) % 1;
        p.y = (p.y + p.vy + 1) % 1;
        hctx.beginPath();
        hctx.arc(p.x * hw, p.y * hh, p.r, 0, Math.PI * 2);
        hctx.fillStyle = `rgba(56, 189, 248, ${p.a})`;
        hctx.fill();
      });
      requestAnimationFrame(loopHero);
    })();
  }

  /* ==================== 2. REAL THREE.JS WEBGL 3D JAW & IMPLANT ENGINE ==================== */
  const CLINICAL_MODES = {
    implant: {
      telemetry: '28 3D-ЗУБОВ · ТИТАНОВЫЙ ИМПЛАНТ GRADE 5 + КОРОНКА E-MAX',
      tag: 'Хирургия и имплантология · Стаж 16 лет',
      title: 'Имплантация в 3D при дефиците костной ткани',
      desc: 'Собственный 3D КТ-томограф позволяет спланировать ось имплантата с точностью 0.1 мм до операции. Посмотрите на 3D-модели: титановый винт с резьбой фиксируется в кости, золотой абатмент соединяет конструкцию, а сверху садится эстетичная керамическая коронка.',
      doc: 'Снигерев Сергей Андреевич',
      price: '15 000\u00A0₽ (акция) / от 24 000\u00A0₽',
      points: [
        'Вращайте модель на 360° — виден титановый корень, резьба, абатмент и коронка',
        'Собственный 3D КТ-снимок за 5 минут прямо в клинике',
        'Официальная гарантия до 5 лет на полный план лечения'
      ],
      svcId: 'implant-promo',
      cam: { yaw: 0.72, pitch: 0.24, zoom: 7.3 },
      openJaw: 0.42
    },
    endo: {
      telemetry: 'ОПТИЧЕСКОЕ УВЕЛИЧЕНИЕ ×16 · 3D КОРНЕВЫЕ КАНАЛЫ',
      tag: 'Сложное перелечивание под увеличением',
      title: 'Спасение зубов и 3D-эндодонтия каналов',
      desc: 'Сохраняем зубы, которые в других клиниках предлагали удалить. На 3D-модели подсвечены тончайшие корневые каналы внутри полупрозрачного моляра и оптическое кольцо увеличения ×16.',
      doc: 'Смолякова Радана Сергеевна',
      price: 'Кариес от 4 000\u00A0₽ · Пульпит от 15 000\u00A0₽',
      points: [
        'Визуализация скрытых и изогнутых корневых каналов под увеличением',
        'Герметичная 3D-обтурация и анатомическая реставрация эмали',
        'Абсолютно безболезненное лечение за комфортный визит'
      ],
      svcId: 'pulpit',
      cam: { yaw: 0.58, pitch: 0.16, zoom: 6.8 },
      openJaw: 0.34
    },
    gnatho: {
      telemetry: 'ГНАТОЛОГИЯ ВНЧС · БИОМЕХАНИКА СУСТАВА И ОККЛЮЗИИ',
      tag: 'Ортопедия и гнатология · Стаж 8 лет',
      title: 'Лечение сустава ВНЧС и точное протезирование',
      desc: 'Анализируем траекторию движения нижней челюсти и нагрузку на височно-нижнечелюстные суставы. На 3D-модели включена живая биомеханика открывания прикуса с подсветкой суставных головок ВНЧС.',
      doc: 'Шахгусейнов Анзор Робертович',
      price: 'Протезирование от 27 000\u00A0₽',
      points: [
        'Снятие щелчков, спазмов и болей в челюстном суставе',
        'Цифровое проектирование коронок с правильной окклюзией',
        'Гарантия до 5 лет на ортопедическую реабилитацию'
      ],
      svcId: 'prosthetics',
      cam: { yaw: 0.92, pitch: 0.18, zoom: 8.1 },
      openJaw: 0.52
    },
    ortho: {
      telemetry: 'ОРТОДОНТИЯ 3D · ХРОМИРОВАННЫЕ БРЕКЕТЫ И ДУГА',
      tag: 'Исправление прикуса · Взрослые и подростки',
      title: '3D-брекеты и эстетическая ортодонтия',
      desc: 'Смоделируйте брекет-систему прямо на 3D-челюсти: на каждом зубе закреплены прецизионные замочки, объединённые упругой ортодонтической дугой. Контролируем прикус совместно с гнатологом.',
      doc: 'Самарина Маргарита Сергеевна',
      price: 'Установка брекетов от 50 000\u00A0₽',
      points: [
        'Металлические, керамические и самолигирующие брекеты',
        'Чёткий поэтапный план перемещения каждого зуба',
        'Фиксированная стоимость без скрытых доплат'
      ],
      svcId: 'braces',
      cam: { yaw: 0.08, pitch: 0.08, zoom: 7.1 },
      openJaw: 0.14
    },
    ct: {
      telemetry: '3D CBCT ТОМОГРАФИЯ · СРЕЗ КОСТНОЙ ТКАНИ 0.1 ММ',
      tag: 'Собственный 3D-томограф в клинике',
      title: 'Компьютерная 3D КТ-томография за 5 минут',
      desc: 'Объёмный сканирующий луч проходит сквозь верхнюю и нижнюю челюсть в режиме реального времени — врач видит плотность кости, корни, пазухи и скрытый кариес ещё до начала лечения.',
      doc: 'Диагностика всей семьи · Котельники',
      price: '3D КТ от 3 500\u00A0₽ · Детям от 1 000\u00A0₽',
      points: [
        'Готовый 3D-снимок обеих челюстей прямо на первом приёме',
        'Не нужно ехать в сторонние диагностические центры',
        'Безопасная минимальная лучевая нагрузка'
      ],
      svcId: 'ct-scan',
      cam: { yaw: -0.35, pitch: 0.28, zoom: 7.8 },
      openJaw: 0.22
    }
  };

  let activeMode = 'implant';
  let renderStyle = 'ceramic'; // 'ceramic' | 'xray' | 'cutaway'
  let jawOpenTarget = 0.42;
  let jawOpenCurrent = 0.42;
  let biteToggle = true;
  let ctScanActive = 1.0;

  const jawStage = document.getElementById('jawStage');
  const jawCanvas = document.getElementById('jaw3dCanvas');
  const jawTelemetry = document.getElementById('jawTelemetry');
  const dTag = document.getElementById('dTag');
  const dTitle = document.getElementById('dTitle');
  const dDesc = document.getElementById('dDesc');
  const dDoc = document.getElementById('dDoc');
  const dPrice = document.getElementById('dPrice');
  const dPoints = document.getElementById('dPoints');

  // 3D Orbit Camera State
  let targetYaw = 0.72, curYaw = 0.72;
  let targetPitch = 0.24, curPitch = 0.24;
  let targetZoom = 7.3, curZoom = 7.3;
  let isDragging3D = false, lastX = 0, lastY = 0;

  let toothMeshes = [];
  let gumMeshes = [];
  let implantGroup = null;
  let implantCrown = null;
  let implantAbutment = null;
  let implantScrew = null;
  let endoGroup = null;
  let endoRing = null;
  let tmjGroup = null;
  let bracesGroup = null;
  let scanPlane = null;
  let upperJawGroup = null;
  let lowerJawGroup = null;
  let threeReady = false;

  function createToothGeometry(type, isUpper) {
    // Anatomically sculpted 3D crown + tapered root tucked cleanly inside alveolar arch
    const pts = [];
    if (type === 'incisor') {
      pts.push(new THREE.Vector2(0.01, -0.46));
      pts.push(new THREE.Vector2(0.10, -0.34));
      pts.push(new THREE.Vector2(0.145, -0.10));
      pts.push(new THREE.Vector2(0.15, 0.02));
      pts.push(new THREE.Vector2(0.215, 0.16));
      pts.push(new THREE.Vector2(0.22, 0.38));
      pts.push(new THREE.Vector2(0.18, 0.49));
      pts.push(new THREE.Vector2(0.01, 0.51));
    } else if (type === 'canine') {
      pts.push(new THREE.Vector2(0.01, -0.52));
      pts.push(new THREE.Vector2(0.11, -0.36));
      pts.push(new THREE.Vector2(0.16, -0.10));
      pts.push(new THREE.Vector2(0.16, 0.02));
      pts.push(new THREE.Vector2(0.22, 0.18));
      pts.push(new THREE.Vector2(0.20, 0.40));
      pts.push(new THREE.Vector2(0.10, 0.54));
      pts.push(new THREE.Vector2(0.01, 0.58));
    } else if (type === 'premolar') {
      pts.push(new THREE.Vector2(0.01, -0.45));
      pts.push(new THREE.Vector2(0.12, -0.30));
      pts.push(new THREE.Vector2(0.175, -0.08));
      pts.push(new THREE.Vector2(0.175, 0.02));
      pts.push(new THREE.Vector2(0.24, 0.18));
      pts.push(new THREE.Vector2(0.25, 0.36));
      pts.push(new THREE.Vector2(0.19, 0.45));
      pts.push(new THREE.Vector2(0.01, 0.43));
    } else {
      // Broad sculpted molar with occlusal fossa
      pts.push(new THREE.Vector2(0.01, -0.44));
      pts.push(new THREE.Vector2(0.18, -0.28));
      pts.push(new THREE.Vector2(0.24, -0.08));
      pts.push(new THREE.Vector2(0.24, 0.02));
      pts.push(new THREE.Vector2(0.32, 0.18));
      pts.push(new THREE.Vector2(0.325, 0.36));
      pts.push(new THREE.Vector2(0.26, 0.45));
      pts.push(new THREE.Vector2(0.12, 0.39));
      pts.push(new THREE.Vector2(0.01, 0.41));
    }
    const geo = new THREE.LatheGeometry(pts, 24);
    if (type === 'incisor') geo.scale(1.12, 1.0, 0.68);
    else if (type === 'canine') geo.scale(0.96, 1.0, 0.84);
    else if (type === 'premolar') geo.scale(0.95, 0.96, 1.02);
    else geo.scale(1.06, 0.94, 0.98);
    if (isUpper) geo.rotateX(Math.PI);
    geo.computeVertexNormals();
    return geo;
  }

  function buildJawArchGum(isUpper) {
    // Sculpted horseshoe alveolar gingiva that cleanly envelops tooth roots in ceramic mode
    const curvePts = [];
    for (let i = -8; i <= 8; i++) {
      const a = (i / 8) * Math.PI * 0.48;
      const rx = isUpper ? 2.15 : 2.02;
      const rz = isUpper ? 2.34 : 2.20;
      const x = Math.sin(a) * rx;
      const z = Math.cos(a) * rz - 1.15;
      const y = isUpper ? 0.36 : -0.36;
      curvePts.push(new THREE.Vector3(x, y, z));
    }
    const curve = new THREE.CatmullRomCurve3(curvePts);
    const geo = new THREE.TubeGeometry(curve, 72, 0.42, 24, false);
    geo.scale(1.0, 1.12, 1.0);
    geo.computeVertexNormals();
    return geo;
  }

  function createStudioEnvironment(renderer) {
    // Procedural 3-panel medical studio softbox environment so titanium, gold & chrome gleam!
    if (!THREE.PMREMGenerator) return null;
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color(0x0B1528);

    const panels = [
      { pos: [0, 8, 4], rot: [Math.PI / 2, 0, 0], size: [14, 10], color: 0xFFFFFF },
      { pos: [-9, 2, 3], rot: [0, Math.PI / 2, 0], size: [12, 8], color: 0x7DD3FC },
      { pos: [9, 3, 2], rot: [0, -Math.PI / 2, 0], size: [12, 8], color: 0xF8FAFC },
      { pos: [0, -7, 4], rot: [-Math.PI / 2, 0, 0], size: [12, 8], color: 0x1E3A8A },
      { pos: [0, 2, -9], rot: [0, 0, 0], size: [14, 8], color: 0x38BDF8 }
    ];
    panels.forEach((p) => {
      const mesh = new THREE.Mesh(
        new THREE.PlaneGeometry(p.size[0], p.size[1]),
        new THREE.MeshBasicMaterial({ color: p.color, side: THREE.DoubleSide })
      );
      mesh.position.set(p.pos[0], p.pos[1], p.pos[2]);
      mesh.rotation.set(p.rot[0], p.rot[1], p.rot[2]);
      envScene.add(mesh);
    });
    const envRT = pmrem.fromScene(envScene, 0.04);
    pmrem.dispose();
    return envRT.texture;
  }

  function applyRenderStyle(style) {
    renderStyle = style;
    document.querySelectorAll('.ds-rpill').forEach((p) => p.classList.toggle('is-active', p.dataset.style === style));
    if (!threeReady) return;

    toothMeshes.forEach((m) => {
      if (m.userData.isEndoTooth && activeMode === 'endo') {
        m.material.color.setHex(0x93E6FF);
        m.material.opacity = 0.30;
        m.material.transparent = true;
        m.material.depthWrite = false;
        m.material.wireframe = false;
        m.material.emissive.setHex(0x0B3B6B);
        m.material.emissiveIntensity = 0.5;
        m.renderOrder = 3;
        m.material.needsUpdate = true;
        return;
      }
      if (style === 'ceramic') {
        m.material.color.setHex(0xFAF7F0);
        m.material.roughness = 0.14;
        m.material.metalness = 0.04;
        m.material.clearcoat = 1.0;
        m.material.opacity = 1.0;
        m.material.transparent = false;
        m.material.depthWrite = true;
        m.material.wireframe = false;
        m.material.emissive.setHex(0x101828);
        m.material.emissiveIntensity = 0.15;
        m.renderOrder = 1;
      } else if (style === 'xray') {
        m.material.color.setHex(0x38BDF8);
        m.material.roughness = 0.22;
        m.material.metalness = 0.18;
        m.material.clearcoat = 0.4;
        m.material.opacity = 0.42;
        m.material.transparent = true;
        m.material.depthWrite = false;
        m.material.wireframe = false;
        m.material.emissive.setHex(0x0EA5E9);
        m.material.emissiveIntensity = 0.38;
        m.renderOrder = 2;
      } else {
        // Cutaway: ALL 28 porcelain teeth remain crisp & visible while gums turn crystal-glass!
        m.material.color.setHex(0xF4F7FC);
        m.material.roughness = 0.15;
        m.material.metalness = 0.06;
        m.material.clearcoat = 1.0;
        m.material.opacity = 1.0;
        m.material.transparent = false;
        m.material.depthWrite = true;
        m.material.wireframe = false;
        m.material.emissive.setHex(0x0F264A);
        m.material.emissiveIntensity = 0.22;
        m.renderOrder = 1;
      }
      m.material.needsUpdate = true;
    });

    gumMeshes.forEach((g) => {
      if (style === 'ceramic') {
        g.material.color.setHex(0xD47282);
        g.material.roughness = 0.28;
        g.material.metalness = 0.02;
        g.material.clearcoat = 0.85;
        g.material.opacity = 1.0;
        g.material.transparent = false;
        g.material.depthWrite = true;
        g.material.wireframe = false;
        g.material.emissive.setHex(0x3A0E1C);
        g.material.emissiveIntensity = 0.28;
        g.renderOrder = 1;
      } else if (style === 'xray') {
        g.material.color.setHex(0x2563EB);
        g.material.roughness = 0.4;
        g.material.opacity = 0.22;
        g.material.transparent = true;
        g.material.depthWrite = false;
        g.material.wireframe = true;
        g.material.emissive.setHex(0x1D4ED8);
        g.material.emissiveIntensity = 0.45;
        g.renderOrder = 3;
      } else {
        // Cutaway: translucent holographic crystal jawbone revealing all 28 roots + titanium implant!
        g.material.color.setHex(0x38BDF8);
        g.material.roughness = 0.18;
        g.material.clearcoat = 0.9;
        g.material.opacity = 0.24;
        g.material.transparent = true;
        g.material.depthWrite = false;
        g.material.wireframe = false;
        g.material.emissive.setHex(0x0C4A6E);
        g.material.emissiveIntensity = 0.35;
        g.renderOrder = 3;
      }
      g.material.needsUpdate = true;
    });
  }

  function initThreeJaw() {
    if (!window.THREE || !jawCanvas || !jawStage) return;

    const renderer = new THREE.WebGLRenderer({ canvas: jawCanvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.24;

    const scene = new THREE.Scene();
    const studioEnv = createStudioEnvironment(renderer);
    if (studioEnv) scene.environment = studioEnv;
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 60);

    // Studio Medical Lighting Rig (Key White + Rim Cyan + Warm Porcelain Fill + Specular Front Fill)
    scene.add(new THREE.AmbientLight(0xC8DCFA, 0.72));
    const keyLight = new THREE.DirectionalLight(0xFFFFFF, 1.45);
    keyLight.position.set(5, 8, 7);
    scene.add(keyLight);

    const rimCyan = new THREE.DirectionalLight(0x38BDF8, 1.15);
    rimCyan.position.set(-7, 3, -5);
    scene.add(rimCyan);

    const warmFill = new THREE.PointLight(0xFFF1E6, 0.85, 24);
    warmFill.position.set(3, -3, 7);
    scene.add(warmFill);

    // Root Pivot Group for Whole 3D Jaw
    const jawRoot = new THREE.Group();
    scene.add(jawRoot);

    // Subtle Holographic Medical Pedestal Ring beneath jaw
    const baseRing = new THREE.Mesh(
      new THREE.RingGeometry(2.55, 2.62, 72),
      new THREE.MeshBasicMaterial({ color: 0x38BDF8, transparent: true, opacity: 0.28, side: THREE.DoubleSide })
    );
    baseRing.rotation.x = -Math.PI / 2;
    baseRing.position.y = -2.15;
    jawRoot.add(baseRing);

    const innerRing = new THREE.Mesh(
      new THREE.RingGeometry(1.85, 1.88, 64),
      new THREE.MeshBasicMaterial({ color: 0x2563EB, transparent: true, opacity: 0.22, side: THREE.DoubleSide })
    );
    innerRing.rotation.x = -Math.PI / 2;
    innerRing.position.y = -2.15;
    jawRoot.add(innerRing);

    // Upper & Lower Jaw Groups (lower jaw hinges around TMJ condyles at z=-1.55, y=0.55!)
    upperJawGroup = new THREE.Group();
    upperJawGroup.position.y = 0.56;
    jawRoot.add(upperJawGroup);

    const lowerPivot = new THREE.Group();
    lowerPivot.position.set(0, 0.45, -1.65);
    jawRoot.add(lowerPivot);

    lowerJawGroup = new THREE.Group();
    lowerJawGroup.position.set(0, -1.02, 1.65);
    lowerPivot.add(lowerJawGroup);

    // Sculpted Alveolar Gum/Bone Arches
    const gumMatU = new THREE.MeshPhysicalMaterial({
      color: 0xC96F7D, roughness: 0.32, metalness: 0.05, clearcoat: 0.6,
      transparent: true, opacity: 0.62, emissive: 0x2A0B14
    });
    const gumMatL = gumMatU.clone();
    const upperGum = new THREE.Mesh(buildJawArchGum(true), gumMatU);
    const lowerGum = new THREE.Mesh(buildJawArchGum(false), gumMatL);
    upperJawGroup.add(upperGum);
    lowerJawGroup.add(lowerGum);
    gumMeshes.push(upperGum, lowerGum);

    // Build 28 Anatomically Proportioned 3D Teeth (14 Upper + 14 Lower)
    const archOrder = [
      { idx: -7, type: 'molar' }, { idx: -6, type: 'molar' }, { idx: -5, type: 'premolar' },
      { idx: -4, type: 'premolar' }, { idx: -3, type: 'canine' }, { idx: -2, type: 'incisor' },
      { idx: -1, type: 'incisor' }, { idx: 1, type: 'incisor' }, { idx: 2, type: 'incisor' },
      { idx: 3, type: 'canine' }, { idx: 4, type: 'premolar' }, { idx: 5, type: 'premolar' },
      { idx: 6, type: 'molar' }, { idx: 7, type: 'molar' }
    ];

    bracesGroup = new THREE.Group();
    upperJawGroup.add(bracesGroup);
    const bracesLowerGroup = new THREE.Group();
    lowerJawGroup.add(bracesLowerGroup);

    const bracketMat = new THREE.MeshStandardMaterial({
      color: 0xF8FAFC, metalness: 0.86, roughness: 0.14, emissive: 0x1E293B, emissiveIntensity: 0.22
    });
    const ligatureMat = new THREE.MeshStandardMaterial({
      color: 0x38BDF8, metalness: 0.35, roughness: 0.25, emissive: 0x0EA5E9, emissiveIntensity: 0.45
    });
    const wireMat = new THREE.MeshStandardMaterial({
      color: 0xE0F2FE, metalness: 0.9, roughness: 0.12, emissive: 0x38BDF8, emissiveIntensity: 0.35
    });

    const upperBracePts = [];
    const lowerBracePts = [];

    [true, false].forEach((isUpper) => {
      const parent = isUpper ? upperJawGroup : lowerJawGroup;
      const bParent = isUpper ? bracesGroup : bracesLowerGroup;
      const bPts = isUpper ? upperBracePts : lowerBracePts;

      archOrder.forEach((slot) => {
        const sign = slot.idx > 0 ? 1 : -1;
        const posN = Math.abs(slot.idx) - 0.5; // 0.5 .. 6.5
        const angle = sign * (posN / 7.2) * Math.PI * 0.47;
        const radiusX = isUpper ? 2.15 : 2.02;
        const radiusZ = isUpper ? 2.34 : 2.20;
        const x = Math.sin(angle) * radiusX;
        const z = Math.cos(angle) * radiusZ - 1.15;
        const y = isUpper ? 0.08 : -0.08;

        // Leave socket #5 lower-right empty for REAL 3D TITANIUM IMPLANT!
        const isImplantSlot = !isUpper && slot.idx === 5;
        const isEndoSlot = isUpper && slot.idx === -5;

        if (isImplantSlot) {
          implantGroup = new THREE.Group();
          implantGroup.position.set(x, y, z);
          implantGroup.rotation.y = angle;

          // 1. Helical Titanium Grade-5 Implant Screw
          implantScrew = new THREE.Group();
          const bodyGeo = new THREE.CylinderGeometry(0.145, 0.10, 0.68, 24);
          const tiMat = new THREE.MeshStandardMaterial({
            color: 0xCBD5E1, metalness: 0.90, roughness: 0.20, emissive: 0x1E293B, emissiveIntensity: 0.18
          });
          const screwBody = new THREE.Mesh(bodyGeo, tiMat);
          screwBody.position.y = -0.34;
          implantScrew.add(screwBody);

          for (let th = 0; th < 7; th++) {
            const rTh = 0.158 - th * 0.006;
            const ring = new THREE.Mesh(new THREE.TorusGeometry(rTh, 0.022, 10, 28), tiMat);
            ring.rotation.x = Math.PI / 2 + 0.08;
            ring.position.y = -0.12 - th * 0.08;
            implantScrew.add(ring);
          }
          // Glowing Osseointegration emerald halo
          const osseoRing = new THREE.Mesh(
            new THREE.TorusGeometry(0.24, 0.012, 10, 32),
            new THREE.MeshBasicMaterial({ color: 0x34D399, transparent: true, opacity: 0.9, depthWrite: false })
          );
          osseoRing.rotation.x = Math.PI / 2;
          osseoRing.position.y = -0.28;
          implantScrew.add(osseoRing);
          implantGroup.add(implantScrew);

          // 2. Gold-Anodized Precision Abutment
          const abutMat = new THREE.MeshStandardMaterial({
            color: 0xFACC15, metalness: 0.88, roughness: 0.16, emissive: 0x713F12, emissiveIntensity: 0.22
          });
          implantAbutment = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.15, 0.24, 24), abutMat);
          implantAbutment.position.y = 0.10;
          implantGroup.add(implantAbutment);

          // 3. Translucent Porcelain E-Max Crown
          const crownGeo = createToothGeometry('premolar', false);
          const crownMat = new THREE.MeshPhysicalMaterial({
            color: 0xFFFFFF, roughness: 0.1, metalness: 0.02, clearcoat: 1.0,
            emissive: 0x1D4ED8, emissiveIntensity: 0.18
          });
          implantCrown = new THREE.Mesh(crownGeo, crownMat);
          implantCrown.scale.set(1.06, 0.72, 1.06);
          implantCrown.position.y = 0.16;
          implantGroup.add(implantCrown);

          parent.add(implantGroup);
        } else {
          const mat = new THREE.MeshPhysicalMaterial({
            color: 0xF7F5EE, roughness: 0.16, metalness: 0.04, clearcoat: 0.92,
            emissive: 0x0A101E
          });
          const mesh = new THREE.Mesh(createToothGeometry(slot.type, isUpper), mat);
          mesh.position.set(x, y, z);
          mesh.rotation.y = angle;
          mesh.userData.isEndoTooth = isEndoSlot;
          parent.add(mesh);
          toothMeshes.push(mesh);

          // Endodontic Glowing Root Canals & ×16 Microscope Ring inside Upper-Left Premolar
          if (isEndoSlot) {
            endoGroup = new THREE.Group();
            endoGroup.position.set(x, y, z);
            endoGroup.rotation.y = angle;

            const canalMat = new THREE.MeshBasicMaterial({ color: 0xF43F5E });
            [-0.045, 0.045].forEach((ox) => {
              const cCurve = new THREE.CatmullRomCurve3([
                new THREE.Vector3(ox * 0.4, -0.18, 0),
                new THREE.Vector3(ox, 0.16, 0.02),
                new THREE.Vector3(ox * 0.6, 0.52, -0.02)
              ]);
              endoGroup.add(new THREE.Mesh(new THREE.TubeGeometry(cCurve, 20, 0.022, 8, false), canalMat));
            });

            endoRing = new THREE.Mesh(
              new THREE.TorusGeometry(0.46, 0.015, 12, 48),
              new THREE.MeshBasicMaterial({ color: 0x38BDF8, transparent: true, opacity: 0.9 })
            );
            endoRing.position.set(0, 0.12, 0.28);
            endoGroup.add(endoRing);
            parent.add(endoGroup);
          }
        }

        // Orthodontic Brackets & Wire Points (visible in Ortho mode!)
        if (Math.abs(slot.idx) <= 6) {
          const bx = Math.sin(angle) * (radiusX + 0.17);
          const bz = Math.cos(angle) * (radiusZ + 0.17) - 1.15;
          const by = isUpper ? -0.16 : 0.16;
          const brGroup = new THREE.Group();
          brGroup.position.set(bx, by, bz);
          brGroup.rotation.y = angle;
          const basePad = new THREE.Mesh(new THREE.BoxGeometry(0.135, 0.105, 0.045), bracketMat);
          const ligDot = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.055, 0.062), ligatureMat);
          brGroup.add(basePad, ligDot);
          bParent.add(brGroup);
          bPts.push(new THREE.Vector3(bx, by, bz));
        }
      });

      if (bPts.length > 2) {
        const wireCurve = new THREE.CatmullRomCurve3(bPts);
        bParent.add(new THREE.Mesh(new THREE.TubeGeometry(wireCurve, 60, 0.018, 8, false), wireMat));
      }
    });

    // Attach lower braces visibility sync helper
    bracesGroup.userData.lower = bracesLowerGroup;

    // 3D TMJ (ВНЧС) Articulating Condyle Joint Nodes
    tmjGroup = new THREE.Group();
    [-2.18, 2.18].forEach((tx) => {
      const joint = new THREE.Mesh(
        new THREE.SphereGeometry(0.24, 24, 24),
        new THREE.MeshStandardMaterial({ color: 0x38BDF8, emissive: 0x0EA5E9, emissiveIntensity: 0.6, roughness: 0.2 })
      );
      joint.position.set(tx, 0.56, -1.65);
      tmjGroup.add(joint);

      const halo = new THREE.Mesh(
        new THREE.TorusGeometry(0.42, 0.018, 12, 40),
        new THREE.MeshBasicMaterial({ color: 0x34D399, transparent: true, opacity: 0.8 })
      );
      halo.position.set(tx, 0.56, -1.65);
      halo.rotation.y = Math.PI / 2;
      tmjGroup.add(halo);
    });
    jawRoot.add(tmjGroup);

    // Volumetric Glowing Cyan 3D CBCT Tomography Scan Plane (depthWrite: false so it NEVER clips teeth!)
    scanPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(5.8, 5.2),
      new THREE.MeshBasicMaterial({ color: 0x38BDF8, transparent: true, opacity: 0.16, side: THREE.DoubleSide, depthWrite: false })
    );
    scanPlane.renderOrder = 5;
    scanPlane.rotation.x = Math.PI / 2;
    const scanBorder = new THREE.LineLoop(
      new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(-2.9, -2.6, 0), new THREE.Vector3(2.9, -2.6, 0),
        new THREE.Vector3(2.9, 2.6, 0), new THREE.Vector3(-2.9, 2.6, 0)
      ]),
      new THREE.LineBasicMaterial({ color: 0x38BDF8 })
    );
    scanPlane.add(scanBorder);
    jawRoot.add(scanPlane);

    threeReady = true;

    function resize3D() {
      const w = jawStage.clientWidth;
      const h = jawStage.clientHeight;
      camera.aspect = w / Math.max(1, h);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    }
    resize3D();
    window.addEventListener('resize', resize3D);

    // Interactive Mouse & Touch 360° Drag Rotation
    jawStage.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button')) return;
      isDragging3D = true;
      lastX = e.clientX; lastY = e.clientY;
      jawStage.setPointerCapture(e.pointerId);
    });
    jawStage.addEventListener('pointermove', (e) => {
      if (!isDragging3D) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX; lastY = e.clientY;
      targetYaw -= dx * 0.0085;
      targetPitch = Math.max(-0.55, Math.min(0.85, targetPitch + dy * 0.0065));
    });
    jawStage.addEventListener('pointerup', () => { isDragging3D = false; });
    jawStage.addEventListener('pointercancel', () => { isDragging3D = false; });

    let clock = 0;
    (function animate3D() {
      clock += 0.016;
      if (!isDragging3D) targetYaw += 0.0022;

      curYaw += (targetYaw - curYaw) * 0.08;
      curPitch += (targetPitch - curPitch) * 0.08;
      curZoom += (targetZoom - curZoom) * 0.08;

      camera.position.x = Math.sin(curYaw) * Math.cos(curPitch) * curZoom;
      camera.position.y = Math.sin(curPitch) * curZoom + 0.15;
      camera.position.z = Math.cos(curYaw) * Math.cos(curPitch) * curZoom;
      camera.lookAt(0, -0.05, 0.1);

      // Smooth jaw articulation (active rhythmic bite in Gnatho mode!)
      const desiredOpen = activeMode === 'gnatho'
        ? 0.14 + (Math.sin(clock * 1.9) * 0.5 + 0.5) * 0.42
        : jawOpenTarget;
      jawOpenCurrent += (desiredOpen - jawOpenCurrent) * 0.07;
      lowerPivot.rotation.x = jawOpenCurrent;

      // Exploded Titanium Implant animation in Implant mode
      if (implantCrown && implantAbutment && implantScrew) {
        const explode = activeMode === 'implant' ? (0.45 + Math.sin(clock * 1.8) * 0.25) : 0.0;
        implantCrown.position.y = 0.16 + explode * 0.62;
        implantAbutment.position.y = 0.10 + explode * 0.30;
      }

      // Visibility per clinical mode
      if (endoGroup) {
        endoGroup.visible = activeMode === 'endo';
        if (endoRing) endoRing.rotation.z = clock * 1.4;
      }
      if (tmjGroup) tmjGroup.visible = activeMode === 'gnatho';
      if (bracesGroup) {
        const showB = activeMode === 'ortho';
        bracesGroup.visible = showB;
        if (bracesGroup.userData.lower) bracesGroup.userData.lower.visible = showB;
      }

      // Volumetric CBCT Scan Plane sweep
      if (scanPlane) {
        if (activeMode === 'ct' || ctScanActive > 0) {
          scanPlane.visible = true;
          const phase = activeMode === 'ct'
            ? Math.sin(clock * 1.4)
            : Math.sin((1 - ctScanActive) * Math.PI * 2);
          scanPlane.position.y = phase * 1.45;
          if (ctScanActive > 0) ctScanActive = Math.max(0, ctScanActive - 0.008);
        } else {
          scanPlane.visible = false;
        }
      }

      jawRoot.position.y = Math.sin(clock * 0.9) * 0.06;
      renderer.render(scene, camera);
      requestAnimationFrame(animate3D);
    })();
  }

  function selectClinicalMode(key) {
    if (!CLINICAL_MODES[key]) return;
    activeMode = key;
    const m = CLINICAL_MODES[key];

    document.querySelectorAll('.ds-mode-tab').forEach((b) => {
      const act = b.dataset.mode === key;
      b.classList.toggle('is-active', act);
      b.setAttribute('aria-selected', String(act));
    });

    if (jawTelemetry) jawTelemetry.textContent = m.telemetry;
    if (dTag) dTag.textContent = m.tag;
    if (dTitle) dTitle.textContent = m.title;
    if (dDesc) dDesc.textContent = m.desc;
    if (dDoc) dDoc.textContent = m.doc;
    if (dPrice) dPrice.textContent = m.price;
    if (dPoints) dPoints.innerHTML = m.points.map((p) => `<li>${p}</li>`).join('');

    targetYaw = m.cam.yaw;
    targetPitch = m.cam.pitch;
    targetZoom = m.cam.zoom;
    jawOpenTarget = m.openJaw;
    biteToggle = m.openJaw > 0.25;
    ctScanActive = 1.0;

    if (key === 'ct') applyRenderStyle('xray');
    else if (key === 'implant' || key === 'endo') applyRenderStyle('cutaway');
    else applyRenderStyle('ceramic');
  }

  initThreeJaw();
  selectClinicalMode('implant');

  document.querySelectorAll('.ds-mode-tab').forEach((b) => b.addEventListener('click', () => selectClinicalMode(b.dataset.mode)));
  document.querySelectorAll('.ds-rpill').forEach((p) => p.addEventListener('click', () => applyRenderStyle(p.dataset.style)));

  const btnBite = document.getElementById('btnJawBite');
  const btnScan = document.getElementById('btnJawScan');
  const btnReset = document.getElementById('btnJawReset');
  if (btnBite) {
    btnBite.addEventListener('click', () => {
      biteToggle = !biteToggle;
      jawOpenTarget = biteToggle ? 0.46 : 0.05;
      btnBite.classList.toggle('is-active', biteToggle);
      btnBite.textContent = biteToggle ? 'Сомкнуть прикус' : 'Открыть прикус';
    });
  }
  if (btnScan) btnScan.addEventListener('click', () => { ctScanActive = 1.0; showToast('3D CBCT-сканирование запущено'); });
  if (btnReset) btnReset.addEventListener('click', () => selectClinicalMode(activeMode));

  /* ==================== 3. INTERACTIVE X-RAY LOUPE ==================== */
  const loupeStage = document.getElementById('loupeStage');
  const loupeLens = document.getElementById('loupeLens');
  const loupeXrayImg = document.getElementById('loupeXrayImg');

  function updateLoupe(nx, ny) {
    if (!loupeStage || !loupeLens || !loupeXrayImg) return;
    const w = loupeStage.clientWidth;
    const h = loupeStage.clientHeight;
    const x = Math.max(40, Math.min(w - 40, nx * w));
    const y = Math.max(40, Math.min(h - 40, ny * h));
    loupeLens.style.left = x + 'px';
    loupeLens.style.top = y + 'px';
    loupeXrayImg.style.width = w + 'px';
    loupeXrayImg.style.height = h + 'px';
    loupeXrayImg.style.left = (96 - x) + 'px';
    loupeXrayImg.style.top = (96 - y) + 'px';
  }

  if (loupeStage) {
    updateLoupe(0.62, 0.38);
    window.addEventListener('resize', () => updateLoupe(0.62, 0.38));
    loupeStage.addEventListener('pointermove', (e) => {
      const r = loupeStage.getBoundingClientRect();
      updateLoupe((e.clientX - r.left) / Math.max(1, r.width), (e.clientY - r.top) / Math.max(1, r.height));
    });
  }

  /* ==================== 4. REAL OFFICIAL PRICE CONFIGURATOR ==================== */
  const SERVICES = [
    { id: 'implant-promo', cat: 'surgery', name: 'Установка дентального импланта (акция Котельники)', desc: 'Спецпредложение клиники + цифровой 3D КТ-план с гарантией до 5 лет', price: 15000, label: '15 000 ₽', mins: 60 },
    { id: 'implant-std', cat: 'surgery', name: 'Имплантация зубов (в т.ч. при дефиците кости)', desc: 'Полный хирургический протокол у Снигерева С.А. (стаж 16 лет)', price: 24000, label: 'от 24 000 ₽', mins: 60 },
    { id: 'extract', cat: 'surgery', name: 'Удаление зуба (включая зубы мудрости)', desc: 'Атравматичное безболезненное удаление с комфортной анестезией', price: 4000, label: 'от 4 000 ₽', mins: 30 },

    { id: 'caries', cat: 'therapy', name: 'Лечение кариеса', desc: 'Комфортная анестезия и эстетическая реставрация в цвет эмали', price: 4000, label: 'от 4 000 ₽', mins: 45 },
    { id: 'pulpit', cat: 'therapy', name: 'Лечение пульпита / перелечивание под увеличением', desc: 'Спасение сложных зубов и корневых каналов с оптикой ×16', price: 15000, label: 'от 15 000 ₽', mins: 75 },
    { id: 'gums', cat: 'therapy', name: 'Лечение заболеваний дёсен', desc: 'Пародонтологическая терапия, снятие воспаления и кровоточивости', price: 2000, label: 'от 2 000 ₽', mins: 35 },
    { id: 'hygiene', cat: 'therapy', name: 'Профессиональная гигиена полости рта', desc: 'Бережное удаление налёта, полировка и укрепление эмали', price: 4500, label: 'от 4 500 ₽', mins: 50 },

    { id: 'prosthetics', cat: 'ortho', name: 'Протезирование зубов и коронки (ВНЧС)', desc: 'Цифровые коронки, протезирование на имплантах и гнатология', price: 27000, label: 'от 27 000 ₽', mins: 60 },
    { id: 'braces', cat: 'ortho', name: 'Установка брекет-системы', desc: 'Исправление прикуса у ортодонта с точным поэтапным планом', price: 50000, label: 'от 50 000 ₽', mins: 90 },
    { id: 'gnatho-consult', cat: 'ortho', name: 'Консультация ортопеда-гнатолога (ВНЧС)', desc: 'Диагностика сустава, прикуса и составление комплексного плана', price: 1500, label: 'от 1 500 ₽', mins: 40 },

    { id: 'kids-visit', cat: 'family', name: 'Детская стоматология (бережный приём)', desc: 'Мягкая адаптация для первого визита без слёз и страха', price: 1000, label: 'от 1 000 ₽', mins: 30 },
    { id: 'ct-scan', cat: 'family', name: 'Компьютерная томография (3D КТ) в клинике', desc: 'Точный 3D-снимок обеих челюстей прямо на месте за 5 минут', price: 3500, label: 'от 3 500 ₽', mins: 15 }
  ];

  let activeCat = 'surgery';
  const picked = new Set(['implant-promo']);
  const catBtns = Array.from(document.querySelectorAll('.ds-cat-btn'));
  const svcListEl = document.getElementById('dsSvcList');
  const planItemsEl = document.getElementById('dsPlanItems');
  const planMinsEl = document.getElementById('dsPlanMins');
  const planSumEl = document.getElementById('dsPlanSum');
  const planTg = document.getElementById('dsPlanTg');
  const planWa = document.getElementById('dsPlanWa');
  const planClear = document.getElementById('dsPlanClear');

  function fmtRub(n) { return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' ₽'; }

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
      planItemsEl.innerHTML = '<p class="ds-plan-empty">Отметьте нужные направления слева — рассчитаем план и время визита.</p>';
      if (planMinsEl) planMinsEl.textContent = '0 мин';
      if (planSumEl) planSumEl.textContent = '0 ₽';
      if (planClear) planClear.hidden = true;
      return;
    }
    planItemsEl.innerHTML = arr.map((s) => `<div class="ds-plan-item"><span>${s.name}</span><b>${s.label}</b></div>`).join('');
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
        if (s) showToast(`Добавлено: ${s.name}`);
      }
      renderSvcs();
      renderPlan();
    });
  }

  if (planClear) planClear.addEventListener('click', () => { picked.clear(); renderSvcs(); renderPlan(); });

  const dAddBtn = document.getElementById('dAddBtn');
  if (dAddBtn) {
    dAddBtn.addEventListener('click', () => {
      const m = CLINICAL_MODES[activeMode];
      if (!m) return;
      picked.add(m.svcId);
      const s = SERVICES.find((x) => x.id === m.svcId);
      if (s) activeCat = s.cat;
      catBtns.forEach((x) => x.classList.toggle('is-active', x.dataset.cat === activeCat));
      renderSvcs(); renderPlan();
      showToast(`Добавлено в план: ${m.title}`);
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
        <div class="ds-rev-top"><span class="ds-stars">★★★★★</span><span>Яндекс Карты · 5.0</span></div>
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
  const dBookBtn = document.getElementById('dBookBtn');
  const closeBtn = document.getElementById('dsDrawerClose');
  const form = document.getElementById('dsForm');
  const dfName = document.getElementById('dfName');
  const dfTopic = document.getElementById('dfTopic');
  const dfNote = document.getElementById('dfNote');
  const dfWaBtn = document.getElementById('dfWaBtn');

  function openDrawer(preset) {
    if (preset && dfTopic) {
      if (!Array.from(dfTopic.options).some((o) => o.value === preset)) {
        const opt = document.createElement('option');
        opt.value = preset; opt.textContent = preset; dfTopic.prepend(opt);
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
  if (dBookBtn) dBookBtn.addEventListener('click', () => openDrawer(CLINICAL_MODES[activeMode].title));
  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
  if (backdrop) backdrop.addEventListener('click', closeDrawer);
  document.querySelectorAll('[data-book-preset]').forEach((b) => b.addEventListener('click', () => openDrawer(b.getAttribute('data-book-preset'))));

  function buildMsg() {
    const n = (dfName && dfName.value.trim()) || 'Пациент с сайта';
    const tp = (dfTopic && dfTopic.value) || 'Консультация и 3D КТ';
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
    window.gsap.registerPlugin(window.ScrollTrigger);
    window.gsap.utils.toArray('.ds-gcard, .ds-doc-card, .ds-xfact').forEach((el, i) => {
      window.gsap.from(el, {
        y: 26, opacity: 0, duration: 0.7, delay: (i % 3) * 0.05, ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: el, start: 'top 92%', once: true }
      });
    });
  }
})();
