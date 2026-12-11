import { Link } from 'react-router-dom';
import { ArrowRight, HeartPulse, Stethoscope } from 'lucide-react';
import { ROUTES, CATEGORY_SLUGS } from '@/constants/routes';
import { productService } from '@/services/product.service';
import ProductCard from '@/features/products/components/ProductCard';
import { ProductGridSkeleton } from '@/components/ui/Loader';
import { QUERY_KEYS } from '@/common/queryKeys';
import { useQuery } from '@tanstack/react-query';

const DEVICE_TYPES = [
  'BP Monitor',
  'Thermometer',
  'Glucometer Kit',
  'Nebulizer',
  'Pulse Oximeter',
  'Oxygen Mask',
  'Steam Inhaler',
  'Weight Scale',
];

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

        <div className="mb-6 rounded-3xl bg-gradient-to-r from-[#0B2C5D] via-[#1D4ED8] to-[#0B2C5D] px-6 py-7 text-center text-white shadow-card">
          <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold">
            <HeartPulse className="h-4 w-4 text-primary-300" />
            <Stethoscope className="h-4 w-4 text-sky-200" />
            Verified Medical Equipment
          </div>
          <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
            Medical Devices — For Better Healthcare
          </h2>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {DEVICE_TYPES.map((device) => (
              <span
                key={device}
                className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold text-white/95"
              >
                {device}
              </span>
            ))}
          </div>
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
