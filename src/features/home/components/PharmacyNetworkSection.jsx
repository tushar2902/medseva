import { ShieldCheck, MapPin, Star, Clock } from 'lucide-react';
import { PHARMACIES } from '@/common/mockData';

export default function PharmacyNetworkSection() {
  return (
    <section className="container-app py-8">
      <div className="rounded-3xl border border-hairline bg-white p-6 shadow-card sm:p-8">
        <h2 className="mb-6 text-center text-xl font-extrabold text-navy-900 sm:text-2xl">
          Nagpur&apos;s Trusted Pharmacy Network
        </h2>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {PHARMACIES.map((pharmacy) => (
            <div
              key={pharmacy.id}
              className="flex flex-col justify-between rounded-2xl border border-hairline bg-surface p-3.5 transition hover:border-primary-300 hover:bg-primary-50/30"
            >
              <div>
                <div className="mb-1.5 flex items-center justify-between gap-1">
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-primary-700">
                    <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-primary-600" />
                    Verified
                  </span>
                  <span className="inline-flex items-center gap-0.5 rounded-full bg-white px-2 py-0.5 text-[11px] font-bold text-body shadow-soft">
                    <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                    {pharmacy.rating}
                  </span>
                </div>
                <p className="truncate text-sm font-bold text-navy-900">{pharmacy.name}</p>
                <p className="mt-0.5 flex items-center gap-1 truncate text-xs text-subtle">
                  <MapPin className="h-3 w-3 shrink-0 text-primary-600" />
                  {pharmacy.area}
                </p>
              </div>
              <p className="mt-2.5 flex items-center gap-1 text-[11px] font-semibold text-primary-700">
                <Clock className="h-3 w-3" /> {pharmacy.deliveryTime}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-6 text-center text-sm font-semibold text-body">
          Your Trusted Pharmacy Partner – Delivering Care at Your Doorstep!
        </p>
      </div>
    </section>
  );
}
