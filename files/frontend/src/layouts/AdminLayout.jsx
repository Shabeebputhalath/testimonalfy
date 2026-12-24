import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { AdminSidebar } from '../components/admin/AdminSidebar';
import { AdminTopbar } from '../components/admin/AdminTopbar';

export function AdminLayout() {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [surfaceMode, setSurfaceMode] = useState('white');

  return (
    <div
      className={`min-h-screen flex text-[#111827] transition-colors duration-200 ${
        surfaceMode === 'blush' ? 'bg-[#fff7f7]' : 'bg-white'
      }`}
    >
      <AdminSidebar
        mobileOpen={mobileSidebarOpen}
        onClose={() => setMobileSidebarOpen(false)}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((prev) => !prev)}
        surfaceMode={surfaceMode}
        onToggleSurface={setSurfaceMode}
      />

      <div className="flex-1 flex flex-col min-w-0 bg-inherit">
        <AdminTopbar
          onOpenMobileSidebar={() => setMobileSidebarOpen(true)}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          surfaceMode={surfaceMode}
        />

        <main className="flex-1 px-4 pb-8 pt-2 sm:px-6 lg:px-8 max-w-[1360px] w-full mx-auto">
          <Outlet context={{ searchQuery, setSearchQuery, surfaceMode }} />
        </main>
      </div>
    </div>
  );
}
