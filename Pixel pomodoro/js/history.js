const KEY = 'pomodoro_history';

function todayString() {
  return new Date().toLocaleDateString('en-CA'); // YYYY-MM-DD
}

export function loadHistory() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];

    const data = JSON.parse(raw);

    if (data.date !== todayString()) {
      clearHistory();
      return [];
    }

    return Array.isArray(data.sessions) ? data.sessions : [];
  } catch {
    return [];
  }
}

export function addSession(durationMins) {
  const sessions = loadHistory();

  const now = new Date();
  const timeStr = now.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });

  sessions.push({
    completedAt: timeStr,
    duration: durationMins,
  });

  try {
    localStorage.setItem(KEY, JSON.stringify({
      date: todayString(),
      sessions,
    }));
  } catch {
  }

  return sessions;
}

export function clearHistory() {
  try {
    localStorage.removeItem(KEY);
  } catch { /* empty */ }
}
