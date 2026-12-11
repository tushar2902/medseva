import { Link } from 'react-router-dom';
import { ROUTES } from '@/constants/routes';
import { CATEGORIES } from '@/common/mockData';
import CategoryIcon from '@/features/categories/components/CategoryIcon';

export default function CategoryGrid() {
  return (
    <section className="container-app py-10">
      <div className="mb-6">
        <h2 className="text-2xl font-extrabold text-navy-900 sm:text-3xl">Shop by Category</h2>
        <p className="mt-1 text-sm text-subtle">Everything your family needs, organised and easy to find.</p>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
        {CATEGORIES.map((cat) => (
          <Link
            key={cat.id}
            to={ROUTES.category(cat.slug)}
            className="group flex flex-col items-center gap-3 rounded-2xl border border-hairline bg-white p-5 text-center shadow-card transition hover:-translate-y-1 hover:shadow-card-hover"
          >
            <CategoryIcon category={cat} size="lg" />
            <span className="text-sm font-bold leading-tight text-body">{cat.name}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
