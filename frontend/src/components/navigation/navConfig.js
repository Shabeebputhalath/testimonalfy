import {
  Code2,
  CreditCard,
  FolderKanban,
  LayoutDashboard,
  LayoutTemplate,
  MessageSquareQuote,
  SlidersHorizontal,
} from 'lucide-react';

export const DASHBOARD_NAV_ITEMS = [
  { label: 'Overview', to: '/dashboard', icon: LayoutDashboard },
  { label: 'Projects', to: '/dashboard/projects', icon: FolderKanban },
  { label: 'Designs', to: '/dashboard/templates', icon: LayoutTemplate },
  {
    label: 'Testimonials',
    to: '/dashboard/testimonials',
    icon: MessageSquareQuote,
  },
  {
    label: 'Widget Builder',
    to: '/dashboard/builder',
    icon: SlidersHorizontal,
  },
  { label: 'Embed Code', to: '/dashboard/embed', icon: Code2 },
  { label: 'Billing', to: '/dashboard/billing', icon: CreditCard },
];
