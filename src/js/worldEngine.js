/*
 * worldEngine.js — inside a database engine, for storage-engine and systems projects.
 *   pages   a wall of storage pages; a query scans across them
 *   index   a B-tree: a lookup lights its path from the root to the leaf
 *   wal     the write-ahead log streaming past
 *   crash   the pages go dark, then the log replays and recovery sweeps the wall back to life
 *   server  an encrypted core, ringed by TLS, with packets in orbit
 */
import * as THREE from 'three';
import { makeStage, shotOf, singleton, seeded, smooth, ease, mix, hh, V } from './worldKit.js';

const COMMON = /* glsl */ `
  float h11(float n) { return fract(sin(n * 91.7) * 43758.5453); }
  float sdBox(vec2 p, vec2 b, float r) { vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
`;
const PAGE_V = /* glsl */ `
  attribute vec3 aPos; attribute vec2 aIdx;
  varying vec2 vUv; varying vec2 vIdx; varying vec3 vW; varying float vDist;
  void main() {
    vec3 wp = aPos + vec3(position.xy * vec2(1.0, 1.28) * 1.0, 0.0);
    vUv = uv; vIdx = aIdx; vW = aPos;
    vec4 mv = viewMatrix * vec4(wp, 1.0); vDist = -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`;
const PAGE_F = /* glsl */ `
  precision highp float;
  ${COMMON}
  varying vec2 vUv; varying vec2 vIdx; varying vec3 vW; varying float vDist;
  uniform vec3 uIce, uAmber, uRed; uniform float uTime, uScan, uDead, uRec, uFogD;
  void main() {
    vec2 p = (vUv - 0.5) * vec2(1.0, 1.28);
    float d = sdBox(p, vec2(0.46, 0.58), 0.06);
    float inside = smoothstep(0.01, -0.01, d), border = exp(-abs(d) * 30.0);
    float id = vIdx.x * 71.0 + vIdx.y * 13.0;
    float base = 0.1 + 0.1 * h11(id);
    float scan = exp(-pow((vIdx.y - uScan) * 0.55, 2.0));
    float twinkle = step(0.985, h11(id + floor(uTime * 1.5))) * 1.2;
    vec3 col = uIce * (border * (0.5 + base * 2.0) + inside * 0.04);
    float slots = step(abs(fract(vUv.y * 5.0) - 0.5), 0.17) * step(0.2, vUv.x) * step(vUv.x, 0.2 + 0.6 * h11(id + floor(vUv.y * 5.0))) * inside;
    col += uIce * slots * (0.12 + scan * 1.4 + twinkle);
    col += uIce * border * scan * 2.2;
    // crash and recovery
    float dead = uDead * step(uRec, vW.x);
    float edge = exp(-pow((vW.x - uRec) * 0.45, 2.0)) * uDead * step(-50.0, uRec);
    float flick = 0.5 + 0.5 * h11(id + floor(uTime * 9.0));
    col = mix(col, uRed * (border * 0.6 + slots * 0.25) * flick * 0.8, dead);
    col += uAmber * (border * 1.6 + inside * 0.25) * edge;
    gl_FragColor = vec4(col * clamp(1.4 - vDist * 0.006, 0.0, 1.0), 1.0);
  }
`;
const NODE_V = /* glsl */ `
  attribute vec3 aPos; attribute vec3 aInfo; // level, idx, width
  varying vec2 vUv; varying vec3 vInfo; varying float vDist;
  void main() {
    vec3 wp = aPos + vec3(position.xy * vec2(aInfo.z, 1.1), 0.0);
    vUv = uv; vInfo = aInfo;
    vec4 mv = viewMatrix * vec4(wp, 1.0); vDist = -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`;
const NODE_F = /* glsl */ `
  precision highp float;
  ${COMMON}
  varying vec2 vUv; varying vec3 vInfo; varying float vDist;
  uniform vec3 uIce, uAmber; uniform vec4 uPath; uniform float uHead, uTime;
  void main() {
    vec2 p = (vUv - 0.5) * vec2(vInfo.z, 1.1);
    float d = sdBox(p, vec2(vInfo.z, 1.1) * 0.5 - 0.02, 0.22);
    float inside = smoothstep(0.012, -0.012, d), border = exp(-abs(d) * 26.0);
    float lv = vInfo.x;
    float pi = lv < 0.5 ? uPath.x : lv < 1.5 ? uPath.y : lv < 2.5 ? uPath.z : uPath.w;
    float on = step(abs(vInfo.y - pi), 0.5) * smoothstep(lv - 0.2, lv + 0.5, uHead);
    float keys = step(abs(fract(vUv.x * 4.0) - 0.5), 0.09) * step(abs(vUv.y - 0.5), 0.12) * inside;
    vec3 col = uIce * (border * 0.55 + inside * 0.05 + keys * 0.3) + uAmber * on * (border * 2.6 + keys * 1.4 + inside * 0.3);
    gl_FragColor = vec4(col * clamp(1.4 - vDist * 0.006, 0.0, 1.0), 1.0);
  }
`;
const EDGE_V = `attribute float aLv; attribute float aChild; attribute float aT; varying float vLv; varying float vChild; varying float vT; void main() { vLv = aLv; vChild = aChild; vT = aT; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
const EDGE_F = `precision highp float; varying float vLv; varying float vChild; varying float vT; uniform vec3 uIce, uAmber; uniform vec4 uPath; uniform float uHead;
  void main() { float pi = vLv < 0.5 ? uPath.y : vLv < 1.5 ? uPath.z : uPath.w; float on = step(abs(vChild - pi), 0.5) * smoothstep(vLv + vT * 0.8, vLv + vT * 0.8 + 0.1, uHead); gl_FragColor = vec4(uIce * 0.22 + uAmber * on * 2.2, 1.0); }`;
const WAL_V = /* glsl */ `
  attribute vec3 aLane; attribute float aSeed; // y, z, speed
  uniform float uTime; varying vec2 vUv; varying float vSeed; varying float vDist;
  void main() {
    float x = mod(aSeed * 260.0 + uTime * aLane.z, 260.0) - 130.0;
    vec3 wp = vec3(x, aLane.x, aLane.y) + vec3(position.xy * vec2(1.5, 0.9), 0.0);
    vUv = uv; vSeed = aSeed;
    vec4 mv = viewMatrix * vec4(wp, 1.0); vDist = -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`;
const WAL_F = /* glsl */ `
  precision highp float;
  ${COMMON}
  varying vec2 vUv; varying float vSeed; varying float vDist; uniform vec3 uAmber, uIce;
  void main() {
    vec2 p = (vUv - 0.5) * vec2(1.5, 0.9);
    float d = sdBox(p, vec2(0.72, 0.42), 0.08);
    float inside = smoothstep(0.01, -0.01, d), border = exp(-abs(d) * 28.0);
    float bars = step(abs(fract(vUv.x * 6.0) - 0.5), 0.2) * step(abs(vUv.y - 0.5), 0.1 + 0.08 * h11(vSeed * 99.0 + floor(vUv.x * 6.0))) * inside;
    vec3 col = uAmber * (border * 1.3 + inside * 0.07 + bars * 0.8);
    gl_FragColor = vec4(col * clamp(1.5 - vDist * 0.008, 0.0, 1.0), 1.0);
  }
`;
const PKT_V = `attribute float aSeed; uniform float uTime, uScale; varying float vA; void main() { float a = uTime * (0.5 + aSeed * 0.9) + aSeed * 40.0; float r = 8.0 + aSeed * 7.0; vec3 p = vec3(cos(a) * r, sin(a * 0.7 + aSeed * 9.0) * 3.0, sin(a) * r) + vec3(0.0, 0.0, 22.0); vec4 mv = modelViewMatrix * vec4(p, 1.0); float d = max(-mv.z, 0.1); gl_PointSize = clamp(0.5 * uScale / d, 1.0, 16.0); vA = 0.9; gl_Position = projectionMatrix * mv; }`;
const PKT_F = `precision highp float; varying float vA; uniform vec3 uAmber; void main() { vec2 q = gl_PointCoord * 2.0 - 1.0; float a = smoothstep(1.0, 0.0, dot(q, q)); gl_FragColor = vec4(uAmber * a * vA * 1.6, 1.0); }`;

const cache = new WeakMap();
export const getEngine = singleton(cache, renderer => {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0.004, 0.006, 0.012);
  const stage = makeStage(renderer, scene);
  const rnd = seeded(2718);
  const ice = new THREE.Color(0.3, 0.55, 1.0), amber = new THREE.Color(1.0, 0.62, 0.2), red = new THREE.Color(1.0, 0.12, 0.08);
  const quad = new THREE.PlaneGeometry(1, 1);
  const inst = (attrs, n) => {
    const g = new THREE.InstancedBufferGeometry(); g.index = quad.index; g.setAttribute('position', quad.attributes.position); g.setAttribute('uv', quad.attributes.uv);
    for (const [name, arr, size] of attrs) g.setAttribute(name, new THREE.InstancedBufferAttribute(arr, size));
    g.instanceCount = n; return g;
  };
  const mkMat = (vs, fs, uniforms) => new THREE.ShaderMaterial({ vertexShader: vs, fragmentShader: fs, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, uniforms });

  // the wall of pages
  const COLS = 58, ROWS = 30, NPG = COLS * ROWS, pp = new Float32Array(NPG * 3), pi = new Float32Array(NPG * 2);
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    const i = r * COLS + c, x = (c - COLS / 2) * 1.2, y = (r - ROWS / 2) * 1.5;
    pp.set([x, y, x * x / 55 - 6], i * 3); pi.set([c, r], i * 2);
  }
  const U = { uIce: { value: ice }, uAmber: { value: amber }, uRed: { value: red }, uTime: { value: 0 }, uScan: { value: -9 }, uDead: { value: 0 }, uRec: { value: 99 }, uFogD: { value: 0 } };
  const pages = new THREE.Mesh(inst([['aPos', pp, 3], ['aIdx', pi, 2]], NPG), mkMat(PAGE_V, PAGE_F, U));
  pages.frustumCulled = false; scene.add(pages);

  // the B-tree in front of it
  const LV = [1, 4, 16, 64], YS = [13, 6, -1, -8], ZN = 12;
  const nodes = [], np = [], ni = [];
  LV.forEach((n, l) => { for (let i = 0; i < n; i++) { const x = (i - (n - 1) / 2) * (l === 3 ? 0.85 : l === 2 ? 2.6 : l === 1 ? 9 : 0); nodes.push({ l, i, x, y: YS[l] }); np.push(x, YS[l], ZN); ni.push(l, i, [2.8, 2.4, 1.8, 0.72][l]); } });
  const NU = { uIce: U.uIce, uAmber: U.uAmber, uPath: { value: new THREE.Vector4(0, 0, 0, 0) }, uHead: { value: 0 }, uTime: U.uTime };
  const tree = new THREE.Mesh(inst([['aPos', new Float32Array(np), 3], ['aInfo', new Float32Array(ni), 3]], nodes.length), mkMat(NODE_V, NODE_F, NU));
  tree.frustumCulled = false; scene.add(tree);
  const ep = [], elv = [], ech = [], et = [];
  nodes.filter(n => n.l > 0).forEach(c => {
    const par = nodes.find(p => p.l === c.l - 1 && p.i === Math.floor(c.i / (LV[c.l] / LV[c.l - 1])));
    ep.push(par.x, par.y - 0.55, ZN, c.x, c.y + 0.55, ZN); elv.push(c.l - 1, c.l - 1); ech.push(c.i, c.i); et.push(0, 1);
  });
  const eg = new THREE.BufferGeometry();
  eg.setAttribute('position', new THREE.Float32BufferAttribute(ep, 3)); eg.setAttribute('aLv', new THREE.Float32BufferAttribute(elv, 1)); eg.setAttribute('aChild', new THREE.Float32BufferAttribute(ech, 1)); eg.setAttribute('aT', new THREE.Float32BufferAttribute(et, 1));
  const treeLines = new THREE.LineSegments(eg, new THREE.ShaderMaterial({ vertexShader: EDGE_V, fragmentShader: EDGE_F, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uIce: U.uIce, uAmber: U.uAmber, uPath: NU.uPath, uHead: NU.uHead } }));
  treeLines.frustumCulled = false; scene.add(treeLines);

  // write-ahead log lanes
  const NW = 3 * 150, wl = new Float32Array(NW * 3), ws = new Float32Array(NW);
  for (let l = 0; l < 3; l++) for (let i = 0; i < 150; i++) { const k = l * 150 + i; wl.set([-14.5 - l * 1.6, 14 - l * 2, 10 + l * 3.5], k * 3); ws[k] = (i + rnd() * 0.3) / 150; }
  const WU = { uAmber: U.uAmber, uIce: U.uIce, uTime: U.uTime };
  const wal = new THREE.Mesh(inst([['aLane', wl, 3], ['aSeed', ws, 1]], NW), mkMat(WAL_V, WAL_F, WU));
  wal.frustumCulled = false; scene.add(wal);

  // server core
  const core = new THREE.Group(); core.position.set(0, 0, 22); scene.add(core);
  const coreMat = new THREE.LineBasicMaterial({ color: ice.clone().multiplyScalar(1.1), transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false });
  core.add(new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(4.2, 1)), coreMat));
  const innerMat = new THREE.MeshBasicMaterial({ color: amber.clone().multiplyScalar(2.2), blending: THREE.AdditiveBlending, transparent: true, opacity: 0.9, depthWrite: false });
  core.add(new THREE.Mesh(new THREE.IcosahedronGeometry(1.3, 2), innerMat));
  const rings = [0, 1, 2].map(i => { const r = new THREE.Mesh(new THREE.TorusGeometry(6.2 + i * 1.4, 0.05, 6, 120), new THREE.MeshBasicMaterial({ color: ice.clone().multiplyScalar(1.6), blending: THREE.AdditiveBlending, transparent: true, opacity: 0.7, depthWrite: false })); core.add(r); return r; });
  const NPK = 90, ps = new Float32Array(NPK), pz = new Float32Array(NPK * 3);
  for (let i = 0; i < NPK; i++) ps[i] = rnd();
  const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(pz, 3)); pg.setAttribute('aSeed', new THREE.BufferAttribute(ps, 1));
  const PU = { uTime: U.uTime, uScale: { value: 300 }, uAmber: U.uAmber };
  const pkts = new THREE.Points(pg, new THREE.ShaderMaterial({ vertexShader: PKT_V, fragmentShader: PKT_F, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: PU }));
  pkts.frustumCulled = false; scene.add(pkts);

  let phase = 0;
  function rig(tf, o) {
    const { k, lt, u } = shotOf(tf);
    let pos, tgt, fov, roll = 0, zoom = 0, sharp = 0.2;
    if (k === 0) {                                      // a query scans the pages
      const e = ease(u);
      pos = V(mix(-22, -6, e), mix(5, 1, e), mix(46, 28, e)); tgt = V(mix(6, 0, e), 0, 0); fov = 54; roll = 0.05 - 0.07 * u; zoom = 0.04;
    } else if (k === 1) {                               // down through the index
      const e = ease(u);
      pos = V(mix(-7, 7, e), mix(15, -7, e), 36); tgt = V(0, mix(10, -7, e), ZN); fov = 46; roll = mix(0.04, -0.04, e); sharp = 0.14;
    } else if (k === 2) {                               // along the log
      pos = V(mix(-62, 6, u), -16.4, 24); tgt = V(pos.x + 16, -17.6, 10); fov = 58; roll = -0.03; zoom = 0.065;
    } else if (k === 3) {                               // crash, then recovery
      const e = ease(u);
      pos = V(mix(-8, 6, e), mix(2, 4, e), mix(64, 52, e)); tgt = V(0, 0, 0); fov = 50; roll = mix(0.03, -0.02, e); sharp = 0.3; zoom = 0.012;
    } else {                                            // the encrypted core
      const a = 1.1 + u * 1.4 + phase * 0.2, r = mix(22, 14, smooth(u));
      pos = V(Math.cos(a) * r, mix(5, 2, u), 22 + Math.sin(a) * r); tgt = V(0, 0, 22); fov = 42; roll = 0.02; sharp = 0.14;
    }
    pos.x += hh(tf, 0.05, 1.3); pos.y += hh(tf, 0.04, 1.1);
    o.pos = pos; o.tgt = tgt; o.fov = fov; o.roll = roll + hh(tf, 0.004); o.zoom = zoom; o.sharp = sharp; o.k = k; o.lt = lt;
    return o;
  }
  function draw(tf, cam, r) {
    const k = r.k, lt = r.lt;
    U.uTime.value = tf;
    U.uScan.value = k === 0 ? lt * 7 - 2 : -9;
    // the story of the crash lives in shot 3: wall goes dark at 1.1 s, recovery sweeps across from 2.4 s
    let dead = 0, rec = 99;
    if (k === 3) { if (lt > 1.1 && lt < 4.9) { dead = 1; rec = lt < 2.3 ? -60 : mix(-34, 40, smooth((lt - 2.3) / 2.3)); } }
    U.uDead.value = dead; U.uRec.value = rec;
    const pth = Math.floor(tf / 2.5) % 7, leaf = (pth * 11 + 5) % 64;
    NU.uPath.value.set(0, Math.floor(leaf / 16), Math.floor(leaf / 4), leaf);
    NU.uHead.value = k === 1 ? smooth(lt / 3.4) * 3.6 : 3.6;
    core.visible = pkts.visible = k === 4;
    core.rotation.y = tf * 0.25; core.rotation.x = tf * 0.1;
    rings.forEach((rg, i) => { rg.rotation.x = Math.PI / 2 + 0.5 * Math.sin(tf * 0.4 + i * 2); rg.rotation.y = tf * (0.3 + i * 0.2) * (i % 2 ? -1 : 1); });
    innerMat.opacity = 0.7 + 0.3 * Math.sin(tf * 3);
    PU.uScale.value = stage.rt.height * 0.5 / Math.tan(THREE.MathUtils.degToRad(cam.fov) / 2) * 0.11;
  }
  return {
    scene, cam: stage.cam, rt: stage.rt,
    setLook(accent, number, seed) { phase = seed % 3; },
    render(t, aspect, w, h) { return stage.frame(rig, draw, t, aspect, w, h, null); },
    warm() { renderer.compile(scene, stage.cam); }
  };
});