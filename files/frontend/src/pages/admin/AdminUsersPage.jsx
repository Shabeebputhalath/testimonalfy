import { Eye, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { AdminModal } from '../../components/admin/AdminModal';
import { Badge, Button } from '../../components/ui';
import {
  enrichAdminUsers,
  getAdminMetricsSummary,
  PLATFORM_ACTIVITY_LOGS,
} from '../../data/adminData';

function getStatusBadgeVariant(status) {
  if (status === 'Active') return 'success';
  if (status === 'Trial') return 'brand';
  return 'neutral';
}

export function AdminUsersPage() {
  const outletContext = useOutletContext() || {};
  const globalSearch = (outletContext.searchQuery || '').trim().toLowerCase();

  const summary = useMemo(() => getAdminMetricsSummary(), []);
  const users = useMemo(() => enrichAdminUsers(), []);

  const [localSearch, setLocalSearch] = useState('');
  const [planFilter, setPlanFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [dateWindow, setDateWindow] = useState('All');
  const [selectedUser, setSelectedUser] = useState(null);

  const combinedSearch = (localSearch || globalSearch).trim().toLowerCase();

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const matchesSearch =
        !combinedSearch ||
        user.name.toLowerCase().includes(combinedSearch) ||
        user.email.toLowerCase().includes(combinedSearch) ||
        user.company.toLowerCase().includes(combinedSearch);
      const matchesPlan = planFilter === 'All' || user.plan === planFilter;
      const matchesStatus =
        statusFilter === 'All' || user.status === statusFilter;
      const matchesDate =
        dateWindow === 'All' ||
        user.registeredDaysAgo <= Number(dateWindow);
      return matchesSearch && matchesPlan && matchesStatus && matchesDate;
    });
  }, [users, combinedSearch, planFilter, statusFilter, dateWindow]);

  return (
    <div className="space-y-5 animate-fade-in-up">
      {/* 5 User Count Summary Pills/Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
        {[
          { label: 'Total Users', value: summary.totalUsers },
          { label: 'Active Users', value: summary.activeUsers },
          { label: 'Free Plan', value: summary.freeUsers },
          { label: 'Pro Plan', value: summary.proUsers },
          { label: 'Studio Plan', value: summary.studioUsers },
        ].map((card) => (
          <div
            key={card.label}
            className="rounded-[20px] bg-white border border-red-100/90 p-4 shadow-2xs"
          >
            <p className="text-[11px] font-medium text-zinc-400">
              {card.label}
            </p>
            <p className="mt-1 font-[family-name:var(--font-display)] text-2xl font-extrabold text-[#111827] tabular-nums">
              {card.value}
            </p>
          </div>
        ))}
      </div>

      {/* Search & Filters */}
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
            className="w-full h-10 pl-10 pr-4 rounded-full bg-white border border-red-100/90 text-xs sm:text-[13px] text-[#111827] placeholder:text-zinc-400 focus:outline-none focus:border-red-300"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={planFilter}
            onChange={(e) => setPlanFilter(e.target.value)}
            aria-label="Filter by subscription plan"
            className="h-9 px-3.5 rounded-full border border-red-100 bg-white text-xs font-semibold text-[#111827] cursor-pointer"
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
            className="h-9 px-3.5 rounded-full border border-red-100 bg-white text-xs font-semibold text-[#111827] cursor-pointer"
          >
            <option value="All">All Statuses</option>
            <option value="Active">Active</option>
            <option value="Trial">Trial</option>
            <option value="Suspended">Suspended</option>
          </select>

          <select
            value={dateWindow}
            onChange={(e) => setDateWindow(e.target.value)}
            aria-label="Filter by registration date"
            className="h-9 px-3.5 rounded-full border border-red-100 bg-white text-xs font-semibold text-[#111827] cursor-pointer"
          >
            <option value="All">All Registration Dates</option>
            <option value="30">Last 30 Days</option>
            <option value="60">Last 60 Days</option>
            <option value="90">Last 90 Days</option>
          </select>
        </div>
      </div>

      {/* Users Table */}
      <div className="rounded-[22px] bg-white border border-red-100/90 p-5 sm:p-6 shadow-[0_8px_24px_-18px_rgba(220,38,38,0.14)]">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-separate border-spacing-y-1 min-w-[820px]">
            <thead>
              <tr className="bg-[#fef2f2] text-[10.5px] font-semibold uppercase tracking-wider text-zinc-500">
                <th className="py-2.5 pl-4 pr-3 rounded-l-xl">User</th>
                <th className="py-2.5 px-3">Email</th>
                <th className="py-2.5 px-3">Plan</th>
                <th className="py-2.5 px-3">Status</th>
                <th className="py-2.5 px-3">Registered</th>
                <th className="py-2.5 px-3">Projects</th>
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
                    <div className="flex items-center gap-2.5">
                      <span className="h-8 w-8 rounded-full bg-[#fef2f2] border border-red-100 text-[#991b1b] text-xs font-bold flex items-center justify-center shrink-0">
                        {user.initials}
                      </span>
                      <div>
                        <div className="font-semibold text-[#111827]">
                          {user.name}
                        </div>
                        <div className="text-[11px] text-zinc-400">
                          {user.company}
                        </div>
                      </div>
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
                  <td className="py-3.5 px-3 font-semibold text-[#111827] tabular-nums whitespace-nowrap">
                    {user.projectsCount}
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
                    colSpan={7}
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
        subtitle={`${selectedUser?.company || ''} · ${selectedUser?.email || ''}`}
        onClose={() => setSelectedUser(null)}
      >
        {selectedUser && (
          <div className="space-y-4 max-h-[65vh] overflow-y-auto pr-1">
            {/* Basic Profile & Subscription Info */}
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-xl bg-[#fffafa] border border-red-100/80 p-3">
                <p className="text-zinc-400">Account ID &amp; Status</p>
                <p className="font-semibold text-[#111827] mt-1">
                  {selectedUser.id} · {selectedUser.status}
                </p>
              </div>
              <div className="rounded-xl bg-[#fffafa] border border-red-100/80 p-3">
                <p className="text-zinc-400">Subscription Plan</p>
                <p className="font-semibold text-[#991b1b] mt-1">
                  {selectedUser.plan} ({selectedUser.subscription?.status || 'Active'})
                </p>
              </div>
              <div className="rounded-xl bg-[#fffafa] border border-red-100/80 p-3">
                <p className="text-zinc-400">Registration Date</p>
                <p className="font-semibold text-[#111827] mt-1">
                  {selectedUser.registeredAt}
                </p>
              </div>
              <div className="rounded-xl bg-[#fffafa] border border-red-100/80 p-3">
                <p className="text-zinc-400">Last Activity</p>
                <p className="font-semibold text-[#111827] mt-1">
                  {selectedUser.lastActive}
                </p>
              </div>
            </div>

            {/* Owned Projects */}
            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-[#111827]">
                Projects ({selectedUser.projects.length})
              </p>
              {selectedUser.projects.map((p) => (
                <div
                  key={p.id}
                  className="rounded-xl border border-red-100/70 bg-white px-3 py-2 flex items-center justify-between text-xs"
                >
                  <span className="font-medium text-[#111827]">
                    {p.name}{' '}
                    <span className="text-zinc-400">({p.domain})</span>
                  </span>
                  <Badge variant={p.status === 'Active' ? 'brand' : 'neutral'}>
                    {p.status}
                  </Badge>
                </div>
              ))}
              {selectedUser.projects.length === 0 && (
                <p className="text-xs text-zinc-400">No projects registered.</p>
              )}
            </div>

            {/* Owned Widgets */}
            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-[#111827]">
                Widgets ({selectedUser.widgets.length})
              </p>
              {selectedUser.widgets.map((w) => (
                <div
                  key={w.id}
                  className="rounded-xl border border-red-100/70 bg-white px-3 py-2 flex items-center justify-between text-xs"
                >
                  <span className="font-medium text-[#111827]">
                    {w.name}{' '}
                    <span className="text-zinc-400">({w.designName})</span>
                  </span>
                  <Badge variant="neutral">
                    {w.views.toLocaleString()} views
                  </Badge>
                </div>
              ))}
              {selectedUser.widgets.length === 0 && (
                <p className="text-xs text-zinc-400">No widgets published.</p>
              )}
            </div>

            {/* Account Activity */}
            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-[#111827]">
                Recent Account Activity
              </p>
              {PLATFORM_ACTIVITY_LOGS.filter(
                (a) => a.actorId === selectedUser.id,
              ).map((act) => (
                <div
                  key={act.id}
                  className="rounded-xl bg-[#fffafa] border border-red-100/70 px-3 py-2 text-xs"
                >
                  <p className="font-medium text-[#111827]">{act.title}</p>
                  <p className="text-[11px] text-zinc-400">{act.time}</p>
                </div>
              ))}
              {PLATFORM_ACTIVITY_LOGS.filter(
                (a) => a.actorId === selectedUser.id,
              ).length === 0 && (
                <p className="text-xs text-zinc-400">
                  Account active · {selectedUser.lastActive}
                </p>
              )}
            </div>
          </div>
        )}
      </AdminModal>
    </div>
  );
}
