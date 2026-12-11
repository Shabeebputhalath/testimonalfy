import { Link } from 'react-router-dom';
import brandMark from '../../assets/brand-mark.svg';

export function BrandLogo({
  to = '/',
  compact = false,
  label = 'Testimonalfy',
  inverted = false,
  showTagline = false,
  className = '',
}) {
  const isBrandWordmark = label === 'Testimonalfy';

  return (
    <Link
      to={to}
      className={`inline-flex items-center gap-2.5 font-semibold tracking-tight focus:outline-none ${
        inverted ? 'text-white' : 'text-[#111827]'
      } ${className}`}
    >
      <img src={brandMark} alt="" className="h-8 w-8 shrink-0 drop-shadow-xs" />
      {!compact && (
        <span className="flex flex-col leading-none">
          {isBrandWordmark ? (
            <span className="font-[family-name:var(--font-display)] text-base sm:text-lg font-bold tracking-[-0.03em]">
              <span>Testimon</span>
              <span className={inverted ? 'text-red-200' : 'text-[#dc2626]'}>
                alfy
              </span>
            </span>
          ) : (
            <span className="font-[family-name:var(--font-display)] text-sm sm:text-base font-bold">
              {label}
            </span>
          )}
          {showTagline && (
            <span
              className={`mt-1 text-[9px] font-medium tracking-[0.18em] uppercase ${
                inverted ? 'text-red-100/85' : 'text-zinc-500'
              }`}
            >
              Collect · Showcase · Grow
            </span>
          )}
        </span>
      )}
    </Link>
  );
}
