const NOTES_KEY = 'aditya-os-notes';

export function getSavedNote() {
  return localStorage.getItem(NOTES_KEY) || '';
}

function openApp(name) {
  window.openAppByName?.(name, true, true);
}

export function createFilesAppContent() {
  const container = document.createElement('div');
  container.className = 'system-app files-app';
  container.innerHTML = `
    <header class="system-app-heading"><div><span>HOME</span><h2>Files</h2></div><p>Browse portfolio files and places.</p></header>
    <section class="files-location"><span>⌂</span><span>Home</span><span>/</span><strong>Aditya's Desktop</strong></section>
    <div class="files-grid">
      <button type="button" class="file-card" data-open-app="resume"><span class="file-icon file-icon-pdf">PDF</span><strong>Resume</strong><small>Updated resume · PDF</small></button>
      <button type="button" class="file-card" data-open-app="projects"><span class="file-icon">▰</span><strong>Projects</strong><small>Selected engineering work</small></button>
      <button type="button" class="file-card" data-open-app="notes"><span class="file-icon file-icon-note">▤</span><strong>Notes</strong><small>Saved on this device</small></button>
      <button type="button" class="file-card" data-open-app="contact"><span class="file-icon file-icon-contact">✉</span><strong>Contact</strong><small>Get in touch</small></button>
    </div>
  `;
  container.addEventListener('click', event => {
    const button = event.target.closest('[data-open-app]');
    if (button) openApp(button.dataset.openApp);
  });
  return container;
}

export function createNotesAppContent() {
  const container = document.createElement('div');
  container.className = 'system-app notes-app';
  container.innerHTML = `
    <header class="system-app-heading"><div><span>ON THIS DEVICE</span><h2>Notes</h2></div><span class="notes-save-state" role="status">Saved locally</span></header>
    <label class="visually-hidden" for="desktop-note">Your note</label>
    <textarea id="desktop-note" placeholder="Write a note..."></textarea>
    <footer><span>Notes are stored in this browser only.</span><button type="button" class="settings-secondary" data-clear-note>Clear note</button></footer>
  `;
  const editor = container.querySelector('#desktop-note');
  const saveState = container.querySelector('.notes-save-state');
  try {
    editor.value = getSavedNote();
  } catch (error) {
    saveState.textContent = `Could not load: ${error.message}`;
  }
  editor.addEventListener('input', () => {
    try {
      localStorage.setItem(NOTES_KEY, editor.value);
      saveState.textContent = 'Saved locally';
      window.dispatchEvent(new CustomEvent('desktop-note-updated'));
    } catch (error) {
      saveState.textContent = `Could not save: ${error.message}`;
    }
  });
  container.querySelector('[data-clear-note]').addEventListener('click', () => {
    editor.value = '';
    editor.dispatchEvent(new Event('input'));
    editor.focus();
  });
  return container;
}

export function createCalendarAppContent() {
  const container = document.createElement('div');
  container.className = 'system-app calendar-app';
  let visibleMonth = new Date();
  let selectedDate = new Date();

  const render = () => {
    const year = visibleMonth.getFullYear();
    const month = visibleMonth.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const today = new Date();
    const cells = [...Array(firstDay).fill(null), ...Array.from({ length: daysInMonth }, (_, i) => i + 1)];
    while (cells.length % 7) cells.push(null);
    container.innerHTML = `
      <header class="system-app-heading calendar-heading"><div><span>CALENDAR</span><h2>${visibleMonth.toLocaleDateString(undefined, { month: 'long', year: 'numeric' })}</h2></div>
        <div><button type="button" aria-label="Previous month" data-month="-1">‹</button><button type="button" aria-label="Next month" data-month="1">›</button></div>
      </header>
      <div class="calendar-grid calendar-weekdays">${['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => `<span>${day}</span>`).join('')}</div>
      <div class="calendar-grid">${cells.map(day => day
        ? `<button type="button" data-day="${day}" class="${day === today.getDate() && month === today.getMonth() && year === today.getFullYear() ? 'is-today' : ''} ${day === selectedDate.getDate() && month === selectedDate.getMonth() && year === selectedDate.getFullYear() ? 'is-selected' : ''}">${day}</button>`
        : '<span></span>').join('')}</div>
      <p class="calendar-selected">Selected: ${selectedDate.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}</p>
    `;
    container.querySelectorAll('[data-month]').forEach(button => {
      button.addEventListener('click', () => {
        visibleMonth = new Date(year, month + Number(button.dataset.month), 1);
        render();
      });
    });
    container.querySelectorAll('[data-day]').forEach(button => {
      button.addEventListener('click', () => {
        selectedDate = new Date(year, month, Number(button.dataset.day));
        render();
      });
    });
  };
  render();
  return container;
}

export function createCalculatorAppContent() {
  const container = document.createElement('div');
  container.className = 'system-app calculator-app';
  let current = '0';
  let stored = null;
  let operation = null;
  let replaceCurrent = false;

  const render = () => {
    container.innerHTML = `
      <output class="calculator-display" aria-live="polite">${current}</output>
      <div class="calculator-keys">
        ${['C', '±', '%', '÷', '7', '8', '9', '×', '4', '5', '6', '−', '1', '2', '3', '+', '0', '.', '='].map(key =>
          `<button type="button" data-key="${key}" class="${['÷', '×', '−', '+', '='].includes(key) ? 'is-operation' : ''}">${key}</button>`
        ).join('')}
      </div>
    `;
    container.querySelectorAll('[data-key]').forEach(button => button.addEventListener('click', () => press(button.dataset.key)));
  };

  const press = key => {
    if (/^\d$/.test(key)) {
      current = replaceCurrent || current === '0' ? key : current + key;
      replaceCurrent = false;
    } else if (key === '.') {
      if (replaceCurrent) current = '0';
      if (!current.includes('.')) current += '.';
      replaceCurrent = false;
    } else if (key === 'C') {
      current = '0'; stored = null; operation = null; replaceCurrent = false;
    } else if (key === '±') {
      current = String(Number(current) * -1);
    } else if (key === '%') {
      current = String(Number(current) / 100);
    } else if (key === '=') {
      if (operation && stored !== null) {
        const left = stored;
        const right = Number(current);
        const results = { '+': left + right, '−': left - right, '×': left * right, '÷': right === 0 ? NaN : left / right };
        const result = results[operation];
        current = Number.isFinite(result) ? String(Number(result.toPrecision(10))) : 'Error';
        stored = null; operation = null; replaceCurrent = true;
      }
    } else {
      stored = Number(current);
      operation = key;
      replaceCurrent = true;
    }
    render();
  };

  render();
  return container;
}
