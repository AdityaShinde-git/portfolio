import { WindowManager } from './js/windowManager.js';
import { TerminalEngine } from './js/terminalEngine.js';
import { ControlCenter } from './js/controlCenter.js';
import { SVG_ICONS } from './js/svgIcons.js';
import { sound } from './js/soundEngine.js';
import { applyTheme, applyWallpaper, loadPreferences } from './js/preferences.js';

import { createResumeAppContent } from './js/apps/resumeApp.js';
import { createProjectsAppContent } from './js/apps/projectsApp.js';
import { createContactAppContent } from './js/apps/contactApp.js';
import { createSettingsAppContent } from './js/apps/settingsApp.js';
import {
  createCalculatorAppContent,
  createBrowserAppContent,
  createCalendarAppContent,
  createFilesAppContent,
  createMediaPlayerAppContent,
  createNotesAppContent,
  createPhotosAppContent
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
    applyTheme(preferences.theme);
    sound.enabled = preferences.soundEnabled;
    document.body.dataset.motionPreference = preferences.reducedMotion ? 'reduced' : 'standard';
    document.body.dataset.reducedMotion = String(preferences.reducedMotion);
    desktop.dataset.showDesktopIcons = String(preferences.showDesktopIcons);
    applyWallpaper(desktop, preferences);
  } catch (error) {
    console.error('Unable to apply saved desktop preferences:', error);
    applyTheme('dark');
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
      title: 'Shell',
      iconSvg: SVG_ICONS.terminal,
      width: 1000,
      height: 650,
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
      width: 1080,
      height: 680,
      createContent: createFilesAppContent
    },
    browser: {
      title: 'Astra',
      iconSvg: SVG_ICONS.browser,
      width: 1060,
      height: 700,
      createContent: createBrowserAppContent
    },
    media: {
      title: 'DLC Player',
      iconSvg: SVG_ICONS.media,
      width: 900,
      height: 620,
      createContent: createMediaPlayerAppContent
    },
    photos: {
      title: 'Photos',
      iconSvg: SVG_ICONS.photos,
      width: 1000,
      height: 700,
      createContent: createPhotosAppContent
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
      width: 1080,
      height: 720,
      createContent: createCalendarAppContent
    },
    calculator: {
      title: 'Calculator',
      iconSvg: SVG_ICONS.calculator,
      width: 390,
      height: 610,
      createContent: createCalculatorAppContent
    },
    settings: {
      title: 'Settings',
      iconSvg: SVG_ICONS.settings,
      width: 960,
      height: 700,
      createContent: () => createSettingsAppContent(scenePreferences, resetDesktopLayout, {
        appChoices: shortcuts
          .filter(([key]) => appsRegistry[key])
          .map(([key, label]) => ({ key, label, iconSvg: appsRegistry[key].iconSvg })),
        defaultPinnedApps: DEFAULT_PINNED_APP_KEYS,
        getPinnedApps: () => [...pinnedAppKeys],
        setPinnedApps
      })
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
    ['browser', 'Astra'],
    ['media', 'DLC Player'],
    ['photos', 'Photos'],
    ['notes', 'Notes'],
    ['calendar', 'Calendar'],
    ['calculator', 'Calculator'],
    ['projects', 'Work'],
    ['resume', 'Resume'],
    ['contact', 'Contact'],
    ['terminal', 'Shell'],
    ['settings', 'Settings']
  ];
  const DEFAULT_PINNED_APP_KEYS = ['projects', 'resume', 'contact', 'files', 'terminal'];
  const LEGACY_DEFAULT_PINNED_APP_KEYS = ['files', 'browser', 'photos', 'media', 'calendar', 'settings'];
  const PINNED_APPS_STORAGE_KEY = 'aditya-os-pinned-apps';
  const shortcutLabels = new Map(shortcuts);
  let pinnedAppKeys = loadPinnedApps();
  const desktopShortcuts = document.getElementById('desktop-app-shortcuts');
  const dockShortcuts = document.getElementById('dock-app-shortcuts');
  const dockMagnificationSurface = dockShortcuts.closest('.taskbar-centered-group') || dockShortcuts;
  let dockPointerX = null;
  let dockMagnificationFrame = 0;

  function loadPinnedApps() {
    try {
      const saved = localStorage.getItem(PINNED_APPS_STORAGE_KEY);
      if (!saved) return new Set(DEFAULT_PINNED_APP_KEYS);
      const parsed = JSON.parse(saved);
      if (!Array.isArray(parsed)) return new Set(DEFAULT_PINNED_APP_KEYS);
      const valid = [...new Set(parsed.filter(key => appsRegistry[key] && shortcutLabels.has(key)))];
      const isLegacyDefault = valid.length === LEGACY_DEFAULT_PINNED_APP_KEYS.length
        && LEGACY_DEFAULT_PINNED_APP_KEYS.every(key => valid.includes(key));
      if (isLegacyDefault) {
        try {
          localStorage.setItem(PINNED_APPS_STORAGE_KEY, JSON.stringify(DEFAULT_PINNED_APP_KEYS));
        } catch (error) {
          console.error('Unable to update default pinned apps:', error);
        }
        return new Set(DEFAULT_PINNED_APP_KEYS);
      }
      return valid.length >= 5 && valid.length <= 6
        ? new Set(valid)
        : new Set(DEFAULT_PINNED_APP_KEYS);
    } catch (error) {
      console.error('Unable to load pinned apps:', error);
      return new Set(DEFAULT_PINNED_APP_KEYS);
    }
  }

  function createDockItem(key) {
    const app = appsRegistry[key];
    const label = shortcutLabels.get(key);
    const item = document.createElement('button');
    item.type = 'button';
    item.className = 'dock-item';
    item.dataset.launchApp = key;
    item.title = `Open ${label}`;
    item.setAttribute('aria-label', `Open ${label}`);
    item.innerHTML = `${app.iconSvg}<span class="dock-tooltip">${label}</span>`;
    return item;
  }

  function applyDockMagnification(clientX) {
    dockPointerX = clientX;
    dockShortcuts.querySelectorAll('.dock-item').forEach(item => {
      if (clientX === null) {
        item.style.removeProperty('--dock-magnification');
        return;
      }

      const bounds = item.getBoundingClientRect();
      const distance = Math.abs(clientX - (bounds.left + bounds.width / 2));
      const proximity = Math.exp(-0.5 * (distance / 44) ** 2);
      item.style.setProperty('--dock-magnification', (1 + 0.65 * proximity).toFixed(3));
    });
  }

  function scheduleDockMagnification(clientX) {
    dockPointerX = clientX;
    if (dockMagnificationFrame) return;
    dockMagnificationFrame = window.requestAnimationFrame(() => {
      dockMagnificationFrame = 0;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches
        || document.body.dataset.reducedMotion === 'true') {
        applyDockMagnification(null);
        return;
      }
      applyDockMagnification(dockPointerX);
    });
  }

  function clearDockMagnification() {
    if (dockMagnificationFrame) window.cancelAnimationFrame(dockMagnificationFrame);
    dockMagnificationFrame = 0;
    applyDockMagnification(null);
  }

  function syncDockItems() {
    const runningUnpinnedApps = [...wm.windows.values()]
      .filter(win => !win.element.classList.contains('is-closing') && !pinnedAppKeys.has(win.id))
      .map(win => win.id);
    dockShortcuts.replaceChildren();
    [...pinnedAppKeys, ...runningUnpinnedApps].forEach(key => {
      const item = createDockItem(key);
      if (!pinnedAppKeys.has(key)) item.dataset.temporary = 'true';
      dockShortcuts.appendChild(item);
    });
    if (dockPointerX !== null) applyDockMagnification(dockPointerX);
    wm.updateDockState();
  }

  function setPinnedApps(keys) {
    const valid = [...new Set(keys)].filter(key => appsRegistry[key] && shortcutLabels.has(key));
    if (valid.length < 5 || valid.length > 6 || valid.length !== keys.length) {
      throw new Error('Choose five or six available apps to pin.');
    }
    localStorage.setItem(PINNED_APPS_STORAGE_KEY, JSON.stringify(valid));
    pinnedAppKeys = new Set(valid);
    syncDockItems();
  }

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
  });
  syncDockItems();
  dockMagnificationSurface.addEventListener('pointermove', event => {
    if (event.pointerType === 'touch'
      || window.matchMedia('(prefers-reduced-motion: reduce)').matches
      || document.body.dataset.reducedMotion === 'true'
      || !dockShortcuts.contains(event.target)) {
      clearDockMagnification();
      return;
    }
    scheduleDockMagnification(event.clientX);
  });
  dockMagnificationSurface.addEventListener('pointerleave', clearDockMagnification);
  dockMagnificationSurface.addEventListener('pointercancel', clearDockMagnification);

  const startMenu = document.getElementById('start-menu');
  const startMenuToggle = document.getElementById('start-menu-toggle');
  const startMenuApps = document.getElementById('start-menu-apps');
  const setStartMenuOpen = isOpen => {
    startMenu.classList.toggle('is-open', isOpen);
    startMenu.setAttribute('aria-hidden', String(!isOpen));
    startMenuToggle.setAttribute('aria-expanded', String(isOpen));
    if (isOpen) startSearch.focus({ preventScroll: true });
  };

  shortcuts.forEach(([key, label]) => {
    const app = appsRegistry[key];
    if (!app) return;
    const item = document.createElement('button');
    item.type = 'button';
    item.className = 'start-menu-app';
    item.dataset.launchApp = key;
    item.dataset.startSearchable = label.toLowerCase();
    item.setAttribute('aria-label', `Open ${label}`);
    item.innerHTML = `<span class="start-menu-app-icon">${app.iconSvg}</span><span>${label}</span>`;
    startMenuApps.appendChild(item);
  });

  startMenuToggle.addEventListener('click', () => {
    setStartMenuOpen(!startMenu.classList.contains('is-open'));
  });
  document.getElementById('start-menu-view-toggle').addEventListener('click', event => {
    const showingAllApps = startMenu.classList.toggle('show-all-apps');
    event.currentTarget.setAttribute('aria-pressed', String(showingAllApps));
    event.currentTarget.innerHTML = showingAllApps
      ? 'Pinned <span aria-hidden="true">‹</span>'
      : 'All apps <span aria-hidden="true">›</span>';
  });

  const startSearch = document.getElementById('start-menu-search');
  startSearch.addEventListener('input', () => {
    const query = startSearch.value.trim().toLowerCase();
    startMenu.querySelectorAll('[data-start-searchable]').forEach(item => {
      item.hidden = !item.dataset.startSearchable.includes(query);
    });
  });
  startSearch.addEventListener('keydown', event => {
    if (event.key !== 'Enter') return;
    const firstMatch = startMenu.querySelector('[data-start-searchable]:not([hidden])');
    if (firstMatch) firstMatch.click();
  });
  document.addEventListener('click', event => {
    if (!startMenu.contains(event.target) && !startMenuToggle.contains(event.target)) {
      setStartMenuOpen(false);
    }
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && startMenu.classList.contains('is-open')) {
      setStartMenuOpen(false);
      startMenuToggle.focus();
    }
  });

  document.getElementById('taskbar-search-trigger')?.addEventListener('click', () => {
    setStartMenuOpen(false);
    controlCenter.open();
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
  const compactIconColumns = () => Math.max(1, Math.floor(desktopShortcuts.clientWidth / 76));

  const defaultIconPosition = index => {
    if (activeIconLayout === 'compact') {
      const columns = compactIconColumns();
      return { x: (index % columns) * 76, y: Math.floor(index / columns) * 72 };
    }
    return { x: (index % 2) * 88, y: Math.floor(index / 2) * 84 };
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
    desktopShortcuts.style.height = '';
    desktop.style.removeProperty('--desktop-icon-area-height');
    if (activeIconLayout === 'compact') {
      const rows = Math.ceil(desktopIcons.length / compactIconColumns());
      const iconAreaHeight = rows * 72;
      desktopShortcuts.style.height = `${iconAreaHeight}px`;
      desktop.style.setProperty('--desktop-icon-area-height', `${iconAreaHeight}px`);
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
      syncDockItems();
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
    syncDockItems();
    const route = routeForApp[id];
    if (route && window.location.hash === `#${route}`) {
      window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}`);
    }
  };

  const osContextMenu = document.createElement('div');
  osContextMenu.className = 'os-context-menu';
  osContextMenu.setAttribute('role', 'menu');
  osContextMenu.hidden = true;
  desktop.appendChild(osContextMenu);
  let contextMenuAppKey = '';
  let contextMenuWindowId = '';
  let contextMenuTarget = null;

  const hideOsContextMenu = () => {
    osContextMenu.hidden = true;
    contextMenuAppKey = '';
    contextMenuWindowId = '';
    contextMenuTarget = null;
  };

  const showOsContextMenu = (event, appKey = '', windowObject = null) => {
    contextMenuAppKey = appKey;
    contextMenuWindowId = windowObject?.id || '';
    contextMenuTarget = windowObject ? event.target : null;
    const app = appsRegistry[appKey];
    let actions;
    if (windowObject) {
      const skillTree = windowObject.element.querySelector('.st');
      const targetInSkillTree = Boolean(skillTree?.contains(contextMenuTarget));
      const skillNode = contextMenuTarget?.closest('.st-node');
      const skillBranch = contextMenuTarget?.closest('.st-ring path');
      actions = [];

      if (targetInSkillTree && skillNode) {
        const skillName = skillNode.getAttribute('aria-label')?.split(',')[0] || 'skill';
        actions.push(['focus-skill', `Focus ${skillName}`]);
      }
      if (targetInSkillTree && skillTree) {
        if (skillTree.classList.contains('is-focused')) {
          actions.push(['all-branches', 'Show all branches']);
        } else if (!skillNode) {
          const branchName = skillBranch?.querySelector('title')?.textContent
            || skillTree.querySelector('.st-title h3')?.textContent
            || 'current';
          actions.push(['focus-branch', `Focus ${branchName} branch`]);
        }
      }
      if (windowObject.id === 'resume' && !targetInSkillTree) actions.push(['profile-top', 'Back to profile top']);
      if (windowObject.id === 'projects') actions.push(['return-home', 'Return to desktop']);
      actions.push(
        ['minimize-window', 'Minimize window'],
        ['maximize-window', windowObject.isMaximized ? 'Restore window' : 'Maximize window'],
        ['close-window', 'Close window']
      );
      osContextMenu.setAttribute('aria-label', `${windowObject.title} actions`);
    } else if (app) {
      actions = [
        ['open', `Open ${app.title}`],
        ...(wm.windows.has(appKey) ? [['close', 'Close window']] : [])
      ];
      osContextMenu.setAttribute('aria-label', `${app.title} actions`);
    } else {
      actions = [
        ['open-files', 'Open Files'],
        ['open-terminal', 'Open Shell'],
        ['settings', 'Settings'],
        ['refresh', 'Refresh desktop layout']
      ];
      osContextMenu.setAttribute('aria-label', 'Desktop actions');
    }

    osContextMenu.replaceChildren();
    actions.forEach(([action, label]) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.osContextAction = action;
      button.setAttribute('role', 'menuitem');
      button.textContent = label;
      osContextMenu.appendChild(button);
    });

    const bounds = desktop.getBoundingClientRect();
    osContextMenu.style.left = `${Math.max(4, event.clientX - bounds.left)}px`;
    osContextMenu.style.top = `${Math.max(4, event.clientY - bounds.top)}px`;
    osContextMenu.hidden = false;
    osContextMenu.style.left = `${Math.min(
      Math.max(4, event.clientX - bounds.left),
      Math.max(4, desktop.clientWidth - osContextMenu.offsetWidth - 4)
    )}px`;
    osContextMenu.style.top = `${Math.min(
      Math.max(4, event.clientY - bounds.top),
      Math.max(4, desktop.clientHeight - osContextMenu.offsetHeight - 4)
    )}px`;
    osContextMenu.querySelector('button')?.focus();
  };

  desktop.addEventListener('contextmenu', event => {
    if (event.target.closest('.os-context-menu, .explorer-context-menu, .chrome-context-menu')) {
      event.preventDefault();
      return;
    }
    hideOsContextMenu();
    desktop.querySelectorAll('.explorer-context-menu, .chrome-context-menu').forEach(menu => {
      menu.hidden = true;
    });
  }, true);

  desktop.addEventListener('contextmenu', event => {
    if (event.defaultPrevented) return;

    const launcher = event.target.closest('[data-launch-app]');
    if (launcher) {
      const belongsToShell = launcher.closest('#desktop-app-shortcuts, #dock-app-shortcuts, #start-menu');
      if (!belongsToShell) return;
      event.preventDefault();
      showOsContextMenu(event, launcher.dataset.launchApp);
      return;
    }

    const windowElement = event.target.closest('.os-window');
    if (windowElement) {
      const windowObject = [...wm.windows.values()].find(candidate => candidate.element === windowElement);
      if (!windowObject) return;
      event.preventDefault();
      showOsContextMenu(event, '', windowObject);
      return;
    }

    event.preventDefault();
    showOsContextMenu(event);
  });

  osContextMenu.addEventListener('click', event => {
    const action = event.target.closest('[data-os-context-action]')?.dataset.osContextAction;
    if (!action) return;
    const appKey = contextMenuAppKey;
    const windowId = contextMenuWindowId;
    const target = contextMenuTarget;
    hideOsContextMenu();
    if (action === 'open' && appKey) openAppByName(appKey, true, false);
    if (action === 'close' && appKey) wm.closeWindow(appKey);
    if (action === 'open-files') openAppByName('files', false);
    if (action === 'settings') openAppByName('settings', false);
    if (action === 'open-terminal') openAppByName('terminal', false);
    if (action === 'refresh') arrangeDesktopIcons();
    if (action === 'minimize-window' && windowId) wm.minimizeWindow(windowId);
    if (action === 'maximize-window' && windowId) wm.toggleMaximize(windowId);
    if (action === 'close-window' && windowId) wm.closeWindow(windowId);
    if (action === 'return-home') returnHome();
    if (action === 'profile-top' && windowId) {
      wm.windows.get(windowId)?.element.querySelector('.career-scroll')?.scrollTo({ top: 0, behavior: 'smooth' });
    }
    if (action === 'focus-skill') target?.closest('.st-node')?.click();
    if (action === 'focus-branch') {
      const branchTarget = target?.closest('.st-node, .st-ring path');
      const tree = wm.windows.get(windowId)?.element.querySelector('.st');
      if (branchTarget) branchTarget.click();
      else tree?.querySelector('.st-view')?.click();
    }
    if (action === 'all-branches') {
      wm.windows.get(windowId)?.element.querySelector('.st-view')?.click();
    }
  });

  osContextMenu.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      hideOsContextMenu();
      desktop.focus();
    }
  });
  desktop.addEventListener('click', event => {
    if (!osContextMenu.contains(event.target)) hideOsContextMenu();
  });

  desktop.addEventListener('click', event => {
    const launcher = event.target.closest('[data-launch-app]');
    if (launcher) {
      const isDock = Boolean(launcher.closest('.os-dock-container'));
      const appKey = launcher.dataset.launchApp;
      if (launcher.closest('#start-menu')) setStartMenuOpen(false);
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
  document.getElementById('top-spotlight-trigger')?.addEventListener('click', () => {
    setStartMenuOpen(false);
    controlCenter.open();
  });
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

  if (!window.location.hash) {
    window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}#resume`);
  }
  openRouteFromHash();
});
