import { useEffect, useRef } from 'react';
import { formatPrice, formatType } from '../utils/format.js';
import { Button } from './Button.jsx';

/**
 * Accessible modal dialog displaying full details of the selected listing.
 */
export function ListingModal({ listing, onClose }) {
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!listing) return undefined;

    closeButtonRef.current?.focus();

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onClose?.();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [listing, onClose]);

  if (!listing) {
    return null;
  }

  const formattedPrice = formatPrice(listing.price, listing.type, listing.rentalPeriod);
  const typeLabel = formatType(listing.type);

  return (
    <div
      className="modal modal--open"
      id="listing-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="listing-modal-title"
    >
      <div className="modal__overlay" id="listing-modal-overlay" onClick={onClose} />
      <div className="modal__window">
        <button
          ref={closeButtonRef}
          type="button"
          className="modal__close"
          id="listing-modal-close"
          aria-label="Закрити модальне вікно"
          onClick={onClose}
        >
          ✕
        </button>
        <div className="modal__body" id="listing-modal-content">
          <div className="modal__header">
            <div className="modal__icon" aria-hidden="true">
              {listing.icon}
            </div>
            <div>
              <h3 id="listing-modal-title" className="modal__title">
                {listing.title}
              </h3>
              <p className="modal__meta">{listing.getSummary()}</p>
            </div>
          </div>
          <p className="modal__description">{listing.description}</p>
          <div className="modal__details">
            <div>
              <span className="modal__detail-label">Категорія</span>
              <span className="modal__detail-value">{listing.category}</span>
            </div>
            <div>
              <span className="modal__detail-label">Тип угоди</span>
              <span className="modal__detail-value">{typeLabel}</span>
            </div>
            <div>
              <span className="modal__detail-label">Місто</span>
              <span className="modal__detail-value">{listing.city}</span>
            </div>
            <div>
              <span className="modal__detail-label">Дата публікації</span>
              <span className="modal__detail-value">{listing.createdAt}</span>
            </div>
          </div>
          <div className="modal__footer">
            <strong className="modal__price">{formattedPrice}</strong>
            <Button variant="secondary" onClick={onClose}>
              Закрити
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
