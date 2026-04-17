const API_BASE = import.meta.env.VITE_STRAPI_URL || 'http://localhost:1337';

export async function fetchJson<T>(url: string): Promise<T> {
  const res = await fetch(`${API_BASE}${url}`);
  if (!res.ok) {
    throw new Error(`Request failed: ${res.status}`);
  }
  return res.json();
}

export async function getMarketplace() {
  return fetchJson('/api/marketplaces?populate=*');
}

export async function getSubMarketplaces() {
  return fetchJson('/api/sub-marketplaces?sort=sortOrder:asc&populate=*');
}

export async function getCategories() {
  return fetchJson('/api/listing-categories?sort=sortOrder:asc');
}

export async function getListings(query = '') {
  return fetchJson(`/api/product-listings?populate=*&${query}`);
}

export async function getListingBySlug(slug: string) {
  return fetchJson(`/api/product-listings?filters[slug][$eq]=${slug}&populate=*`);
}
