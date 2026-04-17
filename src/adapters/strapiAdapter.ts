import { MarketplaceAdapter } from './index';
import { Marketplace, SubMarketplace, ListingCategory, ProductListing } from '../types/domain';
import { 
  mapStrapiMarketplace, 
  mapStrapiSubMarketplace, 
  mapStrapiCategory, 
  mapStrapiListing 
} from '../utils/mappers';

export class StrapiAdapter implements MarketplaceAdapter {
  constructor(private baseUrl: string, private token?: string) {}

  private async fetchStrapi(path: string) {
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    };
    if (this.token) {
      headers['Authorization'] = `Bearer ${this.token}`;
    }

    const response = await fetch(`${this.baseUrl}/api${path}`, { headers });
    if (!response.ok) {
      throw new Error(`Strapi request failed: ${response.statusText}`);
    }
    return response.json();
  }

  async getMarketplace(slug: string): Promise<Marketplace | null> {
    const data = await this.fetchStrapi(`/marketplaces?filters[slug][$eq]=${slug}&populate=*`);
    if (!data.data || data.data.length === 0) return null;
    return mapStrapiMarketplace(data.data[0], this.baseUrl);
  }

  async getSubMarketplaces(): Promise<SubMarketplace[]> {
    const data = await this.fetchStrapi('/sub-marketplaces?populate=*');
    return data.data.map(mapStrapiSubMarketplace);
  }

  async getCategories(): Promise<ListingCategory[]> {
    const data = await this.fetchStrapi('/listing-categories?populate=*');
    return data.data.map(mapStrapiCategory);
  }

  async getListings(filters?: {
    subMarketplaceId?: string;
    categoryId?: string;
    search?: string;
  }): Promise<ProductListing[]> {
    let query = '/product-listings?populate=*';
    
    if (filters?.subMarketplaceId) {
      query += `&filters[sub_marketplaces][id][$eq]=${filters.subMarketplaceId}`;
    }
    if (filters?.categoryId) {
      query += `&filters[listing_categories][id][$eq]=${filters.categoryId}`;
    }
    if (filters?.search) {
      query += `&filters[$or][0][name][$contains]=${filters.search}&filters[$or][1][summary][$contains]=${filters.search}`;
    }

    const data = await this.fetchStrapi(query);
    return data.data.map((item: any) => mapStrapiListing(item, this.baseUrl));
  }

  async getListingBySlug(slug: string): Promise<ProductListing | null> {
    const data = await this.fetchStrapi(`/product-listings?filters[slug][$eq]=${slug}&populate=*`);
    if (!data.data || data.data.length === 0) return null;
    return mapStrapiListing(data.data[0], this.baseUrl);
  }
}
