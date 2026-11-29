import { VALID_CATEGORIES } from '../services/filterStorage.js';
import { Button } from './Button.jsx';
import { CategoryFilter } from './CategoryFilter.jsx';
import { SearchField } from './SearchField.jsx';

/**
 * Catalog search, sort, category filter, reset, and refresh controls.
 */
export function CatalogControls({
  query = '',
  sort = 'title-asc',
  category = null,
  onQueryChange,
  onSortChange,
  onCategoryChange,
  onReset,
  onRefresh,
}) {
  return (
    <div className="catalog-controls-wrap">
      <div className="catalog-controls">
        <div className="catalog-controls__top">
          <SearchField value={query} onChange={onQueryChange} />
          <div className="field">
            <label className="field__label" htmlFor="catalog-sort">
              Сортування
            </label>
            <select
              className="field__input"
              id="catalog-sort"
              name="sort"
              value={sort}
              onChange={(event) => onSortChange(event.target.value)}
            >
              <option value="title-asc">За назвою (А–Я)</option>
              <option value="price-asc">Спочатку дешевші</option>
              <option value="price-desc">Спочатку дорожчі</option>
              <option value="newest">Спочатку новіші</option>
            </select>
          </div>
        </div>
        <div className="catalog-controls__footer">
          <CategoryFilter
            categories={VALID_CATEGORIES}
            value={category}
            onChange={onCategoryChange}
          />
          <div className="catalog-controls__actions">
            <Button variant="ghost" onClick={onReset}>
              Скинути фільтри
            </Button>
            <Button
              variant="secondary"
              title="Оновити дані з сервера, ігноруючи кеш"
              onClick={onRefresh}
            >
              ↻ Оновити
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
