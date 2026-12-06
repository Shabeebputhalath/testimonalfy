import { Link } from 'react-router-dom';
import brandMark from '../../assets/brand-mark.svg';

export function BrandLogo({
  to = '/',
  compact = false,
  label = 'Testimonial UI',
  className = '',
}) {
  return (
    <Link
      to={to}
      className={`inline-flex items-center gap-2.5 text-ink-900 font-semibold tracking-tight focus:outline-none ${className}`}
    >
      <img src={brandMark} alt="" className="h-7 w-7 shrink-0" />
      {!compact && <span className="text-sm sm:text-base">{label}</span>}
    </Link>
  );
}
