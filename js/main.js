import { listings } from './data/listings.js';
import { Store } from './services/store.js';
import { renderList } from './ui/renderList.js';

const store = new Store(listings);
const sortedListings = store.sortedByTitle();

const catalogContainer = document.querySelector('#catalog-list');
const catalogCount = document.querySelector('#catalog-count');

if (catalogContainer) {
  catalogContainer.innerHTML = renderList(sortedListings);
}

if (catalogCount) {
  catalogCount.textContent = `${sortedListings.length} оголошень`;
}

console.log('Кількість оголошень за категоріями:', store.countByCategory());
