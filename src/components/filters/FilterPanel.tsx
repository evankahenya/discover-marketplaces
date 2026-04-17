import { ListingCategory, SubMarketplace } from '../../types/domain';
import { X } from 'lucide-react';
import { cn } from '../../lib/utils';

interface FilterPanelProps {
  categories: ListingCategory[];
  listingTypes?: string[];
  subMarketplaces?: SubMarketplace[];
  activeCategoryId?: string;
  activeCategorySlug?: string;
  activeSubMarketplaceId?: string;
  activeListingType?: string;
  onCategoryChange: (value?: string) => void;
  onSubMarketplaceChange?: (id?: string) => void;
  onListingTypeChange?: (type?: string) => void;
  onReset: () => void;
}

export function FilterPanel({
  categories,
  listingTypes = [],
  subMarketplaces = [],
  activeCategoryId,
  activeCategorySlug,
  activeSubMarketplaceId,
  activeListingType,
  onCategoryChange,
  onSubMarketplaceChange,
  onListingTypeChange,
  onReset,
}: FilterPanelProps) {
  const hasActiveFilters = Boolean(activeListingType || activeCategorySlug || activeCategoryId || activeSubMarketplaceId);

  return (
    <div className="space-y-8">
      <div>
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-sm font-bold uppercase tracking-wider text-slate-900">
            {listingTypes.length > 0 ? 'Listing Types' : 'Marketplaces'}
          </h4>
          {hasActiveFilters && (
            <button
              onClick={onReset}
              className="text-xs text-slate-400 hover:text-slate-900 transition-colors flex items-center"
            >
              <X className="w-3 h-3 mr-1" /> Reset
            </button>
          )}
        </div>

        {listingTypes.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {listingTypes.map((listingType) => (
              <button
                key={listingType}
                onClick={() => onListingTypeChange?.(activeListingType === listingType ? undefined : listingType)}
                className={cn(
                  'px-4 py-2 rounded-full text-sm font-medium transition-all border',
                  activeListingType === listingType
                    ? 'bg-slate-900 border-slate-900 text-white shadow-sm'
                    : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50'
                )}
              >
                {listingType}
              </button>
            ))}
          </div>
        ) : (
          <div className="flex flex-wrap gap-2">
            {subMarketplaces.map((subMarketplace) => (
              <button
                key={subMarketplace.id}
                onClick={() =>
                  onSubMarketplaceChange?.(
                    activeSubMarketplaceId === subMarketplace.id ? undefined : subMarketplace.id,
                  )
                }
                className={cn(
                  'px-4 py-2 rounded-full text-sm font-medium transition-all border',
                  activeSubMarketplaceId === subMarketplace.id
                    ? 'bg-slate-900 border-slate-900 text-white shadow-sm'
                    : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50'
                )}
              >
                {subMarketplace.name}
              </button>
            ))}
          </div>
        )}
      </div>

      <div>
        <h4 className="text-sm font-bold uppercase tracking-wider text-slate-900 mb-4">Categories</h4>
        <div className="space-y-1">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() =>
                onCategoryChange(
                  activeCategorySlug !== undefined
                    ? activeCategorySlug === cat.slug
                      ? undefined
                      : cat.slug
                    : activeCategoryId === cat.id
                      ? undefined
                      : cat.id,
                )
              }
              className={cn(
                'w-full text-left px-3 py-2 rounded-lg text-sm transition-colors flex items-center justify-between group',
                activeCategorySlug === cat.slug || activeCategoryId === cat.id
                  ? 'bg-slate-100 text-slate-900 font-semibold'
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
              )}
            >
              <span>{cat.name}</span>
              {(activeCategorySlug === cat.slug || activeCategoryId === cat.id) && (
                <div className="w-1.5 h-1.5 rounded-full bg-slate-900" />
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
