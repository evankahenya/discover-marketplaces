import { Marketplace, SubMarketplace, ListingCategory, ProductListing } from '../../types/domain';

export const demoMarketplace: Marketplace = {
  id: 'root',
  name: 'Nexus Solutions',
  slug: 'nexus-solutions',
  title: 'The Future of Digital Infrastructure',
  description: 'A curated marketplace for enterprise-grade digital solutions, professional services, and cutting-edge hardware.',
  heroTitle: 'Discover Your Next Competitive Advantage',
  heroSubtitle: 'Connect with world-class providers and innovative products designed to scale your business into the next decade.',
  heroImage: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=2072',
  isActive: true,
};

export const demoSubMarketplaces: SubMarketplace[] = [
  {
    id: 'sub-1',
    name: 'Professional Services',
    slug: 'services',
    description: 'Expert consulting, development, and management services for modern enterprises.',
    sortOrder: 1,
    marketplaceId: 'root',
  },
  {
    id: 'sub-2',
    name: 'Software Solutions',
    slug: 'software',
    description: 'Enterprise SaaS, specialized tools, and platform integrations.',
    sortOrder: 2,
    marketplaceId: 'root',
  },
  {
    id: 'sub-3',
    name: 'Hardware & Infrastructure',
    slug: 'hardware',
    description: 'High-performance computing, networking gear, and IoT devices.',
    sortOrder: 3,
    marketplaceId: 'root',
  },
  {
    id: 'sub-4',
    name: 'Strategic Consulting',
    slug: 'consulting',
    description: 'Business transformation, digital strategy, and market analysis.',
    sortOrder: 4,
    marketplaceId: 'root',
  },
];

export const demoCategories: ListingCategory[] = [
  { id: 'cat-1', name: 'Cloud Computing', slug: 'cloud', sortOrder: 1 },
  { id: 'cat-2', name: 'Cybersecurity', slug: 'security', sortOrder: 2 },
  { id: 'cat-3', name: 'Artificial Intelligence', slug: 'ai', sortOrder: 3 },
  { id: 'cat-4', name: 'Data Analytics', slug: 'data', sortOrder: 4 },
  { id: 'cat-5', name: 'DevOps', slug: 'devops', sortOrder: 5 },
  { id: 'cat-6', name: 'Blockchain', slug: 'blockchain', sortOrder: 6 },
];

export const demoListings: ProductListing[] = [
  {
    id: 'list-1',
    name: 'QuantumScale Cloud Engine',
    slug: 'quantumscale-cloud-engine',
    summary: 'Next-generation serverless infrastructure with auto-scaling capabilities and global edge delivery.',
    description: 'QuantumScale provides a revolutionary approach to cloud computing. By leveraging edge-native architecture, we reduce latency by up to 80% compared to traditional providers. Our engine automatically scales resources based on real-time demand, ensuring you only pay for what you use while maintaining peak performance during traffic spikes.',
    listingType: 'Product',
    specifications: '99.99% Uptime SLA, Global Edge Network (200+ PoPs), Native Kubernetes Support, Integrated CI/CD.',
    ctaLabel: 'Start Free Trial',
    ctaUrl: 'https://example.com/quantumscale',
    currentStatus: 'active',
    featuredImage: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1000',
    gallery: [
      'https://images.unsplash.com/photo-1558494949-ef010cbdcc51?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=1000'
    ],
    marketplaceId: 'root',
    subMarketplaceIds: ['sub-2', 'sub-3'],
    categoryIds: ['cat-1', 'cat-5'],
    attributes: [
      { id: 'attr-1', key: 'pricing_model', label: 'Pricing Model', value: 'Usage-based', valueType: 'string' },
      { id: 'attr-2', key: 'deployment_time', label: 'Deployment Time', value: '< 5 minutes', valueType: 'string' },
      { id: 'attr-3', key: 'security_level', label: 'Security Level', value: 'Enterprise Grade', valueType: 'string' }
    ],
  },
  {
    id: 'list-2',
    name: 'CyberShield Elite Audit',
    slug: 'cybershield-elite-audit',
    summary: 'Comprehensive security assessment and penetration testing for high-stakes digital environments.',
    description: 'Our Elite Audit goes beyond standard vulnerability scanning. We employ a team of ethical hackers to simulate real-world attacks against your infrastructure, identifying weak points in your network, applications, and human processes. Receive a detailed remediation roadmap and 3 months of follow-up support.',
    listingType: 'Service',
    specifications: 'Full Network Scan, Web App Pen Testing, Social Engineering Simulation, Compliance Readiness Check (SOC2/GDPR).',
    ctaLabel: 'Book Consultation',
    ctaUrl: 'https://example.com/cybershield',
    currentStatus: 'active',
    featuredImage: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1000',
    gallery: [
      'https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?auto=format&fit=crop&q=80&w=1000'
    ],
    marketplaceId: 'root',
    subMarketplaceIds: ['sub-1', 'sub-4'],
    categoryIds: ['cat-2'],
    attributes: [
      { id: 'attr-4', key: 'duration', label: 'Audit Duration', value: '2-4 weeks', valueType: 'string' },
      { id: 'attr-5', key: 'team_size', label: 'Specialist Team', value: '3-5 experts', valueType: 'string' }
    ],
  },
  {
    id: 'list-3',
    name: 'NeuralFlow AI Optimizer',
    slug: 'neuralflow-ai-optimizer',
    summary: 'Automated machine learning pipeline optimization for production-ready AI models.',
    description: 'NeuralFlow streamlines the path from data science to production. Our platform automatically tunes hyperparameters, selects the best architectures, and optimizes models for specific hardware targets. Reduce inference costs by up to 60% without sacrificing accuracy.',
    listingType: 'Software',
    specifications: 'AutoML Engine, Hardware-aware Optimization, Model Versioning, REST API Export.',
    ctaLabel: 'View Demo',
    ctaUrl: 'https://example.com/neuralflow',
    currentStatus: 'active',
    featuredImage: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=1000',
    gallery: [],
    marketplaceId: 'root',
    subMarketplaceIds: ['sub-2'],
    categoryIds: ['cat-3', 'cat-4'],
    attributes: [
      { id: 'attr-6', key: 'frameworks', label: 'Supported Frameworks', value: 'PyTorch, TensorFlow, JAX', valueType: 'string' },
      { id: 'attr-7', key: 'optimization_speed', label: 'Avg. Optimization Time', value: '12 hours', valueType: 'string' }
    ],
  },
  {
    id: 'list-4',
    name: 'TitanCore Edge Server V4',
    slug: 'titancore-edge-server-v4',
    summary: 'Ruggedized, high-performance edge computing hardware for industrial and remote environments.',
    description: 'The TitanCore V4 is built for the toughest conditions. Whether it is a factory floor or a remote research station, this server provides data-center grade processing power in a fanless, IP67-rated enclosure. Optimized for real-time AI inference and local data processing.',
    listingType: 'Hardware',
    specifications: 'Intel Xeon D-2700, 128GB ECC RAM, 4TB NVMe Storage, Dual 10GbE, -40°C to +70°C Operating Range.',
    ctaLabel: 'Request Quote',
    ctaUrl: 'https://example.com/titancore',
    currentStatus: 'active',
    featuredImage: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc51?auto=format&fit=crop&q=80&w=1000',
    gallery: [],
    marketplaceId: 'root',
    subMarketplaceIds: ['sub-3'],
    categoryIds: ['cat-1', 'cat-3'],
    attributes: [
      { id: 'attr-8', key: 'form_factor', label: 'Form Factor', value: 'Compact Rugged', valueType: 'string' },
      { id: 'attr-9', key: 'warranty', label: 'Warranty', value: '5 Years Enterprise', valueType: 'string' }
    ],
  },
  {
    id: 'list-5',
    name: 'DataViz Pro Dashboard',
    slug: 'dataviz-pro-dashboard',
    summary: 'Real-time business intelligence and data visualization platform for executive decision making.',
    description: 'DataViz Pro connects all your data sources into a single, beautiful interface. With advanced natural language querying and automated insight generation, you can understand your business performance in seconds, not hours.',
    listingType: 'Software',
    specifications: '100+ Connectors, Real-time Sync, Mobile App, AI Insights, Custom Branding.',
    ctaLabel: 'Get Started',
    ctaUrl: 'https://example.com/dataviz',
    currentStatus: 'active',
    featuredImage: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1000',
    gallery: [],
    marketplaceId: 'root',
    subMarketplaceIds: ['sub-2'],
    categoryIds: ['cat-4'],
    attributes: [
      { id: 'attr-10', key: 'users', label: 'User Limit', value: 'Unlimited', valueType: 'string' }
    ],
  },
  {
    id: 'list-6',
    name: 'Blockchain Bridge Protocol',
    slug: 'blockchain-bridge-protocol',
    summary: 'Secure, high-throughput interoperability layer for cross-chain asset transfers and messaging.',
    description: 'Our bridge protocol enables seamless movement of assets and data between major L1 and L2 networks. Built with a security-first approach using multi-party computation (MPC) and zero-knowledge proofs.',
    listingType: 'Software',
    specifications: 'Supports 15+ Chains, < 2 min Finality, MPC Security, Open Source Core.',
    ctaLabel: 'Read Docs',
    ctaUrl: 'https://example.com/bridge',
    currentStatus: 'active',
    featuredImage: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&q=80&w=1000',
    gallery: [],
    marketplaceId: 'root',
    subMarketplaceIds: ['sub-2'],
    categoryIds: ['cat-6'],
    attributes: [
      { id: 'attr-11', key: 'fee_structure', label: 'Fee Structure', value: '0.05% per transfer', valueType: 'string' }
    ],
  },
];
