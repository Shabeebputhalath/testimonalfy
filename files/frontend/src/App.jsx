import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import {
  OwnerAuthRoute,
  ProtectedRoute,
  PublicAuthRoute,
} from './components/auth/RouteGuards';
import { AdminLayout } from './layouts/AdminLayout';
import { AuthLayout } from './layouts/AuthLayout';
import { DashboardLayout } from './layouts/DashboardLayout';
import { MainLayout } from './layouts/MainLayout';
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { OwnerAccessPage } from './pages/OwnerAccessPage';
import { RegisterPage } from './pages/RegisterPage';

const DashboardPage = lazy(() =>
  import('./pages/DashboardPage').then((m) => ({ default: m.DashboardPage })),
);
const ProjectsPage = lazy(() =>
  import('./pages/dashboard/ProjectsPage').then((m) => ({
    default: m.ProjectsPage,
  })),
);
const DesignLibraryPage = lazy(() =>
  import('./pages/dashboard/DesignLibraryPage').then((m) => ({
    default: m.DesignLibraryPage,
  })),
);
const TestimonialsPage = lazy(() =>
  import('./pages/dashboard/TestimonialsPage').then((m) => ({
    default: m.TestimonialsPage,
  })),
);
const WidgetsPage = lazy(() =>
  import('./pages/dashboard/WidgetsPage').then((m) => ({
    default: m.WidgetsPage,
  })),
);
const BillingPage = lazy(() =>
  import('./pages/dashboard/BillingPage').then((m) => ({
    default: m.BillingPage,
  })),
);
const SettingsPage = lazy(() =>
  import('./pages/dashboard/SettingsPage').then((m) => ({
    default: m.SettingsPage,
  })),
);

const AdminOverviewPage = lazy(() =>
  import('./pages/admin/AdminOverviewPage').then((m) => ({
    default: m.AdminOverviewPage,
  })),
);
const AdminUsersPage = lazy(() =>
  import('./pages/admin/AdminUsersPage').then((m) => ({
    default: m.AdminUsersPage,
  })),
);
const AdminProjectsPage = lazy(() =>
  import('./pages/admin/AdminProjectsPage').then((m) => ({
    default: m.AdminProjectsPage,
  })),
);
const AdminWidgetsPage = lazy(() =>
  import('./pages/admin/AdminWidgetsPage').then((m) => ({
    default: m.AdminWidgetsPage,
  })),
);
const AdminSubscriptionsPage = lazy(() =>
  import('./pages/admin/AdminSubscriptionsPage').then((m) => ({
    default: m.AdminSubscriptionsPage,
  })),
);
const AdminReportsPage = lazy(() =>
  import('./pages/admin/AdminReportsPage').then((m) => ({
    default: m.AdminReportsPage,
  })),
);
const AdminSettingsPage = lazy(() =>
  import('./pages/admin/AdminSettingsPage').then((m) => ({
    default: m.AdminSettingsPage,
  })),
);

function RouteLoadingFallback() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="min-h-[45vh] flex items-center justify-center"
    >
      <div className="inline-flex items-center gap-2.5 rounded-full bg-white border border-red-100 px-4 py-2 shadow-xs">
        <span className="h-2.5 w-2.5 rounded-full bg-[#dc2626] animate-pulse" />
        <span className="text-xs font-semibold text-[#991b1b]">
          Loading workspace...
        </span>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Suspense fallback={<RouteLoadingFallback />}>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<LandingPage />} />
        </Route>

        <Route element={<PublicAuthRoute />}>
          <Route element={<AuthLayout />}>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
          </Route>
        </Route>

        <Route element={<OwnerAuthRoute />}>
          <Route path="/owner-access" element={<OwnerAccessPage />} />
        </Route>

        <Route element={<ProtectedRoute allowedRoles={['user']} />}>
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<DashboardPage />} />
            <Route path="projects" element={<ProjectsPage />} />
            <Route path="designs" element={<DesignLibraryPage />} />
            <Route path="testimonials" element={<TestimonialsPage />} />
            <Route path="widgets" element={<WidgetsPage />} />
            <Route path="billing" element={<BillingPage />} />
            <Route path="settings" element={<SettingsPage />} />
          </Route>
        </Route>

        <Route element={<ProtectedRoute allowedRoles={['admin']} requireOwner />}>
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminOverviewPage />} />
            <Route path="users" element={<AdminUsersPage />} />
            <Route path="projects" element={<AdminProjectsPage />} />
            <Route path="widgets" element={<AdminWidgetsPage />} />
            <Route path="subscriptions" element={<AdminSubscriptionsPage />} />
            <Route path="reports" element={<AdminReportsPage />} />
            <Route path="settings" element={<AdminSettingsPage />} />
          </Route>
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  );
}
