import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

function SessionLoader({ label = 'Verifying session...' }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="min-h-screen flex items-center justify-center bg-[#f6f4f4]"
    >
      <div className="inline-flex items-center gap-2.5 rounded-full bg-white border border-red-100 px-4 py-2 shadow-xs">
        <span className="h-2.5 w-2.5 rounded-full bg-[#dc2626] animate-pulse" />
        <span className="text-xs font-semibold text-[#991b1b]">{label}</span>
      </div>
    </div>
  );
}

export function ProtectedRoute({ allowedRoles = [], requireOwner = false }) {
  const { isAuthenticated, isInitializing, user } = useAuth();
  const location = useLocation();

  if (isInitializing) {
    return <SessionLoader />;
  }

  if (!isAuthenticated) {
    return (
      <Navigate
        to={requireOwner ? '/owner-access' : '/login'}
        replace
        state={{ from: location }}
      />
    );
  }

  if (requireOwner && (!user?.isOwner || user?.role !== 'admin')) {
    return <Navigate to="/dashboard" replace />;
  }

  if (allowedRoles.length > 0 && !allowedRoles.includes(user?.role)) {
    const fallbackPath =
      user?.role === 'admin' && user?.isOwner ? '/admin' : '/dashboard';
    return <Navigate to={fallbackPath} replace />;
  }

  return <Outlet />;
}

export function PublicAuthRoute() {
  const { isAuthenticated, isInitializing, user } = useAuth();

  if (isInitializing) {
    return <SessionLoader label="Loading account..." />;
  }

  if (isAuthenticated) {
    const homePath =
      user?.role === 'admin' && user?.isOwner ? '/admin' : '/dashboard';
    return <Navigate to={homePath} replace />;
  }

  return <Outlet />;
}

export function OwnerAuthRoute() {
  const { isAuthenticated, isInitializing, user } = useAuth();

  if (isInitializing) {
    return <SessionLoader label="Verifying owner session..." />;
  }

  if (isAuthenticated) {
    if (user?.role === 'admin' && user?.isOwner) {
      return <Navigate to="/admin" replace />;
    }
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
}
