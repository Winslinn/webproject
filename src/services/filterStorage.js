export const FILTERS_STORAGE_KEY = 'doska_catalog_filters';

export const DEFAULT_FILTERS = Object.freeze({
  query: '',
  category: null,
  sort: 'title-asc',
});

export const VALID_CATEGORIES = Object.freeze([
  'Електроніка',
  'Дім і сад',
  'Одяг і взуття',
  'Хобі та спорт',
  'Дитячі речі',
  'Інше',
]);

export const VALID_SORTS = Object.freeze(['title-asc', 'price-asc', 'price-desc', 'newest']);

function sanitizeFilters(raw) {
  const query = typeof raw?.query === 'string' ? raw.query : DEFAULT_FILTERS.query;
  const category = VALID_CATEGORIES.includes(raw?.category) ? raw.category : null;
  const sort = VALID_SORTS.includes(raw?.sort) ? raw.sort : DEFAULT_FILTERS.sort;

  return { query, category, sort };
}

/**
 * Loads saved catalog filter state (query, category, sort) from sessionStorage.
 */
export function loadFilters() {
  if (typeof sessionStorage === 'undefined') {
    return { ...DEFAULT_FILTERS };
  }

  try {
    const raw = sessionStorage.getItem(FILTERS_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_FILTERS };

    const parsed = JSON.parse(raw);
    return sanitizeFilters(parsed);
  } catch {
    return { ...DEFAULT_FILTERS };
  }
}

/**
 * Saves current catalog filter state to sessionStorage.
 */
export function saveFilters(filters) {
  if (typeof sessionStorage === 'undefined') return;

  try {
    sessionStorage.setItem(FILTERS_STORAGE_KEY, JSON.stringify(sanitizeFilters(filters)));
  } catch {
    // Ignore storage quota or private mode restrictions.
  }
}

/**
 * Removes saved catalog filter state from sessionStorage.
 */
export function clearFilters() {
  if (typeof sessionStorage === 'undefined') return;

  try {
    sessionStorage.removeItem(FILTERS_STORAGE_KEY);
  } catch {
    // Ignore storage access errors.
  }
}
