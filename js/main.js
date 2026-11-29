import { listings } from './data/listings.js';
import { Store } from './services/store.js';
import { renderList } from './ui/renderList.js';

const store = new Store(listings);

let state = {
  query: '',
  category: null,
  sort: 'title-asc',
  favorites: [],
};

const catalogContainer = document.querySelector('#catalog-list');
const catalogCount = document.querySelector('#catalog-count');
const searchInput = document.querySelector('#catalog-search');
const sortSelect = document.querySelector('#catalog-sort');
const categoriesContainer = document.querySelector('#catalog-categories');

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

function update() {
  const filtered = store
    .search(state.query)
    .filter((item) => !state.category || item.category === state.category);
  const sorted = sortListings(filtered, state.sort);

  if (catalogContainer) {
    catalogContainer.innerHTML = renderList(sorted, {
      favoriteIds: new Set(state.favorites),
    });
  }

  if (catalogCount) {
    catalogCount.textContent = formatListingCount(sorted.length);
  }

  syncCategoryButtons();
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

function openListingModal(listingId, _triggerEl) {
  const listing = store.byId(listingId);
  if (!listing) return;
}

if (searchInput) {
  searchInput.addEventListener('input', (event) => {
    state = { ...state, query: event.target.value };
    update();
  });
}

if (sortSelect) {
  sortSelect.addEventListener('change', (event) => {
    state = { ...state, sort: event.target.value };
    update();
  });
}

if (categoriesContainer) {
  categoriesContainer.addEventListener('click', (event) => {
    const button = event.target.closest('[data-category]');
    if (!button) return;

    const category = button.dataset.category || null;
    state = { ...state, category };
    update();
  });
}

if (catalogContainer) {
  catalogContainer.addEventListener('click', (event) => {
    const button = event.target.closest('[data-action]');
    if (!button) return;

    const { action, id } = button.dataset;
    const listingId = Number(id);

    if (action === 'open') {
      openListingModal(listingId, button);
    } else if (action === 'favorite') {
      toggleFavorite(listingId);
    }
  });
}

update();
