export const DEFAULT_PREFERENCES = {
  wallpaper: 'default',
  customWallpaper: '',
  showDesktopIcons: true,
  reducedMotion: false,
  soundEnabled: true
};

const STORAGE_KEY = 'aditya-os-preferences';

export function loadPreferences() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return { ...DEFAULT_PREFERENCES };

  try {
    const parsed = JSON.parse(saved);
    const wallpapers = ['default', 'forest', 'dusk', 'ocean', 'custom'];
    return {
      ...DEFAULT_PREFERENCES,
      ...parsed,
      wallpaper: wallpapers.includes(parsed.wallpaper) ? parsed.wallpaper : 'default',
      customWallpaper: typeof parsed.customWallpaper === 'string'
        && parsed.customWallpaper.length <= 4_000_000
        && /^data:image\/(?:jpeg|png|webp);base64,/.test(parsed.customWallpaper)
        ? parsed.customWallpaper
        : '',
      showDesktopIcons: parsed.showDesktopIcons !== false,
      reducedMotion: parsed.reducedMotion === true,
      soundEnabled: parsed.soundEnabled !== false
    };
  } catch (error) {
    console.error('Unable to read saved desktop preferences:', error);
    return { ...DEFAULT_PREFERENCES };
  }
}

export function savePreferences(preferences) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences));
}

export function applyWallpaper(desktop, preferences) {
  if (preferences.wallpaper === 'custom' && preferences.customWallpaper) {
    desktop.style.backgroundImage = `linear-gradient(rgba(8, 12, 10, .38), rgba(8, 12, 10, .38)), url("${preferences.customWallpaper}")`;
    desktop.style.backgroundSize = 'cover';
    desktop.style.backgroundPosition = 'center';
    return;
  }

  const wallpapers = {
    forest: 'radial-gradient(ellipse at 75% 30%, #536e48, transparent 48%), linear-gradient(145deg, #18251c, #0b100d 68%)',
    dusk: 'radial-gradient(ellipse at 72% 25%, #725b66, transparent 48%), linear-gradient(145deg, #28202d, #101117 68%)',
    ocean: 'radial-gradient(ellipse at 72% 30%, #426b75, transparent 48%), linear-gradient(145deg, #15272d, #0b1115 68%)'
  };
  desktop.style.backgroundImage = wallpapers[preferences.wallpaper] || '';
  desktop.style.backgroundSize = '';
  desktop.style.backgroundPosition = '';
}
