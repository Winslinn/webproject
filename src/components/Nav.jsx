/**
 * Navigation bar component rendering BEM nav links with active state.
 */
export function Nav({ items = [], activeHref = '#catalog' }) {
  return (
    <nav className="nav" aria-label="Головна навігація">
      {items.map((item) => {
        const isActive = item.href === activeHref;
        const linkClass = isActive ? 'nav__link nav__link--active' : 'nav__link';

        return (
          <a
            key={item.href}
            className={linkClass}
            href={item.href}
            aria-current={isActive ? 'page' : undefined}
          >
            {item.label}
          </a>
        );
      })}
    </nav>
  );
}
