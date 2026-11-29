import { VALID_CATEGORIES } from '../services/filterStorage.js';
import { Button } from './Button.jsx';
import { Field } from './Field.jsx';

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
          <Field
            id="catalog-search"
            label="Пошук оголошень"
            name="search"
            type="search"
            value={query}
            placeholder="Назва, опис або місто..."
            autoComplete="off"
            onChange={(event) => onQueryChange(event.target.value)}
          />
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
          <div
            className="catalog-controls__categories"
            id="catalog-categories"
            role="group"
            aria-label="Фільтр за категорією"
          >
            <Button
              variant={category === null ? 'primary' : 'secondary'}
              ariaPressed={category === null}
              onClick={() => onCategoryChange(null)}
            >
              Усі
            </Button>
            {VALID_CATEGORIES.map((item) => {
              const isActive = category === item;

              return (
                <Button
                  key={item}
                  variant={isActive ? 'primary' : 'secondary'}
                  ariaPressed={isActive}
                  onClick={() => onCategoryChange(item)}
                >
                  {item}
                </Button>
              );
            })}
          </div>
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
