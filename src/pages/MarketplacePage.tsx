import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { BrainCircuit, Cloud, MonitorSmartphone, ShieldCheck, Sparkles, Zap } from 'lucide-react';
import { Hero } from '../components/marketplace/Hero';
import { Button } from '../components/ui/Button';
import { getCategories, getListings, getMarketplace, getSubMarketplaces } from '../api/cms';
import { mapStrapiMarketplace, mapStrapiSubMarketplace } from '../utils/mappers';
import { Marketplace, SubMarketplace } from '../types/domain';
import { Card } from '../components/ui/Card';

const API_BASE = import.meta.env.VITE_STRAPI_URL || 'http://localhost:1337';

interface StrapiCollectionResponse<T> {
  data: T[];
}

export function MarketplacePage() {
  const navigate = useNavigate();
  const [marketplace, setMarketplace] = useState<Marketplace | null>(null);
  const [subMarketplaces, setSubMarketplaces] = useState<SubMarketplace[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const featuredSubMarketplaces = useMemo(() => subMarketplaces.slice(0, 4), [subMarketplaces]);

  useEffect(() => {
    let isMounted = true;

    setLoading(true);
    setError(null);

    Promise.all([
      getMarketplace() as Promise<StrapiCollectionResponse<any>>,
      getSubMarketplaces() as Promise<StrapiCollectionResponse<any>>,
      getCategories() as Promise<StrapiCollectionResponse<any>>,
      getListings() as Promise<StrapiCollectionResponse<any>>,
    ])
      .then(([marketplaceResponse, subMarketplacesResponse, categoriesResponse, listingsResponse]) => {
        if (!isMounted) return;

        const mappedMarketplace = marketplaceResponse.data?.[0]
          ? mapStrapiMarketplace(marketplaceResponse.data[0], API_BASE)
          : null;

        setMarketplace(mappedMarketplace);
        setSubMarketplaces(subMarketplacesResponse.data.map(mapStrapiSubMarketplace));
      })
      .catch((err) => {
        if (!isMounted) return;
        setError(err instanceof Error ? err.message : 'Failed to load marketplace data.');
      })
      .finally(() => {
        if (!isMounted) return;
        setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const placeholderSubMarketplaces = useMemo(() => {
    if (featuredSubMarketplaces.length > 0) return featuredSubMarketplaces;

    return [
      { id: 'cloud', name: 'Cloud Solutions', slug: 'cloud-solutions', description: 'Cloud solutions, announersation, cloud and developments.', sortOrder: 1, marketplaceId: 'root' },
      { id: 'security', name: 'Cybersecurity', slug: 'cybersecurity', description: 'Cybersecurity interacts, & smnuas securit, platfoms.', sortOrder: 2, marketplaceId: 'root' },
      { id: 'ai', name: 'AI & Analytics', slug: 'ai-analytics', description: 'Learn more ize about AI and analytics and centening.', sortOrder: 3, marketplaceId: 'root' },
      { id: 'it', name: 'IT Services', slug: 'it-services', description: 'IT Services soluted for oxamiting professional, and channels.', sortOrder: 4, marketplaceId: 'root' },
    ] satisfies SubMarketplace[];
  }, [featuredSubMarketplaces]);

  const handleExplore = () => {
    const normalizedQuery = searchQuery.trim();
    if (!normalizedQuery) {
      navigate('/browse');
      return;
    }

    navigate(`/browse?search=${encodeURIComponent(normalizedQuery)}`);
  };

  const getMarketplaceIcon = (subMarketplace: SubMarketplace, index: number) => {
    const slug = subMarketplace.slug.toLowerCase();
    const name = subMarketplace.name.toLowerCase();

    if (slug.includes('cloud') || name.includes('cloud')) return Cloud;
    if (slug.includes('security') || name.includes('security')) return ShieldCheck;
    if (slug.includes('ai') || slug.includes('analytic') || name.includes('ai') || name.includes('analytic')) return BrainCircuit;
    if (slug.includes('it') || slug.includes('service') || name.includes('it') || name.includes('service')) return MonitorSmartphone;

    return [Cloud, ShieldCheck, BrainCircuit, MonitorSmartphone][index % 4];
  };

  if (loading) {
    return (
      <div className="pt-32 container mx-auto px-4">
        <div className="h-96 w-full bg-slate-50 animate-pulse rounded-3xl" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="pt-32 pb-20 container mx-auto px-4 md:px-6">
        <div className="max-w-2xl rounded-3xl border border-rose-200 bg-rose-50 px-6 py-8 text-center mx-auto">
          <h1 className="text-2xl font-bold text-slate-900 mb-3">Unable to load marketplace</h1>
          <p className="text-slate-600 mb-6">{error}</p>
          <Button onClick={() => window.location.reload()}>Try Again</Button>
        </div>
      </div>
    );
  }

  if (!marketplace) {
    return (
      <div className="pt-32 pb-20 container mx-auto px-4 md:px-6 text-center">
        <h1 className="text-3xl font-bold text-slate-900 mb-3">Marketplace not found</h1>
        <p className="text-slate-500">No marketplace configuration was returned from the CMS.</p>
      </div>
    );
  }

  return (
    <div className="bg-white">
      <Hero
        title={marketplace.heroTitle || 'The Enterprise Marketplace for Global Solutions.'}
        subtitle=""
        image={marketplace.heroImage}
        searchValue={searchQuery}
        onSearch={setSearchQuery}
        onSubmit={handleExplore}
      />

      <section className="border-b border-slate-200 bg-white py-10 md:py-12">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
            <div className="flex items-center justify-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-slate-500">
                <ShieldCheck className="h-8 w-8 stroke-[1.7]" />
              </div>
              <div>
                <h4 className="nexus-body-lg text-[#0F172A]">Verified Providers</h4>
              </div>
            </div>
            <div className="flex items-center justify-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-slate-500">
                <Zap className="h-8 w-8 stroke-[1.7]" />
              </div>
              <div>
                <h4 className="nexus-body-lg text-[#0F172A]">Fast Deployment</h4>
              </div>
            </div>
            <div className="flex items-center justify-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-slate-500">
                <Sparkles className="h-8 w-8 stroke-[1.7]" />
              </div>
              <div>
                <h4 className="nexus-body-lg text-[#0F172A]">Premium Support</h4>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[radial-gradient(circle_at_top,rgba(241,245,249,0.72),rgba(255,255,255,1)_55%)] py-14 md:py-16">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mb-10 text-center">
            <h2 className="nexus-h2 text-[#0F172A]">Featured Marketplaces</h2>
          </div>

          <div className="mx-auto grid max-w-[1088px] grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {placeholderSubMarketplaces.map((subMarketplace, index) => {
              const MarketplaceIcon = getMarketplaceIcon(subMarketplace, index);

              return (
                <motion.div
                  key={subMarketplace.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                >
                  <Link to={`/marketplace/${subMarketplace.slug}`} className="block h-full">
                    <Card className="h-full rounded-[18px] border border-slate-200 bg-white px-5 py-4 shadow-[0_18px_34px_rgba(15,23,42,0.10)] hover:shadow-[0_22px_40px_rgba(15,23,42,0.13)]">
                      <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-900">
                        <MarketplaceIcon className="h-5 w-5 stroke-[2]" />
                      </div>
                      <h3 className="mb-2 text-[18px] font-semibold leading-[1.2] tracking-[-0.01em] text-[#0F172A]">{subMarketplace.name}</h3>
                      <p className="mb-5 min-h-[64px] text-[16px] leading-[1.6] text-[#64748B]">
                        {subMarketplace.description || 'Explore enterprise-grade services, products, and solutions tailored for your organization.'}
                      </p>
                      <div className="inline-flex items-center text-[14px] font-medium tracking-[0.01em] text-[#0F172A]">
                        Learn More
                      </div>
                    </Card>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}

export default MarketplacePage;
