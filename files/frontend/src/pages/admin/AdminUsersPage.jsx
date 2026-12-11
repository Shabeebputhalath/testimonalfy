import { Eye, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { AdminModal } from '../../components/admin/AdminModal';
import { Badge, Button } from '../../components/ui';
import { ADMIN_USERS } from '../../data/adminData';

function getStatusBadgeVariant(status) {
  if (status === 'Active') return 'success';
  if (status === 'Trial') return 'brand';
  return 'neutral';
}

export function AdminUsersPage() {
  const outletContext = useOutletContext() || {};
  const globalSearch = (outletContext.searchQuery || '').trim().toLowerCase();
  const [localSearch, setLocalSearch] = useState('');
  const [planFilter, setPlanFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedUser, setSelectedUser] = useState(null);

  const combinedSearch = (localSearch || globalSearch).trim().toLowerCase();

  const filteredUsers = useMemo(() => {
    return ADMIN_USERS.filter((user) => {
      const matchesSearch =
        !combinedSearch ||
        user.name.toLowerCase().includes(combinedSearch) ||
        user.email.toLowerCase().includes(combinedSearch) ||
        user.company.toLowerCase().includes(combinedSearch);
      const matchesPlan = planFilter === 'All' || user.plan === planFilter;
      const matchesStatus =
        statusFilter === 'All' || user.status === statusFilter;
      return matchesSearch && matchesPlan && matchesStatus;
    });
  }, [combinedSearch, planFilter, statusFilter]);

  return (
    <div className="space-y-5 animate-fade-in-up">
      {/* Toolbar Search & Filter Pills Matching Reference */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="relative w-full sm:w-72">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400"
          />
          <input
            type="search"
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            placeholder="Search by name or email..."
            aria-label="Search users by name or email"
            className="w-full h-10 pl-10 pr-4 rounded-full bg-white border border-red-100/90 text-xs sm:text-[13px] text-[#111827] placeholder:text-zinc-400 focus:outline-none focus:border-red-300 focus:ring-2 focus:ring-[#dc2626]/15"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <select
            value={planFilter}
            onChange={(e) => setPlanFilter(e.target.value)}
            aria-label="Filter by subscription plan"
            className="h-9 px-3.5 rounded-full border border-red-100 bg-white text-xs font-semibold text-[#111827] focus:outline-none focus:border-red-300 cursor-pointer"
          >
            <option value="All">All Plans</option>
            <option value="Free">Free</option>
            <option value="Pro">Pro</option>
            <option value="Studio">Studio</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label="Filter by account status"
            className="h-9 px-3.5 rounded-full border border-red-100 bg-white text-xs font-semibold text-[#111827] focus:outline-none focus:border-red-300 cursor-pointer"
          >
            <option value="All">All Statuses</option>
            <option value="Active">Active</option>
            <option value="Trial">Trial</option>
            <option value="Suspended">Suspended</option>
          </select>

          <Badge variant="brand">
            {filteredUsers.length} / {ADMIN_USERS.length} Users
          </Badge>
        </div>
      </div>

      {/* Users Table Card */}
      <div className="rounded-[22px] bg-white border border-red-100/90 p-5 sm:p-6 shadow-[0_8px_24px_-18px_rgba(220,38,38,0.14)]">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-separate border-spacing-y-1 min-w-[740px]">
            <thead>
              <tr className="bg-[#fef2f2] text-[10.5px] font-semibold uppercase tracking-wider text-zinc-500">
                <th className="py-2.5 pl-4 pr-3 rounded-l-xl">Name</th>
                <th className="py-2.5 px-3">Email</th>
                <th className="py-2.5 px-3">Plan</th>
                <th className="py-2.5 px-3">Status</th>
                <th className="py-2.5 px-3">Registration Date</th>
                <th className="py-2.5 pl-3 pr-4 rounded-r-xl text-right">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="text-[13px]">
              {filteredUsers.map((user) => (
                <tr
                  key={user.id}
                  className="hover:bg-[#fffafa] transition-colors"
                >
                  <td className="py-3.5 pl-4 pr-3 whitespace-nowrap">
                    <div className="font-semibold text-[#111827]">
                      {user.name}
                    </div>
                    <div className="text-[11px] text-zinc-400">
                      {user.company}
                    </div>
                  </td>
                  <td className="py-3.5 px-3 text-zinc-600 whitespace-nowrap">
                    {user.email}
                  </td>
                  <td className="py-3.5 px-3 whitespace-nowrap">
                    <Badge variant={user.plan === 'Free' ? 'neutral' : 'brand'}>
                      {user.plan}
                    </Badge>
                  </td>
                  <td className="py-3.5 px-3 whitespace-nowrap">
                    <Badge variant={getStatusBadgeVariant(user.status)}>
                      {user.status}
                    </Badge>
                  </td>
                  <td className="py-3.5 px-3 text-zinc-500 tabular-nums whitespace-nowrap">
                    {user.registeredAt}
                  </td>
                  <td className="py-3.5 pl-3 pr-4 text-right whitespace-nowrap">
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => setSelectedUser(user)}
                      className="rounded-full border-red-100 text-[#991b1b] hover:bg-[#dc2626] hover:text-white hover:border-[#dc2626]"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      View Details
                    </Button>
                  </td>
                </tr>
              ))}
              {filteredUsers.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="py-10 text-center text-sm text-zinc-400"
                  >
                    No users match the active search or filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Read-Only User Details Modal */}
      <AdminModal
        open={Boolean(selectedUser)}
        title={selectedUser?.name || ''}
        subtitle={selectedUser?.email}
        onClose={() => setSelectedUser(null)}
      >
        {selectedUser && (
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="rounded-xl bg-[#fffafa] border border-red-100/80 p-3">
              <p className="text-[11px] text-zinc-400">Account ID</p>
              <p className="font-semibold text-[#111827] mt-0.5">
                {selectedUser.id}
              </p>
            </div>
            <div className="rounded-xl bg-[#fffafa] border border-red-100/80 p-3">
              <p className="text-[11px] text-zinc-400">Workspace</p>
              <p className="font-semibold text-[#111827] mt-0.5">
                {selectedUser.company}
              </p>
            </div>
            <div className="rounded-xl bg-[#fffafa] border border-red-100/80 p-3">
              <p className="text-[11px] text-zinc-400">Subscription Plan</p>
              <p className="font-semibold text-[#991b1b] mt-0.5">
                {selectedUser.plan}
              </p>
            </div>
            <div className="rounded-xl bg-[#fffafa] border border-red-100/80 p-3">
              <p className="text-[11px] text-zinc-400">Account Status</p>
              <p className="font-semibold text-[#111827] mt-0.5">
                {selectedUser.status}
              </p>
            </div>
            <div className="rounded-xl bg-[#fffafa] border border-red-100/80 p-3">
              <p className="text-[11px] text-zinc-400">Projects Created</p>
              <p className="font-semibold text-[#111827] mt-0.5">
                {selectedUser.projectsCount}
              </p>
            </div>
            <div className="rounded-xl bg-[#fffafa] border border-red-100/80 p-3">
              <p className="text-[11px] text-zinc-400">Published Widgets</p>
              <p className="font-semibold text-[#111827] mt-0.5">
                {selectedUser.widgetsCount}
              </p>
            </div>
          </div>
        )}
      </AdminModal>
    </div>
  );
}
