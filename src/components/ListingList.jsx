import { Alert } from './Alert.jsx';
import { Card } from './Card.jsx';

/**
 * Renders the catalog grid of listing cards or an empty-state alert.
 */
export function ListingList({ items = [], onOpen }) {
  if (items.length === 0) {
    return (
      <div className="listing-grid">
        <div className="listing-grid__empty">
          <Alert variant="warning">За вашим запитом оголошень не знайдено.</Alert>
        </div>
      </div>
    );
  }

  return (
    <div className="listing-grid">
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
          onOpen={onOpen}
        />
      ))}
    </div>
  );
}
