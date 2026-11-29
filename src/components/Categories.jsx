const CATEGORY_ITEMS = [
  { key: 'tech', icon: '⌁', label: 'Електроніка' },
  { key: 'home', icon: '⌂', label: 'Дім і сад' },
  { key: 'wear', icon: '◇', label: 'Одяг і взуття' },
  { key: 'hobby', icon: '✳', label: 'Хобі та спорт' },
  { key: 'kids', icon: '☼', label: 'Дитячі речі' },
  { key: 'other', icon: '＋', label: 'Інше' },
];

/**
 * Categories showcase section matching the pre-migration layout.
 */
export function Categories() {
  return (
    <section id="categories" className="categories" aria-labelledby="categories-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">ЗНАЙДИ СВОЄ</p>
          <h2 id="categories-title">Категорії</h2>
        </div>
        <p className="section-note">Усе потрібне — поруч</p>
      </div>
      <div className="category-list">
        {CATEGORY_ITEMS.map((item) => (
          <div key={item.key} className="category">
            <span className={`category-icon category-icon--${item.key}`} aria-hidden="true">
              {item.icon}
            </span>
            <span>{item.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
