import { Link } from 'react-router-dom';
import { ROUTES } from '@/constants/routes';
import { CATEGORIES } from '@/common/mockData';
import CategoryIcon from '@/features/categories/components/CategoryIcon';

const PDF_CATEGORY_SLUGS = [
  'cosmetics-skincare',
  'mens-care',
  'womens-wellness',
  'pain-relief',
  'hair-care',
  'kids-baby-care',
  'first-aid',
  'vitamins-supplements',
  'pollution-care',
  'homeopathy',
  'personal-care',
  'sprays-and-gels',
];

export default function CategoryGrid() {
  const ordered = PDF_CATEGORY_SLUGS
    .map((slug) => CATEGORIES.find((c) => c.slug === slug))
    .filter(Boolean);

  return (
    <section className="container-app py-8">
      <div className="mb-6 text-center">
        <h2 className="text-2xl font-extrabold text-navy-900 sm:text-3xl">Categories</h2>
        <p className="mt-1 text-sm text-subtle">Everything your family needs, organised and easy to find.</p>
      </div>

      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 lg:grid-cols-4">
        {ordered.map((cat) => (
          <Link
            key={cat.id}
            to={ROUTES.category(cat.slug)}
            className="group flex min-w-0 items-center gap-2.5 rounded-2xl border border-hairline bg-white p-3 shadow-card transition hover:-translate-y-0.5 hover:border-primary-300 hover:shadow-card-hover sm:gap-3 sm:p-4"
          >
            <CategoryIcon category={cat} size="sm" />
            <span className="min-w-0 text-xs font-bold leading-snug text-body group-hover:text-primary-700 sm:text-sm">
              {cat.name}
            </span>
          </Link>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center text-xs font-semibold text-subtle sm:text-sm">
        <span>Order Medicines</span>
        <span className="text-primary-600" aria-hidden="true">|</span>
        <span>Free Health Check-ups</span>
        <span className="text-primary-600" aria-hidden="true">|</span>
        <span>Doorstep Delivery within 1 hour</span>
      </div>
    </section>
  );
}
