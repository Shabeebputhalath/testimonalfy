import { forwardRef, useId } from 'react';

export const Input = forwardRef(function Input(
  { label, hint, error, id, className = '', ...props },
  ref
) {
  const generatedId = useId();
  const inputId = id || generatedId;

  return (
    <div className="w-full space-y-1.5">
      {label && (
        <label
          htmlFor={inputId}
          className="block text-sm font-medium text-ink-700"
        >
          {label}
        </label>
      )}
      <input
        ref={ref}
        id={inputId}
        className={`w-full h-10 px-3 text-sm bg-surface-0 text-ink-900 placeholder:text-ink-400 border rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-offset-0 ${
          error
            ? 'border-danger-600 focus:ring-danger-600/20'
            : 'border-surface-200 focus:border-brand-600 focus:ring-brand-600/20'
        } disabled:bg-surface-100 disabled:text-ink-400 ${className}`}
        {...props}
      />
      {error ? (
        <p className="text-xs text-danger-600">{error}</p>
      ) : (
        hint && <p className="text-xs text-ink-500">{hint}</p>
      )}
    </div>
  );
});
