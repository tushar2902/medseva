import { Outlet, Link } from 'react-router-dom';
import { HeartPulse, ArrowLeft } from 'lucide-react';
import { ROUTES } from '@/constants/routes';
import AuthModal from '@/features/auth/components/AuthModal';

export default function AuthLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-surface">
      <header className="border-b border-hairline bg-white">
        <div className="container-app flex h-16 items-center justify-between">
          <Link to={ROUTES.HOME} className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-600 text-white">
              <HeartPulse className="h-5 w-5" />
            </span>
            <span className="text-xl font-extrabold tracking-tight text-navy-900">Meds<span className="text-primary-600">Seva</span></span>
          </Link>
          <Link to={ROUTES.HOME} className="flex items-center gap-1.5 text-sm font-semibold text-subtle transition hover:text-primary-600">
            <ArrowLeft className="h-4 w-4" /> Back to home
          </Link>
        </div>
      </header>
      <main className="flex-1">
        <Outlet />
      </main>
      <AuthModal />
    </div>
  );
}
