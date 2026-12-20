// Recent work: a quiet list of titles. Hovering one opens a playing preview.
import { createPlayer } from './scenes.js';
import { bindEdgeResponse } from './edgeResponse.js';

const esc = value => String(value).replace(/[&<>"']/g, c => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[c]);

const ACCENTS = ['#4fd1c5', '#6ea8ff', '#b795ff', '#f0b35a'];
const timecode = t => `00:${String(Math.floor(t) % 60).padStart(2, '0')}:${String(Math.floor((t % 1) * 24)).padStart(2, '0')}`;

export function createProjectShowcase({ projects, categories, titles }) {
  const element = document.createElement('section');
  element.className = 'pw';
  element.setAttribute('aria-labelledby', 'pw-title');
  element.innerHTML = `
    <div class="pw-heading">
      <span class="pw-eyebrow">04 / SELECTED WORK</span>
      <div><h2 id="pw-title">Recent <em>work.</em></h2><p>Independent projects in systems, data and applications.</p></div>
    </div>
    <ul class="pw-list">
      ${projects.map((project, i) => `
        <li class="pw-row" data-index="${i}" data-project-id="${esc(project.id)}" tabindex="0" role="button" aria-expanded="false">
          <h3><small class="pw-num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</small>${esc(titles[project.id] || project.title)}<i aria-hidden="true">↗</i></h3>
          <span>${esc(categories[project.id] || 'SOFTWARE ENGINEERING')}</span>
        </li>`).join('')}
    </ul>
    <div class="pw-card" aria-label="Project preview">
      <div class="pw-tilt">
        <div class="pw-screen">
          <canvas aria-hidden="true"></canvas>
          <video muted loop playsinline preload="none" hidden></video>
          <span class="pw-rec"></span>
          <span class="pw-time" aria-hidden="true"></span>
          <p class="pw-caption" aria-hidden="true"></p>
          <span class="pw-progress" aria-hidden="true"><i></i></span>
        </div>
        <div class="pw-info">
          <h4></h4>
          <p></p>
          <ul></ul>
          <div class="pw-links"></div>
        </div>
      </div>
    </div>`;

  const $ = selector => element.querySelector(selector);
  bindEdgeResponse(element);
  const list = $('.pw-list');
  const card = $('.pw-card');
  const tilt = $('.pw-tilt');
  const video = $('video');
  const canvas = $('canvas');
  const caption = $('.pw-caption');
  const time = $('.pw-time');
  const progress = $('.pw-progress i');
  const rows = [...element.querySelectorAll('.pw-row')];
  const player = createPlayer(canvas, 0.8);
  let active = -1;
  let closeTimer = 0;
  let placeFrame = 0;
  let pointer = null;

  const isNarrow = () => element.clientWidth < 700;

  const place = (clientX, clientY) => {
    if (active < 0 || isNarrow()) return;
    if (Number.isFinite(clientX) && Number.isFinite(clientY)) pointer = { x: clientX, y: clientY };
    const section = element.getBoundingClientRect();
    const row = rows[active].getBoundingClientRect();
    const view = (element.closest('.career-scroll') || document.documentElement).getBoundingClientRect();
    const leftEdge = Math.max(view.left, 0);
    const rightEdge = Math.min(view.right, window.innerWidth);
    const topEdge = Math.max(view.top, 0);
    const bottomEdge = Math.min(view.bottom, window.innerHeight);
    card.style.maxWidth = `${Math.max(1, rightEdge - leftEdge - 24)}px`;
    card.style.maxHeight = `${Math.max(1, bottomEdge - topEdge - 24)}px`;
    const height = card.offsetHeight;
    const width = card.offsetWidth;
    const minLeft = Math.max(12, leftEdge - section.left + 12);
    const maxLeft = Math.min(section.width - width - 12, rightEdge - section.left - width - 12);
    const minTop = Math.max(12, topEdge - section.top + 12);
    const maxTop = Math.min(section.height - height - 12, bottomEdge - section.top - height - 12);
    const cursorX = pointer?.x ?? row.left + row.width / 2;
    const cursorY = pointer?.y ?? row.top + row.height / 2;
    let left = cursorX - section.left + 20;
    if (left > maxLeft) left = cursorX - section.left - width - 20;
    card.style.left = `${Math.max(minLeft, Math.min(left, maxLeft))}px`;
    card.style.top = `${Math.max(minTop, Math.min(cursorY - section.top - height / 2, maxTop))}px`;
  };

  const schedulePlace = (clientX, clientY) => {
    if (Number.isFinite(clientX) && Number.isFinite(clientY)) pointer = { x: clientX, y: clientY };
    if (placeFrame) return;
    placeFrame = requestAnimationFrame(() => {
      placeFrame = 0;
      place();
    });
  };

  const fill = index => {
    const project = projects[index];
    const color = ACCENTS[index % ACCENTS.length];
    const lines = project.highlights?.length ? project.highlights : [project.overview];
    card.style.setProperty('--c', color);
    $('.pw-rec').textContent = `CASE STUDY · ${String(index + 1).padStart(2, '0')}`;
    $('.pw-info h4').textContent = project.title;
    $('.pw-info p').textContent = project.overview;
    $('.pw-info ul').innerHTML = project.tech.map(name => `<li>${esc(name)}</li>`).join('');
    $('.pw-links').innerHTML = `
      ${project.liveUrl ? `<a href="${esc(project.liveUrl)}" target="_blank" rel="noreferrer">LIVE ↗</a>` : ''}
      ${project.github ? `<a href="${esc(project.github)}" target="_blank" rel="noreferrer">SOURCE ↗</a>` : ''}`;

    // Add `video: '/clips/name.mp4'` to a project to play a real screen recording.
    video.hidden = !project.video;
    canvas.hidden = Boolean(project.video);
    const onTick = t => {
      const i = Math.floor(t / 3.2) % lines.length;
      if (caption.dataset.line !== `${index}-${i}`) {
        caption.dataset.line = `${index}-${i}`;
        caption.textContent = lines[i];
        caption.classList.remove('is-in');
        void caption.offsetWidth;
        caption.classList.add('is-in');
      }
      time.textContent = timecode(t);
      progress.style.transform = `scaleX(${(t % 8) / 8})`;
    };
    caption.dataset.line = '';
    if (project.video) {
      player.stop();
      video.src = project.video;
      video.ontimeupdate = () => onTick(video.currentTime);
      onTick(0);
      video.play().catch(() => {});
    } else {
      video.pause();
      player.play(project.id, color, onTick);
      onTick(0);
    }
  };

  const open = (index, clientX, clientY) => {
    clearTimeout(closeTimer);
    if (Number.isFinite(clientX) && Number.isFinite(clientY)) pointer = { x: clientX, y: clientY };
    if (index === active) {
      schedulePlace(clientX, clientY);
      return;
    }
    const wasOpen = active >= 0;
    active = index;
    rows.forEach((row, i) => {
      row.classList.toggle('is-active', i === index);
      row.setAttribute('aria-expanded', String(i === index));
    });
    element.classList.add('has-active');
    if (isNarrow()) rows[index].after(card);
    else element.append(card);
    fill(index);
    card.classList.remove('is-switching');
    if (wasOpen) { void card.offsetWidth; card.classList.add('is-switching'); }
    card.classList.add('is-open');
    place();
  };

  const close = () => {
    active = -1;
    player.stop();
    video.pause();
    card.classList.remove('is-open', 'is-switching');
    element.classList.remove('has-active');
    rows.forEach(row => {
      row.classList.remove('is-active');
      row.setAttribute('aria-expanded', 'false');
    });
  };
  const closeSoon = () => {
    clearTimeout(closeTimer);
    closeTimer = setTimeout(close, 220);
  };

  element.addEventListener('pointerover', event => {
    if (event.pointerType === 'touch' || isNarrow()) return;
    if (event.target.closest('.pw-card')) return clearTimeout(closeTimer);
    const row = event.target.closest('.pw-row');
    if (row) open(Number(row.dataset.index), event.clientX, event.clientY);
    else if (active >= 0) {
      const bounds = card.getBoundingClientRect();
      if (event.clientX >= bounds.left && event.clientX <= bounds.right && event.clientY >= bounds.top && event.clientY <= bounds.bottom) clearTimeout(closeTimer);
      else closeSoon();
    }
  });
  list.addEventListener('pointermove', event => {
    if (event.pointerType === 'touch' || isNarrow()) return;
    const row = event.target.closest('.pw-row');
    if (row) open(Number(row.dataset.index), event.clientX, event.clientY);
  });
  element.addEventListener('pointermove', event => {
    if (event.pointerType === 'touch' || isNarrow() || active < 0 || event.target.closest('.pw-row')) return;
    if (event.target.closest('.pw-links')) {
      clearTimeout(closeTimer);
      return;
    }
    const bounds = card.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) return;
    clearTimeout(closeTimer);
    schedulePlace(event.clientX, event.clientY);
    tilt.style.setProperty('--ry', `${((event.clientX - bounds.left) / bounds.width - 0.5) * 7}deg`);
    tilt.style.setProperty('--rx', `${(0.5 - (event.clientY - bounds.top) / bounds.height) * 5}deg`);
  });
  element.addEventListener('pointerleave', event => {
    if (event.pointerType !== 'touch' && !isNarrow()) closeSoon();
  });

  // Keep the preview links interactive while the surrounding card follows the pointer.
  element.addEventListener('pointerleave', () => {
    tilt.style.setProperty('--rx', '0deg');
    tilt.style.setProperty('--ry', '0deg');
  });

  list.addEventListener('click', event => {
    const row = event.target.closest('.pw-row');
    if (!row) return;
    const index = Number(row.dataset.index);
    if (isNarrow() && index === active) close();
    else open(index);
  });

  element.addEventListener('focusin', event => {
    const row = event.target.closest('.pw-row');
    if (row && !isNarrow() && row.matches(':focus-visible')) {
      open(Number(row.dataset.index));
    }
  });
  element.addEventListener('focusout', event => {
    if (event.relatedTarget && !element.contains(event.relatedTarget)) close();
  });
  element.addEventListener('keydown', event => {
    if (event.key === 'Escape' && active >= 0) {
      rows[active].focus();
      return close();
    }
    const row = event.target.closest('.pw-row');
    if (!row || !['Enter', ' '].includes(event.key)) return;
    event.preventDefault();
    open(Number(row.dataset.index));
    card.querySelector('a')?.focus();
  });

  document.addEventListener('scroll', place, { capture: true, passive: true });
  // Close only when the width changes; the inline preview changes the height.
  let lastWidth = 0;
  new ResizeObserver(([entry]) => {
    const { width } = entry.contentRect;
    if (lastWidth && width !== lastWidth && active >= 0) close();
    lastWidth = width;
  }).observe(element);

  const reveal = id => {
    const index = projects.findIndex(project => project.id === id);
    if (index < 0) return;
    rows[index].scrollIntoView({ behavior: 'smooth', block: 'center' });
    rows[index].focus({ preventScroll: true });
    open(index);
  };

  return { element, reveal };
}