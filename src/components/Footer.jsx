/**
 * Site footer with brand mark, tagline, and copyright year.
 */
export function Footer({ year = 2026 }) {
  return (
    <footer className="site-footer">
      <div className="container footer-row">
        <a className="brand" href="#top">
          <span className="brand-mark">д</span> дошка
          <span className="brand-dot">.</span>
        </a>
        <span>Речі знаходять нових людей.</span>
        <span>© {year} Дошка</span>
      </div>
    </footer>
  );
}
