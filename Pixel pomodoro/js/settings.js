const KEY = 'pomodoro_settings';

const DEFAULTS = {
  focusMins: 25,
  breakMins: 5,
};

export function loadSettings() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { ...DEFAULTS };
    const parsed = JSON.parse(raw);
    return {
      focusMins: clamp(parsed.focusMins, 5,  60) || DEFAULTS.focusMins,
      breakMins: clamp(parsed.breakMins, 1,  30) || DEFAULTS.breakMins,
    };
  } catch {
    return { ...DEFAULTS };
  }
}

export function saveSettings(settings) {
  try {
    localStorage.setItem(KEY, JSON.stringify(settings));
  } catch {
    // Storage unavailable — silently ignore
  }
}

function clamp(val, min, max) {
  const n = Number(val);
  if (isNaN(n)) return null;
  return Math.min(max, Math.max(min, n));
}
