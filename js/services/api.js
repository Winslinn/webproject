export const BASE_URL = 'https://dummyjson.com';
export const LISTINGS_ENDPOINT = '/products?limit=20&skip=75';

/**
 * Executes an HTTP request against the configured REST API base URL.
 */
export async function request(path, options = {}) {
  const response = await fetch(`${BASE_URL}${path}`, options);

  if (!response.ok) {
    const message = response.statusText
      ? `HTTP ${response.status}: ${response.statusText}`
      : `HTTP ${response.status}`;
    throw new Error(message);
  }

  return response.json();
}

/**
 * Fetches raw listing items from the remote API endpoint.
 */
export async function getListings() {
  const data = await request(LISTINGS_ENDPOINT);
  return Array.isArray(data?.products) ? data.products : [];
}
