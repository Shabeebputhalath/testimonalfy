import { Bell, Building2, Info, KeyRound, User } from 'lucide-react';
import { useEffect, useState } from 'react';
import { DashboardPageHeader } from '../../components/navigation/DashboardPageHeader';
import { Badge, Button, Input } from '../../components/ui';
import { useAuth } from '../../hooks/useAuth';
import { customerService } from '../../services/customerService';
import { makeInitials } from '../../utils/workspaceHelpers';

export function SettingsPage() {
  const { user, logout } = useAuth();
  const [profile, setProfile] = useState(user);
  const [activeTab, setActiveTab] = useState('profile');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    async function loadProfile() {
      try {
        const res = await customerService.getProfile();
        if (active && res?.user) {
          setProfile(res.user);
        }
      } catch {
        if (active) setProfile(user);
      } finally {
        if (active) setLoading(false);
      }
    }
    loadProfile();
    return () => {
      active = false;
    };
  }, [user]);

  const activeUser = profile || user || {};
  const planDisplay = activeUser.plan
    ? `${activeUser.plan.charAt(0).toUpperCase()}${activeUser.plan.slice(1)}`
    : 'Free';

  return (
    <div className="space-y-6 animate-fade-in-up">
      <DashboardPageHeader
        titlePrimary="Workspace"
        titleSecondary="Settings"
        subtitle="View your authenticated Testimonalfy profile and account status."
        actions={
          <div className="inline-flex flex-wrap items-center rounded-full bg-white border border-red-100/80 p-1 gap-1 shadow-2xs">
            {[
              { id: 'profile', label: 'Profile', icon: User },
              { id: 'workspace', label: 'Workspace', icon: Building2 },
              { id: 'notifications', label: 'Notifications', icon: Bell },
              { id: 'account', label: 'Account', icon: KeyRound },
            ].map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => setActiveTab(id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  activeTab === id
                    ? 'bg-gradient-to-r from-[#dc2626] to-[#ef4444] text-white shadow-xs'
                    : 'text-zinc-500 hover:text-[#dc2626]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{label}</span>
              </button>
            ))}
          </div>
        }
      />

      <div className="rounded-[24px] bg-white border border-red-100/75 p-5 sm:p-7 shadow-[0_8px_28px_-14px_rgba(17,24,39,0.08)] max-w-3xl space-y-6">
        {loading ? (
          <p className="text-xs text-zinc-400">Loading profile...</p>
        ) : (
          <>
            {activeTab === 'profile' && (
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-red-50">
                  <div className="flex items-center gap-4">
                    <div className="h-14 w-14 rounded-2xl bg-[#dc2626] text-white font-[family-name:var(--font-display)] text-lg font-bold flex items-center justify-center shadow-xs">
                      {makeInitials(activeUser.name)}
                    </div>
                    <div>
                      <h2 className="font-[family-name:var(--font-display)] text-base font-semibold text-[#111827]">
                        {activeUser.name || 'Customer'}
                      </h2>
                      <p className="text-xs text-zinc-400">
                        {activeUser.email || ''}
                      </p>
                    </div>
                  </div>
                  <Badge variant="brand">{planDisplay} Plan</Badge>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input
                    label="Full Name"
                    readOnly
                    value={activeUser.name || ''}
                  />
                  <Input
                    label="Email Address"
                    readOnly
                    value={activeUser.email || ''}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input
                    label="Account Role"
                    readOnly
                    value={activeUser.role || 'user'}
                  />
                  <Input
                    label="User ID"
                    readOnly
                    value={activeUser.id || ''}
                  />
                </div>

                <div className="rounded-xl bg-[#fffafa] border border-red-100 p-3.5 flex items-start gap-2.5 text-xs text-zinc-500">
                  <Info className="h-4 w-4 text-[#dc2626] shrink-0 mt-0.5" />
                  <p>
                    Profile updates and password changes are not yet exposed by
                    the backend API. Your authenticated profile details above
                    are fetched live from <code>/api/customer/profile</code>.
                  </p>
                </div>
              </div>
            )}

            {(activeTab === 'workspace' || activeTab === 'notifications') && (
              <div className="rounded-xl bg-[#fffafa] border border-red-100 p-5 space-y-2 text-xs text-zinc-600">
                <p className="font-semibold text-[#111827]">
                  {activeTab === 'workspace'
                    ? 'Workspace Settings Not Connected Yet'
                    : 'Notification Preferences Not Connected Yet'}
                </p>
                <p>
                  No backend endpoint is connected for saving{' '}
                  {activeTab === 'workspace'
                    ? 'workspace branding defaults'
                    : 'email notification toggles'}{' '}
                  yet. Use <strong>Projects</strong> and{' '}
                  <strong>Widget Studio</strong> to configure your active sites
                  and widgets.
                </p>
              </div>
            )}

            {activeTab === 'account' && (
              <div className="space-y-4">
                <div className="rounded-xl bg-[#fffafa] border border-red-100 p-4 space-y-1.5 text-xs">
                  <p className="font-semibold text-[#111827]">
                    Active Session Management
                  </p>
                  <p className="text-zinc-500">
                    Your JWT Bearer session is currently active for{' '}
                    <strong>{activeUser.email}</strong>. Password reset and
                    account deletion endpoints are not yet enabled.
                  </p>
                </div>
                <Button variant="secondary" size="sm" onClick={logout}>
                  Sign Out of This Device
                </Button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
