import { formatRentalPeriod, formatType } from '../utils/format.js';

export class Listing {
  #id;

  constructor({
    id,
    title,
    description = '',
    category,
    type,
    price = null,
    rentalPeriod = null,
    city,
    status = 'active',
    createdAt,
    icon = '📦',
  }) {
    this.#id = id;
    this.title = title;
    this.description = description;
    this.category = category;
    this.type = type;
    this.price = price;
    this.rentalPeriod = rentalPeriod;
    this.city = city;
    this.status = status;
    this.createdAt = createdAt;
    this.icon = icon;
  }

  get id() {
    return this.#id;
  }

  matches(query) {
    const normalized = String(query ?? '').trim().toLowerCase();
    if (!normalized) {
      return true;
    }

    const searchable = [this.title, this.description, this.category, this.city]
      .join(' ')
      .toLowerCase();

    return searchable.includes(normalized);
  }

  isNew(days = 30) {
    const createdTime = Date.parse(this.createdAt);
    if (Number.isNaN(createdTime)) {
      return false;
    }

    const diffMs = Date.now() - createdTime;
    const diffDays = diffMs / (1000 * 60 * 60 * 24);
    return diffDays >= 0 && diffDays <= days;
  }

  getSummary() {
    return `${formatType(this.type)} · ${this.category} · ${this.city}`;
  }

  static fromObject(obj) {
    if (obj.type === 'rent') {
      return new RentalListing(obj);
    }

    return new Listing(obj);
  }
}

export class RentalListing extends Listing {
  constructor(data) {
    super(data);
  }

  getSummary() {
    const periodLabel = formatRentalPeriod(this.rentalPeriod);
    const baseSummary = super.getSummary();
    return periodLabel ? `${baseSummary} (за ${periodLabel})` : baseSummary;
  }
}
