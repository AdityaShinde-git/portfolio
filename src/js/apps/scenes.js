// Small looping "footage" drawn on canvas. One engine for project and skill previews.
const W = 480;
const H = 270;
const TAU = Math.PI * 2;
const clamp = v => Math.max(0, Math.min(1, v));
const ease = v => 1 - (1 - clamp(v)) ** 3;
const rand = n => Math.abs(Math.sin(n * 12.9898) * 43758.5453) % 1;

function box(c, x, y, w, h, stroke, fill, r = 5) {
  c.beginPath();
  c.roundRect(x, y, w, h, r);
  if (fill) { c.fillStyle = fill; c.fill(); }
  if (stroke) { c.strokeStyle = stroke; c.stroke(); }
}
function line(c, x1, y1, x2, y2, stroke, width = 1.5) {
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2);
  c.strokeStyle = stroke; c.lineWidth = width; c.stroke(); c.lineWidth = 1.5;
}
function circle(c, x, y, r, fill, stroke) {
  c.beginPath(); c.arc(x, y, r, 0, TAU);
  if (fill) { c.fillStyle = fill; c.fill(); }
  if (stroke) { c.strokeStyle = stroke; c.stroke(); }
}
function label(c, text, x, y, color = '#8d99a7', size = 11, align = 'left') {
  c.fillStyle = color; c.textAlign = align;
  c.font = `600 ${size}px ui-monospace, Menlo, Consolas, monospace`;
  c.fillText(text, x, y);
}
const packet = (c, a, b, p, color) => {
  const x = a[0] + (b[0] - a[0]) * p;
  const y = a[1] + (b[1] - a[1]) * p;
  c.shadowColor = color; c.shadowBlur = 14;
  circle(c, x, y, 4.5, color);
  c.shadowBlur = 0;
};

const SCENES = {
  // Writes hit the log first, then land in a B-tree page.
  thesagra(c, t, color) {
    const step = Math.floor(t / 1.1);
    const p = (t / 1.1) % 1;
    label(c, 'WRITE-AHEAD LOG', 24, 36);
    for (let i = 0; i < 7; i += 1) {
      const n = step - i;
      const y = 52 + i * 27 + (i === 0 ? (1 - ease(p * 3)) * -14 : 0);
      box(c, 24, y, 130, 20, '#ffffff1c', i === 0 ? `${color}33` : null, 3);
      label(c, `${String(1040 + n).padStart(6, '0')}  ${['INSERT', 'UPDATE', 'DELETE'][((n % 3) + 3) % 3]}`, 32, y + 14, i === 0 ? '#fff' : '#7f8b99', 10);
    }
    const root = [318, 66];
    const leaves = [[228, 190], [318, 190], [408, 190]];
    const target = ((step % 3) + 3) % 3;
    leaves.forEach(([x, y], i) => {
      line(c, root[0], root[1] + 14, x, y - 14, i === target ? color : '#ffffff2b');
      for (let k = 0; k < 4; k += 1) {
        const hot = i === target && k === step % 4 && p > 0.6;
        box(c, x - 40 + k * 20, y - 14, 20, 28, '#ffffff40', hot ? color : null, 2);
      }
    });
    box(c, root[0] - 40, root[1] - 14, 80, 28, color, `${color}22`);
    packet(c, [154, 62], root, ease(p * 2.5), color);
    if (p > 0.35) packet(c, [root[0], root[1] + 14], [leaves[target][0], 176], ease((p - 0.35) * 3.5), color);
    label(c, p > 0.75 ? 'COMMIT ✓' : 'FSYNC…', 318, 238, p > 0.75 ? color : '#7f8b99', 12, 'center');
  },
  // Purchase orders arrive, shelves fill, the count moves.
  stockroom(c, t, color) {
    const cycle = t % 6;
    label(c, 'RECEIVING', 24, 36);
    for (let row = 0; row < 3; row += 1) {
      line(c, 196, 92 + row * 62, 456, 92 + row * 62, '#ffffff38', 2);
      for (let i = 0; i < 6; i += 1) {
        const n = row * 6 + i;
        const p = ease((cycle - n * 0.22) * 2.4);
        if (!p) continue;
        const x = 30 + (204 + i * 42 - 30) * p;
        const y = 60 + (56 + row * 62 - 60) * p - Math.sin(p * Math.PI) * 26;
        box(c, x, y, 34, 34, color, `${color}${p === 1 ? '2e' : '88'}`, 4);
        line(c, x + 11, y, x + 11, y + 12, color);
      }
    }
    const stock = Math.min(18, Math.floor(cycle / 0.22));
    label(c, String(stock).padStart(2, '0'), 24, 130, '#fff', 54);
    label(c, 'units on hand', 24, 150);
    box(c, 24, 176, 130, 6, null, '#ffffff1c', 3);
    box(c, 24, 176, 130 * stock / 18, 6, null, color, 3);
    label(c, stock === 18 ? 'PO CLOSED ✓' : 'PO PARTIAL', 24, 206, stock === 18 ? color : '#7f8b99');
  },
  // A query lands in vector space and pulls its neighbours.
  mnemosyne(c, t, color) {
    const n = Math.floor(t / 2.6);
    const p = (t % 2.6) / 2.6;
    const q = [110 + rand(n) * 260, 70 + rand(n + 9) * 140];
    const points = Array.from({ length: 90 }, (_, i) => [
      20 + rand(i + 1) * 440 + Math.sin(t * 0.6 + i) * 4,
      24 + rand(i + 101) * 222 + Math.cos(t * 0.5 + i) * 4
    ]);
    const near = [...points].sort((a, b) => Math.hypot(a[0] - q[0], a[1] - q[1]) - Math.hypot(b[0] - q[0], b[1] - q[1])).slice(0, 5);
    points.forEach(([x, y]) => circle(c, x, y, 2, '#ffffff45'));
    for (let ring = 0; ring < 3; ring += 1) {
      const r = ((p * 1.6 + ring / 3) % 1) * 110;
      c.globalAlpha = 1 - r / 110;
      circle(c, q[0], q[1], r, null, color);
    }
    c.globalAlpha = 1;
    near.forEach(([x, y], i) => {
      const g = ease((p - 0.2 - i * 0.09) * 4);
      if (!g) return;
      line(c, q[0], q[1], q[0] + (x - q[0]) * g, q[1] + (y - q[1]) * g, color);
      circle(c, x, y, 5 * g, color);
      if (g === 1) label(c, (0.97 - i * 0.06).toFixed(2), x + 9, y + 4, '#fff', 10);
    });
    circle(c, q[0], q[1], 8, '#fff');
    label(c, 'QUERY → TOP 5', 24, 36);
  },
  // An operations dashboard filling in.
  'oms-hrms'(c, t, color) {
    const cycle = t % 7;
    box(c, 22, 22, 436, 226, '#ffffff30', '#ffffff06', 10);
    line(c, 22, 52, 458, 52, '#ffffff22');
    line(c, 104, 52, 104, 248, '#ffffff22');
    [0, 1, 2].forEach(i => circle(c, 38 + i * 13, 37, 3.5, i ? '#ffffff38' : color));
    const nav = Math.floor(t / 1.75) % 4;
    ['Orders', 'People', 'Leave', 'Reports'].forEach((name, i) => {
      if (i === nav) box(c, 30, 66 + i * 28, 66, 22, null, `${color}30`);
      label(c, name, 38, 81 + i * 28, i === nav ? '#fff' : '#7f8b99', 10);
    });
    [['ORDERS', 128], ['STAFF', 42], ['PENDING', 7]].forEach(([name, value], i) => {
      const x = 118 + i * 112;
      box(c, x, 64, 102, 52, '#ffffff22');
      label(c, name, x + 10, 80, '#7f8b99', 9);
      label(c, String(Math.round(value * ease(cycle / 2))), x + 10, 106, '#fff', 22);
    });
    for (let i = 0; i < 11; i += 1) {
      const h = (26 + rand(i + 3) * 80) * ease((cycle - i * 0.14) * 1.4);
      box(c, 122 + i * 30, 232 - h, 18, h, null, i === 10 ? color : `${color}66`, 3);
    }
  },
  // Code being typed.
  code(c, t, color) {
    const widths = [[50, 90], [0, 140, 60], [30, 70], [60, 50, 80], [60, 120], [30, 40], [0, 100, 70], [30, 150]];
    let budget = (t * 260) % 2100;
    widths.forEach(([indent, ...words], row) => {
      let x = 56 + indent;
      label(c, String(row + 1), 30, 44 + row * 28, '#4b5663', 11, 'right');
      words.forEach((width, i) => {
        const shown = Math.max(0, Math.min(width, budget));
        budget -= width;
        if (shown) box(c, x, 35 + row * 28, shown, 10, null, i === 0 ? color : '#ffffff4a', 4);
        if (shown && shown < width) box(c, x + shown + 2, 32 + row * 28, 6, 16, null, '#fff', 1);
        x += width + 10;
      });
    });
  },
  // Requests travelling through an API.
  api(c, t, color) {
    const nodes = [[64, 135, 'CLIENT'], [240, 135, 'API'], [416, 70, 'AUTH'], [416, 200, 'DB']];
    [[0, 1], [1, 2], [1, 3]].forEach(([a, b], i) => {
      line(c, nodes[a][0], nodes[a][1], nodes[b][0], nodes[b][1], '#ffffff2b', 2);
      const p = (t * 0.8 + i * 0.33) % 1;
      packet(c, nodes[a], nodes[b], p, color);
      packet(c, nodes[b], nodes[a], (p + 0.5) % 1, '#fff');
    });
    nodes.forEach(([x, y, name], i) => {
      box(c, x - 40, y - 24, 80, 48, i === 1 ? color : '#ffffff40', '#0c1118', 8);
      label(c, name, x, y + 4, '#fff', 11, 'center');
    });
    label(c, '200 OK', 240, 190, color, 12, 'center');
  },
  // An interface assembling itself.
  ui(c, t, color) {
    const cycle = t % 6;
    box(c, 40, 24, 400, 222, '#ffffff30', null, 10);
    [[56, 40, 368, 24], [56, 76, 108, 154], [176, 76, 248, 70], [176, 158, 118, 72], [306, 158, 118, 72]].forEach((r, i) => {
      const p = ease((cycle - i * 0.35) * 2);
      if (!p) return;
      c.globalAlpha = p;
      box(c, r[0], r[1] + (1 - p) * 20, r[2], r[3], color, `${color}${i === 2 ? '55' : '1e'}`, 6);
      c.globalAlpha = 1;
    });
    const x = 120 + Math.sin(t) * 90 + 140;
    const y = 170 + Math.cos(t * 1.4) * 46;
    c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + 18); c.lineTo(x + 5, y + 13); c.lineTo(x + 13, y + 13); c.closePath();
    c.fillStyle = '#fff'; c.fill();
  },
  // Build, test, ship.
  pipeline(c, t, color) {
    const p = (t % 5) / 4;
    ['COMMIT', 'BUILD', 'TEST', 'SHIP'].forEach((name, i) => {
      const x = 66 + i * 116;
      const done = p >= i / 3;
      if (i < 3) {
        line(c, x + 26, 135, x + 90, 135, '#ffffff2b', 3);
        line(c, x + 26, 135, x + 26 + 64 * clamp(p * 3 - i), 135, color, 3);
      }
      circle(c, x, 135, 26, done ? color : '#0c1118', done ? color : '#ffffff40');
      label(c, done ? '✓' : String(i + 1), x, 141, done ? '#05070a' : '#8d99a7', 16, 'center');
      label(c, name, x, 186, done ? '#fff' : '#7f8b99', 11, 'center');
    });
  }
};

// `fit` shrinks the drawing to leave room for text laid over the screen.
export function createPlayer(canvas, fit = 1) {
  const context = canvas.getContext('2d');
  const still = window.matchMedia('(prefers-reduced-motion: reduce)');
  let frame = 0;
  let name = 'code';
  let color = '#18c7dc';
  let start = 0;
  let onTick;

  const paint = t => {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    if (canvas.width !== W * ratio) { canvas.width = W * ratio; canvas.height = H * ratio; }
    const c = context;
    c.setTransform(ratio, 0, 0, ratio, 0, 0);
    c.lineWidth = 1.5;
    c.fillStyle = '#080b10';
    c.fillRect(0, 0, W, H);
    const glow = c.createRadialGradient(W * 0.6, H * 0.45, 0, W * 0.6, H * 0.45, W * 0.6);
    glow.addColorStop(0, `${color}30`);
    glow.addColorStop(1, `${color}00`);
    c.fillStyle = glow;
    c.fillRect(0, 0, W, H);
    for (let x = (t * 6) % 24; x < W; x += 24) line(c, x, 0, x, H, '#ffffff08', 1);
    for (let y = 0; y < H; y += 24) line(c, 0, y, W, y, '#ffffff08', 1);
    // Slow camera drift so it reads as footage.
    const zoom = 1.035 + Math.sin(t * 0.35) * 0.025;
    c.translate(W / 2 + Math.sin(t * 0.23) * 5, H / 2);
    c.scale(zoom * fit, zoom * fit);
    c.translate(-W / 2, -H / 2);
    (SCENES[name] || SCENES.code)(c, t, color);
    onTick?.(t);
  };

  const tick = now => {
    start ||= now;
    // Stop by itself if the view has been removed.
    if (!canvas.isConnected) { frame = 0; return; }
    paint((now - start) / 1000);
    frame = requestAnimationFrame(tick);
  };

  const stop = () => { cancelAnimationFrame(frame); frame = 0; };

  return {
    stop,
    play(nextName, nextColor, tickHandler) {
      if (nextName !== name || nextColor !== color) start = 0;
      name = nextName;
      color = nextColor;
      onTick = tickHandler;
      if (still.matches) { stop(); paint(4.4); return; }
      if (!frame) frame = requestAnimationFrame(tick);
    }
  };
}
