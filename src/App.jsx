import { Alert } from './components/Alert.jsx';
import { Button } from './components/Button.jsx';
import { Field } from './components/Field.jsx';
import { Footer } from './components/Footer.jsx';
import { Header } from './components/Header.jsx';
import { ListingList } from './components/ListingList.jsx';
import { listings } from './data/listings.js';
import { Store } from './services/store.js';

const NAV_ITEMS = [
  { href: '#catalog', label: 'Оголошення' },
  { href: '#about', label: 'Про сервіс' },
];

const store = new Store(listings);

function formatListingCount(count) {
  const mod10 = count % 10;
  const mod100 = count % 100;

  if (mod10 === 1 && mod100 !== 11) {
    return `${count} оголошення`;
  }

  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
    return `${count} оголошення`;
  }

  return `${count} оголошень`;
}

export function App() {
  const items = store.all();

  function handleOpen(listing) {
    console.log('Відкрито оголошення:', listing);
  }

  function handleSearchChange() {}

  return (
    <>
      <Header navItems={NAV_ITEMS} activeHref="#catalog" location="Київ, Україна" />

      <main id="top" className="container">
        <section className="intro" aria-labelledby="intro-title">
          <p className="eyebrow">КУПУЙ, ПРОДАВАЙ, ДІЛИСЬ</p>
          <h1 id="intro-title">
            Хороші речі
            <br />
            <span>знаходять своїх.</span>
          </h1>
          <p className="intro-copy">
            Дошка оголошень твого міста. Знайди потрібне, запропонуй обмін або дай речам нове життя.
          </p>
          <a className="text-link" href="#catalog">
            Переглянути оголошення <span aria-hidden="true">→</span>
          </a>
          <div className="intro-decoration" aria-hidden="true">
            <span>↗</span>
            <i />
            <b>01</b>
          </div>
        </section>

        <section id="catalog" className="catalog" aria-labelledby="catalog-title">
          <div className="section-heading catalog-heading">
            <div>
              <p className="eyebrow">СВІЖІ ПРОПОЗИЦІЇ</p>
              <h2 id="catalog-title">Оголошення поруч</h2>
            </div>
            <span className="listing-count">{formatListingCount(items.length)}</span>
          </div>

          <div className="catalog-controls-wrap">
            <div className="catalog-controls">
              <div className="catalog-controls__top">
                <Field
                  label="Пошук оголошень"
                  name="catalog-search"
                  value=""
                  placeholder="Назва, опис або місто..."
                  onChange={handleSearchChange}
                />
                <div className="catalog-controls__actions">
                  <Button variant="secondary" disabled>
                    Скинути фільтри
                  </Button>
                </div>
              </div>
              <Alert variant="success">
                Завантажено {items.length} оголошень зі сховища Store. Натисніть «Детальніше», щоб вивести запис у консоль.
              </Alert>
            </div>
          </div>

          <ListingList items={items} onOpen={handleOpen} />
        </section>

        <section id="about" className="about">
          <p className="eyebrow">РЕЧІ ПРОДОВЖУЮТЬ ІСТОРІЮ</p>
          <p>Знайшов щось цікаве? Зв’яжись із власником і домовся про зустріч у своєму місті.</p>
        </section>
      </main>

      <Footer year={2026} />
    </>
  );
}
