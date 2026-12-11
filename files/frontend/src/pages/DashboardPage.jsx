import {
  Blocks,
  ChevronDown,
  Eye,
  MessageSquareQuote,
  Plus,
  Star,
  TrendingUp,
  X,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { Button } from '../components/ui';
import {
  DESIGN_DISTRIBUTION,
  GROWTH_SERIES,
  INITIAL_TESTIMONIALS_LIST,
  OVERVIEW_KPIS,
} from '../data/dashboardData';

const KPI_ICONS = {
  testimonials: MessageSquareQuote,
  widgets: Blocks,
  views: Eye,
  rating: Star,
};

function TestimonialGrowthChart() {
  const [period, setPeriod] = useState('Monthly');
  const points = GROWTH_SERIES[period];
  const [activeIndex, setActiveIndex] = useState(5);

  const safeIndex = Math.min(activeIndex, points.length - 1);
  const width = 620;
  const height = 210;
  const padLeft = 42;
  const padRight = 18;
  const padTop = 26;
  const padBottom = 30;
  const maxVal = 5200;
  const minVal = 1000;

  const coords = points.map((pt, idx) => {
    const x =
      padLeft +
      (idx / Math.max(points.length - 1, 1)) * (width - padLeft - padRight);
    const ratio = (pt.value - minVal) / (maxVal - minVal);
    const y =
      height - padBottom - ratio * (height - padTop - padBottom);
    return { ...pt, x, y };
  });

  const linePath = coords
    .map((c, idx) => `${idx === 0 ? 'M' : 'L'} ${c.x} ${c.y}`)
    .join(' ');
  const areaPath = `${linePath} L ${coords[coords.length - 1].x} ${height - padBottom} L ${coords[0].x} ${height - padBottom} Z`;
  const activePoint = coords[safeIndex];
  const tooltipXPercent = (activePoint.x / width) * 100;
  const tooltipYPercent = (activePoint.y / height) * 100;

  return (
    <div className="rounded-2xl bg-white border border-red-100/80 p-5 sm:p-6 shadow-[0_8px_28px_-16px_rgba(220,38,38,0.14)] flex flex-col justify-between animate-hero-card">
      <div className="flex items-center justify-between gap-3 mb-4">
        <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[#111827]">
          Testimonial Growth
        </h2>
        <button
          type="button"
          onClick={() => {
            setPeriod((prev) => (prev === 'Monthly' ? 'Quarterly' : 'Monthly'));
            setActiveIndex(1);
          }}
          className="inline-flex items-center gap-1.5 rounded-lg border border-red-100 bg-[#fffafa] px-3 py-1.5 text-xs font-medium text-zinc-600 hover:border-red-200 hover:text-[#dc2626] transition-colors cursor-pointer"
        >
          <span>{period}</span>
          <ChevronDown className="h-3.5 w-3.5" />
        </button>
      </div>

      <div className="relative w-full">
        {/* Interactive Floating Crimson Tooltip Matching Reference */}
        <div
          className="pointer-events-none absolute -translate-x-1/2 -translate-y-full -mt-3 z-10 rounded-xl bg-[#991b1b] text-white px-3 py-1.5 shadow-[0_12px_24px_-6px_rgba(127,29,29,0.45)] transition-all duration-300"
          style={{
            left: `${Math.min(Math.max(tooltipXPercent, 14), 86)}%`,
            top: `${Math.max(tooltipYPercent, 24)}%`,
          }}
        >
          <div className="text-[9px] text-red-200 uppercase tracking-wider">
            {activePoint.label} 2026
          </div>
          <div className="text-xs font-bold tabular-nums">
            {activePoint.value.toLocaleString()} views
          </div>
        </div>

        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-52 sm:h-56 overflow-visible"
          role="img"
          aria-label="Testimonial views growth chart"
        >
          <defs>
            <linearGradient id="crimsonAreaFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#dc2626" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#dc2626" stopOpacity="0.01" />
            </linearGradient>
          </defs>

          {[1000, 2000, 3000, 4000, 5000].map((tick) => {
            const ratio = (tick - minVal) / (maxVal - minVal);
            const y =
              height - padBottom - ratio * (height - padTop - padBottom);
            return (
              <g key={tick}>
                <line
                  x1={padLeft}
                  y1={y}
                  x2={width - padRight}
                  y2={y}
                  stroke="#fee2e2"
                  strokeWidth="1"
                />
                <text
                  x={padLeft - 10}
                  y={y + 3}
                  textAnchor="end"
                  className="fill-zinc-400 text-[10px]"
                >
                  {tick / 1000}k
                </text>
              </g>
            );
          })}

          <path d={areaPath} fill="url(#crimsonAreaFill)" />
          <path
            d={linePath}
            fill="none"
            stroke="#991b1b"
            strokeWidth="2.2"
            strokeLinejoin="round"
            strokeLinecap="round"
          />

          {coords.map((c, idx) => {
            const isSelected = idx === safeIndex;
            return (
              <g key={c.label}>
                <circle
                  cx={c.x}
                  cy={c.y}
                  r={isSelected ? 5 : 3}
                  fill={isSelected ? '#991b1b' : '#ffffff'}
                  stroke="#991b1b"
                  strokeWidth="2"
                  className="transition-all duration-200"
                />
                <circle
                  cx={c.x}
                  cy={c.y}
                  r={16}
                  fill="transparent"
                  className="cursor-pointer"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                />
                <text
                  x={c.x}
                  y={height - 8}
                  textAnchor="middle"
                  className={`text-[10px] ${
                    isSelected ? 'fill-[#991b1b] font-semibold' : 'fill-zinc-400'
                  }`}
                >
                  {c.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}

function polarToCartesian(cx, cy, radius, angleDeg) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + radius * Math.cos(rad),
    y: cy + radius * Math.sin(rad),
  };
}

function buildPieSlicePath(cx, cy, radius, startAngle, endAngle) {
  const start = polarToCartesian(cx, cy, radius, endAngle);
  const end = polarToCartesian(cx, cy, radius, startAngle);
  const largeArc = endAngle - startAngle <= 180 ? '0' : '1';
  return `M ${cx} ${cy} L ${start.x} ${start.y} A ${radius} ${radius} 0 ${largeArc} 0 ${end.x} ${end.y} Z`;
}

function WidgetDesignPieCard() {
  const [range, setRange] = useState('This Month');
  const [hoveredLabel, setHoveredLabel] = useState(null);
  const slices = DESIGN_DISTRIBUTION[range];

  let cumulativeAngle = 0;
  const computedSlices = slices.map((item) => {
    const startAngle = cumulativeAngle;
    const sweep = (item.percent / 100) * 360;
    cumulativeAngle += sweep;
    return {
      ...item,
      path: buildPieSlicePath(80, 80, 72, startAngle, cumulativeAngle),
    };
  });

  return (
    <div
      className="rounded-2xl bg-white border border-red-100/80 p-5 sm:p-6 shadow-[0_8px_28px_-16px_rgba(220,38,38,0.14)] flex flex-col justify-between animate-hero-card"
      style={{ animationDelay: '90ms' }}
    >
      <div className="flex items-center justify-between gap-3">
        <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[#111827]">
          Top Widget Designs
        </h2>
        <button
          type="button"
          onClick={() =>
            setRange((prev) =>
              prev === 'This Month' ? 'All Time' : 'This Month',
            )
          }
          className="inline-flex items-center gap-1.5 rounded-lg border border-red-100 bg-[#fffafa] px-2.5 py-1.5 text-xs font-medium text-zinc-600 hover:border-red-200 hover:text-[#dc2626] transition-colors cursor-pointer"
        >
          <span>{range}</span>
          <ChevronDown className="h-3.5 w-3.5" />
        </button>
      </div>

      <div className="my-4 flex justify-center">
        <svg
          viewBox="0 0 160 160"
          className="w-40 h-40 overflow-visible"
          role="img"
          aria-label="Top widget design distribution pie chart"
        >
          {computedSlices.map((slice) => {
            const isHovered = hoveredLabel === slice.label;
            return (
              <path
                key={slice.label}
                d={slice.path}
                fill={slice.color}
                stroke="#ffffff"
                strokeWidth="1.5"
                onMouseEnter={() => setHoveredLabel(slice.label)}
                onMouseLeave={() => setHoveredLabel(null)}
                className="origin-center transition-transform duration-200 cursor-pointer"
                style={{
                  transform: isHovered ? 'scale(1.045)' : 'scale(1)',
                }}
              />
            );
          })}
        </svg>
      </div>

      <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 pt-2">
        {slices.map((item) => (
          <div
            key={item.label}
            onMouseEnter={() => setHoveredLabel(item.label)}
            onMouseLeave={() => setHoveredLabel(null)}
            className="flex items-center gap-2 text-xs cursor-default"
          >
            <span
              className="h-2.5 w-2.5 rounded-full shrink-0"
              style={{ backgroundColor: item.color }}
            />
            <span className="text-zinc-600 truncate">
              {item.label}{' '}
              <span className="font-semibold text-[#111827]">
                {item.percent}%
              </span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function DashboardPage() {
  const outletContext = useOutletContext() || {};
  const searchQuery = (outletContext.searchQuery || '').trim().toLowerCase();
  const [rows, setRows] = useState(INITIAL_TESTIMONIALS_LIST);
  const [modalOpen, setModalOpen] = useState(false);
  const [formState, setFormState] = useState({
    author: '',
    role: '',
    quote: '',
    design: 'Minimal Card',
  });

  const visibleRows = useMemo(() => {
    if (!searchQuery) return rows;
    return rows.filter((item) =>
      [item.author, item.id, item.quote, item.design, item.project].some(
        (field) => field.toLowerCase().includes(searchQuery),
      ),
    );
  }, [rows, searchQuery]);

  function handleAddRow(event) {
    event.preventDefault();
    if (!formState.author.trim() || !formState.quote.trim()) return;

    const newRow = {
      id: `#TM-${206 + rows.length}`,
      author: formState.author.trim(),
      role: formState.role.trim() || 'Verified Customer',
      quote: formState.quote.trim(),
      design: formState.design,
      rating: 5,
      status: 'Published',
      project: 'Acme Cloud',
    };

    setRows((prev) => [newRow, ...prev]);
    setFormState({ author: '', role: '', quote: '', design: 'Minimal Card' });
    setModalOpen(false);
  }

  function handleDeleteRow(id) {
    setRows((prev) => prev.filter((item) => item.id !== id));
  }

  return (
    <div className="space-y-6 animate-fade-in-up">
      {/* Main Section Title Aligned Flush Left Matching Reference */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-[family-name:var(--font-display)] text-2xl sm:text-[26px] font-bold tracking-tight text-[#111827]">
          Dashboard
        </h1>
      </div>

      {/* Row 1: Four Compact KPI Cards Matching Reference Proportions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5">
        {OVERVIEW_KPIS.map((kpi, idx) => {
          const Icon = KPI_ICONS[kpi.id] || MessageSquareQuote;
          return (
            <div
              key={kpi.id}
              style={{ animationDelay: `${40 + idx * 60}ms` }}
              className="rounded-2xl bg-white border border-red-100/80 p-4 sm:p-5 shadow-[0_8px_24px_-16px_rgba(220,38,38,0.14)] hover:-translate-y-1 hover:border-red-200 hover:shadow-[0_18px_36px_-16px_rgba(220,38,38,0.22)] transition-all duration-300 animate-hero-card"
            >
              <div className="flex items-center gap-3.5">
                <div
                  className={`h-11 w-11 rounded-xl ${kpi.iconBg} text-white flex items-center justify-center shadow-xs shrink-0`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-zinc-400 truncate">
                    {kpi.label}
                  </p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="font-[family-name:var(--font-display)] text-xl sm:text-[22px] font-bold text-[#111827] tracking-tight tabular-nums">
                      {kpi.value}
                    </span>
                    <TrendingUp className="h-3.5 w-3.5 text-[#dc2626] shrink-0" />
                  </div>
                </div>
              </div>
              <p className="mt-3.5 text-[11px] font-medium text-zinc-400">
                {kpi.deltaText}
              </p>
            </div>
          );
        })}
      </div>

      {/* Row 2: Growth Line Chart (65%) + Design Distribution Pie (35%) */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.68fr_1fr] gap-5">
        <TestimonialGrowthChart />
        <WidgetDesignPieCard />
      </div>

      {/* Row 3: Recent Testimonials Table Matching Reference Clean Table */}
      <div
        className="rounded-2xl bg-white border border-red-100/80 p-5 sm:p-6 shadow-[0_8px_28px_-16px_rgba(220,38,38,0.14)] animate-hero-card"
        style={{ animationDelay: '150ms' }}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
          <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[#111827]">
            Recent Testimonials
          </h2>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => setModalOpen(true)}
            className="rounded-xl border-red-200 text-[#991b1b] hover:bg-[#dc2626] hover:text-white hover:border-[#dc2626]"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Testimonial
          </Button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[680px]">
            <thead>
              <tr className="border-b border-red-50 text-xs font-medium text-zinc-400">
                <th className="py-3 pr-4">Customer</th>
                <th className="py-3 px-4">Review ID</th>
                <th className="py-3 px-4">Testimonial Quote</th>
                <th className="py-3 px-4">Design Style</th>
                <th className="py-3 px-4">Rating</th>
                <th className="py-3 pl-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-red-50/70 text-[13px]">
              {visibleRows.map((row) => (
                <tr
                  key={row.id}
                  className="hover:bg-[#fffafa] transition-colors"
                >
                  <td className="py-3.5 pr-4 font-semibold text-[#111827] whitespace-nowrap">
                    {row.author}
                  </td>
                  <td className="py-3.5 px-4 text-zinc-500 tabular-nums whitespace-nowrap">
                    {row.id}
                  </td>
                  <td className="py-3.5 px-4 text-zinc-600 max-w-xs truncate">
                    &ldquo;{row.quote}&rdquo;
                  </td>
                  <td className="py-3.5 px-4 text-zinc-600 whitespace-nowrap">
                    {row.design}
                  </td>
                  <td className="py-3.5 px-4 font-semibold text-[#991b1b] whitespace-nowrap">
                    {row.rating}.0 ★
                  </td>
                  <td className="py-3.5 pl-4 text-right whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => handleDeleteRow(row.id)}
                      className="text-xs font-medium text-zinc-500 hover:text-[#dc2626] transition-colors cursor-pointer"
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
              {visibleRows.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="py-8 text-center text-sm text-zinc-400"
                  >
                    No testimonials match &ldquo;{searchQuery}&rdquo;.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Testimonial Quick Modal */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Add testimonial"
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-white border border-red-100 shadow-2xl p-6 space-y-4 animate-fade-in-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[#111827]">
                Add Testimonial
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close modal"
                className="p-1.5 rounded-lg text-zinc-400 hover:bg-red-50 hover:text-[#dc2626] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleAddRow} className="space-y-3.5">
              <div>
                <label className="block text-xs font-medium text-zinc-600 mb-1">
                  Customer Name
                </label>
                <input
                  type="text"
                  required
                  value={formState.author}
                  onChange={(e) =>
                    setFormState((s) => ({ ...s, author: e.target.value }))
                  }
                  placeholder="e.g. Rohan Verma"
                  className="w-full h-10 px-3 rounded-xl border border-red-100 bg-[#fffafa] text-sm focus:outline-none focus:border-red-300"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-600 mb-1">
                  Design Style
                </label>
                <select
                  value={formState.design}
                  onChange={(e) =>
                    setFormState((s) => ({ ...s, design: e.target.value }))
                  }
                  className="w-full h-10 px-3 rounded-xl border border-red-100 bg-[#fffafa] text-sm focus:outline-none focus:border-red-300"
                >
                  <option>Minimal Card</option>
                  <option>Masonry Wall</option>
                  <option>Trust Carousel</option>
                  <option>Spotlight Quote</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-600 mb-1">
                  Quote
                </label>
                <textarea
                  required
                  rows={3}
                  value={formState.quote}
                  onChange={(e) =>
                    setFormState((s) => ({ ...s, quote: e.target.value }))
                  }
                  placeholder="What did the customer say about your product?"
                  className="w-full p-3 rounded-xl border border-red-100 bg-[#fffafa] text-sm focus:outline-none focus:border-red-300"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setModalOpen(false)}
                >
                  Cancel
                </Button>
                <Button type="submit" size="sm">
                  Save Testimonial
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
