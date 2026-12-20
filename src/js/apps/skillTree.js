// Radial skill tree: a segmented ring with one branch per discipline.
// "Overview" shows every branch; "Focus" rotates and zooms into one.

import { createPlayer } from './scenes.js';
import { bindEdgeResponse } from './edgeResponse.js';

const esc = value => String(value).replace(/[&<>"']/g, c => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[c]);

const RING = 135;
const HUB = 195;
const STEP = 50;
const rad = deg => deg * Math.PI / 180;
const mix = (a, b, t) => a + (b - a) * t;

// First skill is the hub; the rest grow along up to three lanes.
function layoutBranch(count) {
  const lanes = count === 3 ? [-1, 1] : [0, -1, 1];
  return Array.from({ length: count }, (_, i) => {
    if (i === 0) return { lane: 0, r: HUB, parent: null };
    const level = Math.floor((i - 1) / lanes.length) + 1;
    return {
      lane: lanes[(i - 1) % lanes.length],
      r: HUB + level * STEP,
      parent: i <= lanes.length ? 0 : i - lanes.length
    };
  });
}

// Line icons on a 24px grid, drawn by concept rather than brand logos.
const ICONS = {
  Python: 'M8 8 4 12l4 4M16 8l4 4-4 4M13.5 5l-3 14',
  PHP: 'M9 4C6 4 8 11 4 12c4 1 2 8 5 8M15 4c3 0 1 7 5 8-4 1-2 8-5 8',
  JavaScript: 'M13 3 5 14h6l-1 7 9-11h-6z',
  TypeScript: 'M4 5h10M9 5v14M20 9c-5-2-6 4-2 5s2 6-3 4',
  Rust: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8M12 2v4M12 18v4M2 12h4M18 12h4M5 5l3 3M16 16l3 3M19 5l-3 3M8 16l-3 3',
  SQL: 'M4 5h16v14H4zM4 10h16M4 15h16M10 10v9',
  Laravel: 'M12 3 3 8l9 5 9-5zM3 12l9 5 9-5M3 16l9 5 9-5',
  'CodeIgniter 4': 'M12 3c1 5 7 6 6 12a6 6 0 0 1-12 0c0-4 3-4 3-8 2 1 3 3 3 5 2-2 1-6 0-9',
  FastAPI: 'M13 4 7 13h5l-1 7 6-9h-5zM3 8h3M2 13h3M19 16h3',
  'REST APIs': 'M4 8h14l-4-4M20 16H6l4 4',
  Pydantic: 'M12 3 4 6v6c0 5 4 8 8 9 4-1 8-4 8-9V6zM8 12l3 3 5-6',
  SQLAlchemy: 'M9 3h6M10 3v6l-5 9c-1 2 0 3 2 3h10c2 0 3-1 2-3l-5-9V3M8 15h8',
  Alembic: 'M6 4v16M6 8h6c4 0 6 3 6 8M15 13l3 3 3-3',
  MVC: 'M9 3h6v6H9zM3 15h6v6H3zM15 15h6v6h-6zM12 9v3M6 15v-3h12v3',
  RBAC: 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M2 21c0-8 11-8 13-3M18 13l3 3-4 5-3-3',
  'React.js': 'M12 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4M12 7c13 0 13 10 0 10S-1 7 12 7M16 9c6 11-2 16-8 5S8-2 16 9',
  HTML5: 'M4 4h16l-2 14-6 3-6-3zM9 9h6l-.5 5-2.5 1-2.5-1',
  CSS3: 'M12 3c5 6 7 9 7 12a7 7 0 0 1-14 0c0-3 2-6 7-12M9 15c0 2 1 3 3 3',
  Bootstrap: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h16v7H4z',
  PostgreSQL: 'M12 3c-4 0-8 1-8 3s4 3 8 3 8-1 8-3-4-3-8-3M4 6v12c0 2 4 3 8 3s8-1 8-3V6M4 12c0 2 4 3 8 3s8-1 8-3',
  MySQL: 'M3 5h18v6H3zM3 13h18v6H3zM7 8h.1M7 16h.1M11 8h6M11 16h6',
  Neo4j: 'M6 4a3 3 0 1 0 0 6 3 3 0 0 0 0-6M18 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6M9 15a3 3 0 1 0 0 6 3 3 0 0 0 0-6M9 8l6 1M16 12l-5 4M7 10l1 5',
  pgvector: 'M4 20 19 5M11 5h8v8M4 20V8M4 20h12',
  'Full-Text Search': 'M10 4a6 6 0 1 0 0 12 6 6 0 0 0 0-12M15 15l6 6M7 9h6M7 12h4',
  'Change Data Capture (CDC)': 'M20 8a8 8 0 0 0-15 1M4 4v5h5M4 16a8 8 0 0 0 15-1M20 20v-5h-5',
  'Write-Ahead Logging (WAL)': 'M6 3h9l4 4v14H6zM14 3v5h5M9 12h7M9 16h7',
  Authentication: 'M6 11h12v10H6zM8 11V8a4 4 0 0 1 8 0v3M12 15v3',
  'Background Workers': 'M12 3a9 9 0 1 0 9 9M12 7v5l3 3M17 3h4v4',
  Docker: 'M4 11h4v4H4zM9 11h4v4H9zM14 11h4v4h-4zM9 6h4v4H9zM3 17c3 4 14 4 18-4',
  Git: 'M6 3a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5M6 16a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5M18 7a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5M6 8v8M18 12c0 4-6 3-10 6',
  Postman: 'M21 3 3 10l8 3 3 8zM11 13l10-10'
};
const FALLBACK_ICON = 'M12 3 21 12l-9 9-9-9z';
const DISCIPLINE_SCENES = ['code', 'api', 'ui', 'thesagra', 'mnemosyne', 'pipeline'];

// A dotted isometric city, generated once from a fixed seed.
function cityPath() {
  let seed = 11;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  let d = '';
  const point = (x, y) => { d += `M${x.toFixed(0)} ${y.toFixed(0)}h1.5v1.5h-1.5z`; };
  for (let row = 0; row < 12; row += 1) {
    for (let col = 0; col < 12; col += 1) {
      if (random() < 0.3) continue;
      const x = 520 + (col - row) * 62;
      const y = -10 + (col + row) * 34;
      if (x < -60 || x > 1100) continue;
      const size = 20 + random() * 22;
      const height = 14 + random() ** 3 * 170;
      for (let a = 0; a <= size; a += 6) {
        for (let h = 0; h < height; h += 8) {
          point(x - a, y - a * 0.5 - h);
          if (a) point(x + a, y - a * 0.5 - h * 1);
        }
        for (let b = 0; b <= size; b += 7) point(x - a + b, y - (a + b) * 0.5 - height);
      }
    }
  }
  return d;
}

export function createSkillTree({ groups, getLabel, getEvidence, onViewProject, onContinue }) {
  const sector = 360 / groups.length;
  const baseAngle = index => -90 + index * sector;
  const branches = groups.map(group => layoutBranch(group.skills.length));
  const evidence = groups.map(group => group.skills.map(skill => getEvidence(skill, group)));
  const total = groups.reduce((sum, group) => sum + group.skills.length, 0);
  const proven = evidence.flat().filter(item => item.kind !== 'listed').length;

  const element = document.createElement('section');
  element.className = 'st';
  element.setAttribute('aria-labelledby', 'st-title');
  element.tabIndex = -1; // lets the lock hand keyboard focus to the section
  element.innerHTML = `
    <div class="st-intro">
      <span class="st-eyebrow">03 / SKILL TREE</span>
      <h2 id="st-title">Skills in <em>context.</em></h2>
    </div>
    <div class="st-frame">
      <svg class="st-city" viewBox="0 0 1040 720" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path d="${cityPath()}"/></svg>
      <div class="st-watermark" aria-hidden="true"></div>
      <nav class="st-rail" aria-label="Skill branches">
        ${groups.map((group, i) => `<button type="button" data-group="${i}" aria-pressed="false" style="--c:${group.color}"><i aria-hidden="true"></i><span>${esc(group.title)}</span><small aria-hidden="true">${String(group.skills.length).padStart(2, '0')}</small></button>`).join('')}
      </nav>
      <div class="st-topbar">
        <button type="button" class="st-step" data-step="-1"><b aria-hidden="true">‹</b><span></span></button>
        <div class="st-title">
          <div class="st-dots">${groups.map((group, i) => `<button type="button" data-group="${i}" aria-label="${esc(group.title)}" style="--c:${group.color}"></button>`).join('')}</div>
          <h3 aria-live="polite"></h3>
        </div>
        <button type="button" class="st-step" data-step="1"><span></span><b aria-hidden="true">›</b></button>
      </div>

      <svg class="st-stage" role="group" aria-label="Interactive skill tree">
        <path class="st-cone"/>
        <circle class="st-orbit"/>
        <g class="st-links">${groups.map((group, g) => `<g data-cluster="${g}" style="--c:${group.color}">${group.skills.map((_, i) => `<line data-link="${i}" pathLength="1"/>`).join('')}</g>`).join('')}</g>
        <g class="st-ring">${groups.map((group, g) => `<path data-group="${g}" style="--c:${group.color}"><title>${esc(group.title)}</title></path>`).join('')}</g>
        <g class="st-core"><text class="st-core-name"></text><text class="st-core-count" dy="22"></text></g>
        <g class="st-nodes">${groups.map((group, g) => `<g data-cluster="${g}" style="--c:${group.color}">${group.skills.map((skill, i) => `
          <g class="st-node is-${evidence[g][i].kind}" role="button" data-group="${g}" data-skill="${i}" aria-label="${esc(skill)}, ${esc(group.title)}">
            <g class="st-pop" style="--d:${g * 70 + i * 55}ms">
              <circle class="st-halo"/><circle class="st-dot"/>
              <path class="st-icon" d="${ICONS[skill] || FALLBACK_ICON}"/>
              <text class="st-name">${esc(skill)}</text>
            </g>
          </g>`).join('')}</g>`).join('')}</g>
      </svg>

      <div class="st-toolbar">
        <ul class="st-legend">
          <li><i class="is-project"></i>Used in a project</li>
          <li><i class="is-work"></i>Used at work</li>
          <li><i class="is-listed"></i>In my toolkit</li>
        </ul>
        <button type="button" class="st-view"></button>
        <button type="button" class="st-continue">Continue <span aria-hidden="true">↓</span></button>
      </div>

      <div class="st-detail">
        <div class="st-screen" aria-hidden="true"><canvas></canvas></div>
        <div class="st-copy">
          <h4></h4>
          <dl><dt></dt><dd class="st-source"></dd></dl>
          <p></p>
          <button type="button" class="st-open">View project <span aria-hidden="true">↓</span></button>
        </div>
      </div>
      <div class="st-keys" aria-hidden="true">
        <span><kbd>Q</kbd><kbd>E</kbd> branch</span>
        <span><kbd>←</kbd><kbd>→</kbd> skill</span>
        <span><kbd>Esc</kbd> overview</span>
      </div>
      <div class="st-leave" aria-hidden="true"><i></i><span>Keep scrolling to continue</span></div>
      <div class="st-prompts">
        <div class="st-score"><span>Evidence-backed skills</span><strong>${proven}<small>/${total}</small></strong></div>
      </div>
    </div>`;

  const $ = selector => element.querySelector(selector);
  const frameElement = $('.st-frame');
  bindEdgeResponse(frameElement);
  const rail = $('.st-rail');
  const detail = $('.st-detail');
  const watermark = $('.st-watermark');
  const stage = $('.st-stage');
  const cone = $('.st-cone');
  const ringPaths = [...element.querySelectorAll('.st-ring path')];
  const nodeGroups = groups.map((_, g) => [...element.querySelectorAll(`.st-node[data-group="${g}"]`)]);
  const linkGroups = groups.map((_, g) => [...element.querySelectorAll(`.st-links [data-cluster="${g}"] line`)]);

  let active = 0;
  let selected = 0;
  let focused = false;
  let compact = false;
  let locked = false;
  let view = null;
  let frame = 0;
  let peek = null;
  const player = createPlayer($('.st-screen canvas'));
  let onScreen = false;

  const targetView = () => {
    const zoom = focused || compact;
    const maxR = Math.max(HUB + STEP, ...branches[active].map(node => node.r));
    // Take the shortest way round to the new rotation.
    let rot = zoom ? -90 - baseAngle(active) : 0;
    const previous = view ? view.rot : 0;
    rot = previous + ((((rot - previous) % 360) + 540) % 360 - 180);
    return {
      rot,
      zoom: zoom ? 1 : 0,
      k: !zoom ? 1 : compact ? Math.min(1.6, 495 / maxR) : locked ? Math.min(1.4, 495 / maxR) : Math.min(1.85, 610 / maxR),
      cy: !zoom ? 0 : compact ? 205 : locked ? 155 : 300
    };
  };

  const draw = () => {
    const { rot, zoom, k, cy } = view;
    const at = (angle, r) => [Math.cos(rad(angle)) * r * k, cy + Math.sin(rad(angle)) * r * k];
    const arc = (from, to, r) => {
      const [x1, y1] = at(from, r);
      const [x2, y2] = at(to, r);
      return `M${x1} ${y1}A${r * k} ${r * k} 0 0 1 ${x2} ${y2}`;
    };

    groups.forEach((group, g) => {
      const centre = baseAngle(g) + rot;
      const isActive = g === active;
      const spread = isActive ? mix(16, compact ? 25 : 27, zoom) : 15;
      const points = branches[g].map(node => at(centre + node.lane * spread, node.r));
      ringPaths[g].setAttribute('d', arc(centre - sector / 2 + 1, centre + sector / 2 - 1, RING));

      points.forEach(([x, y], i) => {
        const node = nodeGroups[g][i];
        const r = isActive ? mix(19, compact ? 27 : locked ? 29 : 26, zoom) : mix(14, 15, zoom);
        const { lane, parent } = branches[g][i];
        node.setAttribute('transform', `translate(${x} ${y})`);
        node.querySelector('.st-dot').setAttribute('r', r);
        node.querySelector('.st-halo').setAttribute('r', r + 7);
        const name = node.querySelector('.st-name');
        name.setAttribute('x', lane < 0 ? -(r + 12) : r + 12);
        name.style.textAnchor = lane < 0 ? 'end' : 'start';

        const [px, py] = parent === null ? at(centre, RING) : points[parent];
        const link = linkGroups[g][i];
        link.setAttribute('x1', px);
        link.setAttribute('y1', py);
        link.setAttribute('x2', x);
        link.setAttribute('y2', y);
      });
    });

    const centre = baseAngle(peek ? peek.g : active) + rot;
    const [ax, ay] = at(centre - sector / 2, 520);
    const [bx, by] = at(centre + sector / 2, 520);
    cone.setAttribute('d', `M0 ${cy}L${ax} ${ay}A${520 * k} ${520 * k} 0 0 1 ${bx} ${by}Z`);
    const orbit = $('.st-orbit');
    orbit.setAttribute('cy', cy);
    orbit.setAttribute('r', (RING - 17) * k);
    $('.st-core').setAttribute('transform', `translate(0 ${mix(-4, cy - RING * k + 76, zoom)})`);
  };

  const animate = () => {
    cancelAnimationFrame(frame);
    const to = targetView();
    if (!view || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      view = to;
      draw();
      return;
    }
    const from = { ...view };
    let start;
    const tick = now => {
      start ??= now;
      const t = Math.min(1, (now - start) / 650);
      const eased = t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;
      view = Object.fromEntries(Object.keys(to).map(key => [key, mix(from[key], to[key], eased)]));
      draw();
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
  };

  const update = () => {
    const group = groups[active];
    const skill = group.skills[selected];
    const item = evidence[active][selected];
    const zoom = focused || compact;

    element.style.setProperty('--active', group.color);
    element.classList.toggle('is-focused', zoom);
    $('.st-title h3').textContent = group.title;
    element.querySelectorAll('[data-step]').forEach(button => {
      const next = groups[(active + Number(button.dataset.step) + groups.length) % groups.length];
      button.querySelector('span').textContent = next.title;
      button.setAttribute('aria-label', `Show ${next.title}`);
    });
    element.querySelectorAll('.st-dots button, .st-rail button').forEach(button => button.setAttribute('aria-pressed', String(Number(button.dataset.group) === active)));
    const mark = group.title.split(' & ')[0];
    if (watermark.textContent !== mark) {
      watermark.textContent = mark;
      watermark.classList.remove('is-swap');
      void watermark.offsetWidth;
      watermark.classList.add('is-swap');
    }
    element.querySelectorAll('[data-cluster]').forEach(cluster => cluster.classList.toggle('is-active', Number(cluster.dataset.cluster) === active));
    ringPaths.forEach((path, g) => path.classList.toggle('is-active', g === active));
    nodeGroups.forEach((nodes, g) => nodes.forEach((node, i) => {
      const isSelected = g === active && i === selected;
      node.classList.toggle('is-selected', isSelected);
      node.setAttribute('aria-pressed', String(isSelected));
      node.setAttribute('tabindex', isSelected ? '0' : '-1');
    }));
    linkGroups.forEach((links, g) => {
      links.forEach(link => link.classList.remove('is-path'));
      if (g !== active) return;
      for (let i = selected; i !== null; i = branches[g][i].parent) links[i].classList.add('is-path');
    });

    $('.st-view').textContent = focused ? '← All branches' : 'Zoom into branch';
    show(active, selected);
  };

  // The panel follows the hovered node and falls back to the selected one.
  const show = (g, i) => {
    const group = groups[g];
    const skill = group.skills[i];
    const item = evidence[g][i];
    const zoom = focused || compact;
    element.style.setProperty('--active', group.color);
    $('.st-core-name').textContent = zoom || peek ? group.title.split(' & ')[0] : 'Skills';
    $('.st-core-count').textContent = `${zoom || peek ? group.skills.length : total} skills`;
    $('.st-copy h4').textContent = skill;
    $('.st-copy dt').textContent = { project: 'Used in', work: 'Used at', listed: 'Listed in' }[item.kind];
    $('.st-source').textContent = item.label.split(' / ').slice(1).join(' / ');
    $('.st-copy p').textContent = item.description;
    $('.st-open').hidden = !item.projectId || g !== active || i !== selected;
    if (onScreen) player.play(item.projectId || DISCIPLINE_SCENES[g % DISCIPLINE_SCENES.length], group.color);
  };

  const setPeek = next => {
    if (peek?.g === next?.g && peek?.i === next?.i) return;
    peek = next;
    ringPaths.forEach((path, g) => path.classList.toggle('is-peek', peek?.g === g));
    if (view) draw();
    if (peek) show(peek.g, peek.i);
    else show(active, selected);
  };

  const select = (g, i = 0, zoom = focused) => {
    peek = null;
    ringPaths.forEach(path => path.classList.remove('is-peek'));
    active = (g + groups.length) % groups.length;
    selected = i;
    focused = zoom;
    update();
    animate();
  };

  element.addEventListener('click', event => {
    const node = event.target.closest('.st-node');
    if (node) return select(Number(node.dataset.group), Number(node.dataset.skill), true);
    const groupTarget = event.target.closest('[data-group]');
    if (groupTarget) return select(Number(groupTarget.dataset.group), 0, true);
    const step = event.target.closest('[data-step]');
    if (step) return select(active + Number(step.dataset.step));
    if (event.target.closest('.st-view')) return select(active, selected, !focused);
    if (event.target.closest('.st-continue')) return onContinue?.();
    if (event.target.closest('.st-open')) onViewProject(evidence[active][selected].projectId);
  });

  stage.addEventListener('pointerover', event => {
    if (event.pointerType === 'touch') return;
    const node = event.target.closest('.st-node');
    const arc = event.target.closest('.st-ring path');
    if (node) setPeek({ g: Number(node.dataset.group), i: Number(node.dataset.skill) });
    else if (arc) setPeek({ g: Number(arc.dataset.group), i: 0 });
    else setPeek(null);
  });
  stage.addEventListener('pointerleave', () => setPeek(null));
  // Hovering a branch in the left list previews it, the same as hovering its arc.
  rail.addEventListener('pointerover', event => {
    if (event.pointerType === 'touch') return;
    const button = event.target.closest('[data-group]');
    setPeek(button ? { g: Number(button.dataset.group), i: 0 } : null);
  });
  rail.addEventListener('pointerleave', () => setPeek(null));

  // The backdrop city drifts against the pointer for a sense of depth.
  let parallaxFrame = 0;
  frameElement.addEventListener('pointermove', event => {
    if (event.pointerType === 'touch' || parallaxFrame) return;
    const { clientX, clientY } = event;
    parallaxFrame = requestAnimationFrame(() => {
      parallaxFrame = 0;
      const bounds = frameElement.getBoundingClientRect();
      frameElement.style.setProperty('--px', ((clientX - bounds.left) / bounds.width - 0.5).toFixed(3));
      frameElement.style.setProperty('--py', ((clientY - bounds.top) / bounds.height - 0.5).toFixed(3));
    });
  });

  element.addEventListener('keydown', event => {
    const node = event.target.closest('.st-node');
    const key = event.key.toLowerCase();
    if (key === 'escape' && focused) return select(active, selected, false);
    if (key === 'q' || key === 'e') {
      select(active + (key === 'q' ? -1 : 1));
      if (node) nodeGroups[active][0].focus();
      return;
    }
    // With no node focused (the lock hands focus to the section), the arrows still step through skills.
    if (!node && event.target !== element) return;
    const direction = { arrowright: 1, arrowdown: 1, arrowleft: -1, arrowup: -1 }[key];
    if (direction) {
      event.preventDefault();
      const count = groups[active].skills.length;
      select(active, (selected + direction + count) % count);
      nodeGroups[active][selected].focus();
    } else if (node && (key === 'enter' || key === ' ')) {
      event.preventDefault();
      select(Number(node.dataset.group), Number(node.dataset.skill), true);
    }
  });

  // Grow the tree in, and only run the footage while it is visible.
  new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    if (onScreen) {
      element.classList.add('is-in');
      show(active, selected);
    } else player.stop();
  }, { threshold: 0.15 }).observe(element);

  // In the full-screen layout the stage fills the frame, and the tree is centred in the gap
  // between the branch list (left) and the detail panel (right), sized to fit that gap.
  const fitStage = () => {
    if (compact || !locked) {
      stage.setAttribute('viewBox', compact ? '-240 -340 480 600' : '-500 -375 1000 750');
      return;
    }
    const frame = frameElement.getBoundingClientRect();
    if (!frame.width || !frame.height) return;
    const left = rail.getBoundingClientRect().right - frame.left;
    const right = detail.getBoundingClientRect().left - frame.left;
    const free = Math.max(260, right - left - 16);
    const scale = Math.min(frame.height / 760, free / 680);
    const centre = left + 8 + free / 2;
    const w = frame.width / scale;
    const h = frame.height / scale;
    stage.setAttribute('viewBox', `${(-centre / scale).toFixed(1)} ${(-h / 2).toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)}`);
  };

  const resize = width => {
    compact = width < 640;
    locked = element.classList.contains('is-locked');
    element.classList.toggle('is-compact', compact);
    fitStage();
    view = null;
    update();
    animate();
  };

  resize(1040);
  // The portfolio window can be resized, so watch the element, not the viewport.
  new ResizeObserver(([entry]) => {
    const width = entry.contentRect.width;
    if (!width) return;
    if ((width < 640) !== compact || element.classList.contains('is-locked') !== locked) resize(width);
    else fitStage();
  }).observe(element);

  element.isZoomed = () => focused;

  return element;
}