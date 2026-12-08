const memoryFallback = new Map();

export const STORAGE_SCHEMA_VERSION = 3;

export const STORAGE_KEYS = {
  reviewsByArtifact: 'campuspulse_nmiet_v1_reviews',
  artifactVotes: 'campuspulse_nmiet_v1_artifact_votes',
  commentVotes: 'campuspulse_nmiet_v1_comment_votes',
  helpfulReviews: 'campuspulse_nmiet_v1_helpful_reviews',
  savedIds: 'campuspulse_nmiet_v1_saved_ids',
  checklist: 'campuspulse_nmiet_v1_checklist',
  parentNotes: 'campuspulse_nmiet_v1_parent_notes',
  lastEstimate: 'campuspulse_nmiet_v1_last_estimate',
  lang: 'campuspulse_nmiet_v1_lang',
  darkMode: 'campuspulse_nmiet_v1_dark_mode',
  campusPins: 'campuspulse_nmiet_v1_campus_pins',
  commandCenter: 'campuspulse_nmiet_v1_command_center',
};

export function safeReadStorage(key, fallback) {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const raw = window.localStorage.getItem(key);
      if (raw !== null) {
        return JSON.parse(raw);
      }
    }
  } catch {
    // Fall back to in-memory cache if localStorage is blocked or corrupted
  }
  return memoryFallback.has(key) ? memoryFallback.get(key) : fallback;
}

export function safeWriteStorage(key, value) {
  memoryFallback.set(key, value);
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(key, JSON.stringify(value));
      return true;
    }
  } catch {
    return false;
  }
  return false;
}

export function clearAllCampusStorage() {
  Object.values(STORAGE_KEYS).forEach((key) => {
    memoryFallback.delete(key);
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.removeItem(key);
      }
    } catch {
      // Ignore storage removal errors
    }
  });
}

export function buildExportSnapshot(state) {
  return {
    app: 'CampusPulse',
    schemaVersion: STORAGE_SCHEMA_VERSION,
    exportedAt: new Date().toISOString(),
    data: state,
  };
}

export function parseImportSnapshot(jsonText) {
  const parsed = JSON.parse(jsonText);
  if (!parsed || parsed.app !== 'CampusPulse' || !parsed.data) {
    throw new Error('Invalid CampusPulse backup file.');
  }
  return parsed.data;
}
