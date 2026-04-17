import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useMarketplace } from '../hooks/useMarketplace';
import { ProductListing } from '../types/domain';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Card } from '../components/ui/Card';
import { Skeleton } from '../components/ui/Skeleton';
import { ChevronLeft, ExternalLink, CheckCircle2, Info, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

export function ListingDetail() {
  const { slug } = useParams<{ slug: string }>();
  const { getListingBySlug, getListings, loading: marketplaceLoading } = useMarketplace();
  const [listing, setListing] = useState<ProductListing | null>(null);
  const [relatedListings, setRelatedListings] = useState<ProductListing[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchListing() {
      if (!slug) return;
      setLoading(true);
      const result = await getListingBySlug(slug);
      setListing(result);
      
      if (result) {
        // Fetch related listings from same category
        const related = await getListings({ categoryId: result.categoryIds[0] });
        setRelatedListings(related.filter(l => l.id !== result.id).slice(0, 3));
      }
      setLoading(false);
    }
    fetchListing();
  }, [slug, getListingBySlug, getListings]);

  if (loading || marketplaceLoading) {
    return (
      <div className="pt-32 container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <Skeleton className="h-8 w-32 mb-8" />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-6">
              <Skeleton className="aspect-video w-full rounded-3xl" />
              <Skeleton className="h-12 w-3/4" />
              <Skeleton className="h-32 w-full" />
            </div>
            <div className="lg:col-span-1">
              <Skeleton className="h-96 w-full rounded-3xl" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!listing) {
    return (
      <div className="pt-48 pb-32 text-center">
        <h1 className="text-4xl font-bold text-slate-900 mb-4">Listing Not Found</h1>
        <p className="text-slate-500 mb-8">The listing you are looking for does not exist or has been moved.</p>
        <Link to="/">
          <Button>Back to Home</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-6xl mx-auto">
          <Link to="/" className="inline-flex items-center text-sm text-slate-500 hover:text-slate-900 mb-8 transition-colors">
            <ChevronLeft className="w-4 h-4 mr-1" /> Back to discovery
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="relative aspect-video rounded-3xl overflow-hidden mb-10 shadow-xl"
              >
                <img 
                  src={listing.featuredImage} 
                  alt={listing.name} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-6 left-6 flex gap-2">
                  <Badge variant="secondary" className="bg-white/90 backdrop-blur-md px-4 py-1.5 text-sm">
                    {listing.listingType}
                  </Badge>
                  <Badge variant="success" className="bg-emerald-500/90 text-white border-none px-4 py-1.5 text-sm">
                    Verified
                  </Badge>
                </div>
              </motion.div>

              <div className="mb-10">
                <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">{listing.name}</h1>
                <p className="text-xl text-slate-600 leading-relaxed mb-8">{listing.summary}</p>
                
                <div className="prose prose-slate max-w-none">
                  <h3 className="text-xl font-bold text-slate-900 mb-4">Description</h3>
                  <p className="text-slate-600 leading-relaxed whitespace-pre-wrap">
                    {listing.description}
                  </p>
                </div>
              </div>

              {listing.specifications && (
                <div className="mb-10 p-8 rounded-3xl bg-slate-50 border border-slate-100">
                  <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center">
                    <Info className="w-5 h-5 mr-2 text-slate-400" /> Key Specifications
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {listing.specifications.split(',').map((spec, i) => (
                      <div key={i} className="flex items-start">
                        <CheckCircle2 className="w-5 h-5 mr-3 text-emerald-500 flex-shrink-0 mt-0.5" />
                        <span className="text-slate-600">{spec.trim()}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {listing.gallery.length > 0 && (
                <div className="mb-10">
                  <h3 className="text-xl font-bold text-slate-900 mb-6">Gallery</h3>
                  <div className="grid grid-cols-2 gap-4">
                    {listing.gallery.map((img, i) => (
                      <div key={i} className="aspect-video rounded-2xl overflow-hidden border border-slate-100">
                        <img src={img} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar CTA */}
            <div className="lg:col-span-1">
              <div className="sticky top-24">
                <Card className="p-8 border-slate-200 shadow-lg">
                  <div className="mb-8">
                    <h4 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-4">Attributes</h4>
                    <div className="space-y-4">
                      {listing.attributes.map((attr) => (
                        <div key={attr.id} className="flex justify-between items-center py-2 border-b border-slate-50">
                          <span className="text-sm text-slate-500">{attr.label}</span>
                          <span className="text-sm font-bold text-slate-900">{attr.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <a href={listing.ctaUrl} target="_blank" rel="noopener noreferrer" className="block">
                      <Button className="w-full py-6 text-lg rounded-2xl" size="lg">
                        {listing.ctaLabel} <ExternalLink className="w-5 h-5 ml-2" />
                      </Button>
                    </a>
                    <Button variant="outline" className="w-full py-6 text-lg rounded-2xl" size="lg">
                      Request Information
                    </Button>
                  </div>

                  <div className="mt-8 pt-8 border-t border-slate-100">
                    <p className="text-xs text-slate-400 text-center">
                      Secure transaction processed via Nexus Enterprise Protocol.
                    </p>
                  </div>
                </Card>

                {/* Related Listings */}
                {relatedListings.length > 0 && (
                  <div className="mt-12">
                    <h4 className="text-sm font-bold uppercase tracking-wider text-slate-900 mb-6">Related Solutions</h4>
                    <div className="space-y-4">
                      {relatedListings.map((related) => (
                        <Link key={related.id} to={`/listing/${related.slug}`} className="block group">
                          <div className="flex items-center space-x-4 p-3 rounded-2xl hover:bg-slate-50 transition-colors">
                            <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0">
                              <img src={related.featuredImage} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                            </div>
                            <div className="flex-grow min-w-0">
                              <h5 className="text-sm font-bold text-slate-900 truncate group-hover:text-slate-700">{related.name}</h5>
                              <p className="text-xs text-slate-500 truncate">{related.summary}</p>
                            </div>
                            <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-slate-900 transition-colors" />
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
