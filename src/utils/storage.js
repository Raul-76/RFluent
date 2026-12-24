const STORAGE_KEY = 'rfluent_state_v1';
const LEGACY_STORAGE_KEYS = ['linguaup_state_v1'];

export function getTodayISO() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getYesterdayISO() {
  const now = new Date();
  now.setDate(now.getDate() - 1);
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getInitialState() {
  let prefersDark = false;
  try {
    prefersDark =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-color-scheme: dark)').matches;
  } catch {
    prefersDark = false;
  }

  return {
    activeTrack: 'grammar',
    xp: 0,
    streak: {
      count: 0,
      lastStudyDate: null,
    },
    heartsEnabled: true,
    hearts: 5,
    maxHearts: 5,
    unlockAll: false,
    selectedBiome: {
      words: 'A1',
      phrasalVerbs: 'A1',
    },
    progress: {
      grammar: {},
      words: {},
      phrasalVerbs: {},
    },
    settings: {
      theme: prefersDark ? 'dark' : 'light',
      soundEnabled: true,
      speechRate: 0.95,
      geminiApiKey: '',
      geminiModel: import.meta.env?.VITE_GEMINI_MODEL || 'gemini-2.5-flash',
    },
  };
}

export function loadAppState() {
  const fallback = getInitialState();
  try {
    let raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      for (const oldKey of LEGACY_STORAGE_KEYS) {
        const migrated = localStorage.getItem(oldKey);
        if (migrated) {
          raw = migrated;
          localStorage.setItem(STORAGE_KEY, migrated);
          break;
        }
      }
    }
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);

    const merged = {
      ...fallback,
      ...parsed,
      streak: {
        ...fallback.streak,
        ...(parsed.streak || {}),
      },
      selectedBiome: {
        ...fallback.selectedBiome,
        ...(parsed.selectedBiome || {}),
      },
      progress: {
        grammar: { ...(parsed.progress?.grammar || {}) },
        words: { ...(parsed.progress?.words || {}) },
        phrasalVerbs: { ...(parsed.progress?.phrasalVerbs || {}) },
      },
      settings: {
        ...fallback.settings,
        ...(parsed.settings || {}),
      },
    };

    // Validate streak continuity on load (reset count if missed more than 1 day)
    if (merged.streak.lastStudyDate) {
      const today = getTodayISO();
      const yesterday = getYesterdayISO();
      if (
        merged.streak.lastStudyDate !== today &&
        merged.streak.lastStudyDate !== yesterday
      ) {
        merged.streak.count = 0;
      }
    }

    return merged;
  } catch {
    return fallback;
  }
}

export function saveAppState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function clearAppState() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore
  }
}

export function computeUpdatedStreak(currentStreak) {
  const today = getTodayISO();
  const yesterday = getYesterdayISO();

  if (currentStreak?.lastStudyDate === today) {
    return {
      count: Math.max(1, currentStreak.count || 1),
      lastStudyDate: today,
      incremented: false,
    };
  }

  if (currentStreak?.lastStudyDate === yesterday) {
    return {
      count: (currentStreak.count || 0) + 1,
      lastStudyDate: today,
      incremented: true,
    };
  }

  return {
    count: 1,
    lastStudyDate: today,
    incremented: true,
  };
}

export function calculateStars(accuracy) {
  if (accuracy >= 90) return 3;
  if (accuracy >= 70) return 2;
  return 1;
}
