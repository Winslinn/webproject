/**
 * Navigation bar component supporting both main header layout and BEM nav links.
 */
export function Nav({ items = [], activeHref = '#catalog', variant = 'nav' }) {
  if (variant === 'main') {
    return (
      <nav className="main-nav" aria-label="Головна навігація">
        {items.map((item) => {
          const isActive = item.href === activeHref;

          return (
            <a
              key={item.href}
              className={isActive ? 'active' : undefined}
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
