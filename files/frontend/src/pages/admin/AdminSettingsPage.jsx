import { Bell, Globe, Info, Palette, ShieldCheck, Sliders } from 'lucide-react';
import { useState } from 'react';
import { Badge, BrandLogo, Input } from '../../components/ui';

const TABS = [
  { id: 'general', label: 'General', icon: Globe },
  { id: 'platform', label: 'Plans & Limits', icon: Sliders },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'appearance', label: 'Admin Appearance', icon: Palette },
];

export function AdminSettingsPage() {
  const [activeTab, setActiveTab] = useState('general');

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold tracking-tight text-[#111827]">
            Admin Settings
          </h1>
          <p className="mt-1 text-sm text-zinc-500">
            Platform configuration preview for branding, default tier limits,
            and alert policies.
          </p>
        </div>
        <Badge variant="neutral">Read-Only Preview</Badge>
      </div>

      {/* Tabs */}
      <div className="inline-flex flex-wrap items-center gap-1.5 rounded-2xl bg-white border border-red-100/90 p-1.5 shadow-[0_8px_24px_-18px_rgba(220,38,38,0.12)]">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                isActive
                  ? 'bg-[#dc2626] text-white shadow-sm'
                  : 'text-zinc-600 hover:bg-[#fef2f2] hover:text-[#991b1b]'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab Panels */}
      <div className="rounded-[22px] bg-white border border-red-100/90 p-6 sm:p-7 shadow-[0_8px_24px_-18px_rgba(220,38,38,0.14)] space-y-6">
        <div className="rounded-xl bg-[#fff7f7] border border-red-100 px-4 py-3 text-xs text-zinc-600 flex items-center gap-2">
          <Info className="h-4 w-4 text-[#dc2626] shrink-0" />
          Global admin configuration persistence endpoints are not yet added to
          the backend. Fields below reflect current frontend defaults.
        </div>

        {activeTab === 'general' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Platform Name"
                value="Testimonalfy"
                readOnly
                disabled
              />
              <Input
                label="Embed Script Path"
                value="/embed.js"
                readOnly
                disabled
              />
            </div>

            <Input
              label="Public Embed API"
              value="/api/public/widgets/:publicId"
              readOnly
              disabled
            />
          </div>
        )}

        {activeTab === 'platform' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Input
                label="Free Plan Project Limit"
                value="1"
                readOnly
                disabled
              />
              <Input
                label="Pro Plan Project Limit"
                value="5"
                readOnly
                disabled
              />
              <Input
                label="Studio Plan Project Limit"
                value="25"
                readOnly
                disabled
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Input
                label="Free Plan Widget Limit"
                value="1"
                readOnly
                disabled
              />
              <Input
                label="Pro Plan Widget Limit"
                value="10"
                readOnly
                disabled
              />
              <Input
                label="Studio Plan Widget Limit"
                value="50"
                readOnly
                disabled
              />
            </div>
          </div>
        )}

        {activeTab === 'notifications' && (
          <div className="space-y-3 text-xs text-zinc-600">
            {[
              {
                title: 'New customer registration alerts',
                subtitle:
                  'Admin email digests will connect once notification preferences API is implemented.',
              },
              {
                title: 'Subscription upgrade & billing alerts',
                subtitle:
                  'Webhook notification hooks will connect in Backend Step 12.',
              },
            ].map((item) => (
              <div
                key={item.title}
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
                <Badge variant="neutral">Pending API</Badge>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'appearance' && (
          <div className="space-y-5">
            <div className="rounded-xl bg-[#b91c1c] text-white p-5 flex flex-wrap items-center justify-between gap-4">
              <BrandLogo
                to="/admin"
                label="Testimonalfy"
                inverted
                showTagline
              />
              <span className="text-xs text-red-100">
                Crimson Admin Rail &amp; Brand Theme
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Primary Crimson Accent"
                value="#dc2626"
                readOnly
                disabled
              />
              <Input
                label="Sidebar Crimson Shade"
                value="#b91c1c"
                readOnly
                disabled
              />
            </div>
          </div>
        )}

        <div className="pt-4 border-t border-red-50 flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 text-xs text-zinc-400">
            <ShieldCheck className="h-4 w-4 text-[#dc2626]" />
            Admin settings mutation endpoint is not connected yet
          </span>
        </div>
      </div>
    </div>
  );
}
