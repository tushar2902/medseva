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

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {ordered.map((cat) => (
          <Link
            key={cat.id}
            to={ROUTES.category(cat.slug)}
            className="group flex items-center gap-3 rounded-2xl border border-hairline bg-white p-4 shadow-card transition hover:-translate-y-0.5 hover:border-primary-300 hover:shadow-card-hover"
          >
            <CategoryIcon category={cat} size="md" />
            <span className="text-sm font-bold leading-snug text-body group-hover:text-primary-700">
              {cat.name}
            </span>
          </Link>
        ))}
      </div>

      <p className="mt-6 text-center text-xs font-semibold text-subtle sm:text-sm">
        Order Medicines <span className="mx-1.5 text-primary-600">|</span> Free Health Check-ups <span className="mx-1.5 text-primary-600">|</span> Doorstep Delivery within 1 hour
      </p>
    </section>
  );
}
