import { Eye, Globe, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { AdminModal } from '../../components/admin/AdminModal';
import { Badge, Button } from '../../components/ui';
import { ADMIN_PROJECTS } from '../../data/adminData';

export function AdminProjectsPage() {
  const outletContext = useOutletContext() || {};
  const globalSearch = (outletContext.searchQuery || '').trim().toLowerCase();
  const [localSearch, setLocalSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const combinedSearch = (localSearch || globalSearch).trim().toLowerCase();

  const filteredProjects = useMemo(() => {
    return ADMIN_PROJECTS.filter((project) => {
      const matchesStatus =
        statusFilter === 'All' || project.status === statusFilter;
      const matchesSearch =
        !combinedSearch ||
        [project.name, project.owner, project.ownerEmail, project.domain].some(
          (val) => val.toLowerCase().includes(combinedSearch),
        );
      return matchesStatus && matchesSearch;
    });
  }, [combinedSearch, statusFilter]);

  return (
    <div className="space-y-5 animate-fade-in-up">
      {/* Pill Search & Filter Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="relative w-full sm:w-80">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400"
          />
          <input
            type="search"
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            placeholder="Search by project, owner, or domain..."
            aria-label="Search projects"
            className="w-full h-10 pl-10 pr-4 rounded-full bg-white border border-red-100/90 text-xs sm:text-[13px] text-[#111827] placeholder:text-zinc-400 focus:outline-none focus:border-red-300 focus:ring-2 focus:ring-[#dc2626]/15"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="inline-flex items-center rounded-full bg-white border border-red-100 p-1 gap-1">
            {['All', 'Active', 'Draft'].map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => setStatusFilter(status)}
                className={`px-3.5 py-1 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                  statusFilter === status
                    ? 'bg-[#dc2626] text-white'
                    : 'text-zinc-500 hover:text-[#dc2626]'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
          <Badge variant="brand">{filteredProjects.length} Projects</Badge>
        </div>
      </div>

      {/* Projects Table Card */}
      <div className="rounded-[22px] bg-white border border-red-100/90 p-5 sm:p-6 shadow-[0_8px_24px_-18px_rgba(220,38,38,0.14)]">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-separate border-spacing-y-1 min-w-[760px]">
            <thead>
              <tr className="bg-[#fef2f2] text-[10.5px] font-semibold uppercase tracking-wider text-zinc-500">
                <th className="py-2.5 pl-4 pr-3 rounded-l-xl">Project</th>
                <th className="py-2.5 px-3">Project Owner</th>
                <th className="py-2.5 px-3">Website / Domain</th>
                <th className="py-2.5 px-3">Created Date</th>
                <th className="py-2.5 px-3">Status</th>
                <th className="py-2.5 pl-3 pr-4 rounded-r-xl text-right">
                  Details
                </th>
              </tr>
            </thead>
            <tbody className="text-[13px]">
              {filteredProjects.map((project) => (
                <tr
                  key={project.id}
                  className="hover:bg-[#fffafa] transition-colors"
                >
                  <td className="py-3.5 pl-4 pr-3 font-semibold text-[#111827] whitespace-nowrap">
                    {project.name}
                  </td>
                  <td className="py-3.5 px-3 whitespace-nowrap">
                    <div className="font-medium text-[#111827]">
                      {project.owner}
                    </div>
                    <div className="text-[11px] text-zinc-400">
                      {project.ownerEmail}
                    </div>
                  </td>
                  <td className="py-3.5 px-3 whitespace-nowrap">
                    <span className="inline-flex items-center gap-1.5 text-zinc-600">
                      <Globe className="h-3.5 w-3.5 text-[#dc2626]" />
                      {project.domain}
                    </span>
                  </td>
                  <td className="py-3.5 px-3 text-zinc-500 tabular-nums whitespace-nowrap">
                    {project.createdAt}
                  </td>
                  <td className="py-3.5 px-3 whitespace-nowrap">
                    <Badge
                      variant={
                        project.status === 'Active' ? 'brand' : 'neutral'
                      }
                    >
                      {project.status}
                    </Badge>
                  </td>
                  <td className="py-3.5 pl-3 pr-4 text-right whitespace-nowrap">
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => setSelectedProject(project)}
                      className="rounded-full border-red-100 text-[#991b1b] hover:bg-[#dc2626] hover:text-white hover:border-[#dc2626]"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      Inspect
                    </Button>
                  </td>
                </tr>
              ))}
              {filteredProjects.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="py-10 text-center text-sm text-zinc-400"
                  >
                    No customer projects match your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <AdminModal
        open={Boolean(selectedProject)}
        title={selectedProject?.name || ''}
        subtitle={selectedProject?.domain}
        onClose={() => setSelectedProject(null)}
      >
        {selectedProject && (
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="rounded-xl bg-[#fffafa] border border-red-100/80 p-3">
              <p className="text-[11px] text-zinc-400">Owner</p>
              <p className="font-semibold text-[#111827] mt-0.5">
                {selectedProject.owner}
              </p>
            </div>
            <div className="rounded-xl bg-[#fffafa] border border-red-100/80 p-3">
              <p className="text-[11px] text-zinc-400">Created On</p>
              <p className="font-semibold text-[#111827] mt-0.5">
                {selectedProject.createdAt}
              </p>
            </div>
            <div className="rounded-xl bg-[#fffafa] border border-red-100/80 p-3">
              <p className="text-[11px] text-zinc-400">Stored Testimonials</p>
              <p className="font-semibold text-[#111827] mt-0.5">
                {selectedProject.testimonialsCount}
              </p>
            </div>
            <div className="rounded-xl bg-[#fffafa] border border-red-100/80 p-3">
              <p className="text-[11px] text-zinc-400">Monthly Widget Views</p>
              <p className="font-semibold text-[#991b1b] mt-0.5">
                {selectedProject.monthlyViews}
              </p>
            </div>
          </div>
        )}
      </AdminModal>
    </div>
  );
}
