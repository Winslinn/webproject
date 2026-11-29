import { formatPrice } from '../utils/format.js';
import { Button } from './Button.jsx';

/**
 * Listing card component using BEM classes from the UI-kit.
 */
export function Card({
  id,
  title = 'Без назви',
  description = '',
  summary = '',
  price = null,
  type = 'sale',
  rentalPeriod = null,
  icon = '📦',
  featured = false,
  isFavorite = false,
  onOpen,
  onToggleFavorite,
}) {
  const formattedPrice = formatPrice(price, type, rentalPeriod);
  const cardClass = featured ? 'card card--featured' : 'card';
  const bodyText = summary ? `${summary}. ${description}` : description;

  function handleOpen(event) {
    onOpen?.(
      {
        id,
        title,
        description,
        summary,
        price,
        type,
        rentalPeriod,
        icon,
        featured,
      },
      event.currentTarget,
    );
  }

  function handleToggleFavorite() {
    onToggleFavorite?.(id);
  }

  return (
    <article className={cardClass}>
      <div className="card__image" aria-hidden="true">
        {icon}
      </div>
      <h3 className="card__title">{title}</h3>
      <p className="card__text">{bodyText}</p>
      <div className="card__footer">
        <strong className="card__price">{formattedPrice}</strong>
        <div className="card__actions">
          <Button variant="primary" onClick={handleOpen}>
            Детальніше
          </Button>
          <Button
            variant="secondary"
            ariaPressed={isFavorite}
            onClick={handleToggleFavorite}
          >
            {isFavorite ? '★ У вибраному' : '☆ У вибране'}
          </Button>
        </div>
      </div>
    </article>
  );
}
