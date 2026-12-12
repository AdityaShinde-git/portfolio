import { sound } from '../soundEngine.js';
import { DEFAULT_PREFERENCES, applyTheme, applyWallpaper, loadPreferences, savePreferences } from '../preferences.js';

const WALLPAPERS = [
  { id: 'default', label: 'Default', preview: 'linear-gradient(145deg, #26352b, #0d120f)' },
  { id: 'forest', label: 'Forest', preview: 'radial-gradient(at 75% 25%, #82966d, #16231b 68%)' },
  { id: 'dusk', label: 'Dusk', preview: 'radial-gradient(at 75% 25%, #9b788a, #201d29 68%)' },
  { id: 'ocean', label: 'Ocean', preview: 'radial-gradient(at 75% 25%, #6f9da7, #14252d 68%)' }
];

export function createSettingsAppContent(scenePreferences, resetDesktopLayout, taskbarSettings) {
  const container = document.createElement('div');
  container.className = 'settings-app';
  container.innerHTML = `
    <aside class="settings-sidebar">
      <div class="settings-sidebar-heading"><span>PERSONAL DESKTOP</span><strong>Settings</strong><small>Manage your workspace</small></div>
      <div class="settings-profile-card">
        <span class="settings-profile-avatar" aria-hidden="true">AS</span>
        <span><strong>Aditya Shinde</strong><small>Local profile</small></span>
      </div>
      <nav class="settings-tabs" role="tablist" aria-label="Settings categories" aria-orientation="vertical">
        <button type="button" role="tab" id="settings-tab-appearance" aria-selected="true" aria-controls="settings-panel" data-settings-tab="appearance"><span aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><path d="M12 4v16"/></svg></span> Appearance</button>
        <button type="button" role="tab" id="settings-tab-desktop" aria-selected="false" aria-controls="settings-panel" data-settings-tab="desktop"><span aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="13" rx="1"/><path d="M8 21h8m-4-4v4"/></svg></span> Desktop</button>
        <button type="button" role="tab" id="settings-tab-taskbar" aria-selected="false" aria-controls="settings-panel" data-settings-tab="taskbar"><span aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="3" y="5" width="8" height="8" rx="1"/><rect x="13" y="5" width="8" height="8" rx="1"/><path d="M3 16h18v3H3z"/></svg></span> Taskbar & apps</button>
        <button type="button" role="tab" id="settings-tab-sound" aria-selected="false" aria-controls="settings-panel" data-settings-tab="sound"><span aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 10v4h4l5 4V6l-5 4z"/><path d="M17 9a5 5 0 0 1 0 6m2-9a9 9 0 0 1 0 12"/></svg></span> Sound & motion</button>
        <button type="button" role="tab" id="settings-tab-about" aria-selected="false" aria-controls="settings-panel" data-settings-tab="about"><span aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/></svg></span> About</button>
      </nav>
    </aside>
    <section class="settings-main" id="settings-panel" role="tabpanel" aria-labelledby="settings-tab-appearance" tabindex="0">
      <div class="settings-panel-content"></div>
      <p class="settings-status" role="status" aria-live="polite"></p>
    </section>
  `;

  let preferences;
  let sceneEnabled = scenePreferences.isEnabled();
  const status = container.querySelector('.settings-status');
  const content = container.querySelector('.settings-panel-content');
  const panel = container.querySelector('.settings-main');

  try {
    preferences = loadPreferences();
    applyTheme(preferences.theme);
    sound.enabled = preferences.soundEnabled;
    document.body.dataset.motionPreference = preferences.reducedMotion ? 'reduced' : 'standard';
    document.body.dataset.reducedMotion = String(preferences.reducedMotion);
    applyWallpaper(document.getElementById('os-desktop'), preferences);
  } catch (error) {
    preferences = {
      theme: 'dark',
      wallpaper: 'default',
      customWallpaper: '',
      showDesktopIcons: true,
      reducedMotion: false,
      soundEnabled: true
    };
    applyTheme(preferences.theme);
    status.textContent = `Could not load saved settings: ${error.message}`;
  }

  function persist(message = 'Settings saved on this device.') {
    try {
      applyTheme(preferences.theme);
      savePreferences(preferences);
      const desktop = document.getElementById('os-desktop');
      applyWallpaper(desktop, preferences);
      desktop.dataset.showDesktopIcons = String(preferences.showDesktopIcons);
      status.textContent = message;
    } catch (error) {
      status.textContent = `Could not save settings: ${error.message}`;
    }
  }

  function renderTab(tab) {
    container.querySelectorAll('[data-settings-tab]').forEach(button => {
      const selected = button.dataset.settingsTab === tab;
      button.setAttribute('aria-selected', String(selected));
      button.tabIndex = selected ? 0 : -1;
    });
    panel.setAttribute('aria-labelledby', `settings-tab-${tab}`);

    if (tab === 'appearance') {
      content.innerHTML = `
        <header class="settings-page-heading"><span>PERSONALIZATION</span><h2>Appearance</h2><p>Set the color mode and desktop background. These preferences are saved in this browser.</p></header>
        <section class="settings-group">
          <h3>Color mode</h3>
          <div class="theme-mode-options" role="group" aria-label="Color mode">
            <button type="button" class="theme-mode-choice" data-theme-choice="light" aria-pressed="${preferences.theme === 'light'}"><span class="theme-mode-preview theme-mode-preview-light"><i></i><i></i></span><strong>Light</strong></button>
            <button type="button" class="theme-mode-choice" data-theme-choice="dark" aria-pressed="${preferences.theme === 'dark'}"><span class="theme-mode-preview theme-mode-preview-dark"><i></i><i></i></span><strong>Dark</strong></button>
          </div>
        </section>
        <section class="settings-group">
          <h3>Wallpaper</h3>
          <div class="wallpaper-options">
            ${WALLPAPERS.map(wallpaper => `
              <button type="button" class="wallpaper-choice" data-wallpaper="${wallpaper.id}" aria-pressed="${preferences.wallpaper === wallpaper.id && !preferences.customWallpaper}" style="--wallpaper-preview:${wallpaper.preview}">
                <span class="wallpaper-preview"></span><span>${wallpaper.label}</span>
              </button>
            `).join('')}
            <label class="wallpaper-upload">
              <span class="wallpaper-preview wallpaper-preview-upload">＋</span><span>Choose image</span>
              <input type="file" accept="image/*" aria-label="Choose desktop wallpaper image" />
            </label>
          </div>
          <button type="button" class="settings-secondary" data-reset-wallpaper>Restore default wallpaper</button>
        </section>
        ${tab === 'appearance' ? `
          <section class="settings-group settings-toggle-group">
            <h3>Interface</h3>
            <label class="settings-switch-row"><span><strong>Reduce motion</strong><small>Limit animated transitions and movement</small></span><input type="checkbox" data-setting="reducedMotion" ${preferences.reducedMotion ? 'checked' : ''} /></label>
          </section>
        ` : ''}
      `;

      content.querySelectorAll('[data-theme-choice]').forEach(button => {
        button.addEventListener('click', () => {
          preferences.theme = button.dataset.themeChoice;
          persist(`${preferences.theme === 'light' ? 'Light' : 'Dark'} mode enabled.`);
          renderTab(tab);
        });
      });

      content.querySelectorAll('[data-wallpaper]').forEach(button => {
        button.addEventListener('click', () => {
          preferences.wallpaper = button.dataset.wallpaper;
          preferences.customWallpaper = '';
          persist();
          renderTab(tab);
        });
      });

      content.querySelector('[data-reset-wallpaper]').addEventListener('click', () => {
        preferences.wallpaper = 'default';
        preferences.customWallpaper = '';
        persist('Default wallpaper restored.');
        renderTab(tab);
      });

      content.querySelector('input[type="file"]').addEventListener('change', async event => {
        const [file] = event.target.files;
        if (!file) return;
        if (!file.type.startsWith('image/')) {
          status.textContent = 'Choose an image file for your wallpaper.';
          return;
        }
        try {
          const bitmap = await createImageBitmap(file);
          const scale = Math.min(1, 1800 / Math.max(bitmap.width, bitmap.height));
          const canvas = document.createElement('canvas');
          canvas.width = Math.max(1, Math.round(bitmap.width * scale));
          canvas.height = Math.max(1, Math.round(bitmap.height * scale));
          canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height);
          bitmap.close();
          preferences.customWallpaper = canvas.toDataURL('image/jpeg', 0.78);
          preferences.wallpaper = 'custom';
          persist('Wallpaper saved on this device.');
          renderTab(tab);
        } catch (error) {
          status.textContent = `Could not use that image: ${error.message}`;
        }
      });

      content.querySelector('[data-setting="reducedMotion"]')?.addEventListener('change', event => {
        preferences.reducedMotion = event.target.checked;
        document.body.dataset.motionPreference = preferences.reducedMotion ? 'reduced' : 'standard';
        document.body.dataset.reducedMotion = String(preferences.reducedMotion);
        persist();
      });
      return;
    }

    if (tab === 'desktop') {
      content.innerHTML = `
        <header class="settings-page-heading"><span>DESKTOP</span><h2>Shortcuts & layout</h2><p>Keep the workspace tidy and arrange shortcuts the way you like.</p></header>
        <section class="settings-group settings-toggle-group">
          <h3>Desktop shortcuts</h3>
          <label class="settings-switch-row"><span><strong>Show desktop icons</strong><small>Hide shortcuts from the workspace without removing them from the dock</small></span><input type="checkbox" data-setting="showDesktopIcons" ${preferences.showDesktopIcons ? 'checked' : ''} /></label>
        </section>
        <section class="settings-group">
          <h3>Icon arrangement</h3>
          <p class="settings-help">Drag shortcuts to move them, or focus one and use Alt + arrow keys for precise placement.</p>
          <button type="button" class="settings-secondary" data-reset-icon-layout>Restore default icon positions</button>
        </section>
      `;

      content.querySelector('[data-setting="showDesktopIcons"]').addEventListener('change', event => {
        preferences.showDesktopIcons = event.target.checked;
        persist(`Desktop shortcuts ${preferences.showDesktopIcons ? 'shown' : 'hidden'}.`);
      });

      content.querySelector('[data-reset-icon-layout]').addEventListener('click', () => {
        try {
          resetDesktopLayout();
          status.textContent = 'Desktop icon positions restored.';
        } catch (error) {
          status.textContent = `Could not restore icon positions: ${error.message}`;
        }
      });
      return;
    }

    if (tab === 'taskbar') {
      const pinnedApps = taskbarSettings.getPinnedApps();
      content.innerHTML = `
        <header class="settings-page-heading"><span>WORKSPACE</span><h2>Taskbar & apps</h2><p>Choose the apps that stay on your taskbar. Other apps appear there only while they are open.</p></header>
        <section class="settings-group settings-pinned-apps">
          <div class="settings-pinned-apps-heading"><div><h3>Pinned apps</h3><p>Keep five or six favorites within reach.</p></div><strong>${pinnedApps.length} / 6</strong></div>
          <div class="settings-pin-app-list">
            ${taskbarSettings.appChoices.map(app => {
              const isPinned = pinnedApps.includes(app.key);
              const isDisabled = isPinned ? pinnedApps.length <= 5 : pinnedApps.length >= 6;
              return `
                <label class="settings-pin-app">
                  <span class="settings-pin-app-icon">${app.iconSvg}</span>
                  <span class="settings-pin-app-name">${app.label}<small>${isPinned ? 'Pinned to taskbar' : 'Available from Start'}</small></span>
                  <input type="checkbox" data-taskbar-app="${app.key}" ${isPinned ? 'checked' : ''} ${isDisabled ? 'disabled' : ''} />
                </label>
              `;
            }).join('')}
          </div>
          <p class="settings-help">When an unpinned app is open, its icon is temporary. It disappears when the app closes.</p>
        </section>
      `;
      content.querySelectorAll('[data-taskbar-app]').forEach(input => {
        input.addEventListener('change', () => {
          const currentPins = taskbarSettings.getPinnedApps();
          const nextPins = input.checked
            ? [...currentPins, input.dataset.taskbarApp]
            : currentPins.filter(key => key !== input.dataset.taskbarApp);
          try {
            taskbarSettings.setPinnedApps(nextPins);
            persist('Taskbar pins updated.');
            renderTab(tab);
          } catch (error) {
            status.textContent = `Could not update taskbar pins: ${error.message}`;
            renderTab(tab);
          }
        });
      });
      return;
    }

    if (tab === 'sound') {
      content.innerHTML = `
        <header class="settings-page-heading"><span>BEHAVIOR</span><h2>Sound & motion</h2><p>Adjust interface feedback and background effects.</p></header>
        <section class="settings-group settings-toggle-group">
          <label class="settings-switch-row"><span><strong>Interface sounds</strong><small>Subtle sounds for window actions</small></span><input type="checkbox" data-setting="soundEnabled" ${preferences.soundEnabled ? 'checked' : ''} /></label>
          <label class="settings-switch-row"><span><strong>Reduce motion</strong><small>Limit animated transitions and movement</small></span><input type="checkbox" data-setting="reducedMotion" ${preferences.reducedMotion ? 'checked' : ''} /></label>
          <label class="settings-switch-row"><span><strong>Ambient 3D scene</strong><small>Optional interactive background canvas</small></span><input type="checkbox" data-setting="ambientScene" ${sceneEnabled ? 'checked' : ''} /></label>
        </section>
      `;

      content.querySelectorAll('input[type="checkbox"]').forEach(input => {
        input.addEventListener('change', async () => {
          if (input.dataset.setting === 'ambientScene') {
            input.disabled = true;
            try {
              await scenePreferences.setEnabled(input.checked);
              sceneEnabled = input.checked;
              status.textContent = `Ambient scene ${sceneEnabled ? 'enabled' : 'disabled'}.`;
            } catch (error) {
              input.checked = false;
              status.textContent = `Could not change the ambient scene: ${error.message}`;
            } finally {
              input.disabled = false;
            }
            return;
          }

          if (input.dataset.setting === 'soundEnabled') {
            preferences.soundEnabled = input.checked;
            if (sound.enabled !== input.checked) sound.toggleSound();
          } else {
            preferences.reducedMotion = input.checked;
            document.body.dataset.motionPreference = input.checked ? 'reduced' : 'standard';
            document.body.dataset.reducedMotion = String(input.checked);
          }
          persist();
        });
      });
      return;
    }

    content.innerHTML = `
      <header class="settings-page-heading"><span>SYSTEM</span><h2>About this desktop</h2><p>Information about this portfolio workspace and where its preferences are stored.</p></header>
      <section class="settings-about-card"><span class="settings-about-mark">AS</span><div><strong>Aditya's Desktop</strong><small>A browser-based portfolio workspace. Your theme, desktop layout, and notes are stored locally in this browser.</small></div></section>
      <section class="settings-group settings-device-details">
        <h3>Device information</h3>
        <dl>
          <div><dt>Environment</dt><dd>Browser-based desktop</dd></div>
          <div><dt>Color mode</dt><dd>${preferences.theme === 'light' ? 'Light' : 'Dark'}</dd></div>
          <div><dt>Preference storage</dt><dd>This browser</dd></div>
        </dl>
      </section>
      <section class="settings-group settings-reset-group">
        <h3>Workspace maintenance</h3>
        <p class="settings-help">Restore appearance, taskbar pins, and desktop shortcuts to their default setup. Your notes and calendar events will not be deleted.</p>
        <button type="button" class="settings-secondary" data-restore-settings>Restore workspace defaults</button>
      </section>
    `;
    content.querySelector('[data-restore-settings]').addEventListener('click', () => {
      if (!window.confirm('Restore the default theme, wallpaper, taskbar pins, and desktop layout? Your notes and calendar events will be kept.')) return;
      try {
        preferences = { ...DEFAULT_PREFERENCES };
        sound.enabled = preferences.soundEnabled;
        document.body.dataset.motionPreference = 'standard';
        document.body.dataset.reducedMotion = 'false';
        taskbarSettings.setPinnedApps(taskbarSettings.defaultPinnedApps);
        resetDesktopLayout();
        persist('Workspace defaults restored.');
        renderTab('appearance');
      } catch (error) {
        status.textContent = `Could not restore workspace defaults: ${error.message}`;
      }
    });
  }

  container.querySelector('.settings-tabs').addEventListener('click', event => {
    const button = event.target.closest('[data-settings-tab]');
    if (button) renderTab(button.dataset.settingsTab);
  });
  container.querySelector('.settings-tabs').addEventListener('keydown', event => {
    if (!['ArrowDown', 'ArrowUp'].includes(event.key)) return;
    event.preventDefault();
    const tabs = [...container.querySelectorAll('[data-settings-tab]')];
    const current = tabs.indexOf(event.target.closest('[data-settings-tab]'));
    const next = (current + (event.key === 'ArrowDown' ? 1 : -1) + tabs.length) % tabs.length;
    tabs[next].focus();
    renderTab(tabs[next].dataset.settingsTab);
  });
  renderTab('appearance');
  return container;
}
