import { useCallback, useEffect, useRef, useState } from 'react';
import { CatalogControls } from './components/CatalogControls.jsx';
import { Categories } from './components/Categories.jsx';
import { FeedbackForm } from './components/FeedbackForm.jsx';
import { Footer } from './components/Footer.jsx';
import { Header } from './components/Header.jsx';
import { ListingList } from './components/ListingList.jsx';
import { ListingModal } from './components/ListingModal.jsx';
import { getListings } from './services/api.js';
import { getCachedListings } from './services/cache.js';
import {
  DEFAULT_FILTERS,
  clearFilters,
  loadFilters,
  saveFilters,
} from './services/filterStorage.js';
import { Store } from './services/store.js';
import { debounce } from './utils/debounce.js';

const NAV_ITEMS = [
  { href: '#catalog', label: 'Оголошення' },
  { href: '#categories', label: 'Категорії' },
  { href: '#feedback', label: 'Зворотний зв’язок' },
  { href: '#about', label: 'Про сервіс' },
];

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

export function App() {
  const [filters, setFilters] = useState(() => loadFilters());
  const [store, setStore] = useState(() => new Store());
  const [status, setStatus] = useState('loading');
  const [error, setError] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [selectedListing, setSelectedListing] = useState(null);

  const initialQueryRef = useRef(filters.query);
  const activeControllerRef = useRef(null);
  const lastRequestQueryRef = useRef(filters.query);
  const lastFocusedRef = useRef(null);
  const debouncedSearchRef = useRef(null);

  const loadListings = useCallback(async ({ searchQuery = '', forceRefresh = false } = {}) => {
    activeControllerRef.current?.abort();
    const controller = new AbortController();
    activeControllerRef.current = controller;
    lastRequestQueryRef.current = searchQuery;

    const hasFreshCache = !forceRefresh && Boolean(getCachedListings(searchQuery));
    if (!hasFreshCache) {
      setStatus('loading');
      setError(null);
    }

    try {
      const items = await getListings({
        query: searchQuery,
        signal: controller.signal,
        forceRefresh,
      });

      if (activeControllerRef.current !== controller) {
        return;
      }

      setStore(new Store(items));
      setStatus(items.length === 0 ? 'empty' : 'success');
      setError(null);
    } catch (err) {
      if (
        err?.name === 'AbortError' ||
        controller.signal.aborted ||
        activeControllerRef.current !== controller
      ) {
        return;
      }

      setStatus('error');
      setError(err);
    }
  }, []);

  useEffect(() => {
    const debounced = debounce((nextQuery) => {
      loadListings({ searchQuery: nextQuery });
    }, 300);
    debouncedSearchRef.current = debounced;
    loadListings({ searchQuery: initialQueryRef.current });

    return () => {
      debounced.cancel();
      activeControllerRef.current?.abort();
    };
  }, [loadListings]);

  function handleQueryChange(nextQuery) {
    setFilters((prev) => {
      const next = { ...prev, query: nextQuery };
      saveFilters(next);
      return next;
    });
    debouncedSearchRef.current?.(nextQuery);
  }

  function handleSortChange(nextSort) {
    setFilters((prev) => {
      const next = { ...prev, sort: nextSort };
      saveFilters(next);
      return next;
    });
  }

  function handleCategoryChange(nextCategory) {
    setFilters((prev) => {
      const next = { ...prev, category: nextCategory };
      saveFilters(next);
      return next;
    });
  }

  function handleResetFilters() {
    debouncedSearchRef.current?.cancel();
    clearFilters();
    const hadQuery = filters.query.trim().length > 0;
    setFilters({ ...DEFAULT_FILTERS });

    if (hadQuery || status !== 'success') {
      loadListings({ searchQuery: '' });
    }
  }

  function handleRefresh() {
    debouncedSearchRef.current?.cancel();
    loadListings({ searchQuery: filters.query, forceRefresh: true });
  }

  function handleRetry() {
    loadListings({ searchQuery: lastRequestQueryRef.current, forceRefresh: true });
  }

  function handleToggleFavorite(listingId) {
    setFavorites((prev) =>
      prev.includes(listingId)
        ? prev.filter((id) => id !== listingId)
        : [...prev, listingId],
    );
  }

  function handleOpen(cardData, triggerEl) {
    const fullListing = store.byId(cardData.id);
    const listingToOpen = fullListing ?? cardData;
    console.log('Відкрито оголошення:', listingToOpen);
    lastFocusedRef.current = triggerEl || document.activeElement;
    setSelectedListing(fullListing ?? null);
  }

  const handleCloseModal = useCallback(() => {
    setSelectedListing(null);
    const lastFocused = lastFocusedRef.current;
    if (lastFocused && document.contains(lastFocused)) {
      lastFocused.focus();
    }
    lastFocusedRef.current = null;
  }, []);

  const filteredItems = store
    .all()
    .filter((item) => !filters.category || item.category === filters.category);
  const visibleItems = sortListings(filteredItems, filters.sort);
  const favoriteIdSet = new Set(favorites);

  let countLabel = formatListingCount(visibleItems.length);
  if (status === 'loading') {
    countLabel = 'Завантаження...';
  } else if (status === 'error') {
    countLabel = 'Помилка завантаження';
  }

  return (
    <>
      <Header navItems={NAV_ITEMS} activeHref="#catalog" location="Київ, Україна" />

      <main id="top" className="container">
        <section className="intro" aria-labelledby="intro-title">
          <p className="eyebrow">КУПУЙ, ПРОДАВАЙ, ДІЛИСЬ</p>
          <h1 id="intro-title">
            Хороші речі
            <br />
            <span>знаходять своїх.</span>
          </h1>
          <p className="intro-copy">
            Дошка оголошень твого міста. Знайди потрібне, запропонуй обмін або дай речам нове життя.
          </p>
          <a className="text-link" href="#catalog">
            Переглянути оголошення <span aria-hidden="true">→</span>
          </a>
          <div className="intro-decoration" aria-hidden="true">
            <span>↗</span>
            <i />
            <b>01</b>
          </div>
        </section>

        <Categories />

        <section id="catalog" className="catalog" aria-labelledby="catalog-title">
          <div className="section-heading catalog-heading">
            <div>
              <p className="eyebrow">СВІЖІ ПРОПОЗИЦІЇ</p>
              <h2 id="catalog-title">Оголошення поруч</h2>
            </div>
            <span className="listing-count" id="catalog-count">
              {countLabel}
            </span>
          </div>

          <CatalogControls
            query={filters.query}
            sort={filters.sort}
            category={filters.category}
            onQueryChange={handleQueryChange}
            onSortChange={handleSortChange}
            onCategoryChange={handleCategoryChange}
            onReset={handleResetFilters}
            onRefresh={handleRefresh}
          />

          <ListingList
            status={status}
            error={error}
            items={visibleItems}
            favoriteIds={favoriteIdSet}
            onOpen={handleOpen}
            onToggleFavorite={handleToggleFavorite}
            onRetry={handleRetry}
          />
        </section>

        <FeedbackForm />

        <section id="about" className="about">
          <p className="eyebrow">РЕЧІ ПРОДОВЖУЮТЬ ІСТОРІЮ</p>
          <p>Знайшов щось цікаве? Зв’яжись із власником і домовся про зустріч у своєму місті.</p>
        </section>
      </main>

      <Footer year={2026} />

      <ListingModal listing={selectedListing} onClose={handleCloseModal} />
    </>
  );
}
