import {
  DESIGN_CATALOG,
  getCustomerWorkspaceData,
  PLAN_CATALOG,
  PLATFORM_ACTIVITY_LOGS,
} from './platformDemoData';

export { DESIGN_CATALOG, getCustomerWorkspaceData, PLAN_CATALOG };

export const CUSTOMER_GROWTH_SERIES = {
  Monthly: [
    { label: 'Jul', testimonials: 1, views: 4100 },
    { label: 'Aug', testimonials: 2, views: 7900 },
    { label: 'Sep', testimonials: 3, views: 12400 },
    { label: 'Oct', testimonials: 4, views: 19800 },
    { label: 'Nov', testimonials: 5, views: 28600 },
    { label: 'Dec', testimonials: 6, views: 37500 },
  ],
  Quarterly: [
    { label: 'Q3', testimonials: 3, views: 12400 },
    { label: 'Q4', testimonials: 6, views: 37500 },
  ],
};

export function getCustomerActivityLogs() {
  return PLATFORM_ACTIVITY_LOGS.filter((log) => log.scope === 'customer');
}
