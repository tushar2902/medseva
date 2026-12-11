import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Clock,
  FileUp,
  ShieldCheck,
  Sparkles,
  Tag,
  Truck,
} from 'lucide-react';
import { ROUTES } from '@/constants/routes';
import { DELIVERY_CONFIG } from '@/common/mockData';

export default function HeroSection() {
  const navigate = useNavigate();

  return (
    <section className="border-b border-hairline bg-gradient-to-b from-primary-50/40 via-white to-white">
      <div className="container-app py-8 sm:py-10 lg:py-14">
        <div className="grid items-center gap-8 lg:grid-cols-[1fr_1.12fr] lg:gap-12">
          <div className="animate-fade-in-up">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary-200 bg-primary-50 px-3.5 py-1.5 text-xs font-bold text-primary-700">
              <Sparkles className="h-3.5 w-3.5" />
              One Hour, One Promise, Better Care
            </span>

            <h1 className="mb-3 text-3xl font-extrabold tracking-tight text-navy-900 sm:text-5xl lg:leading-[1.1]">
              Welcome To Meds<span className="text-primary-600">Seva</span>
            </h1>

            <p className="mb-6 max-w-lg text-sm leading-relaxed text-subtle sm:text-base">
              Get your medicines &amp; healthcare essentials delivered to your doorstep within{' '}
              <span className="font-semibold text-navy-900">1 hour</span> across Nagpur.
            </p>

            <div className="mb-7 flex flex-wrap gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-xl border border-primary-200 bg-primary-50 px-3.5 py-2 text-xs font-bold text-primary-800 sm:text-sm">
                <Tag className="h-3.5 w-3.5 text-primary-600" />
                20% Off On First Order
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-xl border border-navy-200 bg-navy-50 px-3.5 py-2 text-xs font-bold text-navy-900 sm:text-sm">
                <Sparkles className="h-3.5 w-3.5 text-navy-600" />
                10% Off On Every Order
              </span>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <button
                type="button"
                onClick={() => navigate(ROUTES.PRODUCTS)}
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary-600 px-6 text-sm font-bold text-white shadow-sm transition hover:bg-primary-700 sm:w-auto"
              >
                Order Medicines <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => navigate(ROUTES.CHECKOUT)}
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl border-2 border-navy-900 bg-white px-6 text-sm font-bold text-navy-900 transition hover:bg-navy-900 hover:text-white sm:w-auto"
              >
                <FileUp className="h-4 w-4" />
                Upload Prescription
              </button>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-hairline pt-5 text-xs font-semibold text-subtle">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-primary-600" />
                1-Hour Delivery
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-primary-600" />
                100% Genuine Meds
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Truck className="h-4 w-4 text-primary-600" />
                Free Delivery ₹{DELIVERY_CONFIG.freeDeliveryThreshold}+
              </span>
            </div>
          </div>

          <div className="flex justify-center lg:justify-end">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-3xl border border-hairline bg-white shadow-card-hover">
              <img
                src="/hero-image.png"
                alt="Order Medicines — Get it Delivered within 1 Hour with MedsSeva"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
