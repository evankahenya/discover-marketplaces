import { AppConfig, CMSMode } from '../types/domain';

export const config: AppConfig = {
  // @ts-ignore
  cmsMode: (import.meta.env.VITE_CMS_MODE as CMSMode) || 'demo',
  // @ts-ignore
  strapiUrl: import.meta.env.VITE_STRAPI_URL || '',
  // @ts-ignore
  strapiToken: import.meta.env.VITE_STRAPI_TOKEN || '',
};

export const isDemoMode = config.cmsMode === 'demo' || !config.strapiUrl;
