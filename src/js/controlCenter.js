import { resumeData } from '../data/resumeData.js';

const destinations = [
  {
    name: 'Selected work', app: 'projects', desc: 'Case studies in product and systems engineering',
    keywords: resumeData.projects.flatMap(project => [project.title, ...project.tech, ...project.highlights]).join(' ')
  },
  {
    name: 'Career profile', app: 'resume', desc: 'Resume, experience, education, and a downloadable text profile',
    keywords: `resume cv ${resumeData.personal.name} ${resumeData.experience.map(experience => `${experience.company} ${experience.role} ${experience.technologies.join(' ')}`).join(' ')}`
  },
  {
    name: 'Contact', app: 'contact', desc: 'Email, phone, location, and professional links',
    keywords: `${resumeData.personal.email} ${resumeData.personal.phone} ${resumeData.personal.location} github linkedin`
  },
  { name: 'Files', app: 'files', desc: 'Browse portfolio files and places' },
  { name: 'Notes', app: 'notes', desc: 'Write notes saved on this device' },
  { name: 'Calendar', app: 'calendar', desc: 'View dates in a monthly calendar' },
  { name: 'Calculator', app: 'calculator', desc: 'A simple desktop calculator' },
  { name: 'Settings', app: 'settings', desc: 'Personalize desktop, sound, and motion' },
  { name: 'Command Prompt', app: 'terminal', desc: 'A simulated Windows-style command session' }
];

export class ControlCenter {
  constructor(container) {
    this.container = container;
    this.isOpen = false;
    this.initDOM();
  }

  initDOM() {
    this.overlay = document.createElement('div');
    this.overlay.className = 'control-center-modal';
    this.overlay.style.display = 'none';
    this.overlay.innerHTML = `
      <section class="control-center-card" role="dialog" aria-modal="true" aria-labelledby="preferences-title">
        <header class="preferences-heading">
          <div><span>DESKTOP / SEARCH</span><h2 id="preferences-title">Find an app or page.</h2></div>
          <button class="preferences-close" type="button" aria-label="Close preferences">×</button>
        </header>
        <label class="spotlight-search-bar">
          <span class="spotlight-icon" aria-hidden="true">⌕</span>
          <input type="search" id="spotlight-input" placeholder="Search apps and pages…" autocomplete="off" />
          <kbd class="spotlight-kbd">ESC</kbd>
        </label>
        <div class="spotlight-results" id="spotlight-results" style="display:none;"></div>
        <footer class="preferences-footer"><span>SEARCH APPS AND PORTFOLIO PAGES.</span><span>CTRL / ⌘ + K</span></footer>
      </section>
    `;
    this.container.appendChild(this.overlay);
    this.setupListeners();
  }

  setupListeners() {
    this.overlay.addEventListener('click', event => {
      if (event.target === this.overlay || event.target.closest('.preferences-close')) this.close();
    });
    window.addEventListener('keydown', event => {
      if (event.key === 'Escape' && this.isOpen) this.close();
    });

    this.overlay.querySelector('.preferences-close').addEventListener('click', () => this.close());

    const input = this.overlay.querySelector('#spotlight-input');
    const results = this.overlay.querySelector('#spotlight-results');
    input.addEventListener('input', () => {
      const query = input.value.trim().toLowerCase();
      if (!query) {
        results.style.display = 'none';
        results.replaceChildren();
        return;
      }

      const matches = destinations.filter(destination =>
        `${destination.name} ${destination.desc} ${destination.keywords || ''}`.toLowerCase().includes(query)
      );

      results.innerHTML = matches.length
        ? matches.map(destination => `
          <button class="spotlight-item" type="button" data-app="${destination.app}">
            <span class="spotlight-title">${destination.name}</span>
            <span class="spotlight-desc">${destination.desc}</span>
            <span aria-hidden="true">↗</span>
          </button>`).join('')
        : '<p class="spotlight-empty">No matching pages.</p>';
      results.style.display = 'flex';
      results.querySelectorAll('[data-app]').forEach(button => {
        button.addEventListener('click', () => {
          this.close();
          if (window.openAppByName) window.openAppByName(button.dataset.app, true, true);
        });
      });
    });
  }

  toggle() {
    if (this.isOpen) this.close();
    else this.open();
  }

  open() {
    this.isOpen = true;
    this.overlay.style.display = 'flex';
    const input = this.overlay.querySelector('#spotlight-input');
    setTimeout(() => input.focus(), 50);
  }

  close() {
    this.isOpen = false;
    this.overlay.style.display = 'none';
  }
}
