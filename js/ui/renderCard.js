import { formatPrice } from '../utils/format.js';

export function renderCard(listing) {
  const cardClass = listing.isNew() ? 'card card--featured' : 'card';
  const summary = listing.getSummary();
  const formattedPrice = formatPrice(listing.price, listing.type, listing.rentalPeriod);

  return `
    <article class="${cardClass}">
      <div class="card__image" aria-hidden="true">${listing.icon}</div>
      <h3 class="card__title">${listing.title}</h3>
      <p class="card__text">${summary}. ${listing.description}</p>
      <div class="card__footer">
        <strong>${formattedPrice}</strong>
        <button type="button" class="button button--primary" data-id="${listing.id}">
          Детальніше
        </button>
      </div>
    </article>`;
}
