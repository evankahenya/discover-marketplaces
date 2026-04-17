import { useState, useEffect } from 'react';
import { useMarketplace } from '../hooks/useMarketplace';
import { ListingGrid } from '../components/listing/ListingGrid';
import { FilterPanel } from '../components/filters/FilterPanel';
import { ProductListing } from '../types/domain';
import { Search } from 'lucide-react';

export function Browse() {
  const { subMarketplaces, categories, loading, getListings } = useMarketplace();
  const [listings, setListings] = useState<ProductListing[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategoryId, setActiveCategoryId] = useState<string>();
  const [activeSubMarketplaceId, setActiveSubMarketplaceId] = useState<string>();
  const [isListingsLoading, setIsListingsLoading] = useState(true);

  useEffect(() => {
    async function fetchListings() {
      setIsListingsLoading(true);
      const results = await getListings({
        search: searchQuery,
        categoryId: activeCategoryId,
        subMarketplaceId: activeSubMarketplaceId,
      });
      setListings(results);
      setIsListingsLoading(false);
    }
    fetchListings();
  }, [searchQuery, activeCategoryId, activeSubMarketplaceId, getListings]);

  if (loading) {
    return (
      <div className="pt-32 container mx-auto px-4">
        <div className="h-64 w-full bg-slate-50 animate-pulse rounded-3xl" />
      </div>
    );
  }

  return (
    <div className="pt-32 pb-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <h1 className="text-4xl font-bold text-slate-900 mb-4">Browse All Listings</h1>
            <p className="text-lg text-slate-500 max-w-2xl">
              Explore our complete catalog of enterprise solutions, professional services, and hardware.
            </p>
          </div>
          <div className="relative w-full md:w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search all listings..."
              className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-2xl focus:ring-2 focus:ring-slate-400 focus:border-transparent transition-all shadow-sm"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          {/* Sidebar Filters */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <FilterPanel 
                categories={categories}
                subMarketplaces={subMarketplaces}
                activeCategoryId={activeCategoryId}
                activeSubMarketplaceId={activeSubMarketplaceId}
                onCategoryChange={setActiveCategoryId}
                onSubMarketplaceChange={setActiveSubMarketplaceId}
                onReset={() => {
                  setActiveCategoryId(undefined);
                  setActiveSubMarketplaceId(undefined);
                  setSearchQuery('');
                }}
              />
            </div>
          </div>

          {/* Listings Grid */}
          <div className="lg:col-span-3">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold text-slate-900">
                {listings.length} Results Found
              </h2>
            </div>

            <ListingGrid listings={listings} loading={isListingsLoading} />
          </div>
        </div>
      </div>
    </div>
  );
}
