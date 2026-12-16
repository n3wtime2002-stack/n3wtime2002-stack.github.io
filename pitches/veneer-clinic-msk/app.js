/* ==========================================================================
   VENEER CLINIC MOSCOW — THREE.JS WEBGL 3D VENEER ATELIER & INTERACTIVE SUITE
   ========================================================================== */
(() => {
  'use strict';

  const TG_HANDLE = 'veneerclinic';
  const WA_LINK = 'https://wa.me/message/PUURYT4YQIXLG1';
  const WA_DIRECT = 'https://wa.me/79259257782';

  /* ==================== 1. INTRO, HEADER, SMART FAB & TOAST ==================== */
  const intro = document.getElementById('vcIntro');
  if (intro) {
    setTimeout(() => intro.classList.add('is-leaving'), 540);
    setTimeout(() => intro.classList.add('is-done'), 1220);
  }

  const header = document.getElementById('vcHeader');
  const fab = document.getElementById('vcFab');
  const veneer3dSec = document.getElementById('veneer-3d');
  const builderSec = document.getElementById('smile-builder');
  const locSec = document.getElementById('location');
  const toastEl = document.getElementById('vcToast');
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-show'), 3200);
  }

  function inViewport(el) {
    if (!el) return false;
    const r = el.getBoundingClientRect();
    return r.top < window.innerHeight - 100 && r.bottom > 100;
  }

  function onScroll() {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 28);
    const pastAtelier = veneer3dSec ? (veneer3dSec.offsetTop + veneer3dSec.offsetHeight - 140) : 1200;
    const hideHere = inViewport(builderSec) || inViewport(locSec);
    if (fab) fab.classList.toggle('is-visible', window.scrollY > pastAtelier && !hideHere);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Hero 3-Scene Switcher */
  const heroImgs = Array.from(document.querySelectorAll('.vc-hero-bg'));
  const sceneTabs = Array.from(document.querySelectorAll('.vc-scene-tab'));
  let curScene = 0;
  let sceneTimer = null;

  function setHeroScene(i) {
    curScene = (i + heroImgs.length) % heroImgs.length;
    heroImgs.forEach((im, idx) => im.classList.toggle('is-active', idx === curScene));
    sceneTabs.forEach((b, idx) => {
      const act = idx === curScene;
      b.classList.toggle('is-active', act);
      b.setAttribute('aria-selected', String(act));
    });
  }
  sceneTabs.forEach((b) => b.addEventListener('click', () => {
    clearInterval(sceneTimer);
    setHeroScene(Number(b.dataset.scene || 0));
  }));
  sceneTimer = setInterval(() => setHeroScene(curScene + 1), 6200);

  /* Champagne Gold Ambient Bokeh Particles on Hero */
  const dustCanvas = document.getElementById('vcDustCanvas');
  if (dustCanvas) {
    const ctx = dustCanvas.getContext('2d');
    let dw = 0, dh = 0;
    const motes = Array.from({ length: 34 }, () => ({
      x: Math.random(), y: Math.random(),
      r: 1.0 + Math.random() * 2.2,
      vx: (Math.random() - 0.5) * 0.00025,
      vy: -0.00018 - Math.random() * 0.0003,
      a: 0.16 + Math.random() * 0.42
    }));
    function resizeDust() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      dw = dustCanvas.offsetWidth; dh = dustCanvas.offsetHeight;
      dustCanvas.width = Math.max(1, Math.floor(dw * dpr));
      dustCanvas.height = Math.max(1, Math.floor(dh * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resizeDust();
    window.addEventListener('resize', resizeDust);
    (function drawDust() {
      ctx.clearRect(0, 0, dw, dh);
      motes.forEach((m) => {
        m.x = (m.x + m.vx + 1) % 1;
        m.y = (m.y + m.vy + 1) % 1;
        ctx.beginPath();
        ctx.arc(m.x * dw, m.y * dh, m.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(223, 190, 123, ${m.a})`;
        ctx.fill();
      });
      requestAnimationFrame(drawDust);
    })();
  }

  /* ==================== 2. REAL THREE.JS WEBGL 3D E-MAX VENEER ATELIER ==================== */
  const SHADES = {
    BL1: {
      name: 'Оттенок BL1 · Hollywood Bleach',
      short: 'BL1 · Hollywood Bleach',
      hex: 0xFFFFFF,
      emissive: 0x242A36,
      trans: '38% High-Value',
      desc: 'Максимально яркий студийный жемчужно-белый оттенок для эффектной улыбки на фото и видео с деликатной кромкой.'
    },
    BL2: {
      name: 'Оттенок BL2 · Natural Pearl',
      short: 'BL2 · Natural Pearl',
      hex: 0xFAF6EC,
      emissive: 0x1E1A14,
      trans: '42% E-Max',
      desc: 'Самый востребованный оттенок в Veneer Clinic: чистая жемчужная яркость с полупрозрачным режущим краем, которая выглядит дорого и естественно при любом освещении.'
    },
    BL3: {
      name: 'Оттенок BL3 · Champagne Ivory',
      short: 'BL3 · Champagne Ivory',
      hex: 0xF3EADB,
      emissive: 0x1D1810,
      trans: '46% Opalescent',
      desc: 'Благородный тёплый европейский оттенок слоновой кости — безупречно гармонирует с тёплым тоном кожи и не выдаёт вмешательства.'
    },
    A1: {
      name: 'Оттенок A1 · Organic Enamel',
      short: 'A1 · Organic Enamel',
      hex: 0xEADEC6,
      emissive: 0x1B150E,
      trans: '50% Organic',
      desc: 'Абсолютно природный оттенок живой здоровой эмали — выбор пациентов, для которых приоритет №1 — полная невидимость реставрации.'
    }
  };

  const SHAPES = {
    natural: {
      label: 'Natural',
      // [central, lateral, canine, premolar] height, width & vertical smile-arc offsets
      h: [1.05, 0.94, 1.01, 0.90],
      w: [1.02, 0.95, 0.98, 0.95],
      y: [0.00, 0.06, 0.02, 0.08]
    },
    hollywood: {
      label: 'Hollywood',
      h: [1.03, 1.01, 0.98, 0.95],
      w: [1.04, 1.02, 1.00, 0.98],
      y: [0.00, 0.01, 0.03, 0.04]
    },
    soft: {
      label: 'Soft Oval',
      h: [1.00, 0.91, 0.95, 0.88],
      w: [0.97, 0.94, 0.94, 0.93],
      y: [0.00, 0.07, 0.04, 0.09]
    },
    executive: {
      label: 'Executive',
      h: [1.07, 0.97, 1.05, 0.93],
      w: [1.05, 0.98, 1.03, 0.97],
      y: [0.00, 0.04, -0.01, 0.06]
    }
  };

  let curShade = 'BL2';
  let curShape = 'natural';
  let curLight = 'day';
  let explodeTarget = 0.45;
  let explodeCur = 0.45;
  let showBefore = false;

  const stageEl = document.getElementById('veneer3dStage');
  const canvasEl = document.getElementById('veneer3dCanvas');
  const explodeRange = document.getElementById('vcExplodeRange');
  const explodePctEl = document.getElementById('vcExplodePct');
  const toggleBaBtn = document.getElementById('vcToggleBeforeAfter');
  const seatBtn = document.getElementById('vcSeatBtn');
  const resetBtn = document.getElementById('vcReset3dBtn');

  // Sculptural 3/4 default studio camera so 0.2mm shell separation + 24K gold bonding layer shine immediately!
  let targetYaw = 0.48, curYaw = 0.48;
  let targetPitch = 0.14, curPitch = 0.14;
  let targetZoom = 5.45, curZoom = 5.45;
  let dragging = false, lastX = 0, lastY = 0;

  let veneerSlots = [];
  let keyLight = null, rimGoldLight = null, fillPearlLight = null;
  let threeReady = false;

  function createJewelryEnv(renderer) {
    if (!THREE.PMREMGenerator) return null;
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color(0x141210);
    const panels = [
      { pos: [0, 8, 4], rot: [Math.PI / 2, 0, 0], size: [14, 10], color: 0xFFFDF8 },
      { pos: [-8, 2, 4], rot: [0, Math.PI / 2, 0], size: [11, 7], color: 0xF3D79B },
      { pos: [8, 3, 3], rot: [0, -Math.PI / 2, 0], size: [11, 7], color: 0xFFFFFF },
      { pos: [0, -7, 4], rot: [-Math.PI / 2, 0, 0], size: [12, 8], color: 0x3D2E1D },
      { pos: [0, 2, -8], rot: [0, 0, 0], size: [12, 7], color: 0xE5C890 }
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

  function toothDims(kind) {
    if (kind === 0) return { w: 0.43, h: 0.86, d: 0.25 }; // Central incisor
    if (kind === 1) return { w: 0.34, h: 0.76, d: 0.23 }; // Lateral incisor
    if (kind === 2) return { w: 0.37, h: 0.82, d: 0.27 }; // Canine
    return { w: 0.35, h: 0.74, d: 0.30 };                 // 1st Premolar
  }

  function sculptAnteriorCrown(geo, w, h, d, kind, shrink) {
    // Organic smooth superellipsoid dental crown from high-segment sphere — ZERO blocky box corners!
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      let x = pos.getX(i); // unit sphere -1..1
      let y = pos.getY(i);
      let z = pos.getZ(i);

      // Softly squared anatomical crown contour (squircle cross-section, softer at cervical neck)
      const signX = x < 0 ? -1 : 1;
      const signY = y < 0 ? -1 : 1;
      const signZ = z < 0 ? -1 : 1;
      let sx = signX * Math.pow(Math.abs(x), 0.72);
      let sy = signY * Math.pow(Math.abs(y), 0.76);
      let sz = signZ * Math.pow(Math.abs(z), 0.78);

      // Taper smoothly toward the cervical gumline (y > 0) for natural gingival emergence!
      const cervical = sy > 0.15 ? 1 - Math.pow((sy - 0.15) / 0.85, 1.8) * 0.26 : 1.0;
      sx *= cervical;

      // Subtle anatomical incisal taper (thinner cutting edge at bottom y < -0.3)
      const incisalThin = sy < -0.25 ? 1 - ((-sy - 0.25) / 0.75) * 0.48 : 1.0;
      sz *= incisalThin;

      // Gentle convex labial enamel curve + subtle anatomical micro-lobes
      const labialCurve = sz > 0 ? (1 - sx * sx * 0.30) * 0.045 : 0;
      const lobe = sz > 0 ? Math.cos(sx * Math.PI * 1.45) * 0.008 * (1 - sy * sy) : 0;

      // Subtle canine cusp (delicate, never exaggerated!)
      let cusp = 0;
      if (kind === 2 && sy < -0.45) cusp = -(1 - Math.abs(sx)) * 0.045 * ((-sy - 0.45) / 0.55);

      const rx = sx * (w * 0.5) * shrink;
      const ry = sy * (h * 0.5) * shrink + cusp * shrink;
      const rz = (sz * (d * 0.5) + labialCurve + lobe) * shrink;
      pos.setXYZ(i, rx, ry, rz);
    }
    geo.computeVertexNormals();
    return geo;
  }

  function createAnatomicalToothCore(kind) {
    // Strictly recessed minimal-prep tooth core (shrink = 0.89 so ZERO poke-through at 0% seated fit!)
    const { w, h, d } = toothDims(kind);
    const geo = new THREE.SphereGeometry(1, 28, 28);
    sculptAnteriorCrown(geo, w, h, d, kind, 0.89);
    geo.translate(0, 0, -0.022);
    return geo;
  }

  function createVeneerShellGeometry(kind) {
    // True ultra-thin 0.2mm curved labial porcelain wafer shell (phi 0..PI faces +Z cleanly!)
    const { w, h, d } = toothDims(kind);
    const outerGeo = new THREE.SphereGeometry(1, 32, 32, 0, Math.PI, 0, Math.PI);
    sculptAnteriorCrown(outerGeo, w * 1.04, h * 1.03, d * 1.06, kind, 1.0);
    // Compress Z slightly into a sleek thin curved ceramic veneer cup wrapping cleanly over the labial face
    const pos = outerGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const z = pos.getZ(i);
      pos.setZ(i, z * 0.72 + 0.042);
    }
    outerGeo.computeVertexNormals();
    return outerGeo;
  }

  function createGoldBondGeometry(kind) {
    // 24K Champagne-Gold optical bonding wafer nested cleanly between core & veneer shell!
    const { w, h, d } = toothDims(kind);
    const geo = new THREE.SphereGeometry(1, 24, 24, 0, Math.PI, 0, Math.PI);
    sculptAnteriorCrown(geo, w * 0.98, h * 0.97, d * 0.98, kind, 1.0);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const z = pos.getZ(i);
      pos.setZ(i, z * 0.65 + 0.022);
    }
    geo.computeVertexNormals();
    return geo;
  }

  function initVeneer3D() {
    if (!window.THREE || !canvasEl || !stageEl) return;

    const renderer = new THREE.WebGLRenderer({ canvas: canvasEl, antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;

    const scene = new THREE.Scene();
    const envTex = createJewelryEnv(renderer);
    if (envTex) scene.environment = envTex;

    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 50);

    // Jewelry Studio 3-Point Light Rig
    scene.add(new THREE.AmbientLight(0xF6EFE4, 0.62));
    keyLight = new THREE.DirectionalLight(0xFFFDF8, 1.5);
    keyLight.position.set(4, 6, 7);
    scene.add(keyLight);

    rimGoldLight = new THREE.DirectionalLight(0xDFBE7B, 1.15);
    rimGoldLight.position.set(-6, 3, -3);
    scene.add(rimGoldLight);

    fillPearlLight = new THREE.PointLight(0xFFF6EA, 0.85, 20);
    fillPearlLight.position.set(0, -3.5, 6);
    scene.add(fillPearlLight);

    const root = new THREE.Group();
    root.position.y = 0.06;
    scene.add(root);

    // Luxury Champagne Gold Pedestal Halo beneath the smile arch
    const goldHalo = new THREE.Mesh(
      new THREE.RingGeometry(1.98, 2.02, 80),
      new THREE.MeshBasicMaterial({ color: 0xC6A15B, transparent: true, opacity: 0.42, side: THREE.DoubleSide, depthWrite: false })
    );
    goldHalo.rotation.x = -Math.PI / 2;
    goldHalo.position.y = -0.96;
    root.add(goldHalo);

    const innerHalo = new THREE.Mesh(
      new THREE.RingGeometry(1.42, 1.44, 64),
      new THREE.MeshBasicMaterial({ color: 0xF6F2EA, transparent: true, opacity: 0.18, side: THREE.DoubleSide, depthWrite: false })
    );
    innerHalo.rotation.x = -Math.PI / 2;
    innerHalo.position.y = -0.96;
    root.add(innerHalo);

    // Natural Soft Rose-Coral Alveolar Gingiva with Scalloped Papillae Arches
    const gumMat = new THREE.MeshPhysicalMaterial({
      color: 0xC56E7C, roughness: 0.36, metalness: 0.02, clearcoat: 0.42,
      emissive: 0x320E18, emissiveIntensity: 0.22
    });
    const gumPts = [];
    for (let i = -8; i <= 8; i++) {
      const a = (i / 8) * Math.PI * 0.44;
      gumPts.push(new THREE.Vector3(Math.sin(a) * 1.66, 0.56, Math.cos(a) * 1.40 - 0.86));
    }
    const gumCurve = new THREE.CatmullRomCurve3(gumPts);
    const gumGeo = new THREE.TubeGeometry(gumCurve, 72, 0.28, 24, false);
    gumGeo.scale(1.0, 0.88, 0.92);
    const gumMesh = new THREE.Mesh(gumGeo, gumMat);
    root.add(gumMesh);

    // 8 Upper Anterior Smile-Zone Teeth (14, 13, 12, 11, 21, 22, 23, 24)
    const archSpec = [
      { angle: -0.78, kind: 3, stagger: 3 },
      { angle: -0.56, kind: 2, stagger: 2 },
      { angle: -0.34, kind: 1, stagger: 1 },
      { angle: -0.118, kind: 0, stagger: 0 },
      { angle: 0.118, kind: 0, stagger: 0 },
      { angle: 0.34, kind: 1, stagger: 1 },
      { angle: 0.56, kind: 2, stagger: 2 },
      { angle: 0.78, kind: 3, stagger: 3 }
    ];

    archSpec.forEach((s) => {
      const x = Math.sin(s.angle) * 1.68;
      const z = Math.cos(s.angle) * 1.44 - 0.86;
      const baseY = 0.05;

      const slotGroup = new THREE.Group();
      slotGroup.position.set(x, baseY, z);
      slotGroup.rotation.y = s.angle;

      // 1. Underlying Natural Prepared Tooth Core
      const coreMat = new THREE.MeshPhysicalMaterial({
        color: 0xDFCFAF, roughness: 0.32, metalness: 0.02, clearcoat: 0.45,
        emissive: 0x1A130B, emissiveIntensity: 0.16
      });
      const coreMesh = new THREE.Mesh(createAnatomicalToothCore(s.kind), coreMat);
      coreMesh.renderOrder = 1;
      slotGroup.add(coreMesh);

      // 2. Gleaming 24K Champagne Gold Optical Adhesive Wafer (shines clearly when exploded!)
      const bondMat = new THREE.MeshStandardMaterial({
        color: 0xE6C27A, metalness: 0.94, roughness: 0.16,
        emissive: 0xB4893C, emissiveIntensity: 0.42,
        transparent: true, opacity: 0.0, side: THREE.DoubleSide, depthWrite: false
      });
      const bondMesh = new THREE.Mesh(createGoldBondGeometry(s.kind), bondMat);
      bondMesh.renderOrder = 2;
      slotGroup.add(bondMesh);

      // 3. Ultra-Thin 0.2mm Curved E-Max Porcelain Veneer Shell (DoubleSide so inner concave polish gleams too!)
      const shellMat = new THREE.MeshPhysicalMaterial({
        color: SHADES[curShade].hex,
        roughness: 0.10,
        metalness: 0.03,
        clearcoat: 1.0,
        clearcoatRoughness: 0.07,
        emissive: SHADES[curShade].emissive,
        emissiveIntensity: 0.14,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 1.0
      });
      const shellMesh = new THREE.Mesh(createVeneerShellGeometry(s.kind), shellMat);
      shellMesh.renderOrder = 3;
      slotGroup.add(shellMesh);

      // Anatomical scalloped gingival collar wrapping smoothly over each tooth's cervical neck!
      const dims = toothDims(s.kind);
      const collar = new THREE.Mesh(
        new THREE.TorusGeometry(dims.w * 0.48, 0.088, 16, 28, Math.PI * 1.15),
        gumMat
      );
      collar.rotation.z = -Math.PI * 0.075;
      collar.position.set(0, dims.h * 0.42, 0.02);
      collar.scale.set(1.0, 0.95, 1.35);
      slotGroup.add(collar);

      root.add(slotGroup);
      veneerSlots.push({
        group: slotGroup,
        core: coreMesh,
        bond: bondMesh,
        shell: shellMesh,
        kind: s.kind,
        stagger: s.stagger,
        baseY,
        curScaleX: 1,
        curScaleY: 1,
        curY: baseY
      });
    });

    threeReady = true;

    function resize3D() {
      const w = stageEl.clientWidth;
      const h = stageEl.clientHeight;
      camera.aspect = w / Math.max(1, h);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    }
    resize3D();
    window.addEventListener('resize', resize3D);

    // Mouse & Touch 360° Drag Orbit
    stageEl.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button') || e.target.closest('input')) return;
      dragging = true;
      lastX = e.clientX; lastY = e.clientY;
      stageEl.setPointerCapture(e.pointerId);
    });
    stageEl.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX; lastY = e.clientY;
      targetYaw -= dx * 0.008;
      targetPitch = Math.max(-0.42, Math.min(0.62, targetPitch + dy * 0.006));
    });
    stageEl.addEventListener('pointerup', () => { dragging = false; });
    stageEl.addEventListener('pointercancel', () => { dragging = false; });

    let t = 0;
    (function loop3D() {
      t += 0.016;
      if (!dragging) targetYaw += Math.sin(t * 0.35) * 0.0008;

      curYaw += (targetYaw - curYaw) * 0.08;
      curPitch += (targetPitch - curPitch) * 0.08;
      curZoom += (targetZoom - curZoom) * 0.08;
      explodeCur += ((showBefore ? 1.15 : explodeTarget) - explodeCur) * 0.09;

      camera.position.x = Math.sin(curYaw) * Math.cos(curPitch) * curZoom;
      camera.position.y = Math.sin(curPitch) * curZoom + 0.08;
      camera.position.z = Math.cos(curYaw) * Math.cos(curPitch) * curZoom;
      camera.lookAt(0, 0.06, 0.24);

      const shapeCfg = SHAPES[curShape];
      const shadeCfg = SHADES[curShade];

      veneerSlots.forEach((slot) => {
        const tgtSX = shapeCfg.w[slot.kind];
        const tgtSY = shapeCfg.h[slot.kind];
        const tgtY = slot.baseY + shapeCfg.y[slot.kind];
        slot.curScaleX += (tgtSX - slot.curScaleX) * 0.1;
        slot.curScaleY += (tgtSY - slot.curScaleY) * 0.1;
        slot.curY += (tgtY - slot.curY) * 0.1;
        slot.group.scale.set(slot.curScaleX, slot.curScaleY, 1);
        slot.group.position.y = slot.curY;

        // Smooth radial veneer wafer separation with graceful central-outward wave
        const wave = 1 + (3 - slot.stagger) * 0.08;
        const dist = explodeCur * 0.78 * wave;
        slot.shell.position.z = dist;
        slot.bond.position.z = dist * 0.48;

        // Gleaming 24K Gold adhesive wafer clearly visible while layers are separated!
        const bondAlpha = showBefore ? 0 : Math.min(0.88, Math.max(0, (explodeCur - 0.06) * 1.9));
        slot.bond.material.opacity = bondAlpha;
        slot.bond.visible = bondAlpha > 0.02;

        // Before vs After enamel & porcelain material state
        const targetCoreHex = showBefore ? 0xC9AE79 : 0xDFCFAF;
        slot.core.material.color.lerp(new THREE.Color(targetCoreHex), 0.1);

        slot.shell.material.color.lerp(new THREE.Color(shadeCfg.hex), 0.12);
        const targetOpacity = showBefore ? 0.0 : (curLight === 'crystal' ? 0.62 : 1.0);
        slot.shell.material.opacity += (targetOpacity - slot.shell.material.opacity) * 0.12;
        slot.shell.material.depthWrite = targetOpacity > 0.95;
        slot.shell.visible = slot.shell.material.opacity > 0.02;
      });

      root.position.y = 0.06 + Math.sin(t * 0.95) * 0.03;
      renderer.render(scene, camera);
      requestAnimationFrame(loop3D);
    })();
  }

  function applyStudioLight(mode) {
    curLight = mode;
    document.querySelectorAll('.vc-lpill').forEach((b) => b.classList.toggle('is-active', b.dataset.light === mode));
    if (!threeReady) return;
    if (mode === 'day') {
      keyLight.color.setHex(0xFFFDF8); keyLight.intensity = 1.55;
      rimGoldLight.color.setHex(0xDFBE7B); rimGoldLight.intensity = 1.05;
      fillPearlLight.color.setHex(0xFFF6EA); fillPearlLight.intensity = 0.85;
    } else if (mode === 'evening') {
      keyLight.color.setHex(0xFFE4BC); keyLight.intensity = 1.25;
      rimGoldLight.color.setHex(0xE8B968); rimGoldLight.intensity = 1.55;
      fillPearlLight.color.setHex(0xC6A15B); fillPearlLight.intensity = 0.75;
    } else {
      keyLight.color.setHex(0xF0F7FF); keyLight.intensity = 1.65;
      rimGoldLight.color.setHex(0xE0F2FE); rimGoldLight.intensity = 1.15;
      fillPearlLight.color.setHex(0xFFFFFF); fillPearlLight.intensity = 0.95;
    }
  }

  function updatePassportUI() {
    const sh = SHADES[curShade];
    const sp = SHAPES[curShape];
    const titleEl = document.getElementById('vcPassTitle');
    const shapeEl = document.getElementById('vcPassShape');
    const descEl = document.getElementById('vcPassDesc');
    const transEl = document.getElementById('vcPassTrans');
    const baTag = document.getElementById('vcBaAfterTag');
    if (titleEl) titleEl.textContent = sh.name;
    if (shapeEl) shapeEl.textContent = `Форма: ${sp.label}`;
    if (descEl) descEl.textContent = sh.desc;
    if (transEl) transEl.textContent = sh.trans;
    if (baTag) baTag.textContent = `ПОСЛЕ · Виниры E-Max ${curShade}`;
    updateQuoteCard();
  }

  function setExplodeUI(val) {
    const pct = Math.max(0, Math.min(100, Number(val)));
    explodeTarget = pct / 100;
    if (explodeRange) explodeRange.value = String(pct);
    if (explodePctEl) {
      explodePctEl.textContent = pct <= 5
        ? '0% · Полная посадка на эмаль'
        : `${pct}% · Показ слоёв 0.2 мм`;
    }
    if (showBefore && pct < 95) {
      showBefore = false;
      if (toggleBaBtn) {
        toggleBaBtn.classList.remove('is-active');
        toggleBaBtn.textContent = 'Показать «ДО» (эмаль A3.5)';
      }
    }
  }

  document.querySelectorAll('.vc-shade-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      curShade = btn.dataset.shade || 'BL2';
      document.querySelectorAll('.vc-shade-btn').forEach((b) => {
        const act = b.dataset.shade === curShade;
        b.classList.toggle('is-active', act);
        b.setAttribute('aria-checked', String(act));
      });
      updatePassportUI();
    });
  });

  document.querySelectorAll('.vc-shape-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      curShape = btn.dataset.shape || 'natural';
      document.querySelectorAll('.vc-shape-btn').forEach((b) => b.classList.toggle('is-active', b.dataset.shape === curShape));
      updatePassportUI();
    });
  });

  document.querySelectorAll('.vc-lpill').forEach((btn) => {
    btn.addEventListener('click', () => applyStudioLight(btn.dataset.light || 'day'));
  });

  if (explodeRange) {
    explodeRange.addEventListener('input', (e) => setExplodeUI(e.target.value));
  }
  if (seatBtn) {
    seatBtn.addEventListener('click', () => {
      const next = explodeTarget > 0.15 ? 0 : 58;
      setExplodeUI(next);
      seatBtn.textContent = next === 0 ? 'Разобрать 0.2 мм' : 'Посадить виниры';
    });
  }
  if (toggleBaBtn) {
    toggleBaBtn.addEventListener('click', () => {
      showBefore = !showBefore;
      toggleBaBtn.classList.toggle('is-active', showBefore);
      toggleBaBtn.textContent = showBefore ? 'Вернуть «ПОСЛЕ» (Виниры)' : 'Показать «ДО» (эмаль A3.5)';
      if (explodePctEl && showBefore) explodePctEl.textContent = 'Режим «ДО» · Исходная эмаль A3.5';
      else setExplodeUI(explodeRange ? explodeRange.value : 0);
    });
  }
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      targetYaw = 0.48; targetPitch = 0.14; targetZoom = 5.45;
      showBefore = false;
      if (toggleBaBtn) {
        toggleBaBtn.classList.remove('is-active');
        toggleBaBtn.textContent = 'Показать «ДО» (эмаль A3.5)';
      }
      setExplodeUI(45);
      if (seatBtn) seatBtn.textContent = 'Посадить виниры';
    });
  }

  /* ==================== 3. DRAGGABLE BEFORE / AFTER CURTAIN ==================== */
  const baStage = document.getElementById('vcBaStage');
  const baWrap = document.getElementById('vcBaBeforeWrap');
  const baDivider = document.getElementById('vcBaDivider');
  let baDragging = false;

  function setBaPos(pct) {
    const p = Math.max(4, Math.min(96, pct));
    if (baWrap) baWrap.style.clipPath = `inset(0 ${100 - p}% 0 0)`;
    if (baDivider) baDivider.style.left = `${p}%`;
  }

  if (baStage) {
    setBaPos(50);
    const moveBa = (clientX) => {
      const r = baStage.getBoundingClientRect();
      setBaPos(((clientX - r.left) / Math.max(1, r.width)) * 100);
    };
    baStage.addEventListener('pointerdown', (e) => {
      baDragging = true;
      baStage.setPointerCapture(e.pointerId);
      moveBa(e.clientX);
    });
    baStage.addEventListener('pointermove', (e) => { if (baDragging) moveBa(e.clientX); });
    baStage.addEventListener('pointerup', () => { baDragging = false; });
    baStage.addEventListener('pointercancel', () => { baDragging = false; });
  }

  document.querySelectorAll('.vc-mini-pill[data-ba]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.vc-mini-pill[data-ba]').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      setBaPos(Number(btn.dataset.ba || 50));
    });
  });

  /* ==================== 4. INTERACTIVE SMILE ZONE ARCHITECT ==================== */
  const UPPER_IDS = ['15', '14', '13', '12', '11', '21', '22', '23', '24', '25'];
  const LOWER_IDS = ['45', '44', '43', '42', '41', '31', '32', '33', '34', '35'];
  const selectedTeeth = new Set(['14', '13', '12', '11', '21', '22', '23', '24']); // Default 8-veneer smile arc
  const selectedAddons = new Set();

  const upperArchEl = document.getElementById('vcUpperArch');
  const lowerArchEl = document.getElementById('vcLowerArch');
  const archCountEl = document.getElementById('vcArchCount');
  const quoteTeethEl = document.getElementById('vcQuoteTeeth');
  const quoteShadeEl = document.getElementById('vcQuoteShade');
  const quoteTimeEl = document.getElementById('vcQuoteTime');
  const quoteAddonsEl = document.getElementById('vcQuoteAddons');
  const quoteTgEl = document.getElementById('vcQuoteTg');
  const quoteWaEl = document.getElementById('vcQuoteWa');
  const quoteResetBtn = document.getElementById('vcQuoteReset');

  function pluralVeneer(n) {
    if (n === 0) return 'Не выбраны';
    const mod10 = n % 10, mod100 = n % 100;
    if (mod10 === 1 && mod100 !== 11) return `${n} керамический винир`;
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `${n} керамических винира`;
    return `${n} керамических виниров`;
  }

  function renderArch() {
    const buildRow = (ids) => ids.map((id) => `
      <button type="button" class="vc-tooth-btn ${selectedTeeth.has(id) ? 'is-active' : ''}" data-tooth="${id}" aria-pressed="${selectedTeeth.has(id)}">
        <span>${id}</span>
        <i></i>
      </button>
    `).join('');
    if (upperArchEl) upperArchEl.innerHTML = buildRow(UPPER_IDS);
    if (lowerArchEl) lowerArchEl.innerHTML = buildRow(LOWER_IDS);
    if (archCountEl) archCountEl.textContent = selectedTeeth.size ? `Выбрано: ${pluralVeneer(selectedTeeth.size)}` : 'Выберите зубы на схеме';
  }

  function updateQuoteCard() {
    const cnt = selectedTeeth.size;
    const sh = SHADES[curShade];
    const sp = SHAPES[curShape];
    const addonsArr = Array.from(selectedAddons);

    if (quoteTeethEl) quoteTeethEl.textContent = pluralVeneer(cnt);
    if (quoteShadeEl) quoteShadeEl.textContent = `${sh.short} (${sp.label})`;
    if (quoteTimeEl) {
      if (cnt === 0) quoteTimeEl.textContent = 'Уточняется на осмотре';
      else if (cnt <= 10) quoteTimeEl.textContent = '3 визита · 10–14 дней';
      else quoteTimeEl.textContent = '3–4 визита · 14–18 дней';
    }
    if (quoteAddonsEl) quoteAddonsEl.textContent = addonsArr.length ? addonsArr.join(', ') : 'Не выбраны';

    const parts = [];
    if (cnt > 0) parts.push(`${pluralVeneer(cnt)}, оттенок ${curShade} (${sp.label})`);
    if (addonsArr.length) parts.push(`дополнительно: ${addonsArr.join(', ')}`);
    const summary = parts.length ? parts.join('; ') : 'эстетическая консультация';
    const msg = `Здравствуйте! Собрал(а) план улыбки на сайте Veneer Clinic (Ленинский пр-т, 81/2): ${summary}. Подскажите ориентир стоимости и ближайшие окна для консультации.`;

    if (quoteTgEl) quoteTgEl.href = `https://t.me/${TG_HANDLE}?text=${encodeURIComponent(msg)}`;
    if (quoteWaEl) quoteWaEl.href = `${WA_DIRECT}?text=${encodeURIComponent(msg)}`;
  }

  function applyPreset(n) {
    selectedTeeth.clear();
    if (n === 6) ['13', '12', '11', '21', '22', '23'].forEach((id) => selectedTeeth.add(id));
    else if (n === 8) ['14', '13', '12', '11', '21', '22', '23', '24'].forEach((id) => selectedTeeth.add(id));
    else if (n === 10) UPPER_IDS.forEach((id) => selectedTeeth.add(id));
    else if (n === 20) [...UPPER_IDS, ...LOWER_IDS].forEach((id) => selectedTeeth.add(id));
    document.querySelectorAll('.vc-preset-btn').forEach((b) => b.classList.toggle('is-active', Number(b.dataset.preset) === n));
    renderArch();
    updateQuoteCard();
  }

  document.querySelectorAll('.vc-preset-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const n = Number(btn.dataset.preset || 8);
      applyPreset(n);
      showToast(`Сценарий: ${pluralVeneer(n)}`);
    });
  });

  [upperArchEl, lowerArchEl].forEach((row) => {
    if (!row) return;
    row.addEventListener('click', (e) => {
      const btn = e.target.closest('.vc-tooth-btn');
      if (!btn) return;
      const id = btn.dataset.tooth;
      if (selectedTeeth.has(id)) selectedTeeth.delete(id);
      else selectedTeeth.add(id);
      document.querySelectorAll('.vc-preset-btn').forEach((b) => b.classList.remove('is-active'));
      renderArch();
      updateQuoteCard();
    });
  });

  document.querySelectorAll('.vc-addon-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const label = btn.dataset.addon;
      if (!label) return;
      if (selectedAddons.has(label)) {
        selectedAddons.delete(label);
        btn.classList.remove('is-active');
      } else {
        selectedAddons.add(label);
        btn.classList.add('is-active');
        showToast(`Добавлено: ${label}`);
      }
      updateQuoteCard();
    });
  });

  if (quoteResetBtn) {
    quoteResetBtn.addEventListener('click', () => {
      selectedTeeth.clear();
      selectedAddons.clear();
      document.querySelectorAll('.vc-preset-btn, .vc-addon-btn').forEach((b) => b.classList.remove('is-active'));
      renderArch();
      updateQuoteCard();
      showToast('Выбор очищен');
    });
  }

  renderArch();
  initVeneer3D();
  updatePassportUI();

  /* ==================== 5. CONCIERGE DRAWER & LIGHTBOX ==================== */
  const drawer = document.getElementById('vcDrawer');
  const backdrop = document.getElementById('vcBackdrop');
  const openTop = document.getElementById('openBookTop');
  const bookShadeBtn = document.getElementById('vcBookShadeBtn');
  const closeBtn = document.getElementById('vcDrawerClose');
  const form = document.getElementById('vcForm');
  const vfName = document.getElementById('vfName');
  const vfTopic = document.getElementById('vfTopic');
  const vfNote = document.getElementById('vfNote');
  const vfWaBtn = document.getElementById('vfWaBtn');

  function openDrawer(preset) {
    if (preset && vfTopic) {
      if (!Array.from(vfTopic.options).some((o) => o.value === preset)) {
        const opt = document.createElement('option');
        opt.value = preset; opt.textContent = preset; vfTopic.prepend(opt);
      }
      vfTopic.value = preset;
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
  if (bookShadeBtn) {
    bookShadeBtn.addEventListener('click', () => {
      openDrawer(`Виниры IPS e.max — примерка оттенка ${curShade} (${SHAPES[curShape].label})`);
    });
  }
  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
  if (backdrop) backdrop.addEventListener('click', closeDrawer);
  document.querySelectorAll('[data-book-preset]').forEach((b) => b.addEventListener('click', () => openDrawer(b.getAttribute('data-book-preset'))));

  function buildFormMsg() {
    const name = (vfName && vfName.value.trim()) || 'Пациент с сайта';
    const topic = (vfTopic && vfTopic.value) || 'Консультация по винирам';
    const note = (vfNote && vfNote.value.trim()) || '';
    return `Здравствуйте! Меня зовут ${name}. Хочу записаться в Veneer Clinic (Ленинский пр-т, 81/2): ${topic}.${note ? ' Комментарий: ' + note : ''}`;
  }

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      window.open(`https://t.me/${TG_HANDLE}?text=${encodeURIComponent(buildFormMsg())}`, '_blank', 'noopener');
      showToast('Открываем Telegram @veneerclinic...');
      closeDrawer();
    });
  }
  if (vfWaBtn) {
    vfWaBtn.addEventListener('click', () => {
      window.open(WA_LINK, '_blank', 'noopener');
      showToast('Открываем WhatsApp Business Veneer Clinic...');
      closeDrawer();
    });
  }

  /* Lightbox */
  const lb = document.getElementById('vcLightbox');
  const lbImg = document.getElementById('vcLbImg');
  const lbCap = document.getElementById('vcLbCap');
  const lbClose = document.getElementById('vcLbClose');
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
    window.gsap.utils.toArray('.vc-gshot, .vc-step, .vc-team-card, .vc-rev-card, .vc-craft-card').forEach((el, i) => {
      window.gsap.from(el, {
        y: 24, opacity: 0, duration: 0.72, delay: (i % 3) * 0.05, ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: el, start: 'top 92%', once: true }
      });
    });
  }
})();
