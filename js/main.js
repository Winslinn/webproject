import { getListings } from './services/api.js';
import { getCachedListings } from './services/cache.js';
import { DEFAULT_FILTERS, clearFilters, loadFilters, saveFilters } from './services/filterStorage.js';
import { Store } from './services/store.js';
import { renderList } from './ui/renderList.js';
import { renderEmpty, renderError, renderSkeleton } from './ui/renderStates.js';
import { debounce } from './utils/debounce.js';
import { formatPrice, formatType } from './utils/format.js';
import { validate } from './utils/validate.js';

let store = new Store();

const savedFilters = loadFilters();

let state = {
  status: 'idle',
  error: null,
  query: savedFilters.query,
  category: savedFilters.category,
  sort: savedFilters.sort,
  favorites: [],
};

let lastFocusedElement = null;
let activeController = null;
let lastRequestQuery = '';

const catalogContainer = document.querySelector('#catalog-list');
const catalogCount = document.querySelector('#catalog-count');
const searchInput = document.querySelector('#catalog-search');
const sortSelect = document.querySelector('#catalog-sort');
const categoriesContainer = document.querySelector('#catalog-categories');
const resetButton = document.querySelector('#catalog-reset');
const refreshButton = document.querySelector('#catalog-refresh');
const listingModal = document.querySelector('#listing-modal');
const listingModalOverlay = document.querySelector('#listing-modal-overlay');
const listingModalClose = document.querySelector('#listing-modal-close');
const listingModalContent = document.querySelector('#listing-modal-content');
const feedbackForm = document.querySelector('#feedback-form');
const feedbackStatus = document.querySelector('#feedback-status');

const FEEDBACK_FIELDS = ['title', 'email', 'phone', 'dealType', 'message'];

function formatListingCount(count) {
  const mod10 = count % 10;
  const mod100 = count % 100;

  if (mod10 === 1 && mod100 !== 11) {
    return `${count} оголошення`;
  }

  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
    return `${count} оголошення`;
  }

  return `${count} оголошень`;
}

function sortListings(items, sortKey) {
  const copy = [...items];

  if (sortKey === 'price-asc') {
    return copy.sort((a, b) => (a.price ?? Infinity) - (b.price ?? Infinity));
  }

  if (sortKey === 'price-desc') {
    return copy.sort((a, b) => (b.price ?? -Infinity) - (a.price ?? -Infinity));
  }

  if (sortKey === 'newest') {
    return copy.sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));
  }

  return copy.sort((a, b) => a.title.localeCompare(b.title, 'uk'));
}

function syncCategoryButtons() {
  if (!categoriesContainer) return;

  const buttons = categoriesContainer.querySelectorAll('[data-category]');
  buttons.forEach((button) => {
    const btnCategory = button.dataset.category || null;
    const isActive = btnCategory === state.category;

    button.classList.toggle('button--primary', isActive);
    button.classList.toggle('button--secondary', !isActive);
    button.setAttribute('aria-pressed', String(isActive));
  });
}

function syncFilterControls() {
  if (searchInput && searchInput.value !== state.query) {
    searchInput.value = state.query;
  }

  if (sortSelect && sortSelect.value !== state.sort) {
    sortSelect.value = state.sort;
  }

  syncCategoryButtons();
}

function update() {
  syncCategoryButtons();

  if (state.status === 'loading') {
    if (catalogContainer) {
      catalogContainer.setAttribute('aria-busy', 'true');
      catalogContainer.innerHTML = renderSkeleton(6);
    }

    if (catalogCount) {
      catalogCount.textContent = 'Завантаження...';
    }
    return;
  }

  if (catalogContainer) {
    catalogContainer.removeAttribute('aria-busy');
  }

  if (state.status === 'error') {
    if (catalogContainer) {
      catalogContainer.innerHTML = renderError(state.error);
    }

    if (catalogCount) {
      catalogCount.textContent = 'Помилка завантаження';
    }
    return;
  }

  const filtered = store
    .all()
    .filter((item) => !state.category || item.category === state.category);
  const sorted = sortListings(filtered, state.sort);

  if (catalogContainer) {
    catalogContainer.innerHTML =
      sorted.length === 0
        ? renderEmpty()
        : renderList(sorted, {
            favoriteIds: new Set(state.favorites),
          });
  }

  if (catalogCount) {
    catalogCount.textContent = formatListingCount(sorted.length);
  }
}

async function load({ query = state.query, forceRefresh = false } = {}) {
  activeController?.abort();
  const controller = new AbortController();
  activeController = controller;
  lastRequestQuery = query;

  const hasFreshCache = !forceRefresh && Boolean(getCachedListings(query));
  if (!hasFreshCache) {
    state = { ...state, status: 'loading', error: null };
    update();
  }

  try {
    const items = await getListings({ query, signal: controller.signal, forceRefresh });
    if (activeController !== controller) return;

    store = new Store(items);
    state = { ...state, status: items.length === 0 ? 'empty' : 'success', error: null };
  } catch (error) {
    if (error?.name === 'AbortError' || controller.signal.aborted || activeController !== controller) {
      return;
    }
    state = { ...state, status: 'error', error };
  }

  update();
}

function toggleFavorite(listingId) {
  const isAlreadyFavorite = state.favorites.includes(listingId);
  const favorites = isAlreadyFavorite
    ? state.favorites.filter((id) => id !== listingId)
    : [...state.favorites, listingId];

  state = { ...state, favorites };
  update();

  if (catalogContainer) {
    const nextButton = catalogContainer.querySelector(
      `[data-action="favorite"][data-id="${listingId}"]`,
    );
    if (nextButton) {
      nextButton.focus();
    }
  }
}

function openListingModal(listingId, triggerEl) {
  const listing = store.byId(listingId);
  if (!listing || !listingModal || !listingModalContent) return;

  const formattedPrice = formatPrice(listing.price, listing.type, listing.rentalPeriod);
  const typeLabel = formatType(listing.type);

  listingModalContent.innerHTML = `
    <div class="modal__header">
      <div class="modal__icon" aria-hidden="true">${listing.icon}</div>
      <div>
        <h3 id="listing-modal-title" class="modal__title">${listing.title}</h3>
        <p class="modal__meta">${listing.getSummary()}</p>
      </div>
    </div>
    <p class="modal__description">${listing.description}</p>
    <div class="modal__details">
      <div>
        <span class="modal__detail-label">Категорія</span>
        <span class="modal__detail-value">${listing.category}</span>
      </div>
      <div>
        <span class="modal__detail-label">Тип угоди</span>
        <span class="modal__detail-value">${typeLabel}</span>
      </div>
      <div>
        <span class="modal__detail-label">Місто</span>
        <span class="modal__detail-value">${listing.city}</span>
      </div>
      <div>
        <span class="modal__detail-label">Дата публікації</span>
        <span class="modal__detail-value">${listing.createdAt}</span>
      </div>
    </div>
    <div class="modal__footer">
      <strong class="modal__price">${formattedPrice}</strong>
      <button type="button" class="button button--secondary" data-modal-close>Закрити</button>
    </div>`;

  lastFocusedElement = triggerEl || document.activeElement;
  listingModal.hidden = false;
  listingModal.classList.add('modal--open');

  if (listingModalClose) {
    listingModalClose.focus();
  }
}

function closeListingModal() {
  if (!listingModal || !listingModal.classList.contains('modal--open')) return;

  listingModal.classList.remove('modal--open');
  listingModal.hidden = true;

  if (lastFocusedElement && document.contains(lastFocusedElement)) {
    lastFocusedElement.focus();
  }

  lastFocusedElement = null;
}

const debouncedSearch = debounce((query) => {
  load({ query });
}, 300);

if (searchInput) {
  searchInput.addEventListener('input', (event) => {
    const query = event.target.value;
    state = { ...state, query };
    saveFilters(state);
    debouncedSearch(query);
  });
}

if (sortSelect) {
  sortSelect.addEventListener('change', (event) => {
    state = { ...state, sort: event.target.value };
    saveFilters(state);
    update();
  });
}

if (categoriesContainer) {
  categoriesContainer.addEventListener('click', (event) => {
    const button = event.target.closest('[data-category]');
    if (!button) return;

    const category = button.dataset.category || null;
    state = { ...state, category };
    saveFilters(state);
    update();
  });
}

if (resetButton) {
  resetButton.addEventListener('click', () => {
    debouncedSearch.cancel();
    clearFilters();
    const hadQuery = state.query.trim().length > 0;
    state = { ...state, ...DEFAULT_FILTERS };
    syncFilterControls();

    if (hadQuery || state.status !== 'success') {
      load({ query: '' });
    } else {
      update();
    }
  });
}

if (refreshButton) {
  refreshButton.addEventListener('click', () => {
    debouncedSearch.cancel();
    load({ query: state.query, forceRefresh: true });
  });
}

if (catalogContainer) {
  catalogContainer.addEventListener('click', (event) => {
    const button = event.target.closest('[data-action]');
    if (!button) return;

    const { action, id } = button.dataset;
    if (action === 'retry') {
      load({ query: lastRequestQuery, forceRefresh: true });
      return;
    }

    const listingId = Number(id);

    if (action === 'open') {
      openListingModal(listingId, button);
    } else if (action === 'favorite') {
      toggleFavorite(listingId);
    }
  });
}

if (listingModalClose) {
  listingModalClose.addEventListener('click', closeListingModal);
}

if (listingModalOverlay) {
  listingModalOverlay.addEventListener('click', closeListingModal);
}

if (listingModalContent) {
  listingModalContent.addEventListener('click', (event) => {
    if (event.target.closest('[data-modal-close]')) {
      closeListingModal();
    }
  });
}

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && listingModal && listingModal.classList.contains('modal--open')) {
    closeListingModal();
  }
});

function setFieldError(form, fieldName, message) {
  const input = form.elements.namedItem(fieldName);
  if (!input) return;

  const field = input.closest('.field');
  const errorEl = field ? field.querySelector('.field__error') : null;

  if (field) {
    field.classList.add('field--invalid');
  }

  input.setAttribute('aria-invalid', 'true');
  if (errorEl) {
    if (errorEl.id) {
      input.setAttribute('aria-describedby', errorEl.id);
    }
    errorEl.innerHTML = `<span aria-hidden="true">⚠</span><span>${message}</span>`;
  }
}

function clearFieldError(form, fieldName) {
  const input = form.elements.namedItem(fieldName);
  if (!input) return;

  const field = input.closest('.field');
  const errorEl = field ? field.querySelector('.field__error') : null;

  if (field) {
    field.classList.remove('field--invalid');
  }

  input.removeAttribute('aria-invalid');
  input.removeAttribute('aria-describedby');
  if (errorEl) {
    errorEl.innerHTML = '';
  }
}

if (feedbackForm) {
  feedbackForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const data = Object.fromEntries(new FormData(feedbackForm));
    const errors = validate(data);

    FEEDBACK_FIELDS.forEach((fieldName) => {
      if (errors[fieldName]) {
        setFieldError(feedbackForm, fieldName, errors[fieldName]);
      } else {
        clearFieldError(feedbackForm, fieldName);
      }
    });

    const firstInvalidName = FEEDBACK_FIELDS.find((fieldName) => Boolean(errors[fieldName]));
    if (firstInvalidName) {
      if (feedbackStatus) {
        feedbackStatus.innerHTML = '';
      }
      const firstInvalidInput = feedbackForm.elements.namedItem(firstInvalidName);
      if (firstInvalidInput) {
        firstInvalidInput.focus();
      }
      return;
    }

    if (feedbackStatus) {
      feedbackStatus.innerHTML = `
        <div class="alert alert--success" role="status">
          <span aria-hidden="true">✓</span>
          <span>Повідомлення надіслано. Ми відповімо найближчим часом.</span>
        </div>`;
    }

    feedbackForm.reset();
    console.log('Дані форми зворотного зв’язку:', data);
  });

  feedbackForm.addEventListener('input', (event) => {
    if (event.target.name) {
      clearFieldError(feedbackForm, event.target.name);
    }
  });

  feedbackForm.addEventListener('change', (event) => {
    if (event.target.name) {
      clearFieldError(feedbackForm, event.target.name);
    }
  });
}

syncFilterControls();
load({ query: state.query });
