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
    <section className="bg-navy-900 py-14">
      <div className="container-app">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-1 text-xs font-bold uppercase tracking-widest text-primary-400">Health tech at home</p>
            <h2 className="text-2xl font-extrabold text-white sm:text-3xl">Medical Devices & Equipment</h2>
            <p className="mt-1 text-sm text-slate-400">Monitor health at home with trusted, hospital-grade devices.</p>
          </div>
          <Link
            to={ROUTES.MEDICAL_DEVICES}
            className="flex items-center gap-1.5 rounded-xl border border-white/20 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-white/10"
          >
            View all devices <ArrowRight className="h-4 w-4" />
          </Link>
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
      </div>
    </section>
  );
}
