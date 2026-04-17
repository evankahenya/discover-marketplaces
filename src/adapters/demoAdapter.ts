import { MarketplaceAdapter } from './index';
import { Marketplace, SubMarketplace, ListingCategory, ProductListing } from '../types/domain';
import { demoMarketplace, demoSubMarketplaces, demoCategories, demoListings } from '../data/demo';

export class DemoAdapter implements MarketplaceAdapter {
  async getMarketplace(slug: string): Promise<Marketplace | null> {
    return demoMarketplace.slug === slug ? demoMarketplace : null;
  }

  async getSubMarketplaces(): Promise<SubMarketplace[]> {
    return demoSubMarketplaces;
  }

  async getCategories(): Promise<ListingCategory[]> {
    return demoCategories;
  }

  async getListings(filters?: {
    subMarketplaceId?: string;
    categoryId?: string;
    search?: string;
  }): Promise<ProductListing[]> {
    let results = [...demoListings];

    if (filters?.subMarketplaceId) {
      results = results.filter(l => l.subMarketplaceIds.includes(filters.subMarketplaceId!));
    }

    if (filters?.categoryId) {
      results = results.filter(l => l.categoryIds.includes(filters.categoryId!));
    }

    if (filters?.search) {
      const s = filters.search.toLowerCase();
      results = results.filter(l => 
        l.name.toLowerCase().includes(s) || 
        l.summary.toLowerCase().includes(s) || 
        l.description.toLowerCase().includes(s)
      );
    }

    return results;
  }

  async getListingBySlug(slug: string): Promise<ProductListing | null> {
    return demoListings.find(l => l.slug === slug) || null;
  }
}
