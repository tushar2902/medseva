import { Link } from 'react-router-dom';
import { HeartPulse, ArrowLeft, Search } from 'lucide-react';
import { ROUTES } from '@/constants/routes';

export default function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-surface px-4 text-center">
      <span className="mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-primary-50 text-primary-600">
        <HeartPulse className="h-9 w-9" />
      </span>
      <p className="mb-2 text-6xl font-extrabold tracking-tight text-navy-900">404</p>
      <h1 className="mb-2 text-xl font-bold text-body">Page not found</h1>
      <p className="mb-8 max-w-sm text-sm text-subtle">
        The page you're looking for doesn't exist or has moved. Let's get you back to good health.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <Link to={ROUTES.HOME} className="flex h-11 items-center gap-2 rounded-xl bg-primary-600 px-6 text-sm font-bold text-white transition hover:bg-primary-700">
          <ArrowLeft className="h-4 w-4" /> Back to Home
        </Link>
        <Link to={ROUTES.PRODUCTS} className="flex h-11 items-center gap-2 rounded-xl border border-hairline bg-white px-6 text-sm font-bold text-body transition hover:border-primary-600 hover:text-primary-600">
          <Search className="h-4 w-4" /> Browse Products
        </Link>
      </div>
    </div>
  );
}
