import { useState, useEffect } from 'react';
import { useMarketplace } from '../hooks/useMarketplace';
import { Hero } from '../components/marketplace/Hero';
import { ListingGrid } from '../components/listing/ListingGrid';
import { FilterPanel } from '../components/filters/FilterPanel';
import { ProductListing } from '../types/domain';
import { motion } from 'motion/react';
import { ArrowRight, Sparkles, ShieldCheck, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';

export function Home() {
  const { marketplace, subMarketplaces, categories, loading, getListings } = useMarketplace();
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

  if (loading || !marketplace) {
    return (
      <div className="pt-32 container mx-auto px-4">
        <div className="h-96 w-full bg-slate-50 animate-pulse rounded-3xl" />
      </div>
    );
  }

  return (
    <div className="pb-20">
      <Hero 
        title={marketplace.heroTitle} 
        subtitle={marketplace.heroSubtitle} 
        image={marketplace.heroImage}
        onSearch={setSearchQuery}
      />

      {/* Trust Section */}
      <section className="py-12 border-y border-slate-100 bg-slate-50/50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 rounded-2xl bg-white shadow-sm flex items-center justify-center text-slate-900">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-slate-900">Verified Providers</h4>
                <p className="text-sm text-slate-500">Every listing is vetted for quality.</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 rounded-2xl bg-white shadow-sm flex items-center justify-center text-slate-900">
                <Zap className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-slate-900">Fast Deployment</h4>
                <p className="text-sm text-slate-500">Get up and running in minutes.</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 rounded-2xl bg-white shadow-sm flex items-center justify-center text-slate-900">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-slate-900">Premium Support</h4>
                <p className="text-sm text-slate-500">Dedicated assistance for enterprises.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sub-Marketplaces Entry Points */}
      <section className="py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Explore Marketplaces</h2>
              <p className="text-slate-500 max-w-xl">
                Browse our specialized marketplaces to find the exact solutions your business needs.
              </p>
            </div>
            <Link to="/browse" className="hidden md:flex items-center text-sm font-bold text-slate-900 hover:underline">
              View All Listings <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {subMarketplaces.map((sm, i) => (
              <motion.div
                key={sm.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Link to={`/marketplace/${sm.slug}`} className="group block h-full">
                  <div className="p-8 rounded-3xl bg-white border border-slate-100 shadow-sm group-hover:shadow-md group-hover:border-slate-200 transition-all h-full flex flex-col">
                    <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-slate-700">{sm.name}</h3>
                    <p className="text-sm text-slate-500 leading-relaxed flex-grow">{sm.description}</p>
                    <div className="mt-6 flex items-center text-xs font-bold text-slate-400 group-hover:text-slate-900 transition-colors">
                      Browse {sm.name} <ArrowRight className="w-3 h-3 ml-2" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Discovery Section */}
      <section className="py-20 bg-slate-50/50">
        <div className="container mx-auto px-4 md:px-6">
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
                  {searchQuery ? `Search results for "${searchQuery}"` : 'Featured Listings'}
                </h2>
                <div className="text-sm text-slate-500">
                  Showing {listings.length} results
                </div>
              </div>

              <ListingGrid listings={listings} loading={isListingsLoading} />
              
              {!isListingsLoading && listings.length > 0 && (
                <div className="mt-12 text-center">
                  <Button variant="outline" size="lg">
                    Load More Listings
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
