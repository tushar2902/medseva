import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, SlidersHorizontal, Phone, MessageCircle, ArrowRight, Sparkles } from 'lucide-react';
import { ROUTES, CATEGORY_SLUGS } from '@/constants/routes';
import { SUPPORT } from '@/common/mockData';

const QUICK_FILTERS = [
  { label: 'Pain Relief', to: ROUTES.category(CATEGORY_SLUGS.PAIN_RELIEF) },
  { label: 'Medicines', to: ROUTES.category(CATEGORY_SLUGS.MEDICINES) },
  { label: 'Vitamins', to: ROUTES.category(CATEGORY_SLUGS.VITAMINS) },
  { label: 'Skin Care', to: ROUTES.category(CATEGORY_SLUGS.COSMETICS) },
];

export default function HeroSection() {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    const trimmed = query.trim();
    navigate(trimmed ? `${ROUTES.PRODUCTS}?search=${encodeURIComponent(trimmed)}` : ROUTES.PRODUCTS);
  };

  return (
    <section className="border-b border-hairline bg-white">
      <div className="container-app py-8 lg:py-12">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="animate-fade-in-up">
            <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-primary-200 bg-primary-50 px-3.5 py-1 text-xs font-bold text-primary-700">
              <Sparkles className="h-3.5 w-3.5" />
              One Hour, One Promise, Better Care
            </span>
            <p className="mb-3 text-sm font-medium text-subtle sm:text-base">
              Get your Medicine &ldquo;Your Doorstep&rdquo; within 1 hour across Nagpur.
            </p>
            <h1 className="mb-4 text-3xl font-extrabold tracking-tight text-navy-900 sm:text-5xl">
              Welcome To Meds<span className="text-primary-600">Seva</span>
            </h1>

            <div className="mb-6 flex flex-wrap gap-2.5">
              <span className="rounded-xl border border-primary-200 bg-primary-50 px-4 py-2 text-sm font-bold text-primary-700">
                20% Off On First Order
              </span>
              <span className="rounded-xl border border-navy-200 bg-navy-50 px-4 py-2 text-sm font-bold text-navy-900">
                10% Off On Every Order
              </span>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => navigate(ROUTES.PRODUCTS)}
                className="inline-flex h-12 items-center gap-2 rounded-xl bg-primary-600 px-6 text-sm font-bold text-white shadow-sm transition hover:bg-primary-700"
              >
                Order Medicines <ArrowRight className="h-4 w-4" />
              </button>
              <button
                onClick={() => navigate(ROUTES.CHECKOUT)}
                className="inline-flex h-12 items-center gap-2 rounded-xl border-2 border-navy-900 px-6 text-sm font-bold text-navy-900 transition hover:bg-navy-900 hover:text-white"
              >
                Upload Prescription
              </button>
            </div>
          </div>

          <div className="flex justify-center lg:justify-end">
            <div className="overflow-hidden rounded-3xl border border-hairline bg-surface p-2 shadow-card">
              <img
                src="/hero-image.png"
                alt="Order Medicines — Get it Delivered within 1 Hour with MedsSeva"
                className="max-h-[340px] w-full rounded-2xl object-contain"
              />
            </div>
          </div>
        </div>

        {/* <div className="mt-8 rounded-2xl border border-hairline bg-surface p-4 sm:p-5">
          <form onSubmit={handleSearch} className="flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-subtle" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search medicines, salts, baby care, skincare..."
                className="input-base h-11 bg-white pl-11"
                aria-label="Search medicines and healthcare"
              />
            </div>
            <button
              type="submit"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-primary-600 px-6 text-sm font-bold text-white transition hover:bg-primary-700"
            >
              <Search className="h-4 w-4" /> Search
            </button>
          </form>

          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-5">
            {QUICK_FILTERS.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => navigate(item.to)}
                className="h-10 rounded-xl border border-hairline bg-white px-3 text-xs font-semibold text-body transition hover:border-primary-600 hover:text-primary-700"
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => navigate(ROUTES.PRODUCTS)}
              className="col-span-2 inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-navy-200 bg-white px-3 text-xs font-bold text-navy-900 transition hover:border-primary-600 hover:text-primary-700 sm:col-span-1"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" /> Filter
            </button>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-3 text-xs font-semibold sm:text-sm">
            <a
              href={`https://wa.me/${SUPPORT.whatsapp.replace(/\D/g, '')}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-primary-700 transition hover:text-primary-800"
            >
              <MessageCircle className="h-4 w-4 text-primary-600" />
              Contact on WhatsApp
            </a>
            <a
              href={`tel:${SUPPORT.phone.replace(/\s/g, '')}`}
              className="inline-flex items-center gap-2 text-navy-900 transition hover:text-primary-700"
            >
              <Phone className="h-4 w-4 text-primary-600" />
              Dial to Order on <span className="font-bold">{SUPPORT.phone}</span>
            </a>
          </div>
        </div> */}
      </div>
    </section>
  );
}
