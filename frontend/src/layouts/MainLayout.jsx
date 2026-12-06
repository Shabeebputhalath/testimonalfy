import { Outlet } from 'react-router-dom';
import { Footer } from '../components/marketing';
import { Navbar } from '../components/navigation/Navbar';

export function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-surface-50 text-ink-900">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
