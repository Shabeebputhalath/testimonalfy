import { Route, Routes } from 'react-router-dom';
import { AdminLayout } from './layouts/AdminLayout';
import { AuthLayout } from './layouts/AuthLayout';
import { DashboardLayout } from './layouts/DashboardLayout';
import { MainLayout } from './layouts/MainLayout';
import { AdminOverviewPage } from './pages/admin/AdminOverviewPage';
import { AdminProjectsPage } from './pages/admin/AdminProjectsPage';
import { AdminReportsPage } from './pages/admin/AdminReportsPage';
import { AdminSettingsPage } from './pages/admin/AdminSettingsPage';
import { AdminSubscriptionsPage } from './pages/admin/AdminSubscriptionsPage';
import { AdminUsersPage } from './pages/admin/AdminUsersPage';
import { AdminWidgetsPage } from './pages/admin/AdminWidgetsPage';
import { BillingPage } from './pages/dashboard/BillingPage';
import { DesignLibraryPage } from './pages/dashboard/DesignLibraryPage';
import { ProjectsPage } from './pages/dashboard/ProjectsPage';
import { SettingsPage } from './pages/dashboard/SettingsPage';
import { TestimonialsPage } from './pages/dashboard/TestimonialsPage';
import { WidgetsPage } from './pages/dashboard/WidgetsPage';
import { DashboardPage } from './pages/DashboardPage';
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { RegisterPage } from './pages/RegisterPage';

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<LandingPage />} />
      </Route>

      <Route element={<AuthLayout />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Route>

      <Route path="/dashboard" element={<DashboardLayout />}>
        <Route index element={<DashboardPage />} />
        <Route path="projects" element={<ProjectsPage />} />
        <Route path="designs" element={<DesignLibraryPage />} />
        <Route path="testimonials" element={<TestimonialsPage />} />
        <Route path="widgets" element={<WidgetsPage />} />
        <Route path="billing" element={<BillingPage />} />
        <Route path="settings" element={<SettingsPage />} />
      </Route>

      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<AdminOverviewPage />} />
        <Route path="users" element={<AdminUsersPage />} />
        <Route path="projects" element={<AdminProjectsPage />} />
        <Route path="widgets" element={<AdminWidgetsPage />} />
        <Route path="subscriptions" element={<AdminSubscriptionsPage />} />
        <Route path="reports" element={<AdminReportsPage />} />
        <Route path="settings" element={<AdminSettingsPage />} />
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
