import { 
  Marketplace, 
  SubMarketplace, 
  ListingCategory, 
  ProductListing,
  ListingAttribute 
} from '../types/domain';

const getStrapiAttributes = (item: any) => item?.attributes ?? item ?? {};

const getEntityId = (item: any): string => {
  const id = item?.id ?? item?.documentId ?? '';
  return id ? id.toString() : '';
};

const getRelationItems = (relation: any): any[] => {
  if (!relation) return [];
  if (Array.isArray(relation)) return relation;
  if (Array.isArray(relation.data)) return relation.data;
  if (relation.data) return [relation.data];
  return [relation];
};

const getRelationId = (relation: any): string => {
  const firstItem = getRelationItems(relation)[0];
  return firstItem ? getEntityId(firstItem) : '';
};

const getMediaUrl = (media: any): string => {
  if (!media) return '';
  if (typeof media.url === 'string') return media.url;
  if (media.data) return getMediaUrl(media.data);
  if (media.attributes) return getMediaUrl(media.attributes);
  return '';
};

export const mapStrapiMedia = (media: any, baseUrl: string): string => {
  const url = getMediaUrl(media);
  if (!url) return '';
  if (url.startsWith('http')) return url;
  return `${baseUrl}${url}`;
};

export const mapStrapiListing = (item: any, baseUrl: string): ProductListing => {
  const attr = getStrapiAttributes(item);
  const listingAttributes = Array.isArray(attr.listing_attributes)
    ? attr.listing_attributes
    : attr.listing_attributes?.data ?? [];

  return {
    id: getEntityId(item),
    name: attr.name ?? '',
    slug: attr.slug ?? '',
    summary: attr.summary ?? '',
    description: attr.description ?? '',
    listingType: attr.listingType ?? '',
    specifications: attr.specifications,
    ctaLabel: attr.ctaLabel ?? 'Learn More',
    ctaUrl: attr.ctaUrl ?? '#',
    currentStatus: attr.current_status || 'active',
    featuredImage: mapStrapiMedia(attr.featuredImage, baseUrl),
    gallery: getRelationItems(attr.gallery).map((img: any) => mapStrapiMedia(img, baseUrl)).filter(Boolean),
    marketplaceId: getRelationId(attr.marketplace),
    subMarketplaceIds: getRelationItems(attr.sub_marketplaces).map((subMarketplace: any) => getEntityId(subMarketplace)).filter(Boolean),
    categoryIds: getRelationItems(attr.listing_categories).map((category: any) => getEntityId(category)).filter(Boolean),
    attributes: listingAttributes.map((attribute: any): ListingAttribute => {
      const mappedAttribute = getStrapiAttributes(attribute);
      return {
        id: getEntityId(attribute),
        key: mappedAttribute.key ?? '',
        label: mappedAttribute.label ?? mappedAttribute.key ?? '',
        value: mappedAttribute.value ?? '',
        valueType: mappedAttribute.valueType || 'string',
      };
    }),
  };
};

export const mapStrapiMarketplace = (item: any, baseUrl: string): Marketplace => {
  const attr = getStrapiAttributes(item);
  return {
    id: getEntityId(item),
    name: attr.name ?? '',
    slug: attr.slug ?? '',
    title: attr.title ?? attr.name ?? '',
    description: attr.description ?? '',
    heroTitle: attr.heroTitle ?? attr.title ?? attr.name ?? 'Marketplace',
    heroSubtitle: attr.heroSubtitle ?? attr.description ?? '',
    heroImage: mapStrapiMedia(attr.heroImage, baseUrl),
    isActive: attr.isActive ?? true,
  };
};

export const mapStrapiSubMarketplace = (item: any): SubMarketplace => {
  const attr = getStrapiAttributes(item);
  return {
    id: getEntityId(item),
    name: attr.name ?? '',
    slug: attr.slug ?? '',
    description: attr.description ?? '',
    sortOrder: attr.sortOrder ?? 0,
    marketplaceId: getRelationId(attr.marketplace),
  };
};

export const mapStrapiCategory = (item: any): ListingCategory => {
  const attr = getStrapiAttributes(item);
  return {
    id: getEntityId(item),
    name: attr.name ?? '',
    slug: attr.slug ?? '',
    description: attr.description,
    sortOrder: attr.sortOrder ?? 0,
  };
};
