/**
 * Canonical Testimonalfy Design Library registry synchronized with
 * files/frontend/src/data/platformDemoData.js (DESIGN_CATALOG).
 */
export const DESIGN_CATALOG = [
  {
    id: 'minimal-editorial',
    name: 'Minimal Testimonial Cards',
    category: 'Minimal',
    tier: 'free',
  },
  {
    id: 'modern-saas-grid',
    name: 'Modern SaaS Grid',
    category: 'Grid',
    tier: 'free',
  },
  {
    id: 'spotlight-carousel',
    name: 'Spotlight Carousel',
    category: 'Carousel',
    tier: 'free',
  },
  {
    id: 'masonry-wall',
    name: 'Masonry Testimonial Wall',
    category: 'Wall',
    tier: 'pro',
  },
  {
    id: 'compact-trust-strip',
    name: 'Compact Trust Strip',
    category: 'Strip',
    tier: 'free',
  },
  {
    id: 'dark-contrast-cards',
    name: 'Dark Contrast Cards',
    category: 'Dark',
    tier: 'pro',
  },
  {
    id: 'single-featured-testimonial',
    name: 'Single Featured Testimonial',
    category: 'Spotlight',
    tier: 'pro',
  },
  {
    id: 'horizontal-slider',
    name: 'Horizontal Testimonial Slider',
    category: 'Carousel',
    tier: 'free',
  },
  {
    id: 'customer-review-grid',
    name: 'Customer Review Grid',
    category: 'Grid',
    tier: 'pro',
  },
  {
    id: 'elegant-quote-layout',
    name: 'Elegant Quote Layout',
    category: 'Editorial',
    tier: 'pro',
  },
];

export const DESIGN_MAP = new Map(DESIGN_CATALOG.map((item) => [item.id, item]));

export const SUPPORTED_DESIGN_IDS = DESIGN_CATALOG.map((item) => item.id);

export const SUPPORTED_WIDGET_TYPES = [
  ...new Set(DESIGN_CATALOG.map((item) => item.category)),
];
