import {
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  Eye,
  RefreshCw,
  Search,
  ShieldCheck,
  UserCheck,
  UserMinus,
  Users,
} from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { AdminModal } from '../../components/admin/AdminModal';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { adminService } from '../../services/adminService';
import { formatShortDate, makeInitials } from '../../utils/workspaceHelpers';

function formatPlanLabel(plan) {
  if (!plan) return 'Free';
  return plan.charAt(0).toUpperCase() + plan.slice(1);
}

export function AdminUsersPage() {
  const { globalSearch } = useOutletContext() || { globalSearch: '' };

  const [localSearch, setLocalSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('All');
  const [planFilter, setPlanFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [page, setPage] = useState(1);

  const [stats, setStats] = useState({
    totalUsers: 0,
    activeUsers: 0,
    inactiveUsers: 0,
    customerUsers: 0,
    usersByPlan: { free: 0, pro: 0, studio: 0 },
  });
  const [users, setUsers] = useState([]);
  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    limit: 10,
    totalPages: 1,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [selectedUser, setSelectedUser] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [detailError, setDetailError] = useState('');

  const effectiveSearch = (localSearch || globalSearch || '').trim();

  const loadSummary = useCallback(async () => {
    try {
      const response = await adminService.getDashboard();
      if (response.stats) {
        setStats(response.stats);
      }
    } catch {
      // Directory fetch handles error messaging
    }
  }, []);

  const loadUsers = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const query = {
        page,
        limit: 10,
      };
      if (effectiveSearch) query.search = effectiveSearch;
      if (roleFilter !== 'All') query.role = roleFilter;
      if (planFilter !== 'All') query.plan = planFilter;
      if (statusFilter !== 'All') {
        query.isActive = statusFilter === 'Active' ? 'true' : 'false';
      }

      const response = await adminService.listUsers(query);
      setUsers(Array.isArray(response.users) ? response.users : []);
      if (response.pagination) {
        setPagination(response.pagination);
      }
    } catch (err) {
      setError(err.message || 'Unable to load platform users.');
    } finally {
      setLoading(false);
    }
  }, [page, effectiveSearch, roleFilter, planFilter, statusFilter]);

  useEffect(() => {
    loadSummary();
  }, [loadSummary]);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  const handleSearchChange = (value) => {
    setLocalSearch(value);
    setPage(1);
  };

  const handleViewUser = async (userRow) => {
    setSelectedUser(userRow);
    setDetailLoading(true);
    setDetailError('');
    try {
      const response = await adminService.getUserById(userRow.id);
      if (response.user) {
        setSelectedUser(response.user);
      }
    } catch (err) {
      setDetailError(err.message || 'Failed to load full user record.');
    } finally {
      setDetailLoading(false);
    }
  };

  const paidSubscribers =
    (stats.usersByPlan?.pro || 0) + (stats.usersByPlan?.studio || 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold tracking-tight text-[#111827]">
            User Management
          </h1>
          <p className="mt-1 text-sm text-zinc-500">
            Search, paginate, and inspect registered customer and admin accounts
            in MongoDB Atlas.
          </p>
        </div>

        <Button
          type="button"
          variant="secondary"
          size="sm"
          onClick={() => {
            loadSummary();
            loadUsers();
          }}
          disabled={loading}
          className="rounded-full border-red-100 self-start sm:self-auto"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
          Refresh Directory
        </Button>
      </div>

      {/* Summary Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3.5">
        {[
          { label: 'Total Users', value: stats.totalUsers, icon: Users },
          {
            label: 'Customers',
            value: stats.customerUsers,
            icon: ShieldCheck,
          },
          {
            label: 'Paid Plans',
            value: paidSubscribers,
            icon: ShieldCheck,
          },
          {
            label: 'Active Accounts',
            value: stats.activeUsers,
            icon: UserCheck,
          },
          {
            label: 'Inactive Accounts',
            value: stats.inactiveUsers,
            icon: UserMinus,
          },
        ].map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="rounded-2xl bg-white border border-red-100/90 p-4 shadow-[0_8px_20px_-16px_rgba(220,38,38,0.14)]"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-zinc-500">
                  {card.label}
                </span>
                <span className="h-7 w-7 rounded-full bg-[#fef2f2] text-[#dc2626] flex items-center justify-center">
                  <Icon className="h-3.5 w-3.5" />
                </span>
              </div>
              <p className="mt-2 font-[family-name:var(--font-display)] text-2xl font-extrabold text-[#111827] tabular-nums">
                {card.value}
              </p>
            </div>
          );
        })}
      </div>

      {/* Filters Toolbar */}
      <div className="rounded-[22px] bg-white border border-red-100/90 p-4 sm:p-5 shadow-[0_8px_24px_-18px_rgba(220,38,38,0.12)] flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400"
          />
          <input
            type="search"
            value={localSearch}
            onChange={(e) => handleSearchChange(e.target.value)}
            placeholder="Search by customer name or email..."
            aria-label="Search users by name or email"
            className="w-full h-10 pl-10 pr-4 rounded-full bg-[#fff7f7] border border-red-100 text-xs sm:text-sm text-[#111827] placeholder:text-zinc-400 focus:outline-none focus:border-red-300"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <select
            value={roleFilter}
            onChange={(e) => {
              setRoleFilter(e.target.value);
              setPage(1);
            }}
            aria-label="Filter by role"
            className="h-9 px-3.5 rounded-full border border-red-100 bg-white text-xs font-semibold text-[#111827] cursor-pointer focus:outline-none focus:border-red-300"
          >
            <option value="All">All Roles</option>
            <option value="user">Customer (user)</option>
            <option value="admin">Admin</option>
          </select>

          <select
            value={planFilter}
            onChange={(e) => {
              setPlanFilter(e.target.value);
              setPage(1);
            }}
            aria-label="Filter by subscription plan"
            className="h-9 px-3.5 rounded-full border border-red-100 bg-white text-xs font-semibold text-[#111827] cursor-pointer focus:outline-none focus:border-red-300"
          >
            <option value="All">All Plans</option>
            <option value="free">Free</option>
            <option value="pro">Pro</option>
            <option value="studio">Studio</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setPage(1);
            }}
            aria-label="Filter by account status"
            className="h-9 px-3.5 rounded-full border border-red-100 bg-white text-xs font-semibold text-[#111827] cursor-pointer focus:outline-none focus:border-red-300"
          >
            <option value="All">All Statuses</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 flex items-center justify-between gap-3"
        >
          <span className="inline-flex items-center gap-2">
            <AlertCircle className="h-4 w-4 shrink-0" />
            {error}
          </span>
          <Button variant="secondary" size="sm" onClick={loadUsers}>
            Retry
          </Button>
        </div>
      )}

      {/* Users Table */}
      <div className="rounded-[22px] bg-white border border-red-100/90 p-5 sm:p-6 shadow-[0_8px_24px_-18px_rgba(220,38,38,0.14)] space-y-4">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-separate border-spacing-y-1 min-w-[760px]">
            <thead>
              <tr className="bg-[#fef2f2] text-[10.5px] font-semibold uppercase tracking-wider text-zinc-500">
                <th className="py-2.5 pl-4 pr-3 rounded-l-xl">User</th>
                <th className="py-2.5 px-3">Email</th>
                <th className="py-2.5 px-3">Role</th>
                <th className="py-2.5 px-3">Plan</th>
                <th className="py-2.5 px-3">Status</th>
                <th className="py-2.5 px-3">Registration Date</th>
                <th className="py-2.5 pl-3 pr-4 rounded-r-xl text-right">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="text-[13px]">
              {loading ? (
                <tr>
                  <td
                    colSpan={7}
                    className="py-10 text-center text-sm text-zinc-400"
                  >
                    Loading platform directory...
                  </td>
                </tr>
              ) : users.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="py-10 text-center text-sm text-zinc-400"
                  >
                    No registered users match the active search or filters.
                  </td>
                </tr>
              ) : (
                users.map((user) => (
                  <tr
                    key={user.id}
                    className="hover:bg-[#fffafa] transition-colors"
                  >
                    <td className="py-3.5 pl-4 pr-3 whitespace-nowrap">
                      <div className="flex items-center gap-2.5">
                        <span className="h-8 w-8 rounded-full bg-[#fef2f2] border border-red-100 text-[#dc2626] text-[11px] font-bold flex items-center justify-center shrink-0">
                          {makeInitials(user.name)}
                        </span>
                        <span className="font-semibold text-[#111827]">
                          {user.name}
                        </span>
                      </div>
                    </td>
                    <td className="py-3.5 px-3 text-zinc-600 whitespace-nowrap">
                      {user.email}
                    </td>
                    <td className="py-3.5 px-3 text-zinc-600 capitalize whitespace-nowrap">
                      {user.role}
                    </td>
                    <td className="py-3.5 px-3 whitespace-nowrap">
                      <Badge
                        variant={user.plan === 'free' ? 'neutral' : 'brand'}
                      >
                        {formatPlanLabel(user.plan)}
                      </Badge>
                    </td>
                    <td className="py-3.5 px-3 whitespace-nowrap">
                      <Badge variant={user.isActive ? 'success' : 'neutral'}>
                        {user.isActive ? 'Active' : 'Inactive'}
                      </Badge>
                    </td>
                    <td className="py-3.5 px-3 text-zinc-500 tabular-nums whitespace-nowrap">
                      {formatShortDate(user.createdAt)}
                    </td>
                    <td className="py-3.5 pl-3 pr-4 text-right whitespace-nowrap">
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => handleViewUser(user)}
                        className="rounded-full border-red-100 text-[#991b1b] hover:bg-[#dc2626] hover:text-white hover:border-[#dc2626]"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        View Details
                      </Button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-red-50 text-xs text-zinc-500">
          <span>
            Showing page {pagination.page} of{' '}
            {Math.max(1, pagination.totalPages)} ({pagination.total} total)
          </span>

          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="secondary"
              size="sm"
              disabled={page <= 1 || loading}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="rounded-full border-red-100"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              Prev
            </Button>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              disabled={page >= (pagination.totalPages || 1) || loading}
              onClick={() => setPage((p) => p + 1)}
              className="rounded-full border-red-100"
            >
              Next
              <ChevronRight className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>
      </div>

      {/* User Details Modal */}
      <AdminModal
        open={Boolean(selectedUser)}
        title={selectedUser?.name || ''}
        subtitle={selectedUser?.email || ''}
        onClose={() => {
          setSelectedUser(null);
          setDetailError('');
        }}
      >
        {selectedUser && (
          <div className="space-y-4">
            {detailLoading && (
              <p className="text-xs text-zinc-400">
                Fetching latest details from MongoDB...
              </p>
            )}

            {detailError && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
                {detailError}
              </div>
            )}

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-xl bg-[#fffafa] border border-red-100/80 p-3">
                <p className="text-zinc-400">Account ID</p>
                <p className="font-mono font-semibold text-[#111827] mt-0.5 truncate">
                  {selectedUser.id}
                </p>
              </div>
              <div className="rounded-xl bg-[#fffafa] border border-red-100/80 p-3">
                <p className="text-zinc-400">Role</p>
                <p className="font-semibold text-[#111827] capitalize mt-0.5">
                  {selectedUser.role}
                </p>
              </div>
              <div className="rounded-xl bg-[#fffafa] border border-red-100/80 p-3">
                <p className="text-zinc-400">Subscription Plan</p>
                <p className="font-semibold text-[#991b1b] capitalize mt-0.5">
                  {selectedUser.plan}
                </p>
              </div>
              <div className="rounded-xl bg-[#fffafa] border border-red-100/80 p-3">
                <p className="text-zinc-400">Account Status</p>
                <p className="font-semibold text-[#111827] mt-0.5">
                  {selectedUser.isActive ? 'Active' : 'Inactive'}
                </p>
              </div>
              <div className="rounded-xl bg-[#fffafa] border border-red-100/80 p-3">
                <p className="text-zinc-400">Registered On</p>
                <p className="font-semibold text-[#111827] mt-0.5">
                  {formatShortDate(selectedUser.createdAt)}
                </p>
              </div>
              <div className="rounded-xl bg-[#fffafa] border border-red-100/80 p-3">
                <p className="text-zinc-400">Last Updated</p>
                <p className="font-semibold text-[#111827] mt-0.5">
                  {formatShortDate(selectedUser.updatedAt)}
                </p>
              </div>
            </div>

            <div className="rounded-xl bg-[#fff7f7] border border-red-100 px-3.5 py-2.5 text-xs text-zinc-500">
              Read-only admin directory view. Role, suspension, and password
              mutations are not exposed in this step.
            </div>
          </div>
        )}
      </AdminModal>
    </div>
  );
}
