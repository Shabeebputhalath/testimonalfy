import {
  Bell,
  Check,
  Globe,
  Palette,
  Settings,
  ShieldCheck,
} from 'lucide-react';
import { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { Badge, BrandLogo, Button, Input } from '../../components/ui';

export function AdminSettingsPage() {
  const outletContext = useOutletContext() || {};
  const [activeTab, setActiveTab] = useState('general');
  const [savedNotice, setSavedNotice] = useState(false);

  const [config, setConfig] = useState({
    platformName: 'Testimonalfy',
    platformDescription:
      'Collect customer feedback, customize social-proof widgets, and embed testimonials on any website.',
    websiteUrl: 'https://testimonalfy.app',
    supportEmail: 'support@testimonalfy.app',
    defaultPlan: 'Free',
    allowCustomDomains: true,
    requireBrandingOnFree: true,
    freeProjectLimit: 2,
    proProjectLimit: 10,
    studioProjectLimit: 50,
    newRegistrationAlerts: true,
    subscriptionAlerts: true,
    platformActivityNotifications: false,
    primaryBrandHex: '#dc2626',
    sidebarThemeHex: '#b91c1c',
    surfaceTone: outletContext.surfaceMode || 'white',
  });

  function handleSave(event) {
    event.preventDefault();
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2400);
  }

  return (
    <div className="space-y-5 animate-fade-in-up">
      {/* Tabs Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex flex-wrap items-center rounded-full bg-white border border-red-100 p-1 gap-1">
          {[
            { id: 'general', label: 'General', icon: Globe },
            { id: 'platform', label: 'Platform', icon: Settings },
            { id: 'notifications', label: 'Notifications', icon: Bell },
            { id: 'appearance', label: 'Appearance', icon: Palette },
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setActiveTab(id)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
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

        <Badge variant="brand">Frontend-Only Configuration UI</Badge>
      </div>

      <form
        onSubmit={handleSave}
        className="rounded-[22px] bg-white border border-red-100/90 p-5 sm:p-7 shadow-[0_8px_24px_-18px_rgba(220,38,38,0.14)] max-w-4xl space-y-6"
      >
        {activeTab === 'general' && (
          <div className="space-y-5">
            <div className="rounded-xl bg-[#fff7f7] border border-red-100 p-4 flex flex-wrap items-center justify-between gap-4">
              <BrandLogo
                to="/admin"
                label={config.platformName || 'Testimonalfy'}
                showTagline
              />
              <span className="text-xs text-zinc-500">
                Platform logo &amp; brand mark preview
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
                label="Website URL"
                value={config.websiteUrl}
                onChange={(e) =>
                  setConfig((c) => ({ ...c, websiteUrl: e.target.value }))
                }
              />
            </div>

            <Input
              label="Support Email"
              type="email"
              value={config.supportEmail}
              onChange={(e) =>
                setConfig((c) => ({ ...c, supportEmail: e.target.value }))
              }
            />

            <div>
              <label className="block text-sm font-medium text-ink-700 mb-1.5">
                Platform Description
              </label>
              <textarea
                rows={3}
                value={config.platformDescription}
                onChange={(e) =>
                  setConfig((c) => ({
                    ...c,
                    platformDescription: e.target.value,
                  }))
                }
                className="w-full p-3 rounded-lg border border-surface-200 bg-white text-sm focus:outline-none focus:border-brand-600"
              />
            </div>
          </div>
        )}

        {activeTab === 'platform' && (
          <div className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-ink-700 mb-1.5">
                Default Plan for New Registrations
              </label>
              <select
                value={config.defaultPlan}
                onChange={(e) =>
                  setConfig((c) => ({ ...c, defaultPlan: e.target.value }))
                }
                className="w-full sm:w-64 h-10 px-3 rounded-lg border border-surface-200 bg-white text-sm"
              >
                <option value="Free">Free Tier</option>
                <option value="Pro">Pro Trial (14 Days)</option>
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Input
                label="Free Plan Project Limit"
                type="number"
                value={config.freeProjectLimit}
                onChange={(e) =>
                  setConfig((c) => ({
                    ...c,
                    freeProjectLimit: Number(e.target.value),
                  }))
                }
              />
              <Input
                label="Pro Plan Project Limit"
                type="number"
                value={config.proProjectLimit}
                onChange={(e) =>
                  setConfig((c) => ({
                    ...c,
                    proProjectLimit: Number(e.target.value),
                  }))
                }
              />
              <Input
                label="Studio Plan Project Limit"
                type="number"
                value={config.studioProjectLimit}
                onChange={(e) =>
                  setConfig((c) => ({
                    ...c,
                    studioProjectLimit: Number(e.target.value),
                  }))
                }
              />
            </div>

            <div className="space-y-3">
              {[
                {
                  key: 'allowCustomDomains',
                  title: 'Allow custom domain binding on embeds',
                  subtitle:
                    'Enable customer projects to register website domains for script verification',
                },
                {
                  key: 'requireBrandingOnFree',
                  title: 'Display Testimonalfy attribution on Free tier',
                  subtitle:
                    'Keep subtle Powered by Testimonalfy link on Free plan widgets',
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
                    aria-checked={config[toggle.key]}
                    onClick={() =>
                      setConfig((c) => ({ ...c, [toggle.key]: !c[toggle.key] }))
                    }
                    className={`relative h-6 w-11 rounded-full transition-colors cursor-pointer shrink-0 ${
                      config[toggle.key] ? 'bg-[#dc2626]' : 'bg-zinc-200'
                    }`}
                  >
                    <span
                      className={`block h-4 w-4 rounded-full bg-white shadow-xs transition-transform ${
                        config[toggle.key] ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'notifications' && (
          <div className="space-y-3">
            {[
              {
                key: 'newRegistrationAlerts',
                title: 'New registration alerts',
                subtitle:
                  'Send summary notifications when new customer workspaces sign up',
              },
              {
                key: 'subscriptionAlerts',
                title: 'Subscription alerts',
                subtitle:
                  'Alert when accounts upgrade or cancel Pro and Studio plans',
              },
              {
                key: 'platformActivityNotifications',
                title: 'Platform activity notifications',
                subtitle:
                  'Daily digest covering widget milestones and high-traffic domains',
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
        )}

        {activeTab === 'appearance' && (
          <div className="space-y-5">
            <div className="rounded-xl bg-[#b91c1c] text-white p-5 flex flex-wrap items-center justify-between gap-4">
              <BrandLogo
                to="/admin"
                label={config.platformName || 'Testimonalfy'}
                inverted
                showTagline
              />
              <span className="text-xs text-red-100">
                Crimson Admin Rail &amp; Dark Theme Preview
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-zinc-600 mb-1.5">
                  Primary Crimson Accent
                </label>
                <div className="flex items-center gap-3 h-10 px-3 rounded-xl border border-red-100 bg-[#fffafa]">
                  <input
                    type="color"
                    value={config.primaryBrandHex}
                    onChange={(e) =>
                      setConfig((c) => ({
                        ...c,
                        primaryBrandHex: e.target.value,
                      }))
                    }
                    className="h-6 w-8 rounded cursor-pointer"
                  />
                  <span className="text-xs font-mono text-[#111827]">
                    {config.primaryBrandHex}
                  </span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-600 mb-1.5">
                  Sidebar Crimson Shade
                </label>
                <div className="flex items-center gap-3 h-10 px-3 rounded-xl border border-red-100 bg-[#fffafa]">
                  <input
                    type="color"
                    value={config.sidebarThemeHex}
                    onChange={(e) =>
                      setConfig((c) => ({
                        ...c,
                        sidebarThemeHex: e.target.value,
                      }))
                    }
                    className="h-6 w-8 rounded cursor-pointer"
                  />
                  <span className="text-xs font-mono text-[#111827]">
                    {config.sidebarThemeHex}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="pt-4 border-t border-red-50 flex flex-wrap items-center justify-between gap-3">
          {savedNotice ? (
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#dc2626]">
              <Check className="h-4 w-4" />
              Settings saved to frontend preview (no backend API connected)
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-xs text-zinc-400">
              <ShieldCheck className="h-4 w-4 text-[#dc2626]" />
              Frontend configuration preview — backend endpoints will persist
              settings later
            </span>
          )}
          <Button type="submit" size="sm" className="rounded-xl">
            Save Configuration
          </Button>
        </div>
      </form>
    </div>
  );
}
