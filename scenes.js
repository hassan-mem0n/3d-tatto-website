/* INK LEGACY — Three.js scenes (hero skull + 3D showcase). All models and textures are procedural. */
(function () {
  'use strict';
  const root = document.documentElement;
  if (!window.THREE) { root.classList.add('nogl'); window.INK3D = {}; return; }
  const T = THREE;
  const mob = matchMedia('(max-width: 800px)').matches || matchMedia('(pointer:coarse)').matches;
  const PR = Math.min(window.devicePixelRatio || 1, mob ? 1.5 : 2);
  const GOLD = '#D4AF37', RED = '#B00020';

  function rng(seed) { let s = seed % 2147483647; if (s <= 0) s += 2147483646; return () => (s = (s * 16807) % 2147483647) / 2147483647; }
  function cv(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; }
  function tex(c) { const t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; t.anisotropy = 4; return t; }

  /* ---------- tattoo artwork painted onto canvases ---------- */
  function mandala(x, cx, cy, r, n, ink, gold, red) {
    x.save(); x.translate(cx, cy); x.lineCap = 'round';
    for (let i = 0; i < n; i++) {
      x.save(); x.rotate((i / n) * Math.PI * 2);
      x.beginPath(); x.moveTo(0, -r * 0.25); x.quadraticCurveTo(r * 0.3, -r * 0.6, 0, -r); x.quadraticCurveTo(-r * 0.3, -r * 0.6, 0, -r * 0.25);
      x.fillStyle = red; x.globalAlpha = 0.9; x.fill(); x.globalAlpha = 1; x.strokeStyle = ink; x.lineWidth = r * 0.05; x.stroke();
      x.beginPath(); x.moveTo(0, -r * 0.36); x.lineTo(0, -r * 0.86); x.strokeStyle = gold; x.lineWidth = r * 0.025; x.stroke();
      x.restore();
    }
    [1.1, 1.2].forEach((k, j) => { x.beginPath(); x.arc(0, 0, r * k, 0, 7); x.strokeStyle = j ? gold : ink; x.lineWidth = r * (j ? 0.025 : 0.06); x.stroke(); });
    for (let i = 0; i < n * 2; i++) { const a = (i / (n * 2)) * Math.PI * 2; x.beginPath(); x.arc(Math.cos(a) * r * 1.32, Math.sin(a) * r * 1.32, r * 0.035, 0, 7); x.fillStyle = ink; x.fill(); }
    x.beginPath(); x.arc(0, 0, r * 0.22, 0, 7); x.fillStyle = ink; x.fill(); x.strokeStyle = gold; x.lineWidth = r * 0.03; x.stroke();
    x.restore();
  }
  function flower(x, cx, cy, r, ink, red, skin) {
    for (let k = 4; k >= 0; k--) {
      const n = 5 + k * 2, rr = r * (0.28 + k * 0.18);
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 + k * 0.6;
        x.beginPath(); x.ellipse(cx + Math.cos(a) * rr * 0.62, cy + Math.sin(a) * rr * 0.62, rr * 0.5, rr * 0.34, a, 0, 7);
        x.fillStyle = k % 2 ? red : ink; x.fill(); x.strokeStyle = skin; x.lineWidth = 2; x.stroke();
      }
    }
    x.beginPath(); x.arc(cx, cy, r * 0.12, 0, 7); x.fillStyle = GOLD; x.fill();
  }

  function skullTex() {
    const W = 1024, H = 512, [c, x] = cv(W, H), r = rng(7);
    const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#e6decc'); g.addColorStop(0.6, '#cfc5b0'); g.addColorStop(1, '#a89e88');
    x.fillStyle = g; x.fillRect(0, 0, W, H);
    for (let i = 0; i < 6000; i++) { x.fillStyle = `rgba(60,45,30,${r() * 0.08})`; x.fillRect(r() * W, r() * H, 1 + r() * 2, 1 + r() * 2); }
    const ink = '#0b0b0b';
    [W * 0.25, W * 0.75].forEach((cx) => {
      for (let i = -9; i <= 9; i++) {
        const bx = cx + i * 17, h = 70 + (9 - Math.abs(i)) * 7 + (i % 2) * 12;
        x.beginPath(); x.moveTo(bx - 6, H * 0.21); x.bezierCurveTo(bx - 14, H * 0.21 - h * 0.4, bx + 12, H * 0.21 - h * 0.7, bx + i * 2, H * 0.21 - h);
        x.bezierCurveTo(bx + 18, H * 0.21 - h * 0.6, bx + 10, H * 0.21 - h * 0.3, bx + 6, H * 0.21);
        x.fillStyle = i % 3 === 0 ? RED : ink; x.fill();
      }
      mandala(x, cx, H * 0.35, 62, 12, ink, GOLD, RED);
      x.strokeStyle = GOLD; x.lineWidth = 3; x.lineCap = 'round';
      [-1, 1].forEach((s) => { x.beginPath(); x.moveTo(cx + s * 82, H * 0.35); x.bezierCurveTo(cx + s * 130, H * 0.28, cx + s * 150, H * 0.4, cx + s * 190, H * 0.34); x.stroke();
        x.beginPath(); x.moveTo(cx + s * 82, H * 0.38); x.bezierCurveTo(cx + s * 120, H * 0.44, cx + s * 150, H * 0.5, cx + s * 180, H * 0.46); x.strokeStyle = ink; x.lineWidth = 4; x.stroke(); x.strokeStyle = GOLD; x.lineWidth = 3; });
    });
    [0, W * 0.5, W].forEach((cx) => mandala(x, cx, H * 0.45, 48, 10, ink, GOLD, RED));
    x.lineWidth = 1.6;
    for (let i = 0; i < 90; i++) { x.beginPath(); const a = r() * 6; x.arc(r() * W, r() * H * 0.9, 4 + r() * 10, a, a + 4); x.strokeStyle = r() > 0.8 ? GOLD : ink; x.stroke(); }
    return tex(c);
  }

  function armTex() {
    const W = 512, H = 1024, [c, x] = cv(W, H), r = rng(11);
    const g = x.createLinearGradient(0, 0, W, 0); g.addColorStop(0, '#8d5a44'); g.addColorStop(0.5, '#a56e55'); g.addColorStop(1, '#8d5a44');
    x.fillStyle = g; x.fillRect(0, 0, W, H);
    for (let i = 0; i < 5000; i++) { x.fillStyle = `rgba(40,20,15,${r() * 0.1})`; x.fillRect(r() * W, r() * H, 1, 1 + r() * 2); }
    const ink = '#0a0a0a', skin = '#a56e55';
    const draw = (ox) => {
      x.save(); x.translate(ox, 0);
      // seigaiha waves
      for (let row = 0; row < 14; row++) for (let col = -1; col < 6; col++) {
        const cx = col * 100 + (row % 2 ? 50 : 0), cy = 200 + row * 24;
        [48, 36, 24, 12].forEach((rr, k) => { x.beginPath(); x.arc(cx, cy, rr, Math.PI, 0); x.strokeStyle = k === 1 ? RED : ink; x.lineWidth = k === 1 ? 3 : 3.5; x.stroke(); });
      }
      // black / gold bands
      x.fillStyle = ink; x.fillRect(0, 128, W, 36); x.fillStyle = GOLD; x.fillRect(0, 143, W, 4);
      x.fillStyle = ink; x.fillRect(0, 520, W, 22);
      for (let i = 0; i < 18; i++) { x.beginPath(); x.moveTo(i * 30, 470); x.lineTo(i * 30 + 15, 516); x.lineTo(i * 30 + 30, 470); x.strokeStyle = ink; x.lineWidth = 4; x.stroke(); }
      flower(x, 130, 300, 78, ink, RED, skin); flower(x, 390, 380, 58, ink, RED, skin);
      // snake
      x.beginPath(); for (let t = 0; t <= 1; t += 0.01) { const px = 256 + Math.sin(t * 9) * 150, py = 560 + t * 360; t === 0 ? x.moveTo(px, py) : x.lineTo(px, py); }
      x.strokeStyle = ink; x.lineWidth = 34; x.lineCap = 'round'; x.stroke();
      x.strokeStyle = GOLD; x.lineWidth = 2; x.setLineDash([2, 12]); x.stroke(); x.setLineDash([]);
      mandala(x, 256, 700, 74, 12, ink, GOLD, RED);
      x.fillStyle = ink; x.fillRect(0, 880, W, 144);
      for (let i = 0; i < 160; i++) { x.beginPath(); x.arc(r() * W, 890 + r() * 130, 1.6, 0, 7); x.fillStyle = r() > 0.5 ? GOLD : '#d9d4c8'; x.fill(); }
      x.restore();
    };
    draw(0); draw(-W);
    return tex(c);
  }

  /* ---------- environment for metal reflections ---------- */
  function makeEnv(renderer) {
    const pm = new T.PMREMGenerator(renderer), s = new T.Scene(); s.background = new T.Color(0x040404);
    const mk = (col, k, w, h, x, y, z) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(col).multiplyScalar(k), side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); };
    mk(0xd4af37, 7, 7, 3, -6, 3, 3); mk(0xb00020, 6, 6, 3, 6, 1, -3); mk(0xffffff, 4, 9, 2, 0, 7, 3); mk(0xd4af37, 3, 4, 7, 2, -1, -7); mk(0xb00020, 3, 5, 3, -7, -2, -2);
    const t = pm.fromScene(s, 0.03).texture; pm.dispose(); return t;
  }

  /* ---------- models ---------- */
  function makeSkull() {
    const g = new T.Group();
    const inked = new T.MeshStandardMaterial({ map: skullTex(), roughness: 0.55, metalness: 0.05, envMapIntensity: 0.45 });
    const bone = new T.MeshStandardMaterial({ color: 0xb9ad95, roughness: 0.6, metalness: 0.05 });
    const dark = new T.MeshBasicMaterial({ color: 0x030303 });
    const gold = new T.MeshStandardMaterial({ color: 0xd4af37, metalness: 1, roughness: 0.18 });
    const tooth = new T.MeshStandardMaterial({ color: 0xe9e2d0, roughness: 0.35 });
    const cg = new T.SphereGeometry(1, 72, 54), p = cg.attributes.position;
    for (let i = 0; i < p.count; i++) {
      let x = p.getX(i), y = p.getY(i), z = p.getZ(i);
      if (y < 0) { const k = 1 + y * 0.2; x *= k; z *= k; }
      const n = Math.sin(x * 5 + y * 3) * Math.cos(z * 4 - y * 2) * 0.012; p.setXYZ(i, x * (1 + n), y, z * (1 + n));
    }
    cg.computeVertexNormals();
    const cr = new T.Mesh(cg, inked); cr.scale.set(0.92, 1, 1.08); cr.position.y = 0.25; g.add(cr);
    const sp = (r, sx, sy, sz, x, y, z, m) => { const o = new T.Mesh(new T.SphereGeometry(r, 32, 24), m || bone); o.scale.set(sx, sy, sz); o.position.set(x, y, z); g.add(o); return o; };
    sp(1, 0.36, 0.3, 0.38, 0, -0.68, 0.55); sp(1, 0.34, 0.07, 0.16, 0, -1.06, 0.83, dark);
    [-1, 1].forEach((s) => {
      sp(1, 0.17, 0.11, 0.17, s * 0.5, -0.42, 0.62);
      sp(1, 0.22, 0.24, 0.2, s * 0.36, -0.17, 0.85, dark);
      sp(0.07, 1, 1, 1, s * 0.36, -0.17, 0.76, new T.MeshBasicMaterial({ color: 0xff1030 }));
      const cyl = new T.Mesh(new T.CylinderGeometry(0.08, 0.09, 0.6, 16), bone); cyl.position.set(s * 0.44, -0.86, 0.3); g.add(cyl);
    });
    const nose = new T.Mesh(new T.ConeGeometry(0.13, 0.32, 3), dark); nose.rotation.set(0, 0, Math.PI); nose.position.set(0, -0.52, 1.0); nose.scale.z = 0.4; g.add(nose);
    const jaw = new T.Mesh(new T.TorusGeometry(0.44, 0.085, 16, 40, Math.PI), bone); jaw.geometry.rotateX(Math.PI / 2); jaw.position.set(0, -1.2, 0.36); g.add(jaw);
    sp(1, 0.2, 0.14, 0.12, 0, -1.26, 0.8);
    for (let i = 0; i < 8; i++) {
      const t = (i - 3.5) / 3.5, x = t * 0.3, z = 0.96 - t * t * 0.3;
      const u = new T.Mesh(new T.BoxGeometry(0.085, 0.16, 0.08), i === 5 ? gold : tooth); u.position.set(x, -0.98, z); u.rotation.y = -t * 0.5; g.add(u);
      const l = new T.Mesh(new T.BoxGeometry(0.075, 0.13, 0.07), tooth); l.position.set(x * 0.95, -1.13, z - 0.05); l.rotation.y = -t * 0.5; g.add(l);
    }
    g.userData.eyes = [];
    return g;
  }

  function makeArm() {
    const g = new T.Group();
    const skinInk = new T.MeshStandardMaterial({ map: armTex(), roughness: 0.5, metalness: 0.02, envMapIntensity: 0.7 });
    const skin = new T.MeshStandardMaterial({ color: 0x96604a, roughness: 0.55 });
    const gold = new T.MeshStandardMaterial({ color: 0xd4af37, metalness: 1, roughness: 0.2 });
    const pts = [[0.54, -2.0], [0.52, -1.6], [0.45, -1.0], [0.41, -0.7], [0.47, -0.1], [0.45, 0.5], [0.37, 1.0], [0.32, 1.35], [0.31, 1.52]].map((a) => new T.Vector2(a[0], a[1]));
    const arm = new T.Mesh(new T.LatheGeometry(new T.SplineCurve(pts).getPoints(80), 72), skinInk); g.add(arm);
    const ring = new T.Mesh(new T.TorusGeometry(0.55, 0.035, 12, 64), gold); ring.rotation.x = Math.PI / 2; ring.position.y = -2.0; g.add(ring);
    const cap = new T.Mesh(new T.CircleGeometry(0.54, 48), new T.MeshStandardMaterial({ color: 0x120a08, roughness: 0.8 })); cap.rotation.x = Math.PI / 2; cap.position.y = -2.0; g.add(cap);
    const sp = (sx, sy, sz, x, y, z) => { const o = new T.Mesh(new T.SphereGeometry(1, 28, 20), skin); o.scale.set(sx, sy, sz); o.position.set(x, y, z); g.add(o); };
    sp(0.4, 0.44, 0.31, 0, 1.88, 0);
    [-0.27, -0.09, 0.09, 0.27].forEach((x, i) => { sp(0.1, 0.17, 0.11, x, 1.8, 0.28 - Math.abs(i - 1.5) * 0.015); sp(0.105, 0.1, 0.105, x, 2.1, 0.1); });
    sp(0.1, 0.24, 0.1, 0.4, 1.78, 0.18);
    g.rotation.z = 0.42; g.rotation.x = 0.08; return g;
  }

  function makeMachine() {
    const g = new T.Group(), inner = new T.Group(); inner.position.set(-0.4, -0.2, 0); g.add(inner);
    const gold = new T.MeshStandardMaterial({ color: 0xd4af37, metalness: 1, roughness: 0.2 });
    const copper = new T.MeshStandardMaterial({ color: 0xb87333, metalness: 1, roughness: 0.3 });
    const steel = new T.MeshStandardMaterial({ color: 0x8a8a8a, metalness: 1, roughness: 0.3 });
    const blk = new T.MeshStandardMaterial({ color: 0x0c0c0c, metalness: 0.7, roughness: 0.35 });
    const red = new T.MeshStandardMaterial({ color: 0xb00020, metalness: 0.4, roughness: 0.3, emissive: 0x280008 });
    const add = (geo, mat, x, y, z, rz) => { const m = new T.Mesh(geo, mat); m.position.set(x, y, z); if (rz) m.rotation.z = rz; inner.add(m); return m; };
    add(new T.BoxGeometry(2.6, 0.14, 0.34), blk, 0, 0, 0);
    add(new T.BoxGeometry(0.2, 0.95, 0.34), blk, -1.2, 0.4, 0);
    add(new T.BoxGeometry(0.2, 0.6, 0.34), blk, 1.05, 0.22, 0);
    [-0.35, 0.45].forEach((x) => {
      add(new T.CylinderGeometry(0.27, 0.27, 0.72, 40), copper, x, 0.5, 0);
      [0.17, 0.83].forEach((y) => { const t = add(new T.TorusGeometry(0.28, 0.035, 12, 40), gold, x, y, 0); t.rotation.x = Math.PI / 2; });
      add(new T.CylinderGeometry(0.1, 0.1, 0.12, 20), steel, x, 0.92, 0);
    });
    const bar = add(new T.BoxGeometry(1.7, 0.06, 0.16), steel, 0.05, 1.02, 0);
    add(new T.BoxGeometry(0.04, 0.8, 0.14), gold, 1.05, 0.76, 0);
    add(new T.CylinderGeometry(0.13, 0.08, 1.5, 32), gold, 1.55, -0.62, 0, 0.35);
    for (let i = 0; i < 6; i++) { const r = add(new T.TorusGeometry(0.115 - i * 0.004, 0.012, 8, 28), steel, 1.3 + i * 0.065 + 0.0, -0.1 - i * 0.2, 0, 0); r.rotation.set(Math.PI / 2, 0, 0.35); }
    add(new T.CylinderGeometry(0.008, 0.008, 1.1, 8), steel, 2.08, -1.62, 0, 0.35);
    add(new T.CylinderGeometry(0.05, 0.05, 0.4, 16), gold, -1.2, 1.1, 0);
    add(new T.CylinderGeometry(0.12, 0.12, 0.34, 24), red, -0.82, 0.24, 0.0).rotation.x = Math.PI / 2;
    g.userData.bar = bar; g.scale.setScalar(1.05); return g;
  }

  /* ---------- atmosphere: gold dust, red embers, smoke ---------- */
  function sprTex(soft) {
    const [c, x] = cv(64, 64), g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(soft ? 0.3 : 0.2, 'rgba(255,255,255,' + (soft ? 0.5 : 0.8) + ')'); g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g; x.fillRect(0, 0, 64, 64); return new T.CanvasTexture(c);
  }
  function atmos(scene, n, box, smokeN) {
    const grp = new T.Group(); scene.add(grp);
    const r = rng(99), geo = new T.BufferGeometry(), pos = new Float32Array(n * 3), col = new Float32Array(n * 3), spd = [];
    const gc = new T.Color(GOLD), rc = new T.Color(RED).multiplyScalar(2.2);
    for (let i = 0; i < n; i++) {
      pos[i * 3] = (r() - 0.5) * box.x; pos[i * 3 + 1] = (r() - 0.5) * box.y; pos[i * 3 + 2] = (r() - 0.5) * box.z;
      const c = r() < 0.72 ? gc : rc; col.set([c.r, c.g, c.b], i * 3); spd.push(0.1 + r() * 0.35);
    }
    geo.setAttribute('position', new T.BufferAttribute(pos, 3)); geo.setAttribute('color', new T.BufferAttribute(col, 3));
    const pts = new T.Points(geo, new T.PointsMaterial({ size: mob ? 0.09 : 0.075, map: sprTex(false), vertexColors: true, transparent: true, depthWrite: false, blending: T.AdditiveBlending, opacity: 0.9 }));
    pts.frustumCulled = false; grp.add(pts);
    const smoke = [], st = sprTex(true);
    for (let i = 0; i < smokeN; i++) {
      const m = new T.Sprite(new T.SpriteMaterial({ map: st, color: i % 3 === 0 ? 0x7a0018 : 0x3a3636, transparent: true, opacity: 0.1 + r() * 0.1, depthWrite: false, rotation: r() * 6 }));
      const s = 5 + r() * 6; m.scale.set(s, s, 1); m.position.set((r() - 0.5) * box.x, (r() - 0.5) * box.y * 0.7 - 1, -2.5 - r() * 3); m.userData = { sp: (r() - 0.5) * 0.04, dx: (r() - 0.5) * 0.15, o: r() * 6, base: m.position.clone() };
      grp.add(m); smoke.push(m);
    }
    return {
      group: grp,
      update(t, dt) {
        for (let i = 0; i < n; i++) {
          let y = pos[i * 3 + 1] + spd[i] * dt; if (y > box.y / 2) y = -box.y / 2; pos[i * 3 + 1] = y;
          pos[i * 3] += Math.sin(t * 0.5 + i) * 0.002;
        }
        geo.attributes.position.needsUpdate = true;
        smoke.forEach((m) => { m.material.rotation += m.userData.sp * dt * 6; m.position.x = m.userData.base.x + Math.sin(t * 0.15 + m.userData.o) * 1.2; m.position.y = m.userData.base.y + Math.cos(t * 0.1 + m.userData.o) * 0.5; });
      },
    };
  }

  function mkRenderer(canvas, shadows) {
    const r = new T.WebGLRenderer({ canvas, antialias: !mob, alpha: true, powerPreference: 'high-performance' });
    r.setPixelRatio(PR); r.outputEncoding = T.sRGBEncoding; r.toneMapping = T.ACESFilmicToneMapping; r.toneMappingExposure = 0.95;
    if (shadows) { r.shadowMap.enabled = true; r.shadowMap.type = T.PCFSoftShadowMap; }
    return r;
  }
  function watch(el, st) { if ('IntersectionObserver' in window) new IntersectionObserver((e) => { st.visible = e[0].isIntersecting; }, { rootMargin: '100px' }).observe(el); }

  /* ---------- HERO ---------- */
  function hero() {
    const cvs = document.getElementById('heroCanvas'); if (!cvs) return null;
    const renderer = mkRenderer(cvs, false), scene = new T.Scene(), cam = new T.PerspectiveCamera(32, 1, 0.1, 100);
    cam.position.set(0, 0, 9); scene.environment = makeEnv(renderer);
    scene.add(new T.AmbientLight(0xffffff, 0.12));
    const key = new T.DirectionalLight(0xffd98a, 1.05); key.position.set(-3, 3, 5); scene.add(key);
    const rim = new T.PointLight(0xb00020, 18, 14); rim.position.set(4, 1, -2); scene.add(rim);
    const rim2 = new T.PointLight(0xd4af37, 8, 14); rim2.position.set(-4, -2, -2); scene.add(rim2);
    const eyeL = new T.PointLight(0xff1030, 1.6, 5); eyeL.position.set(0, 0, 1.6); scene.add(eyeL);
    const skull = makeSkull(), holder = new T.Group(); holder.add(skull); scene.add(holder);
    const at = atmos(scene, mob ? 170 : 420, { x: 16, y: 10, z: 8 }, mob ? 5 : 9);
    const st = { mx: 0, my: 0, tx: 0, ty: 0, scroll: 0, intro: 0, visible: true, base: 1.25 };
    function size() {
      const w = cvs.clientWidth || innerWidth, h = cvs.clientHeight || innerHeight; renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix();
      const a = w / h;
      if (a < 0.9) { holder.position.set(0, 0.95, 0); st.base = a * 1.45; } else if (a < 1.4) { holder.position.set(0.9, 0.35, 0); st.base = 0.95; } else { holder.position.set(2.3, 0.35, 0); st.base = 1.12; }
    }
    size(); addEventListener('resize', size);
    addEventListener('pointermove', (e) => { st.mx = (e.clientX / innerWidth - 0.5) * 2; st.my = (e.clientY / innerHeight - 0.5) * 2; }, { passive: true });
    watch(cvs, st);
    const clock = new T.Clock();
    (function frame() {
      requestAnimationFrame(frame); if (!st.visible || document.hidden) { clock.getDelta(); return; }
      const dt = Math.min(clock.getDelta(), 0.05), t = clock.elapsedTime;
      st.tx += (st.mx - st.tx) * 0.05; st.ty += (st.my - st.ty) * 0.05;
      skull.rotation.y = st.tx * 0.75 + Math.sin(t * 0.45) * 0.28 + (1 - st.intro) * -1.9 + st.scroll * 1.4;
      skull.rotation.x = st.ty * 0.22 + (1 - st.intro) * 0.3 + st.scroll * 0.2;
      skull.position.y = Math.sin(t * 0.8) * 0.08;
      holder.scale.setScalar(st.base * (0.5 + 0.5 * st.intro) * (1 - st.scroll * 0.35));
      cam.position.x = st.tx * 0.5; cam.position.y = -st.ty * 0.3; cam.lookAt(0, 0, 0);
      key.position.x = -3 + st.tx * 2.5; rim.intensity = 16 + Math.sin(t * 2.3) * 3; eyeL.intensity = (1.2 + Math.sin(t * 3.1) * 0.5) * st.intro;
      at.group.position.x = -st.tx * 0.4; at.update(t, dt); renderer.render(scene, cam);
    })();
    return { state: st, reveal() { if (window.gsap) gsap.to(st, { intro: 1, duration: 2.6, ease: 'power3.out' }); else st.intro = 1; }, setScroll(p) { st.scroll = p; } };
  }

  /* ---------- SHOWCASE (arm -> skull -> machine) ---------- */
  function showcase() {
    const cvs = document.getElementById('scCanvas'); if (!cvs) return null;
    const renderer = mkRenderer(cvs, !mob), scene = new T.Scene(), cam = new T.PerspectiveCamera(35, 1, 0.1, 100);
    scene.environment = makeEnv(renderer); scene.fog = new T.FogExp2(0x080808, 0.04);
    const items = [makeArm(), makeSkull(), makeMachine()], base = [1.0, 1.0, 1.0], SP = 7.5;
    const holders = items.map((m, i) => { const h = new T.Group(); h.add(m); h.position.x = i * SP; h.traverse((o) => { if (o.isMesh) { o.castShadow = true; } }); scene.add(h); return h; });
    const floor = new T.Mesh(new T.PlaneGeometry(90, 16), new T.ShadowMaterial({ opacity: 0.55 }));
    floor.rotation.x = -Math.PI / 2; floor.position.set(SP, -2.5, 0); floor.receiveShadow = true; scene.add(floor);
    holders.forEach((h) => { [1.7, 2.3].forEach((r, k) => { const ring = new T.Mesh(new T.RingGeometry(r, r + 0.012, 96), new T.MeshBasicMaterial({ color: k ? 0xb00020 : 0xd4af37, transparent: true, opacity: k ? 0.5 : 0.7, side: T.DoubleSide, blending: T.AdditiveBlending, depthWrite: false })); ring.rotation.x = -Math.PI / 2; ring.position.set(h.position.x, -2.48, 0); scene.add(ring); }); });
    const rig = new T.Group(); scene.add(rig);
    rig.add(new T.AmbientLight(0xffffff, 0.14));
    const spot = new T.SpotLight(0xffd98a, 2.6, 40, 0.55, 0.6, 1); spot.position.set(-2, 9, 6); spot.castShadow = !mob; spot.shadow.mapSize.set(1024, 1024); spot.shadow.bias = -0.0004; rig.add(spot, spot.target);
    const red = new T.PointLight(0xb00020, 9, 16); red.position.set(5, 1, -3); rig.add(red);
    const gl = new T.PointLight(0xd4af37, 5, 16); gl.position.set(-4, 0, 3); rig.add(gl);
    const at = atmos(scene, mob ? 140 : 340, { x: 30, y: 10, z: 8 }, 0); at.group.position.x = SP;
    const st = { mx: 0, my: 0, tx: 0, ty: 0, p: 0, fp: 0, visible: false };
    let aspect = 1;
    function size() { const w = cvs.clientWidth || innerWidth, h = cvs.clientHeight || innerHeight; renderer.setSize(w, h, false); aspect = w / h; cam.aspect = aspect; cam.updateProjectionMatrix(); }
    size(); addEventListener('resize', size);
    addEventListener('pointermove', (e) => { st.mx = (e.clientX / innerWidth - 0.5) * 2; st.my = (e.clientY / innerHeight - 0.5) * 2; }, { passive: true });
    watch(cvs, st);
    const clock = new T.Clock();
    (function frame() {
      requestAnimationFrame(frame); if (!st.visible || document.hidden) { clock.getDelta(); return; }
      clock.getDelta(); const t = clock.elapsedTime;
      st.tx += (st.mx - st.tx) * 0.06; st.ty += (st.my - st.ty) * 0.06; st.fp += (st.p * 2 - st.fp) * 0.08;
      const wide = aspect > 1.25, ox = wide ? -1.9 : 0, oy = wide ? 0 : -0.9, camz = wide ? 11 : 14 + (1.25 - aspect) * 4;
      cam.position.set(st.fp * SP + ox + st.tx * 0.6, 0.8 + oy - st.ty * 0.3, camz); cam.lookAt(st.fp * SP + ox, oy * 0.5 - 0.1, 0);
      rig.position.x = st.fp * SP;
      holders.forEach((h, i) => {
        const d = Math.abs(i - st.fp), near = 1 - Math.min(1, d), s = base[i] * (0.7 + 0.3 * near) * (wide ? 1 : 0.8);
        h.scale.setScalar(s); h.position.y = Math.sin(t * 0.9 + i) * 0.1 + (i === 0 ? 0.1 : 0.2);
        h.rotation.y = t * 0.35 * (i === 1 ? 0.35 : 1) + (i - st.fp) * 0.9 + st.tx * 0.6 + st.p * 2.4 + (i === 1 ? 0 : 0);
        h.rotation.x = st.ty * 0.12; h.rotation.z = i === 2 ? 0.08 : 0;
      });
      const bar = items[2].userData.bar; if (bar) bar.position.y = 1.02 + Math.sin(t * 60) * 0.006;
      at.update(t, 0.016); renderer.render(scene, cam);
    })();
    return { state: st, setProgress(p) { st.p = p; } };
  }

  let H = null, S = null;
  try { H = hero(); S = showcase(); } catch (e) { console.warn('WebGL unavailable', e); root.classList.add('nogl'); }
  window.INK3D = { hero: H, showcase: S };
})();
