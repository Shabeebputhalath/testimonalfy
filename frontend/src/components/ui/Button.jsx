import { forwardRef } from 'react';

const VARIANT_CLASSES = {
  primary:
    'bg-brand-600 text-white hover:bg-brand-700 focus-visible:ring-brand-500 shadow-xs',
  secondary:
    'bg-surface-0 text-ink-900 border border-surface-200 hover:bg-surface-100 focus-visible:ring-ink-400',
  ghost:
    'bg-transparent text-ink-700 hover:bg-surface-100 hover:text-ink-900 focus-visible:ring-ink-400',
  danger:
    'bg-danger-600 text-white hover:bg-red-700 focus-visible:ring-danger-600 shadow-xs',
};

const SIZE_CLASSES = {
  sm: 'h-8 px-3 text-xs rounded-lg gap-1.5',
  md: 'h-10 px-4 text-sm rounded-lg gap-2',
  lg: 'h-11 px-5 text-sm rounded-xl gap-2',
};

export const Button = forwardRef(function Button(
  {
    variant = 'primary',
    size = 'md',
    type = 'button',
    className = '',
    disabled = false,
    isLoading = false,
    children,
    ...props
  },
  ref
) {
  const variantStyles = VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary;
  const sizeStyles = SIZE_CLASSES[size] || SIZE_CLASSES.md;

  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled || isLoading}
      className={`inline-flex items-center justify-center font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed ${variantStyles} ${sizeStyles} ${className}`}
      {...props}
    >
      {isLoading ? 'Loading...' : children}
    </button>
  );
});
