import { customerService } from '../services/customerService';
import { projectService } from '../services/projectService';
import { testimonialService } from '../services/testimonialService';
import { widgetService } from '../services/widgetService';

export const PLAN_LIMITS = {
  free: { projects: 2, widgets: 2, testimonials: 25 },
  pro: { projects: 10, widgets: 15, testimonials: 500 },
  studio: { projects: 50, widgets: 100, testimonials: 5000 },
};

export function makeInitials(name = '') {
  const parts = String(name).trim().split(/\s+/).filter(Boolean).slice(0, 2);
  return parts.map((part) => part[0].toUpperCase()).join('') || 'C';
}

export function formatShortDate(isoDate) {
  if (!isoDate) return 'Recently';
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return String(isoDate);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: '2-digit',
    year: 'numeric',
  });
}

export function normalizeWebsiteUrlInput(raw = '') {
  const trimmed = String(raw).trim();
  if (!trimmed) return '';
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

export function toPreviewTestimonial(item) {
  const attribution = [item.customerRole, item.company]
    .filter(Boolean)
    .join(', ');
  return {
    ...item,
    initials: makeInitials(item.customerName),
    companyDesignation: attribution || 'Verified Customer',
    source:
      item.status === 'published'
        ? 'Published'
        : item.status === 'pending'
          ? 'Pending'
          : 'Hidden',
  };
}

/**
 * Loads the authenticated customer's profile, projects, testimonials, and widgets
 * directly from live backend endpoints without failing the entire view if a sub-request fails.
 */
export async function fetchAllCustomerWorkspace() {
  const [profileResult, projectsResult] = await Promise.allSettled([
    customerService.getProfile(),
    projectService.listProjects({ limit: 50 }),
  ]);

  const errors = [];
  if (profileResult.status === 'rejected') {
    errors.push(profileResult.reason?.message || 'Unable to load customer profile');
  }
  if (projectsResult.status === 'rejected') {
    errors.push(projectsResult.reason?.message || 'Unable to load projects');
  }

  const profile =
    profileResult.status === 'fulfilled' ? profileResult.value?.user || null : null;
  const projects =
    projectsResult.status === 'fulfilled'
      ? projectsResult.value?.projects || []
      : [];

  if (projects.length === 0) {
    return {
      profile,
      projects: [],
      testimonials: [],
      widgets: [],
      errors,
    };
  }

  const perProjectResults = await Promise.all(
    projects.map(async (project) => {
      const [tmRes, wdgRes] = await Promise.allSettled([
        testimonialService.listProjectTestimonials(project.id, { limit: 50 }),
        widgetService.listProjectWidgets(project.id, { limit: 50 }),
      ]);
      return { tmRes, wdgRes };
    }),
  );

  const testimonials = [];
  const widgets = [];

  for (const entry of perProjectResults) {
    if (entry.tmRes.status === 'fulfilled') {
      testimonials.push(...(entry.tmRes.value?.testimonials || []));
    } else {
      errors.push(
        entry.tmRes.reason?.message || 'Failed to load some project testimonials',
      );
    }

    if (entry.wdgRes.status === 'fulfilled') {
      widgets.push(...(entry.wdgRes.value?.widgets || []));
    } else {
      errors.push(
        entry.wdgRes.reason?.message || 'Failed to load some project widgets',
      );
    }
  }

  testimonials.sort(
    (a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0),
  );
  widgets.sort(
    (a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0),
  );

  return {
    profile,
    projects,
    testimonials,
    widgets,
    errors: [...new Set(errors)],
  };
}
