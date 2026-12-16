/* ==========================================================================
   VENEER CLINIC MOSCOW v3 — 28-TOOTH TEXTURED 3D JAW, 0.2MM VENEERS & KINETIC FX
   ========================================================================== */
(() => {
  'use strict';

  const TG_HANDLE = 'veneerclinic';
  const WA_LINK = 'https://wa.me/message/PUURYT4YQIXLG1';
  const WA_DIRECT = 'https://wa.me/79259257782';

  /* ==================== 1. INTRO, KINETIC WIPE, CURSOR & SCROLL RAIL ==================== */
  const intro = document.getElementById('vcIntro');
  if (intro) {
    setTimeout(() => intro.classList.add('is-leaving'), 520);
    setTimeout(() => intro.classList.add('is-done'), 1200);
  }

  const header = document.getElementById('vcHeader');
  const fab = document.getElementById('vcFab');
  const veneer3dSec = document.getElementById('veneer-3d');
  const builderSec = document.getElementById('smile-builder');
  const locSec = document.getElementById('location');
  const toastEl = document.getElementById('vcToast');
  const railNum = document.getElementById('vcRailNum');
  const railFill = document.getElementById('vcRailFill');
  const sections = Array.from(document.querySelectorAll('[data-section-idx]'));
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

    // Live vertical editorial scroll rail (01..07)
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const pct = Math.min(100, Math.max(6, (window.scrollY / maxScroll) * 100));
    if (railFill) railFill.style.height = `${pct}%`;

    const mid = window.innerHeight * 0.42;
    let activeIdx = '01';
    sections.forEach((sec) => {
      const r = sec.getBoundingClientRect();
      if (r.top <= mid) activeIdx = sec.dataset.sectionIdx || activeIdx;
    });
    if (railNum) railNum.textContent = activeIdx;
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Kinetic Velvet Curtain Wipe on Section Navigation */
  const wipeEl = document.getElementById('vcWipe');
  const wipeBand = wipeEl ? wipeEl.querySelector('.vc-wipe-band') : null;
  const wipeMark = document.getElementById('vcWipeMark');
  let wipeBusy = false;

  function navigateWithWipe(hash, label) {
    const target = document.querySelector(hash);
    if (!target) return;
    if (!window.gsap || !wipeEl || !wipeBand || wipeBusy) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    wipeBusy = true;
    if (wipeMark) wipeMark.textContent = label || 'VENEER CLINIC · MOSCOW';
    wipeEl.classList.add('is-running');

    const tl = window.gsap.timeline({
      onComplete: () => {
        wipeEl.classList.remove('is-running');
        wipeBusy = false;
      }
    });
    tl.fromTo(wipeBand, { yPercent: 105 }, { yPercent: 0, duration: 0.36, ease: 'power3.inOut' })
      .fromTo(wipeMark, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.22, ease: 'power2.out' }, '-=0.14')
      .add(() => {
        const top = target.getBoundingClientRect().top + window.scrollY - 68;
        window.scrollTo({ top: Math.max(0, top), behavior: 'instant' });
      })
      .to(wipeMark, { opacity: 0, y: -12, duration: 0.18, ease: 'power2.in' }, '+=0.08')
      .to(wipeBand, { yPercent: -105, duration: 0.42, ease: 'power3.inOut' }, '-=0.1');
  }

  document.querySelectorAll('.js-wipe-link').forEach((link) => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (!href || !href.startsWith('#')) return;
      e.preventDefault();
      navigateWithWipe(href, link.dataset.wipeLabel || 'VENEER CLINIC · MOSCOW');
    });
  });

  /* Luxury Custom Interactive Cursor Halo (Desktop Pointer Devices) */
  const cursorEl = document.getElementById('vcCursor');
  const cursorLabel = document.getElementById('vcCursorLabel');
  if (cursorEl && window.matchMedia('(pointer: fine)').matches) {
    let cx = -100, cy = -100, tx = -100, ty = -100;
    window.addEventListener('pointermove', (e) => {
      tx = e.clientX; ty = e.clientY;
      cursorEl.classList.add('is-active');
      const onControl = Boolean(e.target.closest('button, a, input, select, textarea'));
      const badgeEl = onControl ? null : e.target.closest('[data-cursor]');
      if (badgeEl) {
        cursorEl.classList.add('is-badge');
        if (cursorLabel) cursorLabel.textContent = badgeEl.getAttribute('data-cursor') || '';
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

  /* Hero 3-Scene Switcher + Subtle Golden Bokeh */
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

  const dustCanvas = document.getElementById('vcDustCanvas');
  if (dustCanvas) {
    const ctx = dustCanvas.getContext('2d');
    let dw = 0, dh = 0;
    const motes = Array.from({ length: 34 }, () => ({
      x: Math.random(), y: Math.random(),
      r: 1.0 + Math.random() * 2.1,
      vx: (Math.random() - 0.5) * 0.00024,
      vy: -0.00018 - Math.random() * 0.00028,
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
        ctx.fillStyle = `rgba(228, 195, 128, ${m.a})`;
        ctx.fill();
      });
      requestAnimationFrame(drawDust);
    })();
  }

  /* ==================== 2. REAL 28-TOOTH TEXTURED 3D JAW & 0.2MM VENEER ENGINE ==================== */
  const SHADES = {
    BL1: {
      name: 'Оттенок BL1 · Hollywood Bleach',
      short: 'BL1 · Hollywood Bleach',
      cervical: '#ECEEEB', body: '#FFFFFF', edge: '#E6F1FA',
      trans: '38% High-Value',
      desc: 'Максимально яркий студийный жемчужно-белый оттенок для эффектной улыбки на фото и видео с деликатной опалесцентной кромкой.'
    },
    BL2: {
      name: 'Оттенок BL2 · Natural Pearl',
      short: 'BL2 · Natural Pearl',
      cervical: '#E9DFCE', body: '#FBF8F0', edge: '#E4EEF5',
      trans: '42% E-Max',
      desc: 'Самый востребованный оттенок в Veneer Clinic: чистая жемчужная яркость с полупрозрачным опалесцирующим краем, которая выглядит дорого и естественно при любом освещении.'
    },
    BL3: {
      name: 'Оттенок BL3 · Champagne Ivory',
      short: 'BL3 · Champagne Ivory',
      cervical: '#DFD1B8', body: '#F4ECDD', edge: '#E6E4DC',
      trans: '46% Opalescent',
      desc: 'Благородный тёплый европейский оттенок слоновой кости — безупречно гармонирует с тёплым тоном кожи и не выдаёт вмешательства.'
    },
    A1: {
      name: 'Оттенок A1 · Organic Enamel',
      short: 'A1 · Organic Enamel',
      cervical: '#D2BF9C', body: '#EBE0C9', edge: '#DFDBC9',
      trans: '50% Organic',
      desc: 'Абсолютно природный оттенок живой здоровой эмали — выбор пациентов, для которых приоритет №1 — полная невидимость реставрации.'
    }
  };

  const SHAPES = {
    natural: { label: 'Natural', h: [1.05, 0.94, 1.02, 0.92], w: [1.02, 0.96, 0.98, 0.96] },
    hollywood: { label: 'Hollywood', h: [1.03, 1.01, 0.99, 0.96], w: [1.04, 1.02, 1.00, 0.99] },
    soft: { label: 'Soft Oval', h: [0.99, 0.91, 0.96, 0.90], w: [0.97, 0.94, 0.95, 0.94] },
    executive: { label: 'Executive', h: [1.07, 0.96, 1.06, 0.94], w: [1.05, 0.98, 1.03, 0.98] }
  };

  const CAM_PRESETS = {
    smile: { yaw: 0.44, pitch: 0.14, zoom: 6.9, open: 0.19 },
    front: { yaw: 0.02, pitch: 0.06, zoom: 6.6, open: 0.14 },
    profile: { yaw: 1.02, pitch: 0.12, zoom: 6.5, open: 0.24 },
    macro: { yaw: 0.22, pitch: 0.08, zoom: 4.9, open: 0.12 }
  };

  let curShade = 'BL2';
  let curShape = 'natural';
  let explodeTarget = 0.46;
  let explodeCur = 0.46;
  let jawOpenTarget = 0.19;
  let jawOpenCur = 0.19;
  let biteOpen = true;
  let showDsd = true;
  let showBefore = false;

  const stageEl = document.getElementById('veneer3dStage');
  const canvasEl = document.getElementById('veneer3dCanvas');
  const explodeRange = document.getElementById('vcExplodeRange');
  const explodePctEl = document.getElementById('vcExplodePct');
  const biteBtn = document.getElementById('vcBiteBtn');
  const dsdBtn = document.getElementById('vcDsdBtn');
  const toggleBaBtn = document.getElementById('vcToggleBeforeAfter');
  const seatBtn = document.getElementById('vcSeatBtn');

  let targetYaw = CAM_PRESETS.smile.yaw, curYaw = CAM_PRESETS.smile.yaw;
  let targetPitch = CAM_PRESETS.smile.pitch, curPitch = CAM_PRESETS.smile.pitch;
  let targetZoom = CAM_PRESETS.smile.zoom, curZoom = CAM_PRESETS.smile.zoom;
  let dragging = false, lastX = 0, lastY = 0;

  let veneerRecords = [];
  let naturalCoreMats = [];
  let shadeTextures = {};
  let naturalEnamelTex = null;
  let beforeEnamelTex = null;
  let dsdGroup = null;
  let lowerPivot = null;
  let threeReady = false;

  function createEnamelTexture(cervicalHex, bodyHex, edgeHex, isUpper) {
    // High-res procedural ceramic enamel texture: warm cervical neck -> luminous body -> opalescent translucent incisal halo!
    const c = document.createElement('canvas');
    c.width = 256; c.height = 256;
    const g = c.getContext('2d');
    const grad = g.createLinearGradient(0, isUpper ? 0 : 256, 0, isUpper ? 256 : 0);
    grad.addColorStop(0.0, cervicalHex);
    grad.addColorStop(0.24, bodyHex);
    grad.addColorStop(0.76, bodyHex);
    grad.addColorStop(0.92, edgeHex);
    grad.addColorStop(1.0, edgeHex);
    g.fillStyle = grad;
    g.fillRect(0, 0, 256, 256);

    // Subtle vertical anatomical enamel perikymata / light micro-fluting
    for (let x = 0; x < 256; x += 6) {
      const a = 0.025 + Math.sin(x * 0.25) * 0.015;
      g.fillStyle = `rgba(255, 255, 255, ${a})`;
      g.fillRect(x, 0, 2, 256);
    }
    // Delicate interproximal side shading so adjacent teeth separate realistically!
    const side = g.createLinearGradient(0, 0, 256, 0);
    side.addColorStop(0.0, 'rgba(30, 22, 14, 0.14)');
    side.addColorStop(0.14, 'rgba(30, 22, 14, 0.0)');
    side.addColorStop(0.86, 'rgba(30, 22, 14, 0.0)');
    side.addColorStop(1.0, 'rgba(30, 22, 14, 0.14)');
    g.fillStyle = side;
    g.fillRect(0, 0, 256, 256);

    const tex = new THREE.CanvasTexture(c);
    if (THREE.sRGBEncoding) tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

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

  function createAnatomicalTooth(type, isUpper) {
    // True anatomical chisel-edge incisors, pointed canines, bicuspid premolars & sculpted molars!
    const pts = [];
    if (type === 'central') {
      pts.push(new THREE.Vector2(0.0, -0.44));
      pts.push(new THREE.Vector2(0.11, -0.32));
      pts.push(new THREE.Vector2(0.16, -0.06));
      pts.push(new THREE.Vector2(0.175, 0.04));
      pts.push(new THREE.Vector2(0.225, 0.22));
      pts.push(new THREE.Vector2(0.23, 0.44));
      pts.push(new THREE.Vector2(0.195, 0.51));
      pts.push(new THREE.Vector2(0.0, 0.52));
    } else if (type === 'lateral') {
      pts.push(new THREE.Vector2(0.0, -0.42));
      pts.push(new THREE.Vector2(0.095, -0.28));
      pts.push(new THREE.Vector2(0.135, -0.05));
      pts.push(new THREE.Vector2(0.145, 0.04));
      pts.push(new THREE.Vector2(0.185, 0.20));
      pts.push(new THREE.Vector2(0.185, 0.40));
      pts.push(new THREE.Vector2(0.15, 0.465));
      pts.push(new THREE.Vector2(0.0, 0.475));
    } else if (type === 'canine') {
      pts.push(new THREE.Vector2(0.0, -0.48));
      pts.push(new THREE.Vector2(0.11, -0.32));
      pts.push(new THREE.Vector2(0.16, -0.05));
      pts.push(new THREE.Vector2(0.17, 0.04));
      pts.push(new THREE.Vector2(0.215, 0.20));
      pts.push(new THREE.Vector2(0.20, 0.39));
      pts.push(new THREE.Vector2(0.11, 0.50));
      pts.push(new THREE.Vector2(0.0, 0.535));
    } else if (type === 'premolar') {
      pts.push(new THREE.Vector2(0.0, -0.42));
      pts.push(new THREE.Vector2(0.12, -0.26));
      pts.push(new THREE.Vector2(0.175, -0.04));
      pts.push(new THREE.Vector2(0.18, 0.04));
      pts.push(new THREE.Vector2(0.23, 0.20));
      pts.push(new THREE.Vector2(0.235, 0.37));
      pts.push(new THREE.Vector2(0.18, 0.445));
      pts.push(new THREE.Vector2(0.0, 0.425));
    } else {
      // Broad molar with smooth sealed occlusal fossa (zero pole pinhole!)
      pts.push(new THREE.Vector2(0.0, -0.42));
      pts.push(new THREE.Vector2(0.18, -0.26));
      pts.push(new THREE.Vector2(0.24, -0.04));
      pts.push(new THREE.Vector2(0.245, 0.04));
      pts.push(new THREE.Vector2(0.305, 0.20));
      pts.push(new THREE.Vector2(0.31, 0.36));
      pts.push(new THREE.Vector2(0.24, 0.44));
      pts.push(new THREE.Vector2(0.11, 0.39));
      pts.push(new THREE.Vector2(0.0, 0.405));
    }

    const geo = new THREE.LatheGeometry(pts, 26);

    // Sculpt realistic flat-chisel labial/lingual anatomy for anterior teeth!
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      let x = pos.getX(i);
      let y = pos.getY(i);
      let z = pos.getZ(i);
      if (type === 'central' || type === 'lateral') {
        const incisal = Math.max(0, y / 0.52); // 0 at neck -> 1 at biting edge
        // Narrow labial-lingual thickness toward a crisp flat chisel edge!
        const zThin = 0.62 - incisal * 0.28;
        z *= zThin;
        // Slightly broader mesio-distal crown face
        x *= type === 'central' ? 1.12 : 1.04;
      } else if (type === 'canine') {
        z *= 0.80;
        x *= 0.96;
      } else if (type === 'premolar') {
        x *= 0.94; z *= 1.00;
      } else {
        x *= 1.04; z *= 0.98;
      }
      pos.setXYZ(i, x, y, z);
    }

    // Assign crisp front-facing vertical UV mapping so our ceramic enamel gradient renders seamlessly!
    geo.computeBoundingBox();
    const bb = geo.boundingBox;
    const uv = geo.attributes.uv;
    for (let i = 0; i < pos.count; i++) {
      const u = (pos.getX(i) - bb.min.x) / Math.max(0.001, bb.max.x - bb.min.x);
      const v = (pos.getY(i) - bb.min.y) / Math.max(0.001, bb.max.y - bb.min.y);
      uv.setXY(i, u, 1 - v);
    }

    if (isUpper) geo.rotateX(Math.PI);
    geo.computeVertexNormals();
    return geo;
  }

  function createChiselVeneerShell(type) {
    // True ultra-thin 0.2mm curved chisel-edge labial ceramic veneer wafer fitted 1:1 to every anterior & premolar crown!
    const w = type === 'central' ? 0.48 : type === 'lateral' ? 0.39 : type === 'canine' ? 0.41 : 0.44;
    const h = type === 'central' ? 0.53 : type === 'lateral' ? 0.48 : type === 'canine' ? 0.52 : 0.47;
    const baseZ = type === 'central' ? 0.148 : type === 'lateral' ? 0.132 : type === 'canine' ? 0.176 : 0.228;
    const geo = new THREE.PlaneGeometry(w, h, 20, 20);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      let x = pos.getX(i);
      let y = pos.getY(i);
      const nx = x / (w * 0.5); // -1..1
      const ny = y / (h * 0.5); // -1 (incisal bottom) .. +1 (cervical top)

      // Arched cervical neck + crisp softly-beveled chisel bottom edge
      const cervicalTaper = ny > 0.2 ? 1 - Math.pow((ny - 0.2) / 0.8, 2) * 0.22 : 1.0;
      const incisalCorner = ny < -0.78 ? 1 - Math.pow((-ny - 0.78) / 0.22, 2) * 0.08 : 1.0;
      x *= cervicalTaper * incisalCorner;

      // Convex labial shell curvature strictly clearing the labial crown face of incisors, canines & premolars!
      const wrapZ = baseZ - nx * nx * 0.072 - Math.max(0, ny - 0.15) * 0.032;
      const microLobe = Math.cos(nx * Math.PI * 1.4) * 0.004 * (1 - ny * ny);
      if (type === 'canine' && ny < -0.55) y -= (1 - Math.abs(nx)) * 0.042;
      pos.setXYZ(i, x, y - 0.26, wrapZ + microLobe);
    }
    geo.computeVertexNormals();
    return geo;
  }

  function buildGumArch(isUpper) {
    const curvePts = [];
    for (let i = -8; i <= 8; i++) {
      const a = (i / 8) * Math.PI * 0.48;
      const rx = isUpper ? 2.10 : 1.98;
      const rz = isUpper ? 2.28 : 2.15;
      curvePts.push(new THREE.Vector3(Math.sin(a) * rx, isUpper ? 0.34 : -0.34, Math.cos(a) * rz - 1.12));
    }
    const curve = new THREE.CatmullRomCurve3(curvePts);
    const geo = new THREE.TubeGeometry(curve, 72, 0.39, 24, false);
    geo.scale(1.0, 1.08, 0.96);
    geo.computeVertexNormals();
    return geo;
  }

  function buildDsdGrid() {
    // 3D Digital Smile Design (DSD 1.618 Golden Proportion) Laser Guides in Champagne Gold!
    const g = new THREE.Group();
    const goldLine = new THREE.LineBasicMaterial({ color: 0xE4C380, transparent: true, opacity: 0.58 });
    const faintLine = new THREE.LineBasicMaterial({ color: 0xC8A462, transparent: true, opacity: 0.28 });

    // Facial midline vertical axis (cleanly in front of exploded veneers so zero Z-intersection!)
    g.add(new THREE.Line(
      new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 1.35, 1.92), new THREE.Vector3(0, -1.25, 1.92)]),
      goldLine
    ));
    // Horizontal occlusal smile horizon
    g.add(new THREE.Line(
      new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-2.35, 0.04, 1.92), new THREE.Vector3(2.35, 0.04, 1.92)]),
      goldLine
    ));
    // Golden ratio vertical caliper ticks (1.618 : 1.0 : 0.618)
    [-0.50, 0.50, -0.90, 0.90, -1.32, 1.32].forEach((tx) => {
      g.add(new THREE.Line(
        new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(tx, 0.72, 1.90), new THREE.Vector3(tx, -0.18, 1.90)]),
        faintLine
      ));
    });
    return g;
  }

  function initThreeJaw() {
    if (!window.THREE || !canvasEl || !stageEl) return;

    const renderer = new THREE.WebGLRenderer({ canvas: canvasEl, antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;

    const scene = new THREE.Scene();
    const envTex = createJewelryEnv(renderer);
    if (envTex) scene.environment = envTex;

    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 60);

    // Studio Swiss Dental Lighting Rig
    scene.add(new THREE.AmbientLight(0xF6EFE4, 0.66));
    const keyLight = new THREE.DirectionalLight(0xFFFDF8, 1.48);
    keyLight.position.set(5, 7, 8);
    scene.add(keyLight);

    const rimGold = new THREE.DirectionalLight(0xE4C380, 1.05);
    rimGold.position.set(-7, 3, -4);
    scene.add(rimGold);

    const bounceFill = new THREE.PointLight(0xFFF4E6, 0.8, 22);
    bounceFill.position.set(2, -4, 6);
    scene.add(bounceFill);

    // Pre-generate procedural ceramic enamel CanvasTextures for all 4 VITA shades + natural/before A3.5
    Object.keys(SHADES).forEach((k) => {
      const s = SHADES[k];
      shadeTextures[k] = createEnamelTexture(s.cervical, s.body, s.edge, true);
    });
    naturalEnamelTex = createEnamelTexture('#D9C6A3', '#F0E6D2', '#E5E0D0', true);
    beforeEnamelTex = createEnamelTexture('#BD9F6A', '#D9C398', '#CFC09E', true);

    const jawRoot = new THREE.Group();
    scene.add(jawRoot);

    // Subtle Champagne Gold Studio Pedestal Rings
    const ringOuter = new THREE.Mesh(
      new THREE.RingGeometry(2.48, 2.52, 80),
      new THREE.MeshBasicMaterial({ color: 0xC8A462, transparent: true, opacity: 0.34, side: THREE.DoubleSide, depthWrite: false })
    );
    ringOuter.rotation.x = -Math.PI / 2;
    ringOuter.position.y = -1.78;
    jawRoot.add(ringOuter);

    const ringInner = new THREE.Mesh(
      new THREE.RingGeometry(1.75, 1.77, 64),
      new THREE.MeshBasicMaterial({ color: 0xF5F0E6, transparent: true, opacity: 0.15, side: THREE.DoubleSide, depthWrite: false })
    );
    ringInner.rotation.x = -Math.PI / 2;
    ringInner.position.y = -1.78;
    jawRoot.add(ringInner);

    // Upper Maxilla + Articulating Lower Mandible Pivot
    const upperGroup = new THREE.Group();
    upperGroup.position.y = 0.48;
    jawRoot.add(upperGroup);

    lowerPivot = new THREE.Group();
    lowerPivot.position.set(0, 0.42, -1.62);
    jawRoot.add(lowerPivot);

    const lowerGroup = new THREE.Group();
    lowerGroup.position.set(0, -0.92, 1.62);
    lowerPivot.add(lowerGroup);

    // Soft Sculpted Rose-Coral Gums (Upper + Lower)
    const gumMat = new THREE.MeshPhysicalMaterial({
      color: 0xC46B7A, roughness: 0.36, metalness: 0.02, clearcoat: 0.42,
      emissive: 0x2F0D16, emissiveIntensity: 0.22
    });
    upperGroup.add(new THREE.Mesh(buildGumArch(true), gumMat));
    lowerGroup.add(new THREE.Mesh(buildGumArch(false), gumMat));

    // Full 28-Tooth Anatomical Dental Arch (14 Upper + 14 Lower)
    const archOrder = [
      { idx: -7, type: 'molar' }, { idx: -6, type: 'molar' },
      { idx: -5, type: 'premolar' }, { idx: -4, type: 'premolar' },
      { idx: -3, type: 'canine' }, { idx: -2, type: 'lateral' }, { idx: -1, type: 'central' },
      { idx: 1, type: 'central' }, { idx: 2, type: 'lateral' }, { idx: 3, type: 'canine' },
      { idx: 4, type: 'premolar' }, { idx: 5, type: 'premolar' },
      { idx: 6, type: 'molar' }, { idx: 7, type: 'molar' }
    ];

    [true, false].forEach((isUpper) => {
      const parent = isUpper ? upperGroup : lowerGroup;
      archOrder.forEach((slot) => {
        const sign = slot.idx > 0 ? 1 : -1;
        const posN = Math.abs(slot.idx) - 0.5;
        const angle = sign * (posN / 7.2) * Math.PI * 0.47;
        const rx = isUpper ? 2.10 : 1.98;
        const rz = isUpper ? 2.28 : 2.15;
        const x = Math.sin(angle) * rx;
        const z = Math.cos(angle) * rz - 1.12;
        const y = isUpper ? 0.08 : -0.08;

        const isVeneerZone = isUpper && Math.abs(slot.idx) <= 5;
        const toothGroup = new THREE.Group();
        toothGroup.position.set(x, y, z);
        toothGroup.rotation.y = angle;

        // 1. Underlying Natural Tooth (full crown + tucked root)
        const baseTex = isUpper ? naturalEnamelTex : createEnamelTexture('#D9C6A3', '#F0E6D2', '#E5E0D0', false);
        const coreMat = new THREE.MeshPhysicalMaterial({
          map: baseTex,
          color: 0xFFFFFF,
          roughness: 0.22,
          metalness: 0.03,
          clearcoat: 0.72,
          emissive: 0x16110B,
          emissiveIntensity: 0.14
        });
        const coreMesh = new THREE.Mesh(createAnatomicalTooth(slot.type, isUpper), coreMat);
        // Slightly recess the labial core on veneer-zone teeth so at 0% seated fit ZERO poke-through ever happens!
        if (isVeneerZone) coreMesh.scale.set(0.92, 0.94, 0.82);
        toothGroup.add(coreMesh);
        naturalCoreMats.push({ mat: coreMat, isUpper, isVeneerZone });

        // 2. For the 10 Upper Smile-Zone Teeth: 24K Gold Adhesive Contour + 0.2mm Curved IPS e.max Veneer Shell!
        if (isVeneerZone) {
          const bondMat = new THREE.MeshStandardMaterial({
            color: 0xE4C380, metalness: 0.92, roughness: 0.18,
            emissive: 0x9D7938, emissiveIntensity: 0.35,
            transparent: true, opacity: 0.0, side: THREE.DoubleSide, depthWrite: false
          });
          const bondMesh = new THREE.Mesh(createChiselVeneerShell(slot.type), bondMat);
          bondMesh.scale.set(0.94, 0.94, 1.0);
          bondMesh.renderOrder = 2;
          toothGroup.add(bondMesh);

          const shellMat = new THREE.MeshPhysicalMaterial({
            map: shadeTextures[curShade],
            color: 0xFFFFFF,
            roughness: 0.10,
            metalness: 0.03,
            clearcoat: 1.0,
            clearcoatRoughness: 0.06,
            emissive: 0x1A1610,
            emissiveIntensity: 0.12,
            side: THREE.DoubleSide,
            transparent: true,
            opacity: 1.0
          });
          const shellMesh = new THREE.Mesh(createChiselVeneerShell(slot.type), shellMat);
          shellMesh.renderOrder = 3;
          toothGroup.add(shellMesh);

          const kindIdx = slot.type === 'central' ? 0 : slot.type === 'lateral' ? 1 : slot.type === 'canine' ? 2 : 3;
          veneerRecords.push({
            group: toothGroup,
            shell: shellMesh,
            bond: bondMesh,
            shellMat,
            bondMat,
            stagger: Math.abs(slot.idx) - 1, // 0..4 wave from central incisors outward!
            kindIdx,
            curSX: 1,
            curSY: 1
          });
        }

        parent.add(toothGroup);
      });
    });

    // 3D DSD Golden Proportion Symmetry Grid
    dsdGroup = buildDsdGrid();
    jawRoot.add(dsdGroup);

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
      targetPitch = Math.max(-0.45, Math.min(0.65, targetPitch + dy * 0.006));
    });
    stageEl.addEventListener('pointerup', () => { dragging = false; });
    stageEl.addEventListener('pointercancel', () => { dragging = false; });

    let t = 0;
    (function loop3D() {
      t += 0.016;
      if (!dragging) targetYaw += Math.sin(t * 0.35) * 0.00085;

      curYaw += (targetYaw - curYaw) * 0.08;
      curPitch += (targetPitch - curPitch) * 0.08;
      curZoom += (targetZoom - curZoom) * 0.08;
      jawOpenCur += (jawOpenTarget - jawOpenCur) * 0.08;
      explodeCur += ((showBefore ? 1.1 : explodeTarget) - explodeCur) * 0.09;

      camera.position.x = Math.sin(curYaw) * Math.cos(curPitch) * curZoom;
      camera.position.y = Math.sin(curPitch) * curZoom + 0.14;
      camera.position.z = Math.cos(curYaw) * Math.cos(curPitch) * curZoom;
      camera.lookAt(0, -0.02, 0.25);

      if (lowerPivot) lowerPivot.rotation.x = jawOpenCur;
      if (dsdGroup) dsdGroup.visible = showDsd;

      const sp = SHAPES[curShape];
      veneerRecords.forEach((rec) => {
        const tgtSX = sp.w[rec.kindIdx];
        const tgtSY = sp.h[rec.kindIdx];
        rec.curSX += (tgtSX - rec.curSX) * 0.1;
        rec.curSY += (tgtSY - rec.curSY) * 0.1;
        rec.group.scale.set(rec.curSX, rec.curSY, 1);

        // Choreographed 0.2mm porcelain wafer cascade separation
        const wave = 1 + (4 - rec.stagger) * 0.075;
        const dist = explodeCur * 0.62 * wave;
        rec.shell.position.z = dist;
        rec.bond.position.z = dist * 0.48;

        const bondAlpha = showBefore ? 0 : Math.min(0.84, Math.max(0, (explodeCur - 0.06) * 1.9));
        rec.bondMat.opacity = bondAlpha;
        rec.bond.visible = bondAlpha > 0.02;

        const targetOp = showBefore ? 0.0 : 1.0;
        rec.shellMat.opacity += (targetOp - rec.shellMat.opacity) * 0.14;
        rec.shellMat.depthWrite = rec.shellMat.opacity > 0.92;
        rec.shell.visible = rec.shellMat.opacity > 0.02;
      });

      jawRoot.position.y = Math.sin(t * 0.9) * 0.04;
      renderer.render(scene, camera);
      requestAnimationFrame(loop3D);
    })();
  }

  function applyShade(code) {
    curShade = code;
    document.querySelectorAll('.vc-shade-btn').forEach((b) => {
      const act = b.dataset.shade === code;
      b.classList.toggle('is-active', act);
      b.setAttribute('aria-checked', String(act));
    });
    if (threeReady && shadeTextures[code]) {
      veneerRecords.forEach((rec) => {
        rec.shellMat.map = shadeTextures[code];
        rec.shellMat.needsUpdate = true;
      });
    }
    updatePassportUI();
  }

  function applyBeforeAfter3D(isBefore) {
    showBefore = isBefore;
    if (toggleBaBtn) {
      toggleBaBtn.classList.toggle('is-active', isBefore);
      toggleBaBtn.textContent = isBefore ? 'Вернуть «ПОСЛЕ» (Виниры)' : 'Показать «ДО» (A3.5)';
    }
    if (threeReady) {
      naturalCoreMats.forEach((item) => {
        item.mat.map = isBefore ? beforeEnamelTex : (item.isUpper ? naturalEnamelTex : item.mat.map);
        item.mat.color.setHex(isBefore ? 0xE6D3AA : 0xFFFFFF);
        item.mat.needsUpdate = true;
      });
    }
    if (explodePctEl) {
      explodePctEl.textContent = isBefore
        ? 'Режим «ДО» · Исходная эмаль A3.5'
        : (explodeTarget <= 0.05 ? '0% · Полная посадка на эмаль' : `${Math.round(explodeTarget * 100)}% · Демонстрация слоёв`);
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
    if (showBefore && pct < 95) applyBeforeAfter3D(false);
    if (explodePctEl && !showBefore) {
      explodePctEl.textContent = pct <= 5 ? '0% · Полная посадка на эмаль' : `${pct}% · Демонстрация слоёв`;
    }
  }

  document.querySelectorAll('.vc-shade-btn').forEach((btn) => btn.addEventListener('click', () => applyShade(btn.dataset.shade || 'BL2')));
  document.querySelectorAll('.vc-shape-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      curShape = btn.dataset.shape || 'natural';
      document.querySelectorAll('.vc-shape-btn').forEach((b) => b.classList.toggle('is-active', b.dataset.shape === curShape));
      updatePassportUI();
    });
  });

  document.querySelectorAll('.vc-lpill[data-cam]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const k = btn.dataset.cam;
      const p = CAM_PRESETS[k];
      if (!p) return;
      document.querySelectorAll('.vc-lpill[data-cam]').forEach((b) => b.classList.toggle('is-active', b.dataset.cam === k));
      targetYaw = p.yaw; targetPitch = p.pitch; targetZoom = p.zoom;
      jawOpenTarget = p.open; biteOpen = p.open > 0.1;
      if (biteBtn) {
        biteBtn.classList.toggle('is-active', biteOpen);
        biteBtn.textContent = biteOpen ? 'Сомкнуть прикус' : 'Открыть прикус';
      }
    });
  });

  if (explodeRange) explodeRange.addEventListener('input', (e) => setExplodeUI(e.target.value));
  if (biteBtn) {
    biteBtn.addEventListener('click', () => {
      biteOpen = !biteOpen;
      jawOpenTarget = biteOpen ? 0.34 : 0.04;
      biteBtn.classList.toggle('is-active', biteOpen);
      biteBtn.textContent = biteOpen ? 'Сомкнуть прикус' : 'Открыть прикус';
    });
  }
  if (dsdBtn) {
    dsdBtn.addEventListener('click', () => {
      showDsd = !showDsd;
      dsdBtn.classList.toggle('is-active', showDsd);
    });
  }
  if (toggleBaBtn) toggleBaBtn.addEventListener('click', () => applyBeforeAfter3D(!showBefore));
  if (seatBtn) {
    seatBtn.addEventListener('click', () => {
      const next = explodeTarget > 0.15 ? 0 : 54;
      setExplodeUI(next);
      seatBtn.textContent = next === 0 ? 'Разобрать 0.2 мм' : 'Посадить на эмаль';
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
    baStage.addEventListener('pointerdown', (e) => { baDragging = true; baStage.setPointerCapture(e.pointerId); moveBa(e.clientX); });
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
  const selectedTeeth = new Set(['14', '13', '12', '11', '21', '22', '23', '24']);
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
        <span>${id}</span><i></i>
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
      if (selectedAddons.has(label)) { selectedAddons.delete(label); btn.classList.remove('is-active'); }
      else { selectedAddons.add(label); btn.classList.add('is-active'); showToast(`Добавлено: ${label}`); }
      updateQuoteCard();
    });
  });

  if (quoteResetBtn) {
    quoteResetBtn.addEventListener('click', () => {
      selectedTeeth.clear(); selectedAddons.clear();
      document.querySelectorAll('.vc-preset-btn, .vc-addon-btn').forEach((b) => b.classList.remove('is-active'));
      renderArch(); updateQuoteCard(); showToast('Выбор очищен');
    });
  }

  renderArch();
  initThreeJaw();
  updatePassportUI();

  /* ==================== 5. DRAWER, LIGHTBOX & GSAP CINEMA CHOREOGRAPHY ==================== */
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
  if (bookShadeBtn) bookShadeBtn.addEventListener('click', () => openDrawer(`Виниры IPS e.max — примерка оттенка ${curShade} (${SHAPES[curShape].label})`));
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

  /* Bespoke GSAP Scroll Choreography: Masked Hero Lines, Parallax Portrait, Clip-Path Cinema Unfold */
  if (window.gsap && window.ScrollTrigger) {
    const gsap = window.gsap;
    gsap.registerPlugin(window.ScrollTrigger);

    gsap.from('.vc-hero-title .vc-line > span', {
      yPercent: 110, duration: 0.95, stagger: 0.11, delay: 0.65, ease: 'power4.out', clearProps: 'transform'
    });

    gsap.to('#vcHeroMedia', {
      yPercent: 10, scale: 1.05, ease: 'none',
      scrollTrigger: { trigger: '.vc-hero', start: 'top top', end: 'bottom top', scrub: true }
    });

    // Architectural Clip-Path Unfold transitions on dark cinema sections!
    gsap.utils.toArray('.vc-unfold-cinema').forEach((sec) => {
      gsap.fromTo(sec,
        { clipPath: 'inset(4% 3% 0% 3% round 28px)' },
        {
          clipPath: 'inset(0% 0% 0% 0% round 0px)',
          ease: 'none',
          scrollTrigger: { trigger: sec, start: 'top 92%', end: 'top 38%', scrub: 0.6 }
        }
      );
    });

    gsap.utils.toArray('.js-reveal-title').forEach((el) => {
      gsap.from(el, {
        y: 34, opacity: 0, duration: 0.85, ease: 'power4.out', clearProps: 'transform,opacity',
        scrollTrigger: { trigger: el, start: 'top 90%', once: true }
      });
    });

    gsap.utils.toArray('.vc-gshot, .vc-step, .vc-team-card, .vc-rev-card, .vc-craft-card').forEach((el, i) => {
      gsap.from(el, {
        y: 28, opacity: 0, duration: 0.75, delay: (i % 3) * 0.06, ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: el, start: 'top 92%', once: true }
      });
    });
  }
})();
