/* ==================== СТОМАТОЛОГИЯ «СКАН» · САНКТ-ПЕТЕРБУРГ · ВАСИЛЬЕВСКИЙ ОСТРОВ ==================== */
(function () {
  'use strict';

  /* ==================== 0. FRAMELESS INTRO + SCROLL PROGRESS + CBCT WIPE ==================== */
  const intro = document.getElementById('skanIntro');
  if (intro) setTimeout(() => intro.classList.add('is-done'), 880);

  const progFill = document.getElementById('skanProgressFill');
  const railCur = document.getElementById('skanRailCur');
  const railFill = document.getElementById('skanRailFill');
  const chapters = Array.from(document.querySelectorAll('[data-chapter]'));

  function onScroll() {
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const pct = Math.max(0, Math.min(1, window.scrollY / max));
    if (progFill) progFill.style.width = `${(pct * 100).toFixed(1)}%`;
    if (railFill) railFill.style.height = `${Math.max(14, pct * 100).toFixed(1)}%`;
    const mid = window.scrollY + window.innerHeight * 0.4;
    let cur = '01';
    for (const sec of chapters) {
      if (sec.offsetTop <= mid) cur = sec.dataset.chapter || cur;
    }
    if (railCur) railCur.textContent = cur;
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const wipe = document.getElementById('skanWipe');
  const wipeCode = document.getElementById('skanWipeCode');
  document.querySelectorAll('[data-scan-link]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const href = a.getAttribute('href') || '';
      if (!href.startsWith('#')) return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      if (wipe && wipeCode) {
        wipeCode.textContent = a.dataset.scanLink || 'CBCT · СКАН';
        wipe.classList.add('is-on');
        setTimeout(() => target.scrollIntoView({ behavior: 'instant', block: 'start' }), 140);
        setTimeout(() => wipe.classList.remove('is-on'), 310);
      } else {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  function showToast(msg) {
    const t = document.getElementById('skanToast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('is-show');
    clearTimeout(t.__tm);
    t.__tm = setTimeout(() => t.classList.remove('is-show'), 2600);
  }

  /* ==================== 1. HERO REAL CLINIC PHOTO SWITCHER ==================== */
  const HERO_PHOTOS = [
    {
      src: './assets/dr-druz-xray.jpg',
      tag: 'КАБИНЕТ ДИАГНОСТИКИ · РАЗБОР СНИМКА',
      title: 'Доктор Друзь Б.Б. на приёме',
      sub: 'Детальный разбор 3D-снимка и прозрачный план лечения до начала работ',
    },
    {
      src: './assets/clinic-chair.jpg',
      tag: 'ЛЕЧЕБНЫЙ КАБИНЕТ · KAVO & АВТОКЛАВ',
      title: 'Современное оснащение на месте',
      sub: 'Эргономичная установка, бестеневой свет и немецкая стерилизация Dürr Dental',
    },
    {
      src: './assets/clinic-facade.jpg',
      tag: 'УРАЛЬСКАЯ УЛ., 2 · ЖК «САМОЦВЕТЫ»',
      title: 'Отдельный вход на Васильевском острове',
      sub: '10 минут пешком от м. Василеостровская и м. Спортивная · ежедневно 09:00–21:00',
    },
  ];
  const heroImg = document.getElementById('heroPhotoImg');
  const heroTag = document.getElementById('heroPhotoTag');
  const heroCap = document.getElementById('heroPhotoCaption');
  document.querySelectorAll('[data-hero-img]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.heroImg || 0);
      const item = HERO_PHOTOS[idx];
      if (!item) return;
      document.querySelectorAll('[data-hero-img]').forEach((b) => b.classList.toggle('is-active', b === btn));
      if (heroImg) {
        heroImg.style.opacity = '0.2';
        setTimeout(() => {
          heroImg.src = item.src;
          heroImg.style.opacity = '1';
        }, 140);
      }
      if (heroTag) heroTag.textContent = item.tag;
      if (heroCap) heroCap.innerHTML = `<strong>${item.title}</strong><span>${item.sub}</span>`;
    });
  });

  /* ==================== 2. REAL THREE.JS WEBGL 3D CBCT & ANKYLOS® STUDIO ==================== */
  const CASES = {
    total28: {
      tag: 'ТОТАЛЬНАЯ РЕАБИЛИТАЦИЯ · КЕЙС КЛИНИКИ',
      title: '14 имплантатов и 28 циркониевых коронок',
      desc: 'Полное восстановление обеих челюстей: по 7 титановых имплантатов на челюсть и 28 коронок из диоксида циркония с выверенным прикусом. Потяните ползунок прозрачности, чтобы увидеть все 14 титановых опор внутри кости.',
      doc: 'Друзь Борислав Брониславович',
      price: 'Консультация от 2 500 ₽',
      points: [
        'Планирование положения каждого из 14 имплантатов по 3D-томографии',
        '28 высокопрочных коронок из диоксида циркония ZrO₂',
        'Полный цикл «хирургия + ортопедия» у одного главного врача',
      ],
      svcId: 'total_rehab',
      cam: { yaw: 0.42, pitch: 0.14, zoom: 8.15 },
      open: 0.22,
      crownAlpha: 0.62,
      shader: 'cbct',
    },
    ankylos: {
      tag: 'ГЕРМАНИЯ · DENTSPLY SIRONA (STOMUS)',
      title: 'Немецкая имплантация ANKYLOS® TissueCare',
      desc: 'Конусное беззазорное соединение имплантата и абатмента исключает микроподвижность и защищает костную ткань от убыли. Сертифицированная установка и протезирование в клинике СКАН.',
      doc: 'Друзь Борислав Брониславович',
      price: 'Имплантация ANKYLOS® (индив. план)',
      points: [
        'Оригинальная немецкая система ANKYLOS® с конусным соединением',
        'Атравматичная установка с контролем плотности кости (HU)',
        'Индивидуальные циркониевые коронки с идеальным прилеганием к десне',
      ],
      svcId: 'implant_ankylos',
      cam: { yaw: -0.58, pitch: 0.16, zoom: 7.6 },
      open: 0.24,
      crownAlpha: 0.40,
      shader: 'cbct',
    },
    pain: {
      tag: '3D CBCT-ДИАГНОСТИКА · ПОИСК СКРЫТОЙ ПРИЧИНЫ',
      title: 'Точный поиск очага боли на 3D-срезах',
      desc: 'Горизонтальный срез томографа сканирует корни и костную ткань с шагом 0.08 мм, выявляя скрытые очаги воспаления и сложные каналы, которые не видны на обычном прицельном снимке.',
      doc: 'Друзь Борислав Брониславович',
      price: 'Консультация и разбор КТ — от 1 400 ₽',
      points: [
        'Выявление скрытого пульпита и воспаления у верхушки корня за 1 визит',
        'Пульсирующая алая зона показывает локализацию очага внутри кости',
        'Бережное эндодонтическое спасение зуба вместо удаления',
      ],
      svcId: 'consult_kt',
      cam: { yaw: -0.62, pitch: 0.12, zoom: 7.7 },
      open: 0.24,
      crownAlpha: 0.85,
      shader: 'cbct',
    },
    ceramic: {
      tag: 'ОРТОПЕДИЯ ВЫСШЕЙ КАТЕГОРИИ · ЭСТЕТИКА',
      title: 'Диоксид циркония ZrO₂ и функциональный прикус',
      desc: 'Восстанавливаем естественную анатомию, прозрачность режущего края и правильное смыкание челюстей — коронки неотличимы от собственных зубов и не вызывают перегрузки сустава.',
      doc: 'Друзь Борислав Брониславович',
      price: 'Коронка ZrO₂ · по итогам осмотра',
      points: [
        'Безметалловые коронки из диоксида циркония и керамики E-Max',
        'Точная посадка с контролем окклюзии и смыкания челюстей',
        'Естественный оттенок, не темнеющий со временем',
      ],
      svcId: 'crown_zro2',
      cam: { yaw: 0.18, pitch: 0.08, zoom: 7.9 },
      open: 0.12,
      crownAlpha: 1.0,
      shader: 'zirconia',
    },
  };

  let curCase = 'total28';
  let curShader = 'cbct';
  let autoScan = true;
  let sliceNorm = 0.18; // -1..1
  let crownOpacity = 0.65;
  let biteOpen = true;
  let jawOpenTarget = 0.24, jawOpenCur = 0.24;
  let targetYaw = CASES.total28.cam.yaw, curYaw = CASES.total28.cam.yaw;
  let targetPitch = CASES.total28.cam.pitch, curPitch = CASES.total28.cam.pitch;
  let targetZoom = CASES.total28.cam.zoom, curZoom = CASES.total28.cam.zoom;
  let dragging3D = false, lastX = 0, lastY = 0;

  const stageEl = document.getElementById('skan3dStage');
  const canvasEl = document.getElementById('skan3dCanvas');
  const sliceRange = document.getElementById('skanSliceRange');
  const sliceTxt = document.getElementById('sliceStateTxt');
  const crownRange = document.getElementById('skanCrownRange');
  const crownTxt = document.getElementById('crownPctTxt');
  const hudSliceMm = document.getElementById('hudSliceMm');
  const hudBoneHu = document.getElementById('hudBoneHu');
  const btnAutoScan = document.getElementById('btnAutoScan');
  const btnBite = document.getElementById('btnBiteToggle');
  const btnReset = document.getElementById('btnCamReset');

  let upperBoneMesh = null, lowerBoneMesh = null, lowerPivot = null;
  let implantsTotalGroup = null, implantsSingleGroup = null, painLesionGroup = null;
  let painPulseMesh = null, cbctPlaneGroup = null;
  let toothMeshes = [];
  let threeReady = false;

  function createEnamelTex(isUpper) {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 256;
    const g = c.getContext('2d');
    const gr = g.createLinearGradient(0, isUpper ? 0 : 256, 0, isUpper ? 256 : 0);
    gr.addColorStop(0.0, '#E3DED4');
    gr.addColorStop(0.25, '#FCFAF6');
    gr.addColorStop(0.80, '#FAF8F4');
    gr.addColorStop(1.0, '#E6F1F5');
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
    envScene.background = new THREE.Color(0x0B1018);
    const panels = [
      { pos: [0, 8, 4], rot: [Math.PI / 2, 0, 0], size: [14, 10], color: 0xFFFFFF },
      { pos: [-8, 3, 4], rot: [0, Math.PI / 2, 0], size: [12, 8], color: 0x22D3EE },
      { pos: [8, 2, 3], rot: [0, -Math.PI / 2, 0], size: [12, 8], color: 0xFFE4E6 },
      { pos: [0, -7, 4], rot: [-Math.PI / 2, 0, 0], size: [12, 8], color: 0x0E3A4A },
      { pos: [0, 2, -8], rot: [0, 0, 0], size: [14, 8], color: 0x67E8F9 },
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
    // Sealed anatomical tooth lathe (0.0 poles -> ZERO pinholes!)
    const pts = [];
    if (type === 'incisor') {
      pts.push(new THREE.Vector2(0.0, -0.42), new THREE.Vector2(0.11, -0.28), new THREE.Vector2(0.16, -0.04),
               new THREE.Vector2(0.17, 0.04), new THREE.Vector2(0.22, 0.22), new THREE.Vector2(0.225, 0.43),
               new THREE.Vector2(0.185, 0.50), new THREE.Vector2(0.0, 0.51));
    } else if (type === 'canine') {
      pts.push(new THREE.Vector2(0.0, -0.46), new THREE.Vector2(0.11, -0.30), new THREE.Vector2(0.16, -0.04),
               new THREE.Vector2(0.165, 0.04), new THREE.Vector2(0.21, 0.20), new THREE.Vector2(0.195, 0.39),
               new THREE.Vector2(0.105, 0.50), new THREE.Vector2(0.0, 0.53));
    } else if (type === 'premolar') {
      pts.push(new THREE.Vector2(0.0, -0.40), new THREE.Vector2(0.12, -0.25), new THREE.Vector2(0.175, -0.04),
               new THREE.Vector2(0.18, 0.04), new THREE.Vector2(0.23, 0.20), new THREE.Vector2(0.235, 0.37),
               new THREE.Vector2(0.18, 0.44), new THREE.Vector2(0.0, 0.42));
    } else {
      pts.push(new THREE.Vector2(0.0, -0.40), new THREE.Vector2(0.18, -0.25), new THREE.Vector2(0.24, -0.04),
               new THREE.Vector2(0.245, 0.04), new THREE.Vector2(0.30, 0.20), new THREE.Vector2(0.305, 0.36),
               new THREE.Vector2(0.24, 0.43), new THREE.Vector2(0.11, 0.39), new THREE.Vector2(0.0, 0.405));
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

  function buildAnkylosImplant(isUpper, accentRing) {
    // Precision German ANKYLOS® Grade-5 Titanium Screw + Conical TissueCare Shoulder!
    const g = new THREE.Group();
    const dir = isUpper ? 1 : -1;
    const tiMat = new THREE.MeshStandardMaterial({ color: 0xD8E2EE, metalness: 0.92, roughness: 0.16, emissive: 0x0F172A, emissiveIntensity: 0.14 });
    const collarMat = new THREE.MeshStandardMaterial({
      color: accentRing ? 0xE11D48 : 0x22D3EE,
      metalness: 0.78, roughness: 0.22,
      emissive: accentRing ? 0x9F1239 : 0x0E7490,
      emissiveIntensity: 0.42,
    });

    const core = new THREE.Mesh(new THREE.CylinderGeometry(isUpper ? 0.09 : 0.125, isUpper ? 0.125 : 0.09, 0.56, 20), tiMat);
    core.position.y = dir * 0.28;
    g.add(core);

    for (let k = 0; k < 5; k++) {
      const r = 0.135 - k * 0.005;
      const th = new THREE.Mesh(new THREE.TorusGeometry(r, 0.016, 8, 22), tiMat);
      th.rotation.x = Math.PI / 2 + 0.06;
      th.position.y = dir * (0.10 + k * 0.095);
      g.add(th);
    }

    const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.145, 0.08, 20), collarMat);
    collar.position.y = dir * 0.03;
    g.add(collar);
    return g;
  }

  function applyThreeState() {
    if (!threeReady) return;
    const isCbct = curShader === 'cbct';
    const isCad = curShader === 'cad';

    [upperBoneMesh, lowerBoneMesh].forEach((bm) => {
      if (!bm) return;
      if (isCbct) {
        bm.material.color.setHex(0x06B6D4);
        bm.material.opacity = 0.20;
        bm.material.transparent = true;
        bm.material.depthWrite = false;
        bm.material.wireframe = false;
        bm.material.emissive.setHex(0x083344);
      } else if (isCad) {
        bm.material.color.setHex(0x22D3EE);
        bm.material.opacity = 0.24;
        bm.material.transparent = true;
        bm.material.depthWrite = false;
        bm.material.wireframe = true;
        bm.material.emissive.setHex(0x0E7490);
      } else {
        bm.material.color.setHex(0xCE7583);
        bm.material.opacity = 1.0;
        bm.material.transparent = false;
        bm.material.depthWrite = true;
        bm.material.wireframe = false;
        bm.material.emissive.setHex(0x320D17);
      }
      bm.material.needsUpdate = true;
    });

    toothMeshes.forEach((m) => {
      const isPainTooth = m.userData.isPainTooth && curCase === 'pain';
      const isAnkTooth = m.userData.isAnkTooth && curCase === 'ankylos';

      if (isPainTooth) {
        m.material.color.setHex(0xFDA4AF);
        m.material.opacity = 0.30;
        m.material.transparent = true;
        m.material.depthWrite = false;
        m.material.wireframe = false;
      } else if (isCad) {
        m.material.color.setHex(0x67E8F9);
        m.material.opacity = 0.42;
        m.material.transparent = true;
        m.material.depthWrite = false;
        m.material.wireframe = true;
      } else if (isCbct && (curCase === 'total28' || isAnkTooth)) {
        const op = isAnkTooth ? Math.min(0.45, crownOpacity) : crownOpacity;
        m.material.color.setHex(0xFFFFFF);
        m.material.opacity = op;
        m.material.transparent = op < 0.99;
        m.material.depthWrite = op >= 0.99;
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

  function initThreeSkan() {
    if (!window.THREE || !canvasEl || !stageEl) return;

    const renderer = new THREE.WebGLRenderer({ canvas: canvasEl, antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.24;

    const scene = new THREE.Scene();
    const env = createStudioEnv(renderer);
    if (env) scene.environment = env;

    const camera = new THREE.PerspectiveCamera(33, 1, 0.1, 60);

    scene.add(new THREE.AmbientLight(0xE0F2FE, 0.65));
    const keyLight = new THREE.DirectionalLight(0xFFFFFF, 1.5);
    keyLight.position.set(5, 8, 7);
    scene.add(keyLight);

    const cyanRim = new THREE.DirectionalLight(0x22D3EE, 1.15);
    cyanRim.position.set(-7, 3, -4);
    scene.add(cyanRim);

    const scarletRim = new THREE.PointLight(0xFDA4AF, 0.72, 22);
    scarletRim.position.set(4, -3, 6);
    scene.add(scarletRim);

    const root = new THREE.Group();
    scene.add(root);

    // Diagnostic Circular Pedestal
    const pedOut = new THREE.Mesh(
      new THREE.RingGeometry(2.58, 2.63, 80),
      new THREE.MeshBasicMaterial({ color: 0x22D3EE, transparent: true, opacity: 0.34, side: THREE.DoubleSide, depthWrite: false })
    );
    pedOut.rotation.x = -Math.PI / 2; pedOut.position.y = -1.94;
    root.add(pedOut);

    const pedIn = new THREE.Mesh(
      new THREE.RingGeometry(1.88, 1.91, 64),
      new THREE.MeshBasicMaterial({ color: 0xD62839, transparent: true, opacity: 0.32, side: THREE.DoubleSide, depthWrite: false })
    );
    pedIn.rotation.x = -Math.PI / 2; pedIn.position.y = -1.94;
    root.add(pedIn);

    // Moving Horizontal CBCT Axial Slice Plane!
    cbctPlaneGroup = new THREE.Group();
    const sliceFill = new THREE.Mesh(
      new THREE.PlaneGeometry(5.5, 4.6),
      new THREE.MeshBasicMaterial({ color: 0x22D3EE, transparent: true, opacity: 0.11, side: THREE.DoubleSide, depthWrite: false })
    );
    sliceFill.rotation.x = -Math.PI / 2;
    sliceFill.renderOrder = 8;
    cbctPlaneGroup.add(sliceFill);

    const sliceBorder = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.PlaneGeometry(5.5, 4.6)),
      new THREE.LineBasicMaterial({ color: 0x22D3EE, transparent: true, opacity: 0.65 })
    );
    sliceBorder.rotation.x = -Math.PI / 2;
    cbctPlaneGroup.add(sliceBorder);
    root.add(cbctPlaneGroup);

    // Upper Jaw
    const upperRoot = new THREE.Group();
    upperRoot.position.y = 0.56;
    root.add(upperRoot);

    const boneMatUp = new THREE.MeshPhysicalMaterial({
      color: 0x06B6D4, roughness: 0.22, clearcoat: 0.8,
      transparent: true, opacity: 0.20, depthWrite: false, emissive: 0x083344, emissiveIntensity: 0.35,
    });
    upperBoneMesh = new THREE.Mesh(buildArchTube(true, 0.42, 0.40), boneMatUp);
    upperBoneMesh.renderOrder = 3;
    upperRoot.add(upperBoneMesh);

    // Lower Jaw Pivot
    lowerPivot = new THREE.Group();
    lowerPivot.position.set(0, 0.42, -1.62);
    root.add(lowerPivot);

    const lowerGroup = new THREE.Group();
    lowerGroup.position.set(0, -0.96, 1.62);
    lowerPivot.add(lowerGroup);

    const boneMatLo = new THREE.MeshPhysicalMaterial({
      color: 0x06B6D4, roughness: 0.22, clearcoat: 0.8,
      transparent: true, opacity: 0.20, depthWrite: false, emissive: 0x083344, emissiveIntensity: 0.35,
    });
    lowerBoneMesh = new THREE.Mesh(buildArchTube(false, 0.40, -0.38), boneMatLo);
    lowerBoneMesh.renderOrder = 3;
    lowerGroup.add(lowerBoneMesh);

    // 14 TOTAL REHABILITATION IMPLANTS (7 Upper + 7 Lower — Honors Real Patient Case!)
    implantsTotalGroup = new THREE.Group();
    const upperTotalGrp = new THREE.Group();
    const lowerTotalGrp = new THREE.Group();
    upperRoot.add(upperTotalGrp);
    lowerGroup.add(lowerTotalGrp);

    const imp7Angles = [-1.18, -0.78, -0.38, 0.0, 0.38, 0.78, 1.18];
    imp7Angles.forEach((a) => {
      const impUp = buildAnkylosImplant(true, false);
      impUp.position.set(Math.sin(a) * 2.10, 0.14, Math.cos(a) * 2.28 - 1.12);
      impUp.rotation.y = a;
      upperTotalGrp.add(impUp);

      const impLo = buildAnkylosImplant(false, false);
      impLo.position.set(Math.sin(a) * 1.98, -0.14, Math.cos(a) * 2.14 - 1.12);
      impLo.rotation.y = a;
      lowerTotalGrp.add(impLo);
    });
    implantsTotalGroup.userData = { upperTotalGrp, lowerTotalGrp };

        // Highlighted German ANKYLOS® Pair on Upper Arch (Scarlet Precision Collar — crystal-clear above controls!)
    implantsSingleGroup = new THREE.Group();
    [-0.78, -0.52].forEach((a) => {
      const ank = buildAnkylosImplant(true, true);
      ank.position.set(Math.sin(a) * 2.10, 0.12, Math.cos(a) * 2.28 - 1.12);
      ank.rotation.y = a;
      ank.scale.setScalar(1.16);
      implantsSingleGroup.add(ank);
    });
    upperRoot.add(implantsSingleGroup);

    const archOrder = [
      { idx: -7, type: 'molar' }, { idx: -6, type: 'molar' },
      { idx: -5, type: 'premolar' }, { idx: -4, type: 'premolar' },
      { idx: -3, type: 'canine' }, { idx: -2, type: 'incisor' }, { idx: -1, type: 'incisor' },
      { idx: 1, type: 'incisor' }, { idx: 2, type: 'incisor' }, { idx: 3, type: 'canine' },
      { idx: 4, type: 'premolar' }, { idx: 5, type: 'premolar' },
      { idx: 6, type: 'molar' }, { idx: 7, type: 'molar' },
    ];

    const texUp = createEnamelTex(true);
    const texLo = createEnamelTex(false);

    [true, false].forEach((isUpper) => {
      const parent = isUpper ? upperRoot : lowerGroup;
      archOrder.forEach((slot) => {
        const sign = slot.idx > 0 ? 1 : -1;
        const posN = Math.abs(slot.idx) - 0.5;
        const angle = sign * (posN / 7.2) * Math.PI * 0.47;
        const rx = isUpper ? 2.12 : 2.00;
        const rz = isUpper ? 2.30 : 2.16;
        const x = Math.sin(angle) * rx;
        const z = Math.cos(angle) * rz - 1.12;
        const y = isUpper ? 0.04 : -0.06;

        const isPainTooth = isUpper && slot.idx === -4;
        const isAnkTooth = isUpper && (slot.idx === -5 || slot.idx === -4);

        const mat = new THREE.MeshPhysicalMaterial({
          map: isUpper ? texUp : texLo,
          color: 0xFFFFFF, roughness: 0.16, metalness: 0.03, clearcoat: 0.94,
          emissive: 0x0A131E, emissiveIntensity: 0.14,
        });
        const mesh = new THREE.Mesh(createToothGeo(slot.type, isUpper), mat);
        mesh.position.set(x, y, z);
        mesh.rotation.y = angle;
        mesh.userData = { isPainTooth, isAnkTooth };
        parent.add(mesh);
        toothMeshes.push(mesh);

        // Hidden Periapical Pain Lesion + 3 Inflamed Scarlet Root Canals (Upper Premolar — dead-center above control bar!)
        if (isPainTooth) {
          painLesionGroup = new THREE.Group();
          painLesionGroup.position.set(x, y, z);
          painLesionGroup.rotation.y = angle;
          const nerveMat = new THREE.MeshBasicMaterial({ color: 0xFB7185 });
          [[-0.07, -0.04], [0.07, -0.04], [0.0, 0.07]].forEach(([ox, oz]) => {
            const c = new THREE.CatmullRomCurve3([
              new THREE.Vector3(ox * 0.4, -0.22, oz * 0.4),
              new THREE.Vector3(ox, 0.12, oz),
              new THREE.Vector3(ox * 0.65, 0.48, oz * 0.6),
            ]);
            const cm = new THREE.Mesh(new THREE.TubeGeometry(c, 20, 0.028, 10, false), nerveMat);
            cm.renderOrder = 6;
            painLesionGroup.add(cm);
          });
          painPulseMesh = new THREE.Mesh(
            new THREE.SphereGeometry(0.24, 24, 24),
            new THREE.MeshBasicMaterial({ color: 0xD62839, transparent: true, opacity: 0.78, depthWrite: false })
          );
          painPulseMesh.position.set(0, 0.52, 0);
          painPulseMesh.renderOrder = 7;
          painLesionGroup.add(painPulseMesh);
          parent.add(painLesionGroup);
        }
      });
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
      dragging3D = true; lastX = e.clientX; lastY = e.clientY;
      stageEl.setPointerCapture(e.pointerId);
    });
    stageEl.addEventListener('pointermove', (e) => {
      if (!dragging3D) return;
      const dx = e.clientX - lastX, dy = e.clientY - lastY;
      lastX = e.clientX; lastY = e.clientY;
      targetYaw -= dx * 0.008;
      targetPitch = Math.max(-0.46, Math.min(0.68, targetPitch + dy * 0.006));
    });
    stageEl.addEventListener('pointerup', () => { dragging3D = false; });
    stageEl.addEventListener('pointercancel', () => { dragging3D = false; });

    let t = 0;
    (function loop3D() {
      t += 0.016;
      if (!dragging3D) targetYaw += 0.0018;

      curYaw += (targetYaw - curYaw) * 0.08;
      curPitch += (targetPitch - curPitch) * 0.08;
      curZoom += (targetZoom - curZoom) * 0.08;
      jawOpenCur += (jawOpenTarget - jawOpenCur) * 0.08;

      camera.position.x = Math.sin(curYaw) * Math.cos(curPitch) * curZoom;
      camera.position.y = Math.sin(curPitch) * curZoom + 0.08;
      camera.position.z = Math.cos(curYaw) * Math.cos(curPitch) * curZoom;
      camera.lookAt(0, -0.04, 0.10);

      if (lowerPivot) lowerPivot.rotation.x = jawOpenCur;

      // Toggle implants / pain lesion visibility by case
      const showTotal = curCase === 'total28';
      const showAnk = curCase === 'ankylos';
      const showPain = curCase === 'pain';
      if (implantsTotalGroup) {
        implantsTotalGroup.userData.upperTotalGrp.visible = showTotal;
        implantsTotalGroup.userData.lowerTotalGrp.visible = showTotal;
      }
      if (implantsSingleGroup) implantsSingleGroup.visible = showAnk;
      if (painLesionGroup) {
        painLesionGroup.visible = showPain;
        if (painPulseMesh) {
          const s = 0.88 + Math.sin(t * 4.2) * 0.18;
          painPulseMesh.scale.setScalar(s);
        }
      }

      // Live CBCT Scanning Plane Sweep & Telemetry
      if (autoScan) {
        sliceNorm = Math.sin(t * 0.72);
        if (sliceRange) sliceRange.value = String(Math.round(sliceNorm * 100));
      }
      if (cbctPlaneGroup) {
        cbctPlaneGroup.visible = curShader !== 'zirconia';
        cbctPlaneGroup.position.y = sliceNorm * 1.35;
      }
      if (hudSliceMm && hudBoneHu) {
        const mm = (sliceNorm * 18).toFixed(1);
        hudSliceMm.textContent = `${Number(mm) >= 0 ? '+' : ''}${mm} мм`;
        const hu = Math.round(780 + Math.abs(sliceNorm) * 190);
        hudBoneHu.textContent = `${hu} HU · ${hu > 880 ? 'D1' : 'D2'}`;
      }

      root.position.y = 0.34 + Math.sin(t * 0.85) * 0.03;
      renderer.render(scene, camera);
      requestAnimationFrame(loop3D);
    })();
  }

  function selectCase(key) {
    const c = CASES[key];
    if (!c) return;
    curCase = key;
    curShader = c.shader;
    crownOpacity = c.crownAlpha;
    targetYaw = c.cam.yaw;
    targetPitch = c.cam.pitch;
    targetZoom = c.cam.zoom;
    jawOpenTarget = c.open;
    biteOpen = c.open > 0.08;

    document.querySelectorAll('[data-case]').forEach((b) => b.classList.toggle('is-active', b.dataset.case === key));
    document.querySelectorAll('[data-shader]').forEach((b) => b.classList.toggle('is-active', b.dataset.shader === curShader));

    if (crownRange) crownRange.value = String(Math.round(crownOpacity * 100));
    updateCrownTxt();
    if (btnBite) btnBite.textContent = biteOpen ? 'Сомкнуть прикус' : 'Приоткрыть прикус';

    const setT = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    setT('caseTag', c.tag);
    setT('caseTitle', c.title);
    setT('caseDesc', c.desc);
    setT('caseDoc', c.doc);
    setT('casePrice', c.price);

    const list = document.getElementById('casePoints');
    if (list) list.innerHTML = c.points.map((pt) => `<li>${pt}</li>`).join('');

    applyThreeState();
  }

  function updateCrownTxt() {
    if (!crownTxt) return;
    const p = Math.round(crownOpacity * 100);
    crownTxt.textContent = p >= 98 ? '100% · Полный цирконий' : `${p}% · Видно имплантаты`;
  }

  document.querySelectorAll('[data-case]').forEach((b) => b.addEventListener('click', () => selectCase(b.dataset.case)));
  document.querySelectorAll('[data-shader]').forEach((b) => {
    b.addEventListener('click', () => {
      curShader = b.dataset.shader;
      document.querySelectorAll('[data-shader]').forEach((x) => x.classList.toggle('is-active', x === b));
      applyThreeState();
    });
  });

  if (sliceRange) {
    sliceRange.addEventListener('input', () => {
      autoScan = false;
      if (btnAutoScan) btnAutoScan.classList.remove('is-active');
      sliceNorm = Number(sliceRange.value) / 100;
      if (sliceTxt) sliceTxt.textContent = `${(sliceNorm * 18).toFixed(1)} мм (ручной)`;
    });
  }
  if (btnAutoScan) {
    btnAutoScan.addEventListener('click', () => {
      autoScan = !autoScan;
      btnAutoScan.classList.toggle('is-active', autoScan);
      if (sliceTxt) sliceTxt.textContent = autoScan ? 'Авто-скан' : 'Ручной срез';
    });
  }
  if (crownRange) {
    crownRange.addEventListener('input', () => {
      crownOpacity = Number(crownRange.value) / 100;
      updateCrownTxt();
      applyThreeState();
    });
  }
  if (btnBite) {
    btnBite.addEventListener('click', () => {
      biteOpen = !biteOpen;
      jawOpenTarget = biteOpen ? 0.26 : 0.04;
      btnBite.textContent = biteOpen ? 'Сомкнуть прикус' : 'Приоткрыть прикус';
    });
  }
  if (btnReset) {
    btnReset.addEventListener('click', () => {
      const c = CASES[curCase];
      if (!c) return;
      targetYaw = c.cam.yaw; targetPitch = c.cam.pitch; targetZoom = c.cam.zoom;
    });
  }

  /* ==================== 3. INTERACTIVE PRICE & TREATMENT PLANNER ==================== */
  const SERVICES = [
    { id: 'consult_kt', cat: 'diag', tag: 'ДИАГНОСТИКА', name: 'Первичная консультация и разбор КТ', desc: 'Осмотр, разбор 3D-снимка и составление поэтапного плана лечения', price: 1400, isFrom: true },
    { id: 'consult_ortho', cat: 'diag', tag: 'ОРТОПЕД ВЫСШЕЙ КАТ.', name: 'Консультация ортопеда Друзя Б.Б.', desc: 'Комплексный разбор сложного протезирования, имплантации и прикуса', price: 2500, isFrom: true },
    { id: 'hygiene', cat: 'diag', tag: 'ГИГИЕНА · ХИТ', name: 'Профессиональная гигиена полости рта', desc: 'Ультразвук, AirFlow, полировка эмали и реминерализация / фторирование', price: 6800, isFrom: true },
    { id: 'implant_ankylos', cat: 'implant', tag: 'ГЕРМАНИЯ · STOMUS', name: 'Имплантация ANKYLOS® (Германия)', desc: 'Конусное соединение TissueCare с защитой костной ткани и гарантией', price: 45000, isFrom: true },
    { id: 'total_rehab', cat: 'implant', tag: 'ТОТАЛЬНАЯ РЕАБИЛИТАЦИЯ', name: 'Комплексная реабилитация на имплантатах', desc: 'Индивидуальный протокол восстановления зубного ряда в одних руках', price: 180000, isFrom: true },
    { id: 'wisdom_remove', cat: 'implant', tag: 'ХИРУРГИЯ', name: 'Атравматичное удаление зуба мудрости', desc: 'Аккуратная хирургия без боли с сохранением объёма кости под имплант', price: 6500, isFrom: true },
    { id: 'crown_zro2', cat: 'ortho', tag: 'ОРТОПЕДИЯ · ZrO₂', name: 'Коронка из диоксида циркония ZrO₂', desc: 'Высокая прочность, естественная светопроницаемость и точный прикус', price: 29000, isFrom: true },
    { id: 'caries_endo', cat: 'ortho', tag: 'ТЕРАПИЯ И КАНАЛЫ', name: 'Лечение кариеса / сложная эндодонтия', desc: 'Спасение зубов и точное лечение корневых каналов под контролем снимков', price: 7500, isFrom: true },
  ];

  const pickedPlan = new Set(['consult_ortho', 'hygiene']);
  let curCat = 'all';
  const fmt = (n) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' ₽';

  function renderPrices() {
    const listEl = document.getElementById('skanSvcList');
    const itemsEl = document.getElementById('planItems');
    const cntEl = document.getElementById('planCount');
    const totEl = document.getElementById('planTotal');
    const waBtn = document.getElementById('planWaBtn');
    const noteEl = document.getElementById('planPatientNote');

    if (listEl) {
      const items = curCat === 'all' ? SERVICES : SERVICES.filter((s) => s.cat === curCat);
      listEl.innerHTML = items.map((s) => {
        const on = pickedPlan.has(s.id);
        return `
          <button type="button" class="skan-svc-card ${on ? 'is-picked' : ''}" data-svc="${s.id}">
            <div>
              <div class="skan-sc-top"><span class="skan-sc-tag">${s.tag}</span><span class="skan-sc-chk">✓</span></div>
              <div class="skan-sc-name">${s.name}</div>
              <div class="skan-sc-desc">${s.desc}</div>
            </div>
            <div class="skan-sc-price">${s.isFrom ? 'от ' : ''}${fmt(s.price)}</div>
          </button>
        `;
      }).join('');

      listEl.querySelectorAll('[data-svc]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.dataset.svc;
          if (pickedPlan.has(id)) pickedPlan.delete(id);
          else pickedPlan.add(id);
          renderPrices();
        });
      });
    }

    const chosen = SERVICES.filter((s) => pickedPlan.has(s.id));
    let sum = 0;
    if (itemsEl) {
      if (!chosen.length) {
        itemsEl.innerHTML = `<div class="skan-pi-row"><span>Выберите услуги слева</span><strong>0 ₽</strong></div>`;
      } else {
        itemsEl.innerHTML = chosen.map((s) => {
          sum += s.price;
          return `<div class="skan-pi-row"><span>${s.name}</span><strong>от ${fmt(s.price)}</strong></div>`;
        }).join('');
      }
    }

    if (cntEl) cntEl.textContent = `${chosen.length} ${chosen.length === 1 ? 'этап' : (chosen.length >= 2 && chosen.length <= 4 ? 'этапа' : 'этапов')}`;
    if (totEl) totEl.textContent = sum > 0 ? `от ${fmt(sum)}` : '0 ₽';

    const lines = chosen.map((c) => `• ${c.name}`).join('\n') || '• Первичная консультация в клинике СКАН';
    const extra = noteEl && noteEl.value.trim() ? `\nКомментарий: ${noteEl.value.trim()}` : '';
    const msg = `Здравствуйте! Заявка в клинику СКАН (Уральская, 2) к доктору Друзю Б.Б.:\n${lines}\nОриентир по прайсу: от ${fmt(sum)}.${extra}`;
    if (waBtn) waBtn.href = `https://wa.me/79112506323?text=${encodeURIComponent(msg)}`;
  }

  document.querySelectorAll('[data-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      curCat = btn.dataset.cat;
      document.querySelectorAll('[data-cat]').forEach((b) => b.classList.toggle('is-active', b === btn));
      renderPrices();
    });
  });
  const planNote = document.getElementById('planPatientNote');
  if (planNote) planNote.addEventListener('input', renderPrices);

  const addCaseBtn = document.getElementById('btnAddCaseToPlan');
  if (addCaseBtn) {
    addCaseBtn.addEventListener('click', () => {
      const c = CASES[curCase];
      if (c && c.svcId) pickedPlan.add(c.svcId);
      renderPrices();
      showToast('Этап добавлен в расчёт лечения');
      const sec = document.getElementById('prices');
      if (sec) sec.scrollIntoView({ behavior: 'smooth' });
    });
  }

  /* ==================== 4. DRAWER & LIGHTBOX ==================== */
  const dim = document.getElementById('skanDim');
  const drawer = document.getElementById('skanDrawer');
  const topicInput = document.getElementById('bfTopic');

  function openDrawer(topic) {
    if (topicInput && topic) topicInput.value = topic;
    if (dim) dim.hidden = false;
    if (drawer) drawer.hidden = false;
  }
  function closeDrawer() {
    if (dim) dim.hidden = true;
    if (drawer) drawer.hidden = true;
  }
  document.querySelectorAll('[data-open-drawer]').forEach((b) => {
    b.addEventListener('click', () => openDrawer(b.dataset.openDrawer));
  });
  const bookCaseBtn = document.getElementById('btnBookCase');
  if (bookCaseBtn) {
    bookCaseBtn.addEventListener('click', () => openDrawer(CASES[curCase] ? CASES[curCase].title : 'Консультация в клинике СКАН'));
  }
  const drawerClose = document.getElementById('skanDrawerClose');
  if (drawerClose) drawerClose.addEventListener('click', closeDrawer);
  if (dim) dim.addEventListener('click', closeDrawer);

  const form = document.getElementById('skanBookingForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('bfName').value.trim();
      const phone = document.getElementById('bfPhone').value.trim();
      const topic = document.getElementById('bfTopic').value.trim();
      const comment = document.getElementById('bfComment').value.trim();
      const text = `Здравствуйте! Запись в клинику СКАН (Уральская, 2):\nИмя: ${name}\nТелефон: ${phone}\nВопрос: ${topic}${comment ? '\nКомментарий: ' + comment : ''}`;
      window.open(`https://wa.me/79112506323?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
      closeDrawer();
      showToast('Заявка сформирована для WhatsApp клиники СКАН');
    });
  }

  const lb = document.getElementById('skanLightbox');
  const lbImg = document.getElementById('skanLbImg');
  const lbCap = document.getElementById('skanLbCap');
  document.querySelectorAll('[data-lb]').forEach((fig) => {
    fig.addEventListener('click', () => {
      if (lbImg) lbImg.src = fig.dataset.lb;
      if (lbCap) lbCap.textContent = fig.dataset.lbCap || '';
      if (lb) lb.hidden = false;
    });
  });
  const lbClose = document.getElementById('skanLbClose');
  if (lbClose) lbClose.addEventListener('click', () => { if (lb) lb.hidden = true; });
  if (lb) lb.addEventListener('click', (e) => { if (e.target === lb) lb.hidden = true; });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { closeDrawer(); if (lb) lb.hidden = true; }
  });

  /* ==================== BOOT ==================== */
  initThreeSkan();
  selectCase('total28');
  renderPrices();
})();
