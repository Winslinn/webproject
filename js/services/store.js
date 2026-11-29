import { Listing } from '../models/Listing.js';

export class Store {
  #items = [];

  constructor(items = []) {
    this.#items = items.map(Listing.fromObject);
  }

  all() {
    return [...this.#items];
  }

  search(query) {
    return this.#items.filter((item) => item.matches(query));
  }

  byCategory(category) {
    return this.#items.filter((item) => item.category === category);
  }

  byId(id) {
    return this.#items.find((item) => item.id === id);
  }

  sortedByTitle() {
    return [...this.#items].sort((a, b) => a.title.localeCompare(b.title, 'uk'));
  }

  countByCategory() {
    return this.#items.reduce((acc, item) => {
      acc[item.category] = (acc[item.category] || 0) + 1;
      return acc;
    }, {});
  }

  filterBy({ category = '', type = '', query = '' } = {}) {
    return this.#items
      .filter((item) => !category || item.category === category)
      .filter((item) => !type || item.type === type)
      .filter((item) => item.matches(query));
  }
}
