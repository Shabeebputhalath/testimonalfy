import {
  Blocks,
  CreditCard,
  FolderKanban,
  LayoutDashboard,
  LayoutTemplate,
  MessageSquareQuote,
  Settings,
} from 'lucide-react';

export const DASHBOARD_NAV_ITEMS = [
  {
    label: 'Overview',
    to: '/dashboard',
    icon: LayoutDashboard,
    title: 'Overview',
    description:
      'Your central Testimonalfy workspace. Review active sections and navigate between testimonial tools.',
  },
  {
    label: 'Projects',
    to: '/dashboard/projects',
    icon: FolderKanban,
    title: 'Projects',
    description:
      'Organize website workspaces, configure brand domains, and manage embed keys.',
  },
  {
    label: 'Design Library',
    to: '/dashboard/designs',
    icon: LayoutTemplate,
    title: 'Design Library',
    description:
      'Explore curated testimonial widget layouts built for Testimonalfy.',
  },
  {
    label: 'Testimonials',
    to: '/dashboard/testimonials',
    icon: MessageSquareQuote,
    title: 'Testimonials',
    description:
      'Collect, moderate, and organize verified customer reviews across projects.',
  },
  {
    label: 'My Widgets',
    to: '/dashboard/widgets',
    icon: Blocks,
    title: 'My Widgets',
    description:
      'Customize active widget instances, appearance tokens, and website embed snippets.',
  },
  {
    label: 'Billing',
    to: '/dashboard/billing',
    icon: CreditCard,
    title: 'Billing',
    description:
      'Manage your workspace plan, invoices, and subscription preferences.',
  },
  {
    label: 'Settings',
    to: '/dashboard/settings',
    icon: Settings,
    title: 'Settings',
    description:
      'Update workspace details, brand defaults, and notification preferences.',
  },
];

export const PLACEHOLDER_USER = {
  name: 'Ananya Sharma',
  email: 'ananya@testimonalfy.app',
  initials: 'AS',
  role: 'Workspace Owner',
  planLabel: 'Pro Trial',
};

export function getDashboardPageMeta(pathname) {
  const normalized =
    pathname.length > 1 && pathname.endsWith('/')
      ? pathname.slice(0, -1)
      : pathname;

  const exactMatch = DASHBOARD_NAV_ITEMS.find((item) => item.to === normalized);
  if (exactMatch) {
    return exactMatch;
  }

  const nestedMatch = [...DASHBOARD_NAV_ITEMS]
    .filter((item) => item.to !== '/dashboard')
    .find((item) => normalized.startsWith(item.to));

  return nestedMatch || DASHBOARD_NAV_ITEMS[0];
}
