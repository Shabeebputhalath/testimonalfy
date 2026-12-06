import { Link } from 'react-router-dom';
import { Button } from '../components/ui';

export function NotFoundPage() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 text-center space-y-4">
      <p className="text-sm font-medium text-brand-600">404</p>
      <h1 className="text-2xl font-semibold tracking-tight text-ink-900">
        Page not found
      </h1>
      <p className="text-sm text-ink-500 max-w-sm">
        The route you requested does not exist in this workspace.
      </p>
      <Link to="/">
        <Button variant="secondary" size="sm">
          Return home
        </Button>
      </Link>
    </div>
  );
}
