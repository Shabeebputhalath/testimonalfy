import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { DashboardTopbar } from '../components/navigation/DashboardTopbar';
import { Sidebar } from '../components/navigation/Sidebar';

export function DashboardLayout() {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="min-h-screen flex flex-col bg-[#f6f4f4] text-[#111827]">
      <DashboardTopbar
        onOpenMobileSidebar={() => setMobileSidebarOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <div className="max-w-[1460px] mx-auto w-full flex-1 flex gap-4 sm:gap-6 px-4 sm:px-6 lg:px-8 pt-2 pb-10">
        <Sidebar
          mobileOpen={mobileSidebarOpen}
          onClose={() => setMobileSidebarOpen(false)}
        />

        <main className="flex-1 min-w-0">
          <Outlet context={{ searchQuery, setSearchQuery }} />
        </main>
      </div>
    </div>
  );
}
