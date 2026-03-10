const STORAGE_KEY = "jobTrackerState";
const STATE_VERSION = 1;

function getPersistedSubset(state) {
  return {
    meta: {
      version: state.meta.version,
      lastSavedAt: state.meta.lastSavedAt,
    },
    ui: {
      filters: state.ui.filters,
      sort: state.ui.sort,
    },
    entities: {
      applications: state.entities.applications,
    },
  };
}

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;

    const parsed = JSON.parse(raw);

    if (!parsed.meta || parsed.meta.version !== STATE_VERSION) {
      console.warn(
        "Persisted state version mismatch or missing meta. Ignoring saved state.",
      );
      return null;
    }

    return parsed;
  } catch (error) {
    console.error("Failed to load state from localStorage:", error);
    return null;
  }
}

export function saveState(state) {
  try {
    const safeState = getPersistedSubset(state);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(safeState));
  } catch (error) {
    console.error("Failed to save state to localStorage:", error);
  }
}

export function createDebouncedSaver(delay = 300) {
  let timer = null;

  return function debouncedSave(state, onSaved) {
    clearTimeout(timer);

    timer = setTimeout(() => {
      saveState(state);

      if (typeof onSaved === "function") {
        onSaved();
      }
    }, delay);
  };
}
