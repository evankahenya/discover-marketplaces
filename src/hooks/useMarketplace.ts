import { useState, useEffect, useCallback } from 'react';
import { Marketplace, SubMarketplace, ListingCategory, ProductListing } from '../types/domain';
import { cmsService } from '../services/cmsService';

export function useMarketplace(marketplaceSlug: string = 'nexus-solutions') {
  const [marketplace, setMarketplace] = useState<Marketplace | null>(null);
  const [subMarketplaces, setSubMarketplaces] = useState<SubMarketplace[]>([]);
  const [categories, setCategories] = useState<ListingCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const adapter = cmsService.getAdapter();

  useEffect(() => {
    async function init() {
      try {
        setLoading(true);
        const [m, s, c] = await Promise.all([
          adapter.getMarketplace(marketplaceSlug),
          adapter.getSubMarketplaces(),
          adapter.getCategories(),
        ]);
        setMarketplace(m);
        setSubMarketplaces(s);
        setCategories(c);
      } catch (err) {
        setError(err instanceof Error ? err : new Error('Failed to load marketplace data'));
      } finally {
        setLoading(false);
      }
    }
    init();
  }, [marketplaceSlug]);

  const getListings = useCallback(async (filters?: {
    subMarketplaceId?: string;
    categoryId?: string;
    search?: string;
  }) => {
    return await adapter.getListings(filters);
  }, [adapter]);

  const getListingBySlug = useCallback(async (slug: string) => {
    return await adapter.getListingBySlug(slug);
  }, [adapter]);

  return {
    marketplace,
    subMarketplaces,
    categories,
    loading,
    error,
    getListings,
    getListingBySlug,
  };
}
