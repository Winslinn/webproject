import { Nav } from './Nav.jsx';

/**
 * Site header with brand mark, primary navigation, and user city.
 */
export function Header({
  navItems = [],
  activeHref = '#catalog',
  location = 'Київ, Україна',
}) {
  return (
    <header className="site-header">
      <div className="container header-row">
        <a className="brand" href="#top" aria-label="Дошка, на головну">
          <span className="brand-mark">д</span> дошка
          <span className="brand-dot">.</span>
        </a>
        <Nav items={navItems} activeHref={activeHref} variant="main" />
        <span className="location">{location}</span>
      </div>
    </header>
  );
}
