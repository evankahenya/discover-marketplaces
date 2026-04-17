export interface Marketplace {
  id: string;
  name: string;
  slug: string;
  title: string;
  description: string;
  heroTitle: string;
  heroSubtitle: string;
  heroImage?: string;
  isActive: boolean;
}

export interface SubMarketplace {
  id: string;
  name: string;
  slug: string;
  description: string;
  sortOrder: number;
  marketplaceId: string;
}

export interface ListingCategory {
  id: string;
  name: string;
  slug: string;
  description?: string;
  sortOrder: number;
}

export interface ListingAttribute {
  id: string;
  key: string;
  label: string;
  value: string;
  valueType: 'string' | 'number' | 'boolean' | 'date';
}

export interface ProductListing {
  id: string;
  name: string;
  slug: string;
  summary: string;
  description: string;
  listingType: string;
  specifications?: string;
  ctaLabel: string;
  ctaUrl: string;
  currentStatus: 'active' | 'pending' | 'sold' | 'archived';
  featuredImage: string;
  gallery: string[];
  marketplaceId: string;
  subMarketplaceIds: string[];
  categoryIds: string[];
  attributes: ListingAttribute[];
}

export type CMSMode = 'demo' | 'strapi';

export interface AppConfig {
  cmsMode: CMSMode;
  strapiUrl: string;
  strapiToken?: string;
}
