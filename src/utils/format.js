const TYPE_LABELS = {
  sale: 'Продаж',
  exchange: 'Обмін',
  rent: 'Оренда',
};

const RENTAL_PERIOD_LABELS = {
  day: 'день',
  week: 'тиждень',
  month: 'місяць',
};

const priceFormatter = new Intl.NumberFormat('uk-UA');

export function formatType(type) {
  return TYPE_LABELS[type] ?? 'Оголошення';
}

export function formatRentalPeriod(rentalPeriod) {
  return RENTAL_PERIOD_LABELS[rentalPeriod] ?? '';
}

export function formatPrice(price, type, rentalPeriod = null) {
  if (type === 'exchange' || price === null || price === undefined) {
    return 'Шукаю обмін';
  }

  const formatted = `${priceFormatter.format(price)} ₴`;

  if (type === 'rent' && rentalPeriod) {
    const periodLabel = formatRentalPeriod(rentalPeriod);
    return periodLabel ? `${formatted} / ${periodLabel}` : formatted;
  }

  return formatted;
}
