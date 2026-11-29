import { getErrorMessage } from '../utils/errors.js';
import { Alert } from './Alert.jsx';
import { Button } from './Button.jsx';
import { Card } from './Card.jsx';

const SKELETON_KEYS = ['sk-1', 'sk-2', 'sk-3', 'sk-4', 'sk-5', 'sk-6'];

/**
 * Renders catalog loading skeletons, error state with retry, empty alert, or card grid.
 */
export function ListingList({
  status = 'success',
  error = null,
  items = [],
  favoriteIds = new Set(),
  onOpen,
  onToggleFavorite,
  onRetry,
}) {
  if (status === 'loading') {
    return (
      <div className="listing-grid" id="catalog-list" aria-busy="true">
        {SKELETON_KEYS.map((key) => (
          <article key={key} className="skeleton" aria-hidden="true">
            <div className="skeleton__media" />
            <div className="skeleton__body">
              <div className="skeleton__line skeleton__line--title" />
              <div className="skeleton__line" />
              <div className="skeleton__line skeleton__line--short" />
            </div>
            <div className="skeleton__footer">
              <div className="skeleton__pill" />
              <div className="skeleton__pill" />
            </div>
          </article>
        ))}
      </div>
    );
  }

  if (status === 'error') {
    return (
      <div className="listing-grid" id="catalog-list">
        <div className="catalog-error">
          <Alert variant="error" className="catalog-error__alert">
            {getErrorMessage(error)}
          </Alert>
          <Button variant="secondary" onClick={onRetry}>
            Спробувати ще раз
          </Button>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="listing-grid" id="catalog-list">
        <div className="listing-grid__empty">
          <Alert variant="warning">За вашим запитом нічого не знайдено.</Alert>
        </div>
      </div>
    );
  }

  return (
    <div className="listing-grid" id="catalog-list">
      {items.map((item) => (
        <Card
          key={item.id}
          id={item.id}
          title={item.title}
          description={item.description}
          summary={item.getSummary()}
          price={item.price}
          type={item.type}
          rentalPeriod={item.rentalPeriod}
          icon={item.icon}
          featured={item.isNew()}
          isFavorite={favoriteIds.has(item.id)}
          onOpen={onOpen}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  );
}
