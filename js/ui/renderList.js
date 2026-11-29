import { renderCard } from './renderCard.js';

export function renderList(items) {
  if (!items.length) {
    return `
      <div class="alert alert--warning" role="status">
        <span aria-hidden="true">!</span>
        <span>Нічого не знайдено.</span>
      </div>`;
  }

  return items.map(renderCard).join('');
}
