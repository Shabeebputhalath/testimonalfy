/**
 * Static sample data for the public marketing website.
 * Kept strictly separate from application/API services so sample previews
 * never mix with live workspace data.
 */

export const SAMPLE_TESTIMONIALS = [
  {
    id: 't-1',
    name: 'Maya Lin',
    role: 'Head of Growth',
    company: 'Northstar Ops',
    initials: 'ML',
    avatarBg: 'bg-red-100 text-red-700',
    rating: 5,
    quote:
      'We replaced a messy static section with an embedded grid in under ten minutes. Trial signups from our pricing page jumped noticeably in the first week.',
    tag: 'SaaS Pricing Page',
    date: '2 days ago',
  },
  {
    id: 't-2',
    name: 'David Okafor',
    role: 'Founder',
    company: 'PixelForge Studio',
    initials: 'DO',
    avatarBg: 'bg-rose-100 text-rose-700',
    rating: 5,
    quote:
      'Being able to match our exact brand accent and swap layouts without touching React code saved our team hours on client sites.',
    tag: 'Agency Portfolio',
    date: '1 week ago',
  },
  {
    id: 't-3',
    name: 'Elena Rostova',
    role: 'Product Lead',
    company: 'Cloudline Analytics',
    initials: 'ER',
    avatarBg: 'bg-red-600 text-white',
    rating: 5,
    quote:
      'Whenever a customer sends kind feedback, I add it once in the dashboard and our live homepage carousel updates automatically.',
    tag: 'Homepage Social Proof',
    date: '2 weeks ago',
  },
  {
    id: 't-4',
    name: 'Arjun Mehta',
    role: 'Co-founder',
    company: 'KitePay',
    initials: 'AM',
    avatarBg: 'bg-zinc-900 text-white',
    rating: 5,
    quote:
      'Clean typography, zero layout shift, and works flawlessly across Webflow and Next.js. It looks like we built it in-house.',
    tag: 'Fintech Landing',
    date: '3 weeks ago',
  },
  {
    id: 't-5',
    name: 'Claire Bennett',
    role: 'Independent Designer',
    company: 'Studio Bennett',
    initials: 'CB',
    avatarBg: 'bg-red-50 text-red-700 border border-red-200',
    rating: 5,
    quote:
      'The minimal card layout fits seamlessly into editorial client websites without loud badges or clunky third-party iframes.',
    tag: 'Freelance Showcase',
    date: '1 month ago',
  },
  {
    id: 't-6',
    name: 'Kenji Takahashi',
    role: 'VP of Marketing',
    company: 'Draftflow',
    initials: 'KT',
    avatarBg: 'bg-rose-50 text-rose-700 border border-rose-200',
    rating: 5,
    quote:
      'Copy, paste, publish. Our marketing team updates customer quotes before every launch without waiting on engineering sprints.',
    tag: 'Product Launch',
    date: '1 month ago',
  },
];

export const PRODUCT_LAYOUT_TABS = [
  { id: 'all', label: 'All Layouts' },
  { id: 'minimal', label: 'Minimal Cards' },
  { id: 'grid', label: 'Grid Layout' },
  { id: 'carousel', label: 'Carousel' },
  { id: 'wall', label: 'Modern Wall' },
];

export const FEATURE_ITEMS = [
  {
    id: 'design-library',
    title: 'Beautiful Design Library',
    description:
      'Start from professionally crafted testimonial cards, grids, carousels, and social proof walls designed to convert.',
    iconName: 'LayoutTemplate',
  },
  {
    id: 'easy-management',
    title: 'Easy Testimonial Management',
    description:
      'Collect, organize, and curate customer names, roles, companies, and star ratings in one structured workspace.',
    iconName: 'MessageSquareQuote',
  },
  {
    id: 'live-customization',
    title: 'Live Widget Customization',
    description:
      'Tailor accent colors, surface tones, borders, and typography tokens to match your website before publishing.',
    iconName: 'SlidersHorizontal',
  },
  {
    id: 'simple-embed',
    title: 'Simple Embed Code Generation',
    description:
      'Generate a clean, lightweight embed script tag ready to paste into HTML, React, Webflow, Shopify, or WordPress.',
    iconName: 'Code2',
  },
  {
    id: 'responsive-widgets',
    title: 'Responsive Widgets',
    description:
      'Every layout adapts automatically across desktop monitors, tablets, and mobile screens with crisp spacing.',
    iconName: 'MonitorSmartphone',
  },
  {
    id: 'easy-publishing',
    title: 'Easy Publishing and Updates',
    description:
      'Update reviews or switch layouts anytime from your dashboard—published widgets reflect changes without re-deploying.',
    iconName: 'RefreshCw',
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    titleLine1: 'Choose Your',
    titleLine2: 'Design',
    title: 'Choose Your Design',
    description:
      'Pick from minimal cards, multi-column grids, carousels, or modern testimonial walls.',
    detail:
      'Pick from minimal cards, multi-column grids, interactive carousels, or modern testimonial walls tailored to your page.',
  },
  {
    step: '02',
    titleLine1: 'Add Your',
    titleLine2: 'Testimonials',
    title: 'Add Your Testimonials',
    description:
      'Enter customer names, roles, star ratings, and verified review quotes cleanly.',
    detail:
      'Enter verified customer quotes, titles, star ratings, and company details—organized cleanly per website project.',
  },
  {
    step: '03',
    titleLine1: 'Customize',
    titleLine2: 'Your Style',
    title: 'Customize Your Style',
    description:
      'Tailor accent colors, surface tones, and typography to match your brand seamlessly.',
    detail:
      'Fine-tune borders, spacing, and red-and-white brand accents with instant live preview before publishing.',
  },
  {
    step: '04',
    titleLine1: 'Embed and',
    titleLine2: 'Publish',
    title: 'Embed and Publish',
    description:
      'Copy one lightweight embed code and go live on any website in minutes.',
    detail:
      'Paste one lightweight script snippet where you want social proof to appear and go live in minutes.',
  },
];

export const DESIGN_LIBRARY_ITEMS = [
  {
    id: 'minimal-editorial',
    name: 'Minimal Cards',
    category: 'Editorial',
    tier: 'Free',
    description:
      'Clean, distraction-free testimonial cards with balanced whitespace, star ratings, and crisp author attribution.',
    layoutType: 'minimal',
    accentHex: '#dc2626',
  },
  {
    id: 'saas-grid',
    name: 'Structured SaaS Grid',
    category: 'Multi-column',
    tier: 'Free',
    description:
      'Evenly aligned 3-column grid built for pricing pages, feature breakdowns, and high-trust landing sections.',
    layoutType: 'grid',
    accentHex: '#09090b',
  },
  {
    id: 'spotlight-carousel',
    name: 'Spotlight Carousel',
    category: 'Interactive',
    tier: 'Free',
    description:
      'Focused single-row slider with smooth navigation controls, ideal for compact hero or checkout trust sections.',
    layoutType: 'carousel',
    accentHex: '#b91c1c',
  },
  {
    id: 'modern-wall',
    name: 'Modern Testimonial Wall',
    category: 'Social Proof',
    tier: 'Pro',
    description:
      'Masonry-inspired wall of love showcasing varied customer stories, tags, and verified ratings at scale.',
    layoutType: 'wall',
    accentHex: '#0f172a',
  },
  {
    id: 'compact-trust-strip',
    name: 'Compact Trust Strip',
    category: 'Conversion',
    tier: 'Free',
    description:
      'Tight horizontal quote strip with summary rating score designed to sit right under primary signup CTAs.',
    layoutType: 'strip',
    accentHex: '#059669',
  },
  {
    id: 'dark-contrast-cards',
    name: 'Midnight Contrast Cards',
    category: 'Dark Theme',
    tier: 'Pro',
    description:
      'High-contrast dark surface cards with subtle indigo border highlights for developer tools and modern SaaS.',
    layoutType: 'dark',
    accentHex: '#ef4444',
  },
];

export const PRICING_PLANS = [
  {
    id: 'free',
    step: '01',
    name: 'Free',
    badge: 'Starter',
    price: '₹0',
    period: '/month',
    description:
      'Everything you need to launch clean customer testimonials on your first website.',
    ctaLabel: 'Get Started Free',
    ctaVariant: 'secondary',
    highlighted: false,
    features: [
      '4 free designs',
      '1 active widget',
      '5 reviews / widget',
      'Basic customization',
    ],
  },
  {
    id: 'pro',
    step: '02',
    name: 'Pro',
    badge: 'Most Popular',
    price: '₹499',
    period: '/month',
    description:
      'For growing businesses, freelancers, and teams embedding social proof across multiple sites.',
    ctaLabel: 'Start with Pro',
    ctaVariant: 'primary',
    highlighted: true,
    features: [
      'All widget designs',
      'Up to 10 widgets',
      '100 reviews / widget',
      'Remove branding',
    ],
  },
  {
    id: 'studio',
    step: '03',
    name: 'Studio',
    badge: 'Agencies',
    price: '₹1,499',
    period: '/month',
    description:
      'Built for agencies and multi-brand teams managing client testimonial widgets at scale.',
    ctaLabel: 'Start with Studio',
    ctaVariant: 'secondary',
    highlighted: false,
    features: [
      'Unlimited widgets',
      'Unlimited reviews',
      'Custom CSS & fonts',
      'Priority support',
    ],
  },
];

export const FAQ_ITEMS = [
  {
    id: 'what-is',
    question: 'What is Testimonalfy?',
    answer:
      'Testimonalfy is a SaaS platform that helps businesses, freelancers, and website owners select professionally designed testimonial layouts, organize customer reviews, customize visual styles, and publish ready-to-use widgets onto any website with a simple embed code.',
  },
  {
    id: 'how-to-install',
    question: 'How do I install a testimonial widget?',
    answer:
      'Once you choose a design and add your customer reviews, Testimonalfy generates a single embed snippet. Copy that snippet and paste it into your website HTML or site builder (such as Webflow, WordPress, Shopify, Framer, or custom React/Next.js apps).',
  },
  {
    id: 'coding-knowledge',
    question: 'Do I need coding knowledge?',
    answer:
      'No coding knowledge is required. You design your widget visually, add testimonials through a clean form, and simply copy-paste the generated embed code into your website.',
  },
  {
    id: 'change-after-publishing',
    question: 'Can I change my testimonials after publishing?',
    answer:
      'Yes. You can add new customer reviews, edit existing quotes, reorder items, or tweak your widget styling anytime inside your dashboard without rebuilding your website.',
  },
  {
    id: 'pro-plan',
    question: 'What is included in the Pro plan?',
    answer:
      'The Pro plan (illustrative pricing at ₹499/month) unlocks the full design library, up to 10 active widgets, up to 100 testimonials per widget, advanced customization options, and the ability to remove Testimonalfy branding.',
  },
];

export const LEGAL_MODALS = {
  contact: {
    title: 'Contact Testimonalfy',
    body: 'Have questions about plans, custom widget designs, or onboarding? Reach our product team at hello@testimonialui.example and we will respond within one business day.',
  },
  privacy: {
    title: 'Privacy Policy',
    body: 'We collect only the account details and testimonial content you explicitly create inside your workspace. Published embed widgets serve only the public review data you choose to display—never third-party ad trackers.',
  },
  terms: {
    title: 'Terms of Service',
    body: 'By creating an account with Testimonalfy, you confirm you have permission to publish the customer testimonials added to your widgets. Plan pricing shown on the marketing site (Free and illustrative Pro at ₹499/month) is subject to confirmation prior to billing launch.',
  },
};
