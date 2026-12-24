import {
  AlertTriangle,
  Bell,
  Building2,
  Check,
  KeyRound,
  User,
  X,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { Badge, Button, Input } from '../../components/ui';
import { DashboardPageHeader } from '../../components/navigation/DashboardPageHeader';
import { getCustomerWorkspaceData } from '../../data/dashboardData';

export function SettingsPage() {
  const workspace = useMemo(() => getCustomerWorkspaceData(), []);
  const [activeTab, setActiveTab] = useState('profile');
  const [savedNotice, setSavedNotice] = useState(false);
  const [formError, setFormError] = useState('');
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [deleteFeedback, setDeleteFeedback] = useState(false);

  const [formState, setFormState] = useState({
    fullName: workspace.user.name,
    email: workspace.user.email,
    avatarBg: '#dc2626',
    jobTitle: workspace.user.role,
    workspaceName: workspace.user.company,
    workspaceDescription:
      'Customer social-proof hub collecting verified SaaS testimonials and live pricing-page embeds.',
    defaultWebsite: workspace.projects[0]?.domain || 'acmecloud.io',
    showBrandingBadge: true,
    emailNotifications: true,
    testimonialNotifications: true,
    widgetActivityNotifications: true,
    productUpdates: false,
    currentPassword: '',
    newPassword: '',
  });

  function handleSave(event) {
    event.preventDefault();
    setFormError('');
    setSavedNotice(false);

    if (!formState.fullName.trim()) {
      setFormError('Full name is required.');
      return;
    }
    if (!formState.email.includes('@') || !formState.email.includes('.')) {
      setFormError('Please enter a valid email address.');
      return;
    }
    if (formState.currentPassword || formState.newPassword) {
      if (!formState.currentPassword) {
        setFormError('Enter your current password to set a new password.');
        return;
      }
      if (formState.newPassword.length < 6) {
        setFormError('New password must be at least 6 characters.');
        return;
      }
    }

    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2400);
  }

  return (
    <div className="space-y-6 animate-fade-in-up">
      <DashboardPageHeader
        titlePrimary="Workspace"
        titleSecondary="Settings"
        subtitle="Manage your profile, workspace defaults, notification alerts, and account preferences."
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

      <form
        onSubmit={handleSave}
        className="rounded-[24px] bg-white border border-red-100/75 p-5 sm:p-7 shadow-[0_8px_28px_-14px_rgba(17,24,39,0.08)] max-w-3xl space-y-6"
      >
        {activeTab === 'profile' && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-red-50">
              <div className="flex items-center gap-4">
                <div
                  className="h-14 w-14 rounded-2xl text-white font-[family-name:var(--font-display)] text-lg font-bold flex items-center justify-center shadow-xs"
                  style={{ backgroundColor: formState.avatarBg }}
                >
                  {workspace.user.initials}
                </div>
                <div>
                  <h2 className="font-[family-name:var(--font-display)] text-base font-semibold text-[#111827]">
                    {formState.fullName}
                  </h2>
                  <p className="text-xs text-zinc-400">{formState.jobTitle}</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs text-zinc-400">Avatar tint:</span>
                {['#dc2626', '#991b1b', '#ef4444', '#111827'].map((hex) => (
                  <button
                    key={hex}
                    type="button"
                    aria-label={`Select avatar tint ${hex}`}
                    onClick={() =>
                      setFormState((s) => ({ ...s, avatarBg: hex }))
                    }
                    className={`h-6 w-6 rounded-full border-2 cursor-pointer ${
                      formState.avatarBg === hex
                        ? 'border-zinc-900 scale-110'
                        : 'border-white'
                    }`}
                    style={{ backgroundColor: hex }}
                  />
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Full Name"
                value={formState.fullName}
                onChange={(e) =>
                  setFormState((s) => ({ ...s, fullName: e.target.value }))
                }
              />
              <Input
                label="Email Address"
                type="email"
                value={formState.email}
                onChange={(e) =>
                  setFormState((s) => ({ ...s, email: e.target.value }))
                }
              />
            </div>

            <Input
              label="Role / Title"
              value={formState.jobTitle}
              onChange={(e) =>
                setFormState((s) => ({ ...s, jobTitle: e.target.value }))
              }
            />
          </div>
        )}

        {activeTab === 'workspace' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Workspace Name"
                value={formState.workspaceName}
                onChange={(e) =>
                  setFormState((s) => ({ ...s, workspaceName: e.target.value }))
                }
              />
              <Input
                label="Default Website Domain"
                value={formState.defaultWebsite}
                onChange={(e) =>
                  setFormState((s) => ({
                    ...s,
                    defaultWebsite: e.target.value,
                  }))
                }
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-ink-700 mb-1.5">
                Workspace Description
              </label>
              <textarea
                rows={3}
                value={formState.workspaceDescription}
                onChange={(e) =>
                  setFormState((s) => ({
                    ...s,
                    workspaceDescription: e.target.value,
                  }))
                }
                className="w-full p-3 rounded-lg border border-surface-200 bg-white text-sm focus:outline-none focus:border-brand-600"
              />
            </div>

            <div className="flex items-center justify-between gap-4 rounded-xl border border-red-100/80 bg-[#fffafa] p-4">
              <div>
                <p className="text-sm font-semibold text-[#111827]">
                  Include &ldquo;Powered by Testimonalfy&rdquo; badge
                </p>
                <p className="text-xs text-zinc-500 mt-0.5">
                  Optional branding attribution on Pro and Studio embeds
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={formState.showBrandingBadge}
                onClick={() =>
                  setFormState((s) => ({
                    ...s,
                    showBrandingBadge: !s.showBrandingBadge,
                  }))
                }
                className={`relative h-6 w-11 rounded-full transition-colors cursor-pointer shrink-0 ${
                  formState.showBrandingBadge ? 'bg-[#dc2626]' : 'bg-zinc-200'
                }`}
              >
                <span
                  className={`block h-4 w-4 rounded-full bg-white shadow-xs transition-transform ${
                    formState.showBrandingBadge
                      ? 'translate-x-6'
                      : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </div>
        )}

        {activeTab === 'notifications' && (
          <div className="space-y-3">
            {[
              {
                key: 'emailNotifications',
                title: 'Email notifications',
                subtitle: 'Receive important account and billing updates by email',
              },
              {
                key: 'testimonialNotifications',
                title: 'Testimonial notifications',
                subtitle: 'Alert when customers submit a new review via forms',
              },
              {
                key: 'widgetActivityNotifications',
                title: 'Widget activity notifications',
                subtitle: 'Milestone alerts for widget impressions and embeds',
              },
              {
                key: 'productUpdates',
                title: 'Product updates',
                subtitle: 'Hear when new widget templates are added to Testimonalfy',
              },
            ].map((item) => (
              <div
                key={item.key}
                className="flex items-center justify-between gap-4 rounded-xl border border-red-100/80 bg-[#fffafa] p-4"
              >
                <div>
                  <p className="text-sm font-semibold text-[#111827]">
                    {item.title}
                  </p>
                  <p className="text-xs text-zinc-500 mt-0.5">
                    {item.subtitle}
                  </p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={formState[item.key]}
                  onClick={() =>
                    setFormState((s) => ({ ...s, [item.key]: !s[item.key] }))
                  }
                  className={`relative h-6 w-11 rounded-full transition-colors cursor-pointer shrink-0 ${
                    formState[item.key] ? 'bg-[#dc2626]' : 'bg-zinc-200'
                  }`}
                >
                  <span
                    className={`block h-4 w-4 rounded-full bg-white shadow-xs transition-transform ${
                      formState[item.key] ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'account' && (
          <div className="space-y-6">
            <div className="rounded-xl bg-[#fffafa] border border-red-100/80 p-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-[#111827]">
                  Account ID: {workspace.user.id}
                </p>
                <p className="text-[11px] text-zinc-500 mt-0.5">
                  Member since {workspace.user.registeredAt} · Current plan:{' '}
                  {workspace.planMeta.name}
                </p>
              </div>
              <Badge variant="brand">{workspace.user.status}</Badge>
            </div>

            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-[#111827]">
                Password Change Interface
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Current Password"
                  type="password"
                  value={formState.currentPassword}
                  onChange={(e) =>
                    setFormState((s) => ({
                      ...s,
                      currentPassword: e.target.value,
                    }))
                  }
                  placeholder="••••••••"
                />
                <Input
                  label="New Password"
                  type="password"
                  value={formState.newPassword}
                  onChange={(e) =>
                    setFormState((s) => ({ ...s, newPassword: e.target.value }))
                  }
                  placeholder="••••••••"
                />
              </div>
              <p className="text-[11px] text-zinc-400">
                Frontend preview interface only — password updates require
                backend authentication integration.
              </p>
            </div>

            <div className="rounded-xl border border-red-200 bg-red-50/50 p-4 flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#991b1b]">
                  <AlertTriangle className="h-4 w-4 text-[#dc2626]" />
                  <span>Delete Account</span>
                </div>
                <p className="text-xs text-zinc-600">
                  Permanently remove workspace projects, widgets, and stored
                  testimonials once connected to backend storage.
                </p>
              </div>
              <Button
                type="button"
                variant="danger"
                size="sm"
                onClick={() => setDeleteDialogOpen(true)}
              >
                Request Deletion
              </Button>
            </div>
          </div>
        )}

        <div className="pt-4 border-t border-red-50 flex flex-wrap items-center justify-between gap-3">
          {formError ? (
            <span
              role="alert"
              className="text-xs font-semibold text-danger-600"
            >
              {formError}
            </span>
          ) : savedNotice ? (
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#dc2626]">
              <Check className="h-4 w-4" />
              Preferences updated in frontend preview
            </span>
          ) : (
            <span className="text-xs text-zinc-400">
              Visual preview settings — backend sync pending
            </span>
          )}
          <Button type="submit" size="sm" className="rounded-xl">
            Save Changes
          </Button>
        </div>
      </form>

      {/* Account Deletion Confirmation Dialog (Visual Only) */}
      {deleteDialogOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Confirm account deletion"
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setDeleteDialogOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-white border border-red-100 shadow-2xl p-6 space-y-4 animate-fade-in-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="inline-flex items-center gap-2 text-[#991b1b]">
                <AlertTriangle className="h-5 w-5 text-[#dc2626]" />
                <h3 className="font-[family-name:var(--font-display)] text-base font-bold">
                  Confirm Account Deletion
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setDeleteDialogOpen(false)}
                aria-label="Close modal"
                className="p-1.5 rounded-lg text-zinc-400 hover:bg-red-50 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="text-xs text-zinc-600 leading-relaxed">
              Deleting <strong>{formState.workspaceName}</strong> will detach all
              connected website embeds. No real account deletion runs in this
              frontend demonstration step.
            </p>

            {deleteFeedback && (
              <p className="rounded-lg bg-red-50 border border-red-100 px-3 py-2 text-xs font-medium text-[#991b1b]">
                Confirmation UI demonstrated — live deletion is deferred to
                backend integration.
              </p>
            )}

            <div className="flex justify-end gap-2 pt-1">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setDeleteDialogOpen(false);
                  setDeleteFeedback(false);
                }}
              >
                Cancel
              </Button>
              <Button
                variant="danger"
                size="sm"
                onClick={() => setDeleteFeedback(true)}
              >
                Confirm Preview
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
