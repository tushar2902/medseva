import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ROUTES, CATEGORY_SLUGS } from '@/constants/routes';
import { productService } from '@/services/product.service';
import ProductCard from '@/features/products/components/ProductCard';
import { ProductGridSkeleton } from '@/components/ui/Loader';
import { QUERY_KEYS } from '@/common/queryKeys';
import { useQuery } from '@tanstack/react-query';

export default function DeviceShowcase() {
  const { data, isLoading } = useQuery({
    queryKey: [QUERY_KEYS.products, 'devices-showcase'],
    queryFn: () => productService.getByCategory(CATEGORY_SLUGS.DEVICES, 4),
  });

  return (
    <section className="bg-surface py-10">
      <div className="container-app">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm font-bold text-navy-900">
            <span>Medical Device</span>
            <span className="text-primary-600">|</span>
            <span className="text-subtle">Hospital-grade essentials at home</span>
          </div>
          <Link
            to={ROUTES.MEDICAL_DEVICES}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-primary-600 transition hover:text-primary-700"
          >
            View all devices <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mb-6 overflow-hidden rounded-3xl border border-hairline bg-white p-3 shadow-card sm:p-5">
          <img
            src="/medical-devices.png"
            alt="Medical Devices — For Better Healthcare"
            className="mx-auto max-h-[420px] w-full object-contain"
          />
        </div>

        {isLoading ? (
          <ProductGridSkeleton count={4} />
        ) : (
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {data?.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

        <p className="mt-6 text-center text-sm font-semibold text-body">
          Medical Devices Made Easy - Your Healthcare Essentials, Just a Tap Away!
        </p>
      </div>
    </section>
  );
}
