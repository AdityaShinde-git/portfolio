import { WindowManager } from './js/windowManager.js';
import { TerminalEngine } from './js/terminalEngine.js';
import { ControlCenter } from './js/controlCenter.js';
import { SVG_ICONS } from './js/svgIcons.js';
import { sound } from './js/soundEngine.js';
import { applyWallpaper, loadPreferences } from './js/preferences.js';

import { createResumeAppContent } from './js/apps/resumeApp.js';
import { createProjectsAppContent } from './js/apps/projectsApp.js';
import { createContactAppContent } from './js/apps/contactApp.js';
import { createSettingsAppContent } from './js/apps/settingsApp.js';
import {
  createCalculatorAppContent,
  createCalendarAppContent,
  createFilesAppContent,
  createNotesAppContent
} from './js/apps/systemApps.js';

// Keep the entry transition brief and truthful; the WebGL scenes load on demand.
(function initLoader() {
  const loader = document.getElementById('site-loader');
  const statusEl = document.getElementById('loader-status-text');
  if (!loader) return;

  if (statusEl) statusEl.textContent = 'PORTFOLIO READY';
  window.addEventListener('DOMContentLoaded', () => {
    window.setTimeout(() => {
      loader.classList.add('hidden');
      window.setTimeout(() => loader.remove(), 700);
    }, 180);
  }, { once: true });
})();

document.addEventListener('DOMContentLoaded', () => {
  const desktop = document.getElementById('os-desktop');
  const dockContainer = document.getElementById('os-dock-container') || document.querySelector('.os-dock-container');
  const threeCanvasContainer = document.getElementById('three-canvas-container');

  // 1. Initialize Window Manager
  const wm = new WindowManager(desktop, dockContainer);

  try {
    const preferences = loadPreferences();
    sound.enabled = preferences.soundEnabled;
    document.body.dataset.motionPreference = preferences.reducedMotion ? 'reduced' : 'standard';
    document.body.dataset.reducedMotion = String(preferences.reducedMotion);
    desktop.dataset.showDesktopIcons = String(preferences.showDesktopIcons);
    applyWallpaper(desktop, preferences);
  } catch (error) {
    console.error('Unable to apply saved desktop preferences:', error);
  }

  let threeBg = null;
  const scenePreferences = {
    isEnabled: () => Boolean(threeBg && threeBg.isEnabled),
    async setEnabled(enabled) {
      if (!enabled) {
        if (threeBg) threeBg.setEnabled(false);
        return;
      }
      if (!threeBg) {
        const { ThreeBackground } = await import('./js/threeBackground.js');
        threeBg = new ThreeBackground(threeCanvasContainer);
      } else {
        threeBg.setEnabled(true);
      }
    }
  };

  // 2. Initialize Control Center & Spotlight Search
  const controlCenter = new ControlCenter(desktop);

  // App Launcher Registry
  const appsRegistry = {
    terminal: {
      title: 'Portfolio console',
      iconSvg: SVG_ICONS.terminal,
      width: 860,
      height: 540,
      isTerminal: true,
      createContent: () => {
        const div = document.createElement('div');
        div.style.height = '100%';
        setTimeout(() => {
          new TerminalEngine(div, wm);
        }, 0);
        return div;
      }
    },
    resume: {
      title: 'Aditya Shinde — Career profile',
      iconSvg: SVG_ICONS.resume,
      width: 1240,
      height: 760,
      createContent: createResumeAppContent
    },
    files: {
      title: 'Files',
      iconSvg: SVG_ICONS.files,
      width: 780,
      height: 540,
      createContent: createFilesAppContent
    },
    notes: {
      title: 'Notes',
      iconSvg: SVG_ICONS.notes,
      width: 700,
      height: 540,
      createContent: createNotesAppContent
    },
    calendar: {
      title: 'Calendar',
      iconSvg: SVG_ICONS.calendar,
      width: 560,
      height: 540,
      createContent: createCalendarAppContent
    },
    calculator: {
      title: 'Calculator',
      iconSvg: SVG_ICONS.calculator,
      width: 340,
      height: 500,
      createContent: createCalculatorAppContent
    },
    settings: {
      title: 'Settings',
      iconSvg: SVG_ICONS.settings,
      width: 900,
      height: 650,
      createContent: () => createSettingsAppContent(scenePreferences, resetDesktopLayout)
    },
    projects: {
      title: 'Selected projects — Aditya Shinde',
      iconSvg: SVG_ICONS.projects,
      width: 1320,
      height: 780,
      createContent: projectId => createProjectsAppContent(projectId)
    },
    contact: {
      title: 'Contact — Aditya Shinde',
      iconSvg: SVG_ICONS.contact,
      width: 1240,
      height: 760,
      createContent: createContactAppContent
    }
  };

  const routeForApp = {
    projects: 'work',
    resume: 'resume',
    contact: 'contact'
  };
  const appForRoute = Object.fromEntries(
    Object.entries(routeForApp).map(([app, route]) => [route, app])
  );

  const shortcuts = [
    ['files', 'Files'],
    ['notes', 'Notes'],
    ['calendar', 'Calendar'],
    ['calculator', 'Calculator'],
    ['projects', 'Work'],
    ['resume', 'Resume'],
    ['contact', 'Contact'],
    ['terminal', 'Terminal'],
    ['settings', 'Settings']
  ];
  const desktopShortcuts = document.getElementById('desktop-app-shortcuts');
  const dockShortcuts = document.getElementById('dock-app-shortcuts');
  shortcuts.forEach(([key, label]) => {
    const app = appsRegistry[key];
    if (!app) return;
    const shortcut = document.createElement('button');
    shortcut.type = 'button';
    shortcut.className = 'desktop-icon-item';
    shortcut.dataset.launchApp = key;
    shortcut.setAttribute('aria-label', `Open ${label}`);
    shortcut.innerHTML = `<span class="icon-svg-wrap">${app.iconSvg}</span><span class="icon-label">${label}</span>`;
    desktopShortcuts.appendChild(shortcut);

    const dockItem = document.createElement('button');
    dockItem.type = 'button';
    dockItem.className = 'dock-item';
    dockItem.dataset.launchApp = key;
    dockItem.title = `Open ${label}`;
    dockItem.setAttribute('aria-label', `Open ${label}`);
    dockItem.innerHTML = `${app.iconSvg}<span class="dock-tooltip">${label}</span>`;
    dockShortcuts.appendChild(dockItem);
  });

  const iconPositionKey = 'aditya-desktop-icon-positions';
  let savedIconLayouts = {};
  try {
    const storedLayouts = localStorage.getItem(iconPositionKey);
    if (storedLayouts) {
      const parsedLayouts = JSON.parse(storedLayouts);
      if (parsedLayouts && typeof parsedLayouts === 'object' && !Array.isArray(parsedLayouts)) {
        savedIconLayouts = parsedLayouts;
      }
    }
  } catch (error) {
    console.error('Unable to read desktop icon positions:', error);
  }

  const desktopIcons = [...desktopShortcuts.querySelectorAll('.desktop-icon-item')];
  const getIconLayout = () => window.innerWidth <= 700
    ? 'compact'
    : (window.innerHeight < 640 ? 'short' : 'wide');
  let activeIconLayout = getIconLayout();

  const defaultIconPosition = index => {
    if (activeIconLayout === 'compact') {
      const columns = Math.max(1, Math.floor(desktopShortcuts.clientWidth / 58));
      return { x: (index % columns) * 58, y: Math.floor(index / columns) * 60 };
    }
    if (activeIconLayout === 'short') {
      return { x: (index % 2) * 76, y: Math.floor(index / 2) * 68 };
    }
    return { x: 0, y: index * 66 };
  };

  const clampIconPosition = (button, position) => ({
    x: Math.max(0, Math.min(position.x, desktopShortcuts.clientWidth - button.offsetWidth)),
    y: Math.max(0, Math.min(position.y, desktopShortcuts.clientHeight - button.offsetHeight))
  });

  const saveIconPositions = () => {
    savedIconLayouts[activeIconLayout] = Object.fromEntries(desktopIcons.map(button => [
      button.dataset.launchApp,
      { x: parseFloat(button.style.left) || 0, y: parseFloat(button.style.top) || 0 }
    ]));
    try {
      localStorage.setItem(iconPositionKey, JSON.stringify(savedIconLayouts));
    } catch (error) {
      console.error('Unable to save desktop icon positions:', error);
    }
  };

  const arrangeDesktopIcons = (useSavedPositions = true) => {
    activeIconLayout = getIconLayout();
    if (activeIconLayout === 'compact') {
      const columns = Math.max(1, Math.floor(desktopShortcuts.clientWidth / 58));
      const rows = Math.ceil(desktopIcons.length / columns);
      desktopShortcuts.style.height = `${rows * 60}px`;
      desktop.style.setProperty('--desktop-icon-area-height', `${rows * 60}px`);
    } else {
      desktopShortcuts.style.height = '';
      desktop.style.removeProperty('--desktop-icon-area-height');
    }
    const layout = savedIconLayouts[activeIconLayout] || {};
    desktopIcons.forEach((button, index) => {
      const storedPosition = useSavedPositions && layout[button.dataset.launchApp];
      const position = storedPosition
        && Number.isFinite(storedPosition.x)
        && Number.isFinite(storedPosition.y)
        ? storedPosition
        : defaultIconPosition(index);
      const boundedPosition = clampIconPosition(button, position);
      button.style.left = `${boundedPosition.x}px`;
      button.style.top = `${boundedPosition.y}px`;
    });
  };

  const resetDesktopLayout = () => {
    localStorage.removeItem(iconPositionKey);
    savedIconLayouts = {};
    arrangeDesktopIcons(false);
  };

  arrangeDesktopIcons();
  window.addEventListener('resize', () => arrangeDesktopIcons());

  desktopIcons.forEach(button => {
    let pointerStart = null;
    let startPosition = null;
    let didMove = false;
    let suppressNextClick = false;

    button.addEventListener('pointerdown', event => {
      if (!event.isPrimary || event.button !== 0) return;
      desktopIcons.forEach(icon => icon.classList.toggle('is-selected', icon === button));
      pointerStart = { x: event.clientX, y: event.clientY };
      startPosition = {
        x: parseFloat(button.style.left) || 0,
        y: parseFloat(button.style.top) || 0
      };
      didMove = false;
      button.setPointerCapture(event.pointerId);
    });

    button.addEventListener('pointermove', event => {
      if (!pointerStart || !startPosition) return;
      const deltaX = event.clientX - pointerStart.x;
      const deltaY = event.clientY - pointerStart.y;
      if (!didMove && Math.hypot(deltaX, deltaY) < 5) return;
      didMove = true;
      button.classList.add('is-dragging');
      const position = clampIconPosition(button, {
        x: startPosition.x + deltaX,
        y: startPosition.y + deltaY
      });
      button.style.left = `${position.x}px`;
      button.style.top = `${position.y}px`;
      event.preventDefault();
    });

    const finishDrag = () => {
      if (!pointerStart) return;
      pointerStart = null;
      startPosition = null;
      button.classList.remove('is-dragging');
      if (didMove) {
        suppressNextClick = true;
        saveIconPositions();
        window.setTimeout(() => { suppressNextClick = false; }, 0);
      }
    };

    button.addEventListener('pointerup', finishDrag);
    button.addEventListener('pointercancel', finishDrag);
    button.addEventListener('click', event => {
      if (!suppressNextClick) return;
      event.preventDefault();
      event.stopPropagation();
      suppressNextClick = false;
    });
    button.addEventListener('keydown', event => {
      if (!event.altKey || !['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(event.key)) return;
      event.preventDefault();
      const offsets = {
        ArrowUp: [0, -18],
        ArrowDown: [0, 18],
        ArrowLeft: [-18, 0],
        ArrowRight: [18, 0]
      };
      const [x, y] = offsets[event.key];
      const position = clampIconPosition(button, {
        x: (parseFloat(button.style.left) || 0) + x,
        y: (parseFloat(button.style.top) || 0) + y
      });
      button.style.left = `${position.x}px`;
      button.style.top = `${position.y}px`;
      saveIconPositions();
    });
  });

  const clock = document.getElementById('system-clock');
  const updateClock = () => {
    const now = new Date();
    clock.dateTime = now.toISOString();
    clock.textContent = new Intl.DateTimeFormat('en-IN', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit'
    }).format(now);
  };
  updateClock();
  setInterval(updateClock, 30_000);

  // Helper to open app by string key
  function openAppByName(name, updateRoute = true, replaceExperience = false, projectId = '') {
    const requestedKey = name.toLowerCase().trim();
    const key = requestedKey === 'work' ? 'projects' : requestedKey;

    if (key === 'control-center') {
      controlCenter.toggle();
      return;
    }

    if (appsRegistry[key]) {
      if (replaceExperience) {
        Object.keys(routeForApp).forEach(app => {
          if (app !== key) wm.closeWindow(app);
        });
      }
      if (updateRoute && routeForApp[key]) {
        const route = `#${routeForApp[key]}`;
        if (window.location.hash !== route) window.history.pushState(null, '', route);
      }
      syncPageNavigation();
      const cfg = appsRegistry[key];
      const existingWindow = wm.windows.get(key);
      if (key === 'projects' && projectId && existingWindow) {
        existingWindow.element.querySelector('.study-experience')?.navigateToProject(projectId);
      }
      wm.createWindow({
        id: key,
        title: cfg.title,
        iconSvg: cfg.iconSvg,
        content: cfg.createContent(projectId),
        width: cfg.width,
        height: cfg.height,
        isTerminal: !!cfg.isTerminal
      });
    }
  }

  window.openAppByName = openAppByName;

  function syncPageNavigation() {
    const currentRoute = window.location.hash.slice(1).split('/')[0].toLowerCase() || 'home';
    document.querySelectorAll('[data-portfolio-nav]').forEach(button => {
      if (button.dataset.portfolioNav === currentRoute) {
        button.setAttribute('aria-current', 'page');
      } else {
        button.removeAttribute('aria-current');
      }
    });
  }

  function returnHome(updateRoute = true) {
    Object.keys(routeForApp).forEach(app => wm.closeWindow(app));
    if (updateRoute && window.location.hash !== '#home') {
      window.history.pushState(null, '', '#home');
    }
    syncPageNavigation();
  }

  function openRouteFromHash() {
    const route = window.location.hash.slice(1).split('/')[0].toLowerCase();
    if (!route || route === 'home') {
      returnHome(false);
      return;
    }
    const app = appForRoute[route];
    if (app) openAppByName(app, false, true);
  }

  window.addEventListener('hashchange', openRouteFromHash);
  wm.onWindowClosed = id => {
    const route = routeForApp[id];
    if (route && window.location.hash === `#${route}`) {
      window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}`);
    }
  };

  desktop.addEventListener('click', event => {
    const launcher = event.target.closest('[data-launch-app]');
    if (launcher) {
      const isDock = Boolean(launcher.closest('.os-dock-container'));
      const appKey = launcher.dataset.launchApp;
      if (isDock && wm.windows.has(appKey)) {
        const win = wm.windows.get(appKey);
        if (win.isMinimized) {
          wm.restoreWindow(appKey);
        } else if (wm.activeWindow === appKey) {
          wm.minimizeWindow(appKey);
        } else {
          wm.focusWindow(appKey);
        }
        return;
      }
      openAppByName(
        launcher.dataset.launchApp,
        true,
        false,
        launcher.dataset.projectTarget || ''
      );
      return;
    }
    const link = event.target.closest('a[href^="#"]');
    if (!link) return;
    event.preventDefault();
    const destination = link.dataset.portfolioRoute || link.getAttribute('href').slice(1);
    if (destination === 'home') {
      returnHome();
    } else {
      openAppByName(destination, true, true);
    }
  });

  // Bind Top Bar Items
  document.getElementById('top-control-center-btn')?.addEventListener('click', returnHome);
  document.getElementById('top-spotlight-trigger')?.addEventListener('click', () => controlCenter.open());
  document.getElementById('top-open-projects')?.addEventListener('click', () => openAppByName('projects', true, true));
  document.getElementById('top-open-resume')?.addEventListener('click', () => openAppByName('resume', true, true));
  document.getElementById('top-recruit-btn')?.addEventListener('click', () => openAppByName('contact', true, true));

  // Global Keyboard Shortcut: Cmd+K / Ctrl+K for Spotlight
  window.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      controlCenter.toggle();
    }
  });

  openRouteFromHash();
});
