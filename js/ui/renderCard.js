import { formatPrice } from '../utils/format.js';

export function renderCard(listing, { isFavorite = false } = {}) {
  const cardClass = listing.isNew() ? 'card card--featured' : 'card';
  const summary = listing.getSummary();
  const formattedPrice = formatPrice(listing.price, listing.type, listing.rentalPeriod);

  return `
    <article class="${cardClass}">
      <div class="card__image" aria-hidden="true">${listing.icon}</div>
      <h3 class="card__title">${listing.title}</h3>
      <p class="card__text">${summary}. ${listing.description}</p>
      <div class="card__footer">
        <strong class="card__price">${formattedPrice}</strong>
        <div class="card__actions">
          <button type="button" class="button button--primary" data-action="open" data-id="${listing.id}">
            Детальніше
          </button>
          <button type="button" class="button button--secondary" data-action="favorite" data-id="${listing.id}" aria-pressed="${isFavorite}">
            ${isFavorite ? '★ У вибраному' : '☆ У вибране'}
          </button>
        </div>
      </div>
    </article>`;
}
