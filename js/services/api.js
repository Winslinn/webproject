import { Listing } from '../models/Listing.js';
import { getCachedListings, setCachedListings } from './cache.js';

export const BASE_URL = 'https://dummyjson.com';
export const LISTINGS_ENDPOINT = '/products?limit=20&skip=75';
export const SEARCH_ENDPOINT = '/products/search';

const USD_TO_UAH = 42;

const CATEGORY_MAP = {
  laptops: 'Електроніка',
  smartphones: 'Електроніка',
  tablets: 'Електроніка',
  'mobile-accessories': 'Електроніка',
  furniture: 'Дім і сад',
  'home-decoration': 'Дім і сад',
  'kitchen-accessories': 'Дім і сад',
  'mens-shirts': 'Одяг і взуття',
  'mens-shoes': 'Одяг і взуття',
  tops: 'Одяг і взуття',
  'womens-dresses': 'Одяг і взуття',
  'womens-shoes': 'Одяг і взуття',
  'sports-accessories': 'Хобі та спорт',
};

const CATEGORY_ICONS = {
  'Електроніка': '💻',
  'Дім і сад': '🏠',
  'Одяг і взуття': '👟',
  'Хобі та спорт': '⚽',
  'Дитячі речі': '🧸',
  'Інше': '⌚',
};

/**
 * Represents an HTTP or network error from the API layer.
 */
export class ApiError extends Error {
  constructor(message, { status = null, statusText = '', isNetworkError = false } = {}) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.statusText = statusText;
    this.isNetworkError = isNetworkError;
  }
}

/**
 * Executes an HTTP request against the configured REST API base URL.
 */
export async function request(path, options = {}) {
  let response;

  try {
    response = await fetch(`${BASE_URL}${path}`, options);
  } catch (error) {
    if (error?.name === 'AbortError') {
      throw error;
    }

    throw new ApiError(error?.message || 'Network error', { isNetworkError: true });
  }

  if (!response.ok) {
    const message = response.statusText
      ? `HTTP ${response.status}: ${response.statusText}`
      : `HTTP ${response.status}`;
    throw new ApiError(message, {
      status: response.status,
      statusText: response.statusText,
    });
  }

  return response.json();
}

/**
 * Converts a raw remote API record into a domain Listing instance.
 */
export function toListing(raw) {
  const category = CATEGORY_MAP[raw?.category] ?? 'Інше';
  const rawPrice = raw?.price ?? null;
  const numericPrice = rawPrice !== null ? Number(rawPrice) : null;
  const price =
    numericPrice !== null && !Number.isNaN(numericPrice)
      ? Math.round(numericPrice * USD_TO_UAH)
      : null;

  return Listing.fromObject({
    id: raw?.id ?? 0,
    title: raw?.title ?? raw?.name ?? 'Без назви',
    description: raw?.description ?? 'Опис відсутній',
    category,
    type: raw?.type ?? 'sale',
    price,
    rentalPeriod: raw?.rentalPeriod ?? null,
    city: raw?.city ?? 'Київ',
    status: raw?.availabilityStatus === 'Out of Stock' ? 'closed' : 'active',
    createdAt: raw?.meta?.createdAt?.slice(0, 10) ?? '—',
    icon: CATEGORY_ICONS[category] ?? '📦',
  });
}

function serializeListing(listing) {
  return {
    id: listing.id,
    title: listing.title,
    description: listing.description,
    category: listing.category,
    type: listing.type,
    price: listing.price,
    rentalPeriod: listing.rentalPeriod,
    city: listing.city,
    status: listing.status,
    createdAt: listing.createdAt,
    icon: listing.icon,
  };
}

/**
 * Fetches listings from cache (when fresh) or remote API and maps them to Listing instances.
 */
export async function getListings({ query = '', signal, forceRefresh = false } = {}) {
  if (!forceRefresh) {
    const cached = getCachedListings(query);
    if (cached) {
      return cached.map(Listing.fromObject);
    }
  }

  const trimmed = String(query ?? '').trim();
  const path = trimmed
    ? `${SEARCH_ENDPOINT}?q=${encodeURIComponent(trimmed)}&limit=20`
    : LISTINGS_ENDPOINT;

  const data = await request(path, { signal });
  const items = Array.isArray(data?.products) ? data.products : [];
  const listings = items.map(toListing);

  setCachedListings(query, listings.map(serializeListing));
  return listings;
}
