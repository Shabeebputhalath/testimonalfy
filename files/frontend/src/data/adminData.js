import {
  DESIGN_CATALOG,
  PLAN_CATALOG,
  PLATFORM_ACTIVITY_LOGS,
  PLATFORM_INVOICES,
  PLATFORM_PROJECTS,
  PLATFORM_SUBSCRIPTIONS,
  PLATFORM_TESTIMONIALS,
  PLATFORM_TIME_SERIES,
  PLATFORM_USERS,
  PLATFORM_WIDGETS,
} from './platformDemoData';

export {
  DESIGN_CATALOG,
  PLAN_CATALOG,
  PLATFORM_ACTIVITY_LOGS,
  PLATFORM_INVOICES,
  PLATFORM_PROJECTS,
  PLATFORM_SUBSCRIPTIONS,
  PLATFORM_TESTIMONIALS,
  PLATFORM_TIME_SERIES,
  PLATFORM_USERS,
  PLATFORM_WIDGETS,
};

export function getAdminMetricsSummary() {
  const totalUsers = PLATFORM_USERS.length;
  const activeUsers = PLATFORM_USERS.filter((u) => u.status === 'Active').length;
  const freeUsers = PLATFORM_USERS.filter((u) => u.plan === 'Free').length;
  const proUsers = PLATFORM_USERS.filter((u) => u.plan === 'Pro').length;
  const studioUsers = PLATFORM_USERS.filter((u) => u.plan === 'Studio').length;

  const totalProjects = PLATFORM_PROJECTS.length;
  const activeProjects = PLATFORM_PROJECTS.filter((p) => p.status === 'Active').length;
  const draftProjects = PLATFORM_PROJECTS.filter((p) => p.status === 'Draft').length;

  const totalWidgets = PLATFORM_WIDGETS.length;
  const publishedWidgets = PLATFORM_WIDGETS.filter((w) => w.status === 'Published').length;
  const draftWidgets = PLATFORM_WIDGETS.filter((w) => w.status === 'Draft').length;
  const pausedWidgets = PLATFORM_WIDGETS.filter((w) => w.status === 'Paused').length;
  const totalWidgetViews = PLATFORM_WIDGETS.reduce((sum, w) => sum + w.views, 0);

  const activeSubscriptions = PLATFORM_SUBSCRIPTIONS.filter((s) => s.status === 'Active');
  const cancelledSubscriptions = PLATFORM_SUBSCRIPTIONS.filter((s) => s.status === 'Cancelled');
  const activeProSubscriptions = activeSubscriptions.filter((s) => s.plan === 'Pro').length;
  const activeStudioSubscriptions = activeSubscriptions.filter((s) => s.plan === 'Studio').length;
  const mrrInr = activeSubscriptions.reduce((sum, s) => sum + s.monthlyAmountInr, 0);

  const planDistribution = [
    {
      id: 'free',
      name: 'Free',
      price: '₹0/mo',
      subscribers: freeUsers,
      percent: Math.round((freeUsers / totalUsers) * 100),
      color: '#fecaca',
      description: PLAN_CATALOG[0].description,
    },
    {
      id: 'pro',
      name: 'Pro',
      price: '₹499/mo',
      subscribers: proUsers,
      percent: Math.round((proUsers / totalUsers) * 100),
      color: '#dc2626',
      description: PLAN_CATALOG[1].description,
    },
    {
      id: 'studio',
      name: 'Studio',
      price: '₹1,499/mo',
      subscribers: studioUsers,
      percent: Math.round((studioUsers / totalUsers) * 100),
      color: '#991b1b',
      description: PLAN_CATALOG[2].description,
    },
  ];

  const designCountsMap = PLATFORM_WIDGETS.reduce((acc, w) => {
    acc[w.designName] = (acc[w.designName] || 0) + 1;
    return acc;
  }, {});

  const designUsage = Object.entries(designCountsMap)
    .map(([design, count]) => ({
      design,
      activeCount: count,
      views: PLATFORM_WIDGETS.filter((w) => w.designName === design).reduce(
        (sum, w) => sum + w.views,
        0,
      ),
      sharePercent: Math.round((count / totalWidgets) * 100),
    }))
    .sort((a, b) => b.activeCount - a.activeCount);

  return {
    totalUsers,
    activeUsers,
    freeUsers,
    proUsers,
    studioUsers,
    totalProjects,
    activeProjects,
    draftProjects,
    totalWidgets,
    publishedWidgets,
    draftWidgets,
    pausedWidgets,
    totalWidgetViews,
    totalSubscriptions: PLATFORM_SUBSCRIPTIONS.length,
    activeSubscriptionsCount: activeSubscriptions.length,
    cancelledSubscriptionsCount: cancelledSubscriptions.length,
    activeProSubscriptions,
    activeStudioSubscriptions,
    mrrInr,
    planDistribution,
    designUsage,
  };
}

export function enrichAdminUsers() {
  return PLATFORM_USERS.map((user) => {
    const ownedProjects = PLATFORM_PROJECTS.filter((p) => p.ownerId === user.id);
    const ownedWidgets = PLATFORM_WIDGETS.filter((w) => w.ownerId === user.id);
    const subscription = PLATFORM_SUBSCRIPTIONS.find((s) => s.userId === user.id);
    return {
      ...user,
      projectsCount: ownedProjects.length,
      widgetsCount: ownedWidgets.length,
      projects: ownedProjects,
      widgets: ownedWidgets,
      subscription,
    };
  });
}

export function enrichAdminProjects() {
  return PLATFORM_PROJECTS.map((project) => {
    const owner = PLATFORM_USERS.find((u) => u.id === project.ownerId);
    const widgets = PLATFORM_WIDGETS.filter((w) => w.projectId === project.id);
    const testimonials = PLATFORM_TESTIMONIALS.filter(
      (t) => t.projectId === project.id,
    );
    const monthlyViews = widgets.reduce((sum, w) => sum + w.views, 0);
    return {
      ...project,
      ownerName: owner?.name || 'Unknown Owner',
      ownerEmail: owner?.email || '',
      widgets,
      widgetsCount: widgets.length,
      testimonials,
      testimonialsCount: testimonials.length,
      monthlyViews,
    };
  });
}

export function enrichAdminWidgets() {
  return PLATFORM_WIDGETS.map((widget) => {
    const owner = PLATFORM_USERS.find((u) => u.id === widget.ownerId);
    const project = PLATFORM_PROJECTS.find((p) => p.id === widget.projectId);
    const testimonials = PLATFORM_TESTIMONIALS.filter((t) =>
      widget.testimonialIds.includes(t.id),
    );
    return {
      ...widget,
      ownerName: owner?.name || 'Unknown Owner',
      ownerEmail: owner?.email || '',
      projectName: project?.name || 'Unknown Project',
      projectDomain: project?.domain || '',
      testimonials,
    };
  });
}

export function enrichAdminSubscriptions() {
  return PLATFORM_SUBSCRIPTIONS.map((sub) => {
    const user = PLATFORM_USERS.find((u) => u.id === sub.userId);
    return {
      ...sub,
      customerName: user?.name || 'Unknown Customer',
      customerEmail: user?.email || '',
      company: user?.company || '',
      amountLabel: `₹${sub.monthlyAmountInr.toLocaleString('en-IN')}/mo`,
    };
  });
}
