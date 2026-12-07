/*
 * worldStock.js — a warehouse at night, for inventory, orders and supply-chain projects.
 * Racks of crates with scanned-edge glow, a conveyor of parcels moving through scanner gates,
 * forklift lights working the aisles. Dolly down an aisle, drone over the racks, track the belt,
 * crane up a rack face, pull back through the roof line.
 */
import * as THREE from 'three';
import { makeStage, makeBoxField, shotOf, singleton, seeded, smooth, ease, mix, hh, V } from './worldKit.js';

const ROW = 5;            // metres between rack rows
const AISLE_X = 2.5;      // aisle between row 0 and row 1
const BAY = 2.6;
const BAYS = 70;
const Z0 = 16;

const cache = new WeakMap();
export const getStock = singleton(cache, renderer => {
  const scene = new THREE.Scene();
  const fogC = new THREE.Color(0.016, 0.014, 0.014);
  scene.background = fogC;
  const stage = makeStage(renderer, scene);
  const rnd = seeded(31337);
  const field = makeBoxField(14000, fogC, 0.0125);
  const { add } = field;

  // floor and ceiling lights
  add(0, -0.25, -90, 140, 0.5, 260, 0.03, 0.03, 0.035);
  for (let r = -6; r <= 6; r++) {
    const x = r * ROW + ROW / 2;
    add(x, 0.01, -90, 0.12, 0.02, 260, 1.4, 1.1, 0.3, 0);                    // painted lane lines
    for (let z = 10; z > -200; z -= 14) add(x, 9.5, z, 0.3, 0.12, 5, 2.4, 2.1, 1.7, 0);   // strip lights
  }
  const fills = [];
  // racks
  for (let r = -6; r <= 6; r++) {
    const x = r * ROW;
    for (let b = 0; b < BAYS; b++) {
      const z = Z0 - b * BAY;
      for (const sx of [-0.62, 0.62]) add(x + sx, 3.0, z, 0.1, 6.2, 0.1, 0.05, 0.1, 0.2);
      for (let lv = 0; lv < 4; lv++) {
        const y = 0.35 + lv * 1.55;
        add(x, y, z - BAY / 2, 1.45, 0.09, 0.09, 0.55, 0.2, 0.04);               // orange beams, front and back
        add(x, y, z, 1.4, 0.05, BAY, 0.06, 0.07, 0.09);
        const nC = rnd() < 0.82 ? 2 : 1;
        for (let c = 0; c < nC; c++) {
          const w = 0.7 + rnd() * 0.4, h = 0.5 + rnd() * 0.7, d = 0.8 + rnd() * 0.3;
          const warm = 0.7 + rnd() * 0.6;
          const hot = rnd() < 0.2;
          fills.push(add(x + (rnd() - 0.5) * 0.15, y + 0.05 + h / 2, z + (c ? 0.62 : -0.62) + (rnd() - 0.5) * 0.2, w, h, d, 0.26 * warm, 0.18 * warm, 0.11 * warm, hot ? 1.0 : rnd() < 0.3 ? 0.35 : 0));
        }
      }
    }
  }
  // conveyor, parcels, scanner gates, forklifts
  add(AISLE_X, 0.45, -90, 1.2, 0.18, 260, 0.05, 0.06, 0.08, 0.3);
  const parcels = [];
  for (let i = 0; i < 60; i++) parcels.push({ i: add(AISLE_X, 0.8, 0, 0.7, 0.5, 0.7, 0.34, 0.22, 0.12, 0.9), off: i * 4.3, s: 0.5 + rnd() * 0.5 });
  const lasers = [];
  for (let z = -10; z > -200; z -= 38) {
    add(AISLE_X - 0.85, 1.4, z, 0.1, 2.8, 0.1, 0.2, 0.25, 0.3); add(AISLE_X + 0.85, 1.4, z, 0.1, 2.8, 0.1, 0.2, 0.25, 0.3); add(AISLE_X, 2.8, z, 1.8, 0.1, 0.1, 0.2, 0.25, 0.3, 1);
    lasers.push({ i: add(AISLE_X, 1, z, 1.6, 0.04, 0.04, 4.0, 0.25, 0.15), z });
  }
  const trucks = [];
  for (let k = 0; k < 10; k++) {
    const aisleX = (Math.floor(rnd() * 12) - 6) * ROW + ROW / 2 + (rnd() - 0.5) * 0.4;
    if (Math.abs(aisleX - AISLE_X) < 0.5) continue;
    const dir = rnd() < 0.5 ? 1 : -1, sp = 3 + rnd() * 4;
    const body = add(aisleX, 0.8, 0, 1.0, 1.3, 1.9, 0.12, 0.13, 0.15, 0);
    const l1 = add(aisleX - 0.35, 0.9, 0, 0.18, 0.12, 0.05, 5, 4.6, 3.6), l2 = add(aisleX + 0.35, 0.9, 0, 0.18, 0.12, 0.05, 5, 4.6, 3.6);
    trucks.push({ x: aisleX, dir, sp, body, l1, l2, ph: rnd() * 200 });
  }
  field.done();
  scene.add(field.mesh);

  function rig(tf, o) {
    const { k, lt, u } = shotOf(tf);
    let pos, tgt, fov, roll = 0, zoom = 0, sharp = 0.2;
    if (k === 0) {                                      // dolly down the aisle
      const z = mix(10, -92, u);
      pos = V(AISLE_X + 0.25 * Math.sin(tf * 0.8), 1.5, z); tgt = V(AISLE_X, 1.9 + 1.5 * u, z - 40); fov = 64; roll = 0.02 * Math.sin(tf * 0.6); zoom = 0.055;
    } else if (k === 1) {                               // drone over the racks
      const e = ease(u);
      pos = V(mix(-12, 14, e), mix(15, 12, e), mix(-70, -150, u)); tgt = V(mix(-2, 8, e), 2, pos.z - 22); fov = 52; roll = mix(0.05, -0.04, e); zoom = 0.02; sharp = 0.25;
    } else if (k === 2) {                               // track the belt
      const z = mix(-20, -105, u);
      pos = V(AISLE_X + 1.5, 1.05, z); tgt = V(AISLE_X - 0.2, 0.9, z - 7); fov = 46; roll = -0.03; sharp = 0.12; zoom = 0.02;
    } else if (k === 3) {                               // crane up a rack face
      const e = ease(u);
      pos = V(AISLE_X - 0.5, mix(0.7, 15, e), -125); tgt = V(ROW + 0.7, mix(1.8, 11, e), -134 - 6 * u); fov = 52; roll = mix(0.06, -0.05, e);
    } else {                                            // pull back out of the aisle
      const e = ease(u);
      pos = V(AISLE_X, mix(3, 16, e), mix(-70, 20, e)); tgt = V(AISLE_X, mix(3, 1, e), -150); fov = mix(56, 46, e); roll = mix(0.03, -0.02, e); zoom = 0.015; sharp = 0.28;
    }
    pos.x += hh(tf, 0.05, 1.3); pos.y += hh(tf, 0.035, 1.1);
    o.pos = pos; o.tgt = tgt; o.fov = fov; o.roll = roll + hh(tf, 0.004); o.zoom = zoom; o.sharp = sharp; o.k = k; o.lt = lt;
    return o;
  }
  function draw(tf) {
    field.mat.uniforms.uTime.value = tf;
    for (const p of parcels) { const z = -((p.off + tf * 6.5) % 250) + 20; field.move(p.i, AISLE_X + Math.sin(p.off) * 0.08, 0.8 + 0.25 * p.s - 0.25, z, 0.55 + 0.25 * p.s, 0.35 + 0.35 * p.s, 0.6 + 0.3 * p.s); }
    for (const l of lasers) field.move(l.i, AISLE_X, 0.7 + 1.6 * Math.abs(Math.sin(tf * 1.7 + l.z)), l.z, 1.6, 0.04, 0.04);
    for (const t of trucks) {
      const z = -(((t.ph + tf * t.sp * t.dir) % 230) + 230) % 230 + 20;
      field.move(t.body, t.x, 0.8, z, 1.0, 1.3, 1.9);
      field.move(t.l1, t.x - 0.35, 0.95, z + (t.dir > 0 ? -0.96 : 0.96), 0.18, 0.12, 0.05);
      field.move(t.l2, t.x + 0.35, 0.95, z + (t.dir > 0 ? -0.96 : 0.96), 0.18, 0.12, 0.05);
    }
  }
  return {
    scene, cam: stage.cam, rt: stage.rt,
    setLook(accent) {
      const c = new THREE.Color(accent), hsl = {}; c.getHSL(hsl);
      field.mat.uniforms.uEdge.value.setHSL(hsl.h, 0.75, 0.55, THREE.SRGBColorSpace);
    },
    render(t, aspect, w, h) { return stage.frame(rig, draw, t, aspect, w, h, null); },
    warm() { renderer.compile(scene, stage.cam); }
  };
});