import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ROUTES } from '@/constants/routes';
import { CATEGORIES } from '@/common/mockData';
import CategoryIcon from '@/features/categories/components/CategoryIcon';

export default function CategoriesPage() {
  return (
    <div className="container-app py-10">
      <div className="mb-8 max-w-xl">
        <h1 className="mb-2 text-3xl font-extrabold text-navy-900">All Categories</h1>
        <p className="text-sm text-subtle">Browse our full range — from medicines to wellness, baby care and devices.</p>
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {CATEGORIES.map((cat) => (
          <Link
            key={cat.id}
            to={ROUTES.category(cat.slug)}
            className="group flex flex-col items-center gap-3 rounded-2xl border border-hairline bg-white p-6 text-center shadow-card transition hover:-translate-y-1 hover:shadow-card-hover"
          >
            <CategoryIcon category={cat} size="lg" />
            <span className="text-sm font-bold leading-tight text-body">{cat.name}</span>
            <span className="flex items-center gap-1 text-xs font-bold" style={{ color: cat.color }}>
              Shop now <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
