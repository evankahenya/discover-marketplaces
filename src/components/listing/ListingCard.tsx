import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowUpRight, Tag } from 'lucide-react';
import { ProductListing } from '../../types/domain';
import { Badge } from '../ui/Badge';
import { Card } from '../ui/Card';

interface ListingCardProps {
  listing: ProductListing;
  index?: number;
  key?: string | number;
}

export function ListingCard({ listing, index = 0 }: ListingCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
    >
      <Link to={`/listing/${listing.slug}`} className="block group">
        <Card className="overflow-hidden h-full flex flex-col border-slate-100">
          <div className="relative aspect-[16/10] overflow-hidden">
            <img
              src={listing.featuredImage}
              alt={listing.name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
            <div className="absolute top-3 left-3 flex flex-wrap gap-2">
              <Badge variant="secondary" className="bg-white/90 backdrop-blur-sm">
                {listing.listingType}
              </Badge>
            </div>
            {listing.currentStatus !== 'active' && (
              <div className="absolute top-3 right-3">
                <Badge variant="warning" className="capitalize">
                  {listing.currentStatus}
                </Badge>
              </div>
            )}
          </div>

          <div className="p-5 flex-grow flex flex-col">
            <div className="flex items-start justify-between mb-2">
              <h3 className="text-lg font-bold text-slate-900 group-hover:text-slate-700 transition-colors line-clamp-1">
                {listing.name}
              </h3>
              <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-slate-900 transition-colors flex-shrink-0 ml-2" />
            </div>
            
            <p className="text-sm text-slate-500 line-clamp-2 mb-4 flex-grow">
              {listing.summary}
            </p>

            <div className="flex items-center justify-between pt-4 border-t border-slate-50">
              <div className="flex items-center text-xs text-slate-400">
                <Tag className="w-3 h-3 mr-1" />
                <span>Enterprise</span>
              </div>
              <span className="text-xs font-semibold text-slate-900">
                {listing.ctaLabel}
              </span>
            </div>
          </div>
        </Card>
      </Link>
    </motion.div>
  );
}
