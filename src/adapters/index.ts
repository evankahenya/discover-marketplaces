import { Marketplace, SubMarketplace, ListingCategory, ProductListing } from '../types/domain';

export interface MarketplaceAdapter {
  getMarketplace(slug: string): Promise<Marketplace | null>;
  getSubMarketplaces(): Promise<SubMarketplace[]>;
  getCategories(): Promise<ListingCategory[]>;
  getListings(filters?: {
    subMarketplaceId?: string;
    categoryId?: string;
    search?: string;
  }): Promise<ProductListing[]>;
  getListingBySlug(slug: string): Promise<ProductListing | null>;
}
