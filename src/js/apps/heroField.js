// Hero backdrop: a calm constellation that foreshadows the skill tree.
// At rest it is one quiet ink colour. Near the pointer, nodes light up in the six branch colours.
// Cheap by design: lines are batched into a few strokes, distances are compared squared,
// the canvas is capped at 1.5x, and it only runs while visible.

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const LEVELS = 3; // line brightness buckets: one stroke each

// Walk up until a visible background colour is found, then decide if it is dark.
function isDarkSurface(element) {
  for (let node = element; node; node = node.parentElement) {
    const match = getComputedStyle(node).backgroundColor.match(/rgba?\(([^)]+)\)/);
    if (!match) continue;
    const [r, g, b, a = 1] = match[1].split(',').map(Number);
    if (a < 0.5) continue;
    return (0.299 * r + 0.587 * g + 0.114 * b) < 128;
  }
  return false;
}

export function createHeroField(host, colors) {
  const canvas = document.createElement('canvas');
  canvas.className = 'career-field';
  canvas.setAttribute('aria-hidden', 'true');
  host.prepend(canvas);
  const ctx = canvas.getContext('2d');

  const palette = colors.length ? colors : ['#617d4b'];
  let width = 0;
  let height = 0;
  let dpr = 1;
  let nodes = [];
  let running = false;
  let visible = false;
  let frame = 0;
  let ink = '97,125,75';
  let idle = '#617d4b';
  let lineAlpha = [0.07, 0.13, 0.2];
  const pointer = { x: 0, y: 0, tx: 0, ty: 0, active: 0, target: 0 };

  const wanted = () => Math.round(clamp((width * height) / 15000, 26, 64));

  const resize = () => {
    const bounds = host.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    const scaleX = width ? bounds.width / width : 1;
    const scaleY = height ? bounds.height / height : 1;
    dpr = Math.min(1.5, window.devicePixelRatio || 1);
    width = bounds.width;
    height = bounds.height;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const dark = isDarkSurface(host);
    ink = dark ? '255,255,255' : '42,56,36';
    idle = dark ? '#9fb4c8' : '#617d4b';
    lineAlpha = dark ? [0.09, 0.17, 0.27] : [0.09, 0.16, 0.25];

    // Nodes keep their place when the window is resized; they are only re-seeded when the area changes a lot.
    const target = wanted();
    if (nodes.length && Math.abs(nodes.length - target) / target < 0.3) {
      nodes.forEach(node => { node.x *= scaleX; node.y *= scaleY; });
    } else {
      // A jittered grid, so the field spreads evenly instead of clumping.
      const cols = Math.max(1, Math.round(Math.sqrt(target * width / height)));
      const rows = Math.max(1, Math.ceil(target / cols));
      nodes = Array.from({ length: target }, (_, i) => ({
        x: ((i % cols) + 0.5 + (Math.random() - 0.5) * 0.85) * (width / cols),
        y: (Math.floor(i / cols) + 0.5 + (Math.random() - 0.5) * 0.85) * (height / rows),
        vx: (Math.random() - 0.5) * 0.2,
        vy: (Math.random() - 0.5) * 0.2,
        z: 0.35 + Math.random() * 0.65,
        r: 1.4 + Math.random() * 1.8,
        color: palette[i % palette.length],
        phase: Math.random() * Math.PI * 2,
        px: 0, py: 0, hot: 0
      }));
    }
    if (!running) draw(0);
  };

  const draw = time => {
    ctx.clearRect(0, 0, width, height);
    pointer.x += (pointer.tx - pointer.x) * 0.08;
    pointer.y += (pointer.ty - pointer.y) * 0.08;
    pointer.active += (pointer.target - pointer.active) * 0.06;
    const shiftX = (pointer.x - width / 2) / width;
    const shiftY = (pointer.y - height / 2) / height;
    const link = Math.min(170, Math.max(110, width / 8));
    const link2 = link * link;
    const near2 = 190 * 190;
    const glow = pointer.active > 0.01;

    // Positions for this frame, and how close each node is to the pointer.
    for (let i = 0; i < nodes.length; i += 1) {
      const node = nodes[i];
      let x = node.x + shiftX * -46 * node.z + Math.sin(time / 1800 + node.phase) * 6 * node.z;
      let y = node.y + shiftY * -36 * node.z + Math.cos(time / 2100 + node.phase) * 5 * node.z;
      node.hot = 0;
      if (glow) {
        const dx = pointer.x - x;
        const dy = pointer.y - y;
        const d2 = dx * dx + dy * dy;
        if (d2 < near2) {
          const distance = Math.sqrt(d2);
          const pull = (1 - distance / 220) * 26 * pointer.active * node.z;
          if (pull > 0) { x += (dx / (distance || 1)) * pull; y += (dy / (distance || 1)) * pull; }
          node.hot = clamp(1 - distance / 160) * pointer.active;
        }
      }
      node.px = x;
      node.py = y;
    }

    // Links: one path and one stroke per brightness level, not one per pair.
    const paths = Array.from({ length: LEVELS }, () => new Path2D());
    for (let i = 0; i < nodes.length; i += 1) {
      const a = nodes[i];
      for (let j = i + 1; j < nodes.length; j += 1) {
        const b = nodes[j];
        const dx = a.px - b.px;
        if (dx > link || dx < -link) continue;
        const dy = a.py - b.py;
        const d2 = dx * dx + dy * dy;
        if (d2 > link2) continue;
        const level = Math.min(LEVELS - 1, Math.floor((1 - Math.sqrt(d2) / link) * LEVELS));
        paths[level].moveTo(a.px, a.py);
        paths[level].lineTo(b.px, b.py);
      }
    }
    ctx.lineWidth = 1;
    for (let level = 0; level < LEVELS; level += 1) {
      ctx.strokeStyle = `rgba(${ink},${lineAlpha[level]})`;
      ctx.stroke(paths[level]);
    }

    // Idle nodes: two batched fills (far and near layers).
    const far = new Path2D();
    const close = new Path2D();
    for (let i = 0; i < nodes.length; i += 1) {
      const node = nodes[i];
      if (node.hot > 0.02) continue;
      const target = node.z > 0.7 ? close : far;
      target.moveTo(node.px + node.r, node.py);
      target.arc(node.px, node.py, node.r * (0.8 + node.z * 0.4), 0, Math.PI * 2);
    }
    ctx.fillStyle = idle;
    ctx.globalAlpha = 0.34;
    ctx.fill(far);
    ctx.globalAlpha = 0.6;
    ctx.fill(close);

    // Nodes near the pointer light up in their branch colour, with a thread back to the cursor.
    if (glow) {
      for (let i = 0; i < nodes.length; i += 1) {
        const node = nodes[i];
        if (node.hot <= 0.02) continue;
        ctx.strokeStyle = node.color;
        ctx.fillStyle = node.color;
        ctx.globalAlpha = node.hot * 0.5;
        ctx.beginPath();
        ctx.moveTo(node.px, node.py);
        ctx.lineTo(pointer.x, pointer.y);
        ctx.stroke();
        ctx.globalAlpha = 0.45 + node.hot * 0.55;
        ctx.beginPath();
        ctx.arc(node.px, node.py, node.r * (1 + node.hot * 1.6), 0, Math.PI * 2);
        ctx.fill();
        if (node.hot > 0.25) {
          ctx.globalAlpha = node.hot * 0.4;
          ctx.beginPath();
          ctx.arc(node.px, node.py, node.r * 2.4 + 5, 0, Math.PI * 2);
          ctx.stroke();
        }
      }
    }
    ctx.globalAlpha = 1;

    // Slow drift, wrapping at the edges.
    for (let i = 0; i < nodes.length; i += 1) {
      const node = nodes[i];
      node.x += node.vx;
      node.y += node.vy;
      if (node.x < -20) node.x = width + 20;
      else if (node.x > width + 20) node.x = -20;
      if (node.y < -20) node.y = height + 20;
      else if (node.y > height + 20) node.y = -20;
    }
  };

  const loop = time => {
    if (!running) return;
    draw(time);
    frame = requestAnimationFrame(loop);
  };
  const start = () => {
    if (running || prefersReducedMotion() || !visible || document.hidden) return;
    running = true;
    frame = requestAnimationFrame(loop);
  };
  const stop = () => {
    running = false;
    cancelAnimationFrame(frame);
  };

  host.addEventListener('pointermove', event => {
    if (event.pointerType === 'touch') return;
    const bounds = host.getBoundingClientRect();
    pointer.tx = event.clientX - bounds.left;
    pointer.ty = event.clientY - bounds.top;
    if (!pointer.target) {
      pointer.x = pointer.tx;
      pointer.y = pointer.ty;
    }
    pointer.target = 1;
  });
  host.addEventListener('pointerleave', () => { pointer.target = 0; });

  new ResizeObserver(resize).observe(host);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) start();
    else stop();
  }).observe(host);
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
  resize();
  if (prefersReducedMotion()) draw(0);

  return { stop, start };
}