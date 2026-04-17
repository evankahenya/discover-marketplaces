import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useMarketplace } from '../hooks/useMarketplace';
import { ListingGrid } from '../components/listing/ListingGrid';
import { FilterPanel } from '../components/filters/FilterPanel';
import { ProductListing, SubMarketplace } from '../types/domain';
import { ChevronRight, Home as HomeIcon } from 'lucide-react';

export function SubMarketplacePage() {
  const { subSlug } = useParams<{ subSlug: string }>();
  const { subMarketplaces, categories, loading, getListings } = useMarketplace();
  const [listings, setListings] = useState<ProductListing[]>([]);
  const [activeSubMarketplace, setActiveSubMarketplace] = useState<SubMarketplace | null>(null);
  const [activeCategoryId, setActiveCategoryId] = useState<string>();
  const [isListingsLoading, setIsListingsLoading] = useState(true);

  useEffect(() => {
    if (subMarketplaces.length > 0 && subSlug) {
      const matchedSubMarketplace = subMarketplaces.find((subMarketplace) => subMarketplace.slug === subSlug);
      if (matchedSubMarketplace) {
        setActiveSubMarketplace(matchedSubMarketplace);
      }
    }
  }, [subMarketplaces, subSlug]);

  useEffect(() => {
    async function fetchListings() {
      if (!activeSubMarketplace) return;

      setIsListingsLoading(true);
      const results = await getListings({
        subMarketplaceId: activeSubMarketplace.id,
        categoryId: activeCategoryId,
      });
      setListings(results);
      setIsListingsLoading(false);
    }

    fetchListings();
  }, [activeSubMarketplace, activeCategoryId, getListings]);

  if (loading || !activeSubMarketplace) {
    return (
      <div className="pt-32 container mx-auto px-4">
        <div className="h-64 w-full bg-slate-50 animate-pulse rounded-3xl" />
      </div>
    );
  }

  return (
    <div className="pt-32 pb-20">
      <div className="container mx-auto px-4 md:px-6">
        <nav className="flex items-center space-x-2 text-sm text-slate-400 mb-8">
          <Link to="/" className="hover:text-slate-900 transition-colors flex items-center">
            <HomeIcon className="w-3.5 h-3.5 mr-1" /> Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-slate-900 font-medium">{activeSubMarketplace.name}</span>
        </nav>

        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">{activeSubMarketplace.name}</h1>
          <p className="text-lg text-slate-500 max-w-2xl">{activeSubMarketplace.description}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <FilterPanel
                categories={categories}
                subMarketplaces={[]}
                activeCategoryId={activeCategoryId}
                onCategoryChange={setActiveCategoryId}
                onSubMarketplaceChange={() => {}}
                onReset={() => setActiveCategoryId(undefined)}
              />
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold text-slate-900">
                All {activeSubMarketplace.name}
              </h2>
              <div className="text-sm text-slate-500">{listings.length} results</div>
            </div>

            <ListingGrid listings={listings} loading={isListingsLoading} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default SubMarketplacePage;
