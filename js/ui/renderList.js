import { renderCard } from './renderCard.js';
import { renderEmpty } from './renderStates.js';

export function renderList(items, options = {}) {
  const { favoriteIds = new Set() } = options;

  if (!items.length) {
    return renderEmpty();
  }

  return items
    .map((item) => renderCard(item, { isFavorite: favoriteIds.has(item.id) }))
    .join('');
}
