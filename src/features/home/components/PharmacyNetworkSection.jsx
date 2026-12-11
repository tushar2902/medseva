import { ShieldCheck, MapPin, Star, Clock } from 'lucide-react';
import { PHARMACIES } from '@/common/mockData';

export default function PharmacyNetworkSection() {
  return (
    <section className="container-app py-8">
      <div className="rounded-3xl border border-hairline bg-white p-4 shadow-card sm:p-8">
        <h2 className="mb-5 text-center text-xl font-extrabold text-navy-900 sm:mb-6 sm:text-2xl">
          Nagpur&apos;s Trusted Pharmacy Network
        </h2>

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-2 sm:gap-3 md:grid-cols-4">
          {PHARMACIES.map((pharmacy) => (
            <div
              key={pharmacy.id}
              className="flex min-w-0 flex-col justify-between rounded-2xl border border-hairline bg-surface p-3 transition hover:border-primary-300 hover:bg-primary-50/30 sm:p-3.5"
            >
              <div className="min-w-0">
                <div className="mb-1.5 flex flex-wrap items-center justify-between gap-1">
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold text-primary-700 sm:text-[11px]">
                    <ShieldCheck className="h-3 w-3 shrink-0 text-primary-600 sm:h-3.5 sm:w-3.5" />
                    Verified
                  </span>
                  <span className="inline-flex items-center gap-0.5 rounded-full bg-white px-1.5 py-0.5 text-[10px] font-bold text-body shadow-soft sm:px-2 sm:text-[11px]">
                    <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                    {pharmacy.rating}
                  </span>
                </div>
                <p className="truncate text-xs font-bold text-navy-900 sm:text-sm">{pharmacy.name}</p>
                <p className="mt-0.5 flex items-center gap-1 truncate text-[11px] text-subtle sm:text-xs">
                  <MapPin className="h-3 w-3 shrink-0 text-primary-600" />
                  <span className="truncate">{pharmacy.area}</span>
                </p>
              </div>
              <p className="mt-2.5 flex items-center gap-1 text-[11px] font-semibold text-primary-700">
                <Clock className="h-3 w-3 shrink-0" /> {pharmacy.deliveryTime}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-5 text-center text-xs font-semibold text-body sm:mt-6 sm:text-sm">
          Your Trusted Pharmacy Partner – Delivering Care at Your Doorstep!
        </p>
      </div>
    </section>
  );
}
