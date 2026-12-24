export function DashboardPageHeader({
  titlePrimary,
  titleSecondary,
  subtitle,
  actions,
}) {
  return (
    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-1">
      <div className="min-w-0">
        <h1 className="font-[family-name:var(--font-display)] text-[26px] sm:text-[32px] leading-[1.15] tracking-[-0.03em] text-[#111827]">
          <span className="font-semibold">{titlePrimary}</span>
          {titleSecondary && (
            <span className="font-normal text-zinc-400"> {titleSecondary}</span>
          )}
        </h1>
        {subtitle && (
          <p className="text-xs sm:text-[13px] text-zinc-500 mt-1 max-w-2xl">
            {subtitle}
          </p>
        )}
      </div>

      {actions && (
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          {actions}
        </div>
      )}
    </div>
  );
}
