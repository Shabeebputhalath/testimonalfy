import {
  BarChart3,
  Blocks,
  CreditCard,
  FolderKanban,
  LayoutDashboard,
  Settings,
  Users,
} from 'lucide-react';

export const ADMIN_NAV_ITEMS = [
  {
    label: 'Overview',
    to: '/admin',
    icon: LayoutDashboard,
    title: 'Admin Overview',
    description:
      'Monitor platform registrations, active subscriptions, projects, and widget telemetry.',
  },
  {
    label: 'Users',
    to: '/admin/users',
    icon: Users,
    title: 'User Management',
    description:
      'Inspect registered customer accounts, subscription plans, and account statuses.',
  },
  {
    label: 'Projects',
    to: '/admin/projects',
    icon: FolderKanban,
    title: 'Project Management',
    description:
      'Browse customer websites, domains, embed keys, and project creation dates.',
  },
  {
    label: 'Widgets',
    to: '/admin/widgets',
    icon: Blocks,
    title: 'Widget Management',
    description:
      'Review published testimonial widgets, design types, and live status across tenants.',
  },
  {
    label: 'Subscriptions',
    to: '/admin/subscriptions',
    icon: CreditCard,
    title: 'Subscription Management',
    description:
      'Track Free, Pro, and Studio plan adoption, customer billing statuses, and invoice previews.',
  },
  {
    label: 'Reports',
    to: '/admin/reports',
    icon: BarChart3,
    title: 'Platform Reports',
    description:
      'Analyze user growth trends, plan distribution, and platform-wide widget usage.',
  },
  {
    label: 'Settings',
    to: '/admin/settings',
    icon: Settings,
    title: 'Admin Settings',
    description:
      'Configure Testimonalfy platform branding, defaults, and owner notifications.',
  },
];

export const ADMIN_PROFILE = {
  name: 'Platform Admin',
  email: 'admin@testimonalfy.app',
  initials: 'PA',
  role: 'Platform Owner',
};

export function getAdminPageMeta(pathname) {
  const normalized =
    pathname.length > 1 && pathname.endsWith('/')
      ? pathname.slice(0, -1)
      : pathname;

  const exactMatch = ADMIN_NAV_ITEMS.find((item) => item.to === normalized);
  if (exactMatch) {
    return exactMatch;
  }

  const nestedMatch = [...ADMIN_NAV_ITEMS]
    .filter((item) => item.to !== '/admin')
    .find((item) => normalized.startsWith(item.to));

  return nestedMatch || ADMIN_NAV_ITEMS[0];
}
