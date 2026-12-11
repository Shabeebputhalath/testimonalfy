import { Bell, Check, Globe, Palette, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { Badge, BrandLogo, Button, Input } from '../../components/ui';

export function AdminSettingsPage() {
  const [savedNotice, setSavedNotice] = useState(false);
  const [config, setConfig] = useState({
    platformName: 'Testimonalfy',
    tagline: 'Collect · Showcase · Grow',
    supportEmail: 'support@testimonalfy.app',
    primaryDomain: 'app.testimonalfy.app',
    defaultCurrency: 'INR (₹)',
    brandAccent: '#dc2626',
    signupAlerts: true,
    upgradeAlerts: true,
    domainAlerts: false,
    allowNewRegistrations: true,
  });

  function handleSave(event) {
    event.preventDefault();
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2200);
  }

  return (
    <div className="space-y-5 animate-fade-in-up">
      <form onSubmit={handleSave} className="space-y-5 max-w-4xl">
        {/* Platform Name & Logo Settings */}
        <section className="rounded-[22px] bg-white border border-red-100/90 p-5 sm:p-6 shadow-[0_8px_24px_-18px_rgba(220,38,38,0.14)] space-y-5">
          <div className="flex items-center justify-between gap-3 pb-3 border-b border-red-50">
            <div className="flex items-center gap-2.5">
              <span className="h-9 w-9 rounded-full bg-[#fef2f2] border border-red-100 text-[#dc2626] flex items-center justify-center">
                <Palette className="h-4 w-4" />
              </span>
              <div>
                <h2 className="font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                  Platform identity &amp; logo
                </h2>
                <p className="text-xs text-zinc-400">
                  Manage platform display name, brand mark preview, and accent
                </p>
              </div>
            </div>
            <Badge variant="brand">Frontend UI Preview</Badge>
          </div>

          <div className="rounded-xl bg-[#fff7f7] border border-red-100 p-4 flex flex-wrap items-center justify-between gap-4">
            <BrandLogo to="/admin" label={config.platformName || 'Testimonalfy'} showTagline />
            <span className="text-xs text-zinc-500">
              Live header & widget brand mark preview
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Platform Name"
              value={config.platformName}
              onChange={(e) =>
                setConfig((c) => ({ ...c, platformName: e.target.value }))
              }
            />
            <Input
              label="Brand Tagline"
              value={config.tagline}
              onChange={(e) =>
                setConfig((c) => ({ ...c, tagline: e.target.value }))
              }
            />
          </div>
        </section>

        {/* General Platform Information */}
        <section className="rounded-[22px] bg-white border border-red-100/90 p-5 sm:p-6 shadow-[0_8px_24px_-18px_rgba(220,38,38,0.14)] space-y-5">
          <div className="flex items-center gap-2.5 pb-3 border-b border-red-50">
            <span className="h-9 w-9 rounded-full bg-[#fef2f2] border border-red-100 text-[#dc2626] flex items-center justify-center">
              <Globe className="h-4 w-4" />
            </span>
            <div>
              <h2 className="font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                General platform information
              </h2>
              <p className="text-xs text-zinc-400">
                Public support contact, default domain, and pricing display
                settings
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Input
              label="Support Email"
              type="email"
              value={config.supportEmail}
              onChange={(e) =>
                setConfig((c) => ({ ...c, supportEmail: e.target.value }))
              }
            />
            <Input
              label="Platform Domain"
              value={config.primaryDomain}
              onChange={(e) =>
                setConfig((c) => ({ ...c, primaryDomain: e.target.value }))
              }
            />
            <Input
              label="Default Billing Currency"
              value={config.defaultCurrency}
              onChange={(e) =>
                setConfig((c) => ({ ...c, defaultCurrency: e.target.value }))
              }
            />
          </div>
        </section>

        {/* Notification & Basic Access Preferences */}
        <section className="rounded-[22px] bg-white border border-red-100/90 p-5 sm:p-6 shadow-[0_8px_24px_-18px_rgba(220,38,38,0.14)] space-y-5">
          <div className="flex items-center gap-2.5 pb-3 border-b border-red-50">
            <span className="h-9 w-9 rounded-full bg-[#fef2f2] border border-red-100 text-[#dc2626] flex items-center justify-center">
              <Bell className="h-4 w-4" />
            </span>
            <div>
              <h2 className="font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                Notifications &amp; configuration
              </h2>
              <p className="text-xs text-zinc-400">
                Owner notification channels and workspace registration defaults
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {[
              {
                key: 'signupAlerts',
                title: 'New customer registration alerts',
                subtitle: 'Notify platform owner when a new workspace joins',
              },
              {
                key: 'upgradeAlerts',
                title: 'Subscription upgrade alerts',
                subtitle: 'Notify when an account selects Pro or Studio tier',
              },
              {
                key: 'allowNewRegistrations',
                title: 'Open self-serve registration',
                subtitle: 'Allow new customers to register via /register',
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
                  aria-checked={config[item.key]}
                  onClick={() =>
                    setConfig((c) => ({ ...c, [item.key]: !c[item.key] }))
                  }
                  className={`relative h-6 w-11 rounded-full transition-colors cursor-pointer shrink-0 ${
                    config[item.key] ? 'bg-[#dc2626]' : 'bg-zinc-200'
                  }`}
                >
                  <span
                    className={`block h-4 w-4 rounded-full bg-white shadow-xs transition-transform ${
                      config[item.key] ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>

          <div className="pt-3 border-t border-red-50 flex flex-wrap items-center justify-between gap-3">
            {savedNotice ? (
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#dc2626]">
                <Check className="h-4 w-4" />
                Configuration preview updated
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-xs text-zinc-400">
                <ShieldCheck className="h-4 w-4 text-[#dc2626]" />
                Changes apply to frontend UI preview only (backend config
                queued)
              </span>
            )}
            <Button type="submit" size="sm" className="rounded-xl">
              Save Configuration
            </Button>
          </div>
        </section>
      </form>
    </div>
  );
}
