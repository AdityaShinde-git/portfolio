export const DEFAULT_PREFERENCES = {
  theme: 'dark',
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
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return { ...DEFAULT_PREFERENCES };
    }
    const wallpapers = ['default', 'forest', 'dusk', 'ocean', 'custom'];
    return {
      ...DEFAULT_PREFERENCES,
      ...parsed,
      theme: ['dark', 'light'].includes(parsed.theme) ? parsed.theme : 'dark',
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

export function applyTheme(theme) {
  document.documentElement.dataset.theme = theme === 'light' ? 'light' : 'dark';
}

export function applyWallpaper(desktop, preferences) {
  desktop.style.backgroundColor = preferences.theme === 'light' ? '#e8eef4' : '#0a0e0d';

  if (preferences.wallpaper === 'custom' && preferences.customWallpaper) {
    const tint = preferences.theme === 'light'
      ? 'rgba(248, 250, 253, .025)'
      : 'rgba(8, 12, 10, .38)';
    desktop.style.backgroundImage = `linear-gradient(${tint}, ${tint}), url("${preferences.customWallpaper}")`;
    desktop.style.backgroundSize = 'cover';
    desktop.style.backgroundPosition = 'center';
    return;
  }

  const wallpapers = {
    dark: {
      default: 'radial-gradient(ellipse at 77% 44%, rgba(67, 91, 72, 0.28), transparent 42%), linear-gradient(142deg, #111714 0%, #0a0e0d 57%, #111713 100%)',
      forest: 'radial-gradient(ellipse at 75% 30%, #536e48, transparent 48%), linear-gradient(145deg, #18251c, #0b100d 68%)',
      dusk: 'radial-gradient(ellipse at 72% 25%, #725b66, transparent 48%), linear-gradient(145deg, #28202d, #101117 68%)',
      ocean: 'radial-gradient(ellipse at 72% 30%, #426b75, transparent 48%), linear-gradient(145deg, #15272d, #0b1115 68%)'
    },
    light: {
      default: 'radial-gradient(ellipse at 77% 36%, rgba(123, 166, 201, 0.28), transparent 44%), linear-gradient(142deg, #f7f9fc 0%, #e8eef4 58%, #dce6ee 100%)',
      forest: 'radial-gradient(ellipse at 75% 30%, #c9dfc2, transparent 48%), linear-gradient(145deg, #eef5eb, #dce9d9 68%)',
      dusk: 'radial-gradient(ellipse at 72% 25%, #e1ccdb, transparent 48%), linear-gradient(145deg, #f5eff5, #e7deeb 68%)',
      ocean: 'radial-gradient(ellipse at 72% 30%, #c6e2e8, transparent 48%), linear-gradient(145deg, #edf7f9, #d8e9ed 68%)'
    }
  };
  desktop.style.backgroundImage = wallpapers[preferences.theme === 'light' ? 'light' : 'dark'][preferences.wallpaper] || '';
  desktop.style.backgroundSize = '';
  desktop.style.backgroundPosition = '';
}
