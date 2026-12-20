// Scroll story (progress bar, reveal-on-scroll, current-role marker, hero fade), the skill-tree
// screen lock, and the footer orb. Everything here is additive: if it never ran, the page would
// still read correctly. No layout is read on scroll except where the lock needs it.

const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function bindScrollStory({ container, scroller, chapters }) {
  const reduced = prefersReducedMotion();

  const progress = document.createElement('div');
  progress.className = 'career-progress';
  progress.setAttribute('aria-hidden', 'true');
  progress.innerHTML = '<i></i>';
  container.append(progress);
  const progressBar = progress.firstElementChild;

  const scrollToChapter = chapter => {
    const top = chapter.element.getBoundingClientRect().top - scroller.getBoundingClientRect().top + scroller.scrollTop;
    scroller.scrollTo({ top, behavior: reduced ? 'auto' : 'smooth' });
  };

  // Fade sections in as they arrive. Content is never dimmed afterwards.
  if (!reduced && 'IntersectionObserver' in window) {
    container.classList.add('has-reveal');
    const reveal = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        setTimeout(() => entry.target.classList.add('is-settled'), 1600);
        reveal.unobserve(entry.target);
      });
    }, { root: scroller, threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    container.querySelectorAll('[data-reveal]').forEach(target => reveal.observe(target));
  }

  // The role crossing the middle of the window gets the accent line (an observer, not a scroll handler).
  if ('IntersectionObserver' in window) {
    const current = new IntersectionObserver(entries => {
      entries.forEach(entry => entry.target.classList.toggle('is-current', entry.isIntersecting));
    }, { root: scroller, rootMargin: '-42% 0px -42% 0px' });
    container.querySelectorAll('.career-role').forEach(role => current.observe(role));
  }

  // The top bar turns dark while a dark section (skill tree, closing) is under it.
  if ('IntersectionObserver' in window) {
    const dark = new Set();
    const surface = new IntersectionObserver(entries => {
      entries.forEach(entry => (entry.isIntersecting ? dark.add(entry.target) : dark.delete(entry.target)));
      container.classList.toggle('on-dark', dark.size > 0);
    }, { root: scroller, rootMargin: '0px 0px -96% 0px' });
    container.querySelectorAll('.st-lock, .career-closing').forEach(section => surface.observe(section));
  }

  // Scroll-linked: progress bar and the hero easing away. One cached measurement, writes only on change.
  const opening = container.querySelector('.career-opening');
  let heroHeight = 1;
  let lastProgress = -1;
  let lastLeave = -1;
  let scheduled = 0;
  const measure = () => { heroHeight = Math.max(1, opening ? opening.offsetHeight : 1); };
  const update = () => {
    scheduled = 0;
    const top = scroller.scrollTop;
    const range = scroller.scrollHeight - scroller.clientHeight;
    const amount = range > 0 ? clamp(top / range) : 0;
    if (Math.abs(amount - lastProgress) > 0.0005) {
      lastProgress = amount;
      progressBar.style.transform = `scaleX(${amount.toFixed(4)})`;
    }
    if (opening) {
      const leave = clamp(top / heroHeight);
      if (Math.abs(leave - lastLeave) > 0.004) {
        lastLeave = leave;
        opening.style.setProperty('--hero-p', leave.toFixed(3));
      }
    }
  };
  const schedule = () => { if (!scheduled) scheduled = requestAnimationFrame(update); };
  scroller.addEventListener('scroll', schedule, { passive: true });
  new ResizeObserver(() => { measure(); schedule(); }).observe(scroller);
  measure();
  update();
  return { update, scrollToChapter };
}

// Skill-tree lock. Scrolling the tree into view snaps it to fill the window and holds the page there,
// so it can be explored like a game screen. It is never a trap:
//   - "Continue" button, Esc (when not zoomed in), PageUp/PageDown/Home/End
//   - scrolling on: the wheel fills a meter along the bottom edge; at full the page moves on
//   - anything else that moves the page (scrollbar, "View project", Tab to another section) releases it
// It is off for reduced motion, touch devices, and windows too small for the full-screen layout.
export function bindSkillLock({ container, scroller, section, tree, onChange }) {
  const THRESHOLD = 420;   // px of wheel travel needed to leave
  const ENGAGE = 0.4;      // engage once the section is within this fraction of the window
  const ARM = 0.5;         // and re-arm once it is this far away again
  const coarse = window.matchMedia('(pointer: coarse)').matches;
  const reduced = prefersReducedMotion();

  let locked = false;
  let armed = true;
  let snapping = false;
  let lockTop = 0;
  let acc = 0;
  let settled = false;
  let lockedAt = 0;
  let lastWheel = 0;
  let decayTimer = 0;
  let snapTimer = 0;
  let frame = 0;

  const enabled = () => !reduced && !coarse && section.classList.contains('is-locked');
  const offset = () => section.getBoundingClientRect().top - scroller.getBoundingClientRect().top;
  const paint = amount => {
    tree.style.setProperty('--leave', amount.toFixed(3));
    tree.classList.toggle('is-leaving', amount > 0.04);
  };
  const jump = () => {
    const off = offset();
    if (Math.abs(off) > 1) scroller.scrollTo({ top: scroller.scrollTop + off, behavior: 'instant' });
    lockTop = scroller.scrollTop;
  };

  const engage = () => {
    locked = true;
    armed = false;
    snapping = true;
    settled = false;
    acc = 0;
    lockedAt = lastWheel = performance.now();
    tree.classList.add('is-engaged');
    onChange?.(true);
    lockTop = scroller.scrollTop + offset();
    scroller.scrollTo({ top: lockTop, behavior: 'smooth' });
    clearTimeout(snapTimer);
    snapTimer = setTimeout(() => { snapping = false; if (locked) jump(); }, 900);
    tree.focus({ preventScroll: true });
  };

  const release = direction => {
    if (!locked) return;
    locked = false;
    armed = false;
    snapping = false;
    acc = 0;
    clearTimeout(snapTimer);
    clearTimeout(decayTimer);
    paint(0);
    tree.classList.remove('is-engaged');
    onChange?.(false);
    if (!direction) return;
    const base = scroller.scrollTop + offset();
    const target = direction > 0 ? base + section.offsetHeight : base - scroller.clientHeight * 0.55;
    scroller.scrollTo({ top: Math.max(0, target), behavior: 'smooth' });
  };

  const check = () => {
    frame = 0;
    if (!enabled()) { release(0); return; }
    const top = offset();
    if (locked) {
      if (snapping) {
        if (Math.abs(top) < 2) { snapping = false; clearTimeout(snapTimer); lockTop = scroller.scrollTop; }
      } else if (Math.abs(scroller.scrollTop - lockTop) > 6) {
        release(0); // something else moved the page: let it
      }
      return;
    }
    const view = scroller.clientHeight;
    if (!armed) { if (Math.abs(top) >= view * ARM) armed = true; return; }
    if (Math.abs(top) < view * ENGAGE) engage();
  };
  scroller.addEventListener('scroll', () => { if (!frame) frame = requestAnimationFrame(check); }, { passive: true });

  // While locked the wheel never scrolls the page. Momentum from the approach is ignored until
  // the wheel has been quiet for a moment, then a deliberate scroll fills the meter.
  scroller.addEventListener('wheel', event => {
    if (!locked || event.ctrlKey) return;
    event.preventDefault();
    const now = performance.now();
    const gap = now - lastWheel;
    lastWheel = now;
    if (!settled) {
      if (gap > 160 && now - lockedAt > 500) settled = true;
      else return;
    }
    let delta = event.deltaY;
    if (event.deltaMode === 1) delta *= 16;
    else if (event.deltaMode === 2) delta *= scroller.clientHeight;
    acc = clamp(acc + delta, -THRESHOLD, THRESHOLD);
    paint(Math.abs(acc) / THRESHOLD);
    clearTimeout(decayTimer);
    decayTimer = setTimeout(() => { acc = 0; paint(0); }, 320);
    if (Math.abs(acc) >= THRESHOLD) release(Math.sign(acc));
  }, { passive: false });

  // Capture phase, so Esc is seen before the tree uses it to zoom back out.
  container.addEventListener('keydown', event => {
    if (!locked) return;
    const key = event.key;
    if (key === 'Escape') {
      if (tree.isZoomed?.()) return;
      event.preventDefault();
      release(1);
    } else if (key === 'PageDown' || key === 'End') {
      event.preventDefault();
      release(1);
    } else if (key === 'PageUp' || key === 'Home') {
      event.preventDefault();
      release(-1);
    } else if ((key === ' ' || key === 'ArrowDown' || key === 'ArrowUp') && !event.target.closest('button, a, input, textarea, [role="button"]')) {
      event.preventDefault();
    }
  }, true);

  // Tabbing out of the section is a way out too.
  container.addEventListener('focusin', event => {
    if (locked && !section.contains(event.target)) release(0);
  });

  new ResizeObserver(() => {
    if (!locked) return;
    if (!enabled()) release(0);
    else jump();
  }).observe(scroller);

  return { release: () => release(1), isLocked: () => locked };
}

// --- Footer orb: one small self-contained 3D scene (canvas 2D, no libraries) ---------------
// Drag to spin, hover to light up nearby points. The toggle turns it off completely, it pauses
// when off-screen or in a hidden tab, and it drops to 1x resolution if frames run slow.
export function bindFooterOrb({ footer, colors }) {
  const canvas = footer.querySelector('.career-orb');
  const toggle = footer.querySelector('[data-orb-toggle]');
  if (!canvas || !toggle) return;
  const ctx = canvas.getContext('2d');
  const palette = colors.length ? colors : ['#18c7dc'];
  const unit = v => { const l = Math.hypot(v[0], v[1], v[2]); return [v[0] / l, v[1] / l, v[2] / l]; };

  // Icosphere: an icosahedron subdivided once (42 points, 120 edges).
  const phi = (1 + Math.sqrt(5)) / 2;
  const verts = [[-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0], [0, -1, phi], [0, 1, phi],
    [0, -1, -phi], [0, 1, -phi], [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1]].map(unit);
  const base = [[0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8],
    [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]];
  const midpoints = new Map();
  const midpoint = (a, b) => {
    const key = a < b ? `${a}_${b}` : `${b}_${a}`;
    if (!midpoints.has(key)) {
      verts.push(unit([verts[a][0] + verts[b][0], verts[a][1] + verts[b][1], verts[a][2] + verts[b][2]]));
      midpoints.set(key, verts.length - 1);
    }
    return midpoints.get(key);
  };
  const faces = base.flatMap(([a, b, c]) => {
    const ab = midpoint(a, b);
    const bc = midpoint(b, c);
    const ca = midpoint(c, a);
    return [[a, ab, ca], [b, bc, ab], [c, ca, bc], [ab, bc, ca]];
  });
  const edgeKeys = new Set();
  faces.forEach(([a, b, c]) => [[a, b], [b, c], [c, a]].forEach(([p, q]) => edgeKeys.add(p < q ? p * 1000 + q : q * 1000 + p)));
  const edges = [...edgeKeys].map(key => [Math.floor(key / 1000), key % 1000]);
  const projected = verts.map(() => ({ x: 0, y: 0, z: 0, s: 1, hot: 0 }));
  const order = verts.map((_, i) => i);

  let on = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let visible = false;
  let running = false;
  let frame = 0;
  let last = 0;
  let slow = 16;
  let dpr = Math.min(2, window.devicePixelRatio || 1);
  let w = 0;
  let h = 0;
  let yaw = 0.6;
  let pitch = -0.35;
  let vyaw = 0.0035;
  let vpitch = 0;
  let dragging = false;
  let lastX = 0;
  let lastY = 0;
  let lastMove = 0;
  const cursor = { x: -999, y: -999, amount: 0, target: 0 };

  const draw = now => {
    ctx.clearRect(0, 0, w, h);
    if (!on || !w) return;
    const wide = w >= 760;
    const cx = wide ? w * 0.72 : w * 0.5;
    const cy = h * 0.5;
    const R = wide ? Math.min(h * 0.36, w * 0.21) : Math.min(w, h) * 0.3;
    const cosY = Math.cos(yaw);
    const sinY = Math.sin(yaw);
    const cosX = Math.cos(pitch);
    const sinX = Math.sin(pitch);
    cursor.amount += (cursor.target - cursor.amount) * 0.08;

    verts.forEach((v, i) => {
      const x1 = v[0] * cosY + v[2] * sinY;
      const z1 = -v[0] * sinY + v[2] * cosY;
      const y2 = v[1] * cosX - z1 * sinX;
      const z2 = v[1] * sinX + z1 * cosX;
      const s = 3.2 / (3.2 - z2);
      const p = projected[i];
      p.x = cx + x1 * R * s;
      p.y = cy + y2 * R * s;
      p.z = z2;
      p.s = s;
      p.hot = cursor.amount > 0.01 ? clamp(1 - Math.hypot(p.x - cursor.x, p.y - cursor.y) / 150) * cursor.amount : 0;
    });

    // Dashed orbit with one satellite.
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-0.38);
    ctx.setLineDash([2, 10]);
    ctx.strokeStyle = 'rgba(255,255,255,.22)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.ellipse(0, 0, R * 1.45, R * 0.42, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    const angle = now / 2600;
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(Math.cos(angle) * R * 1.45, Math.sin(angle) * R * 0.42, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.lineWidth = 1;
    edges.forEach(([a, b]) => {
      const pa = projected[a];
      const pb = projected[b];
      const depth = ((pa.z + pb.z) / 2 + 1) / 2;
      const hot = Math.max(pa.hot, pb.hot);
      ctx.strokeStyle = hot > 0.05 ? palette[a % palette.length] : '#9fb4c8';
      ctx.globalAlpha = 0.08 + depth * 0.3 + hot * 0.55;
      ctx.beginPath();
      ctx.moveTo(pa.x, pa.y);
      ctx.lineTo(pb.x, pb.y);
      ctx.stroke();
    });

    order.sort((i, j) => projected[i].z - projected[j].z);
    order.forEach(i => {
      const p = projected[i];
      const depth = (p.z + 1) / 2;
      const radius = 2.2 + depth * 2.8 + p.hot * 6;
      const color = palette[i % palette.length];
      ctx.fillStyle = color;
      ctx.globalAlpha = 0.45 + depth * 0.55;
      ctx.beginPath();
      ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
      ctx.fill();
      if (p.hot > 0.2) {
        ctx.strokeStyle = color;
        ctx.globalAlpha = p.hot * 0.5;
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius + 6, 0, Math.PI * 2);
        ctx.stroke();
      }
    });
    ctx.globalAlpha = 1;
  };

  const resize = () => {
    const bounds = footer.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    w = bounds.width;
    h = bounds.height;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (!running) draw(performance.now());
  };

  const step = dt => {
    const k = Math.min(3, dt / 16.7);
    if (!dragging) {
      yaw += vyaw * k;
      pitch += vpitch * k;
      vyaw += (0.0035 - vyaw) * 0.02 * k;
      vpitch *= 0.95 ** k;
      pitch += (-0.35 - pitch) * 0.01 * k;
    }
    pitch = clamp(pitch, -1.2, 1.2);
  };

  const loop = now => {
    if (!running) return;
    const dt = last ? now - last : 16.7;
    last = now;
    slow = slow * 0.95 + dt * 0.05;
    if (slow > 30 && dpr > 1) { dpr = 1; slow = 16; resize(); }
    step(dt);
    draw(now);
    frame = requestAnimationFrame(loop);
  };

  const sync = () => {
    const should = on && visible && !document.hidden;
    if (should && !running) {
      running = true;
      last = 0;
      frame = requestAnimationFrame(loop);
    } else if (!should && running) {
      running = false;
      cancelAnimationFrame(frame);
    }
    if (!on) ctx.clearRect(0, 0, w, h);
  };

  const paint = () => {
    toggle.setAttribute('aria-pressed', String(on));
    toggle.querySelector('b').textContent = on ? 'ON' : 'OFF';
    footer.classList.toggle('orb-off', !on);
  };
  toggle.addEventListener('click', () => {
    on = !on;
    paint();
    sync();
    if (on) draw(performance.now());
  });

  footer.addEventListener('pointermove', event => {
    const bounds = canvas.getBoundingClientRect();
    cursor.x = event.clientX - bounds.left;
    cursor.y = event.clientY - bounds.top;
    cursor.target = event.pointerType === 'touch' ? 0 : 1;
    if (!dragging) return;
    const dx = event.clientX - lastX;
    const dy = event.clientY - lastY;
    lastX = event.clientX;
    lastY = event.clientY;
    lastMove = performance.now();
    yaw += dx * 0.009;
    pitch += dy * 0.009;
    vyaw = dx * 0.009;
    vpitch = dy * 0.009;
  });
  footer.addEventListener('pointerleave', () => { cursor.target = 0; });
  footer.addEventListener('pointerdown', event => {
    if (!on || event.target.closest('a, button')) return;
    dragging = true;
    lastX = event.clientX;
    lastY = event.clientY;
    lastMove = performance.now();
    footer.classList.add('is-dragging');
  });
  const release = () => {
    if (!dragging) return;
    dragging = false;
    footer.classList.remove('is-dragging');
    // A pause before letting go means no fling.
    if (performance.now() - lastMove > 80) { vyaw = 0.0035; vpitch = 0; }
  };
  window.addEventListener('pointerup', release);
  window.addEventListener('pointercancel', release);

  new ResizeObserver(resize).observe(footer);
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); }).observe(footer);
  document.addEventListener('visibilitychange', sync);
  paint();
  resize();
  sync();
}