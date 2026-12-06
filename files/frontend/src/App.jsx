import { Route, Routes } from 'react-router-dom';
import { AuthLayout } from './layouts/AuthLayout';
import { DashboardLayout } from './layouts/DashboardLayout';
import { MainLayout } from './layouts/MainLayout';
import { DashboardPage } from './pages/DashboardPage';
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';
import { ModulePlaceholderPage } from './pages/ModulePlaceholderPage';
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
        <Route
          path="projects"
          element={
            <ModulePlaceholderPage
              title="Projects"
              description="Create website projects and manage public embed keys."
              endpointHint="/api/projects"
            />
          }
        />
        <Route
          path="templates"
          element={
            <ModulePlaceholderPage
              title="Testimonial Designs"
              description="Browse and choose from reusable testimonial widget templates."
            />
          }
        />
        <Route
          path="testimonials"
          element={
            <ModulePlaceholderPage
              title="Testimonials"
              description="Add, edit, and organize customer testimonials per project."
            />
          }
        />
        <Route
          path="builder"
          element={
            <ModulePlaceholderPage
              title="Widget Builder"
              description="Customize theme, accent colors, and display preferences."
            />
          }
        />
        <Route
          path="embed"
          element={
            <ModulePlaceholderPage
              title="Embed Code"
              description="Generate the embed.js script tag for your website."
              endpointHint="/embed.js & /api/embed/:publicKey/config"
            />
          }
        />
        <Route
          path="billing"
          element={
            <ModulePlaceholderPage
              title="Billing & Plans"
              description="Manage Free and Pro subscription plans."
            />
          }
        />
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
