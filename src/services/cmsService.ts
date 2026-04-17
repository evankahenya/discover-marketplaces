import { MarketplaceAdapter } from '../adapters';
import { DemoAdapter } from '../adapters/demoAdapter';
import { StrapiAdapter } from '../adapters/strapiAdapter';
import { config, isDemoMode } from '../config/env';

class CMSService {
  private adapter: MarketplaceAdapter;

  constructor() {
    if (isDemoMode) {
      console.log('CMS Service: Running in DEMO mode');
      this.adapter = new DemoAdapter();
    } else {
      console.log('CMS Service: Running in STRAPI mode', config.strapiUrl);
      this.adapter = new StrapiAdapter(config.strapiUrl, config.strapiToken);
    }
  }

  getAdapter(): MarketplaceAdapter {
    return this.adapter;
  }
}

export const cmsService = new CMSService();
