const BADGE_VARIANTS = {
  neutral: 'bg-surface-100 text-ink-700 border-surface-200',
  brand: 'bg-brand-50 text-brand-700 border-brand-100',
  success: 'bg-success-50 text-success-700 border-emerald-200',
};

export function Badge({ variant = 'neutral', className = '', children }) {
  const styles = BADGE_VARIANTS[variant] || BADGE_VARIANTS.neutral;

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${styles} ${className}`}
    >
      {children}
    </span>
  );
}
