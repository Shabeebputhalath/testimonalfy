import { Outlet } from 'react-router-dom';
import { BrandLogo } from '../components/ui';

export function AuthLayout() {
  return (
    <div className="min-h-screen flex flex-col justify-center bg-surface-50 px-4 py-12 sm:px-6">
      <div className="mx-auto w-full max-w-md space-y-6">
        <div className="flex justify-center">
          <BrandLogo to="/" />
        </div>
        <Outlet />
      </div>
    </div>
  );
}
