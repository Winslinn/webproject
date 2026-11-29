export const CACHE_KEY = 'doska_listings_cache';
export const CACHE_TTL_MS = 5 * 60 * 1000;
const MAX_CACHE_ENTRIES = 10;

function normalizeKey(query = '') {
  const trimmed = String(query ?? '').trim().toLowerCase();
  return trimmed || '__default__';
}

function readCacheStore() {
  if (typeof localStorage === 'undefined') return {};

  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return {};

    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
  } catch {
    return {};
  }
}

function writeCacheStore(store) {
  if (typeof localStorage === 'undefined') return;

  try {
    const keys = Object.keys(store);
    if (keys.length === 0) {
      localStorage.removeItem(CACHE_KEY);
      return;
    }

    localStorage.setItem(CACHE_KEY, JSON.stringify(store));
  } catch {
    // Ignore storage quota or private mode restrictions.
  }
}

/**
 * Returns cached listing objects for `query` when present and within TTL, else null.
 */
export function getCachedListings(query = '', ttlMs = CACHE_TTL_MS) {
  const store = readCacheStore();
  const key = normalizeKey(query);
  const entry = store[key];

  if (!entry || !Array.isArray(entry.items) || typeof entry.timestamp !== 'number') {
    return null;
  }

  if (Date.now() - entry.timestamp > ttlMs) {
    delete store[key];
    writeCacheStore(store);
    return null;
  }

  return entry.items;
}

/**
 * Stores serialized listing objects for `query` along with the current timestamp.
 */
export function setCachedListings(query = '', items = []) {
  const store = readCacheStore();
  const key = normalizeKey(query);

  store[key] = {
    timestamp: Date.now(),
    items,
  };

  const entries = Object.entries(store).sort(([, a], [, b]) => (b?.timestamp ?? 0) - (a?.timestamp ?? 0));
  const trimmedStore = Object.fromEntries(entries.slice(0, MAX_CACHE_ENTRIES));
  writeCacheStore(trimmedStore);
}

/**
 * Clears all cached listing responses from localStorage.
 */
export function clearListingsCache() {
  if (typeof localStorage === 'undefined') return;

  try {
    localStorage.removeItem(CACHE_KEY);
  } catch {
    // Ignore storage access errors.
  }
}
