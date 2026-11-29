import { Button } from './Button.jsx';

/**
 * Category filter button group with active state modifier from the UI-kit.
 */
export function CategoryFilter({ categories = [], value = null, onChange }) {
  return (
    <div
      className="catalog-controls__categories"
      id="catalog-categories"
      role="group"
      aria-label="Фільтр за категорією"
    >
      <Button
        variant={value === null ? 'primary' : 'secondary'}
        ariaPressed={value === null}
        onClick={() => onChange?.(null)}
      >
        Усі
      </Button>
      {categories.map((item) => {
        const isActive = value === item;

        return (
          <Button
            key={item}
            variant={isActive ? 'primary' : 'secondary'}
            ariaPressed={isActive}
            onClick={() => onChange?.(item)}
          >
            {item}
          </Button>
        );
      })}
    </div>
  );
}
