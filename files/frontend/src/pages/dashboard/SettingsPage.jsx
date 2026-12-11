import { Bell, Building2, Check, User } from 'lucide-react';
import { useState } from 'react';
import { PLACEHOLDER_USER } from '../../components/navigation/navConfig';
import { Button } from '../../components/ui';

export function SettingsPage() {
  const [activeTab, setActiveTab] = useState('profile');
  const [savedNotice, setSavedNotice] = useState(false);
  const [profileForm, setProfileForm] = useState({
    name: PLACEHOLDER_USER.name,
    email: PLACEHOLDER_USER.email,
    workspaceName: 'Testimonalfy Studio',
    accentHex: '#dc2626',
    weeklyDigest: true,
    reviewAlerts: true,
  });

  function handleSave(event) {
    event.preventDefault();
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2200);
  }

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-[family-name:var(--font-display)] text-2xl sm:text-[26px] font-bold tracking-tight text-[#111827]">
            Settings
          </h1>
          <p className="text-xs sm:text-sm text-zinc-500 mt-0.5">
            Configure your personal profile, workspace defaults, and alerts.
          </p>
        </div>

        <div className="inline-flex items-center rounded-xl bg-white border border-red-100 p-1 gap-1">
          {[
            { id: 'profile', label: 'Profile', icon: User },
            { id: 'workspace', label: 'Workspace', icon: Building2 },
            { id: 'notifications', label: 'Notifications', icon: Bell },
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setActiveTab(id)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                activeTab === id
                  ? 'bg-[#dc2626] text-white shadow-xs'
                  : 'text-zinc-500 hover:text-[#dc2626]'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{label}</span>
            </button>
          ))}
        </div>
      </div>

      <form
        onSubmit={handleSave}
        className="rounded-2xl bg-white border border-red-100/80 p-5 sm:p-7 shadow-[0_8px_28px_-16px_rgba(220,38,38,0.14)] max-w-3xl space-y-6"
      >
        {activeTab === 'profile' && (
          <div className="space-y-5">
            <div className="flex items-center gap-4 pb-4 border-b border-red-50">
              <div className="h-14 w-14 rounded-2xl bg-gradient-to-b from-[#ef4444] to-[#dc2626] text-white font-[family-name:var(--font-display)] text-lg font-bold flex items-center justify-center shadow-xs">
                {PLACEHOLDER_USER.initials}
              </div>
              <div>
                <h2 className="font-[family-name:var(--font-display)] text-base font-semibold text-[#111827]">
                  {profileForm.name}
                </h2>
                <p className="text-xs text-zinc-400">{PLACEHOLDER_USER.role}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-zinc-600 mb-1.5">
                  Full Name
                </label>
                <input
                  type="text"
                  value={profileForm.name}
                  onChange={(e) =>
                    setProfileForm((s) => ({ ...s, name: e.target.value }))
                  }
                  className="w-full h-10 px-3.5 rounded-xl border border-red-100 bg-[#fffafa] text-sm text-[#111827] focus:outline-none focus:border-red-300"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-zinc-600 mb-1.5">
                  Work Email
                </label>
                <input
                  type="email"
                  value={profileForm.email}
                  onChange={(e) =>
                    setProfileForm((s) => ({ ...s, email: e.target.value }))
                  }
                  className="w-full h-10 px-3.5 rounded-xl border border-red-100 bg-[#fffafa] text-sm text-[#111827] focus:outline-none focus:border-red-300"
                />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'workspace' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-zinc-600 mb-1.5">
                Workspace Name
              </label>
              <input
                type="text"
                value={profileForm.workspaceName}
                onChange={(e) =>
                  setProfileForm((s) => ({
                    ...s,
                    workspaceName: e.target.value,
                  }))
                }
                className="w-full h-10 px-3.5 rounded-xl border border-red-100 bg-[#fffafa] text-sm text-[#111827] focus:outline-none focus:border-red-300"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-zinc-600 mb-1.5">
                Default Brand Accent
              </label>
              <div className="flex items-center gap-2.5 h-10 px-3 rounded-xl border border-red-100 bg-[#fffafa]">
                <span
                  className="h-5 w-5 rounded-md border border-red-200 shrink-0"
                  style={{ backgroundColor: profileForm.accentHex }}
                />
                <input
                  type="text"
                  value={profileForm.accentHex}
                  onChange={(e) =>
                    setProfileForm((s) => ({ ...s, accentHex: e.target.value }))
                  }
                  className="w-full bg-transparent text-sm font-mono text-[#111827] focus:outline-none"
                />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'notifications' && (
          <div className="space-y-4">
            {[
              {
                key: 'reviewAlerts',
                title: 'New customer testimonial alerts',
                subtitle: 'Notify immediately when a customer submits feedback',
              },
              {
                key: 'weeklyDigest',
                title: 'Weekly performance digest',
                subtitle:
                  'Receive a summary of widget views and published reviews',
              },
            ].map((toggle) => (
              <div
                key={toggle.key}
                className="flex items-center justify-between gap-4 rounded-xl border border-red-100/80 bg-[#fffafa] p-4"
              >
                <div>
                  <p className="text-sm font-semibold text-[#111827]">
                    {toggle.title}
                  </p>
                  <p className="text-xs text-zinc-500 mt-0.5">
                    {toggle.subtitle}
                  </p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={profileForm[toggle.key]}
                  onClick={() =>
                    setProfileForm((s) => ({
                      ...s,
                      [toggle.key]: !s[toggle.key],
                    }))
                  }
                  className={`relative h-6 w-11 rounded-full transition-colors cursor-pointer shrink-0 ${
                    profileForm[toggle.key] ? 'bg-[#dc2626]' : 'bg-zinc-200'
                  }`}
                >
                  <span
                    className={`block h-4 w-4 rounded-full bg-white shadow-xs transition-transform ${
                      profileForm[toggle.key]
                        ? 'translate-x-6'
                        : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>
        )}

        <div className="pt-4 border-t border-red-50 flex items-center justify-between gap-3">
          {savedNotice ? (
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#dc2626]">
              <Check className="h-4 w-4" />
              Preferences updated
            </span>
          ) : (
            <span className="text-xs text-zinc-400">
              Visual preview settings only
            </span>
          )}
          <Button type="submit" size="sm" className="rounded-xl">
            Save Changes
          </Button>
        </div>
      </form>
    </div>
  );
}
