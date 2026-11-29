import { renderCard } from './renderCard.js';

export function renderList(items, options = {}) {
  const { favoriteIds = new Set() } = options;

  if (!items.length) {
    return `
      <div class="listing-grid__empty">
        <div class="alert alert--warning" role="status">
          <span aria-hidden="true">!</span>
          <span>Нічого не знайдено за вашим запитом.</span>
        </div>
      </div>`;
  }

  return items
    .map((item) => renderCard(item, { isFavorite: favoriteIds.has(item.id) }))
    .join('');
}
