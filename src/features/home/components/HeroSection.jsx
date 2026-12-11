import { useNavigate } from 'react-router-dom';
import { ShieldCheck, BadgeCheck, IndianRupee, MapPin, Navigation, Timer, Store } from 'lucide-react';
import { ROUTES } from '@/constants/routes';

const TRUST = [
  { icon: ShieldCheck, label: '100% verified local pharmacies' },
  { icon: BadgeCheck, label: 'Genuine products' },
  { icon: IndianRupee, label: 'Transparent pricing' },
  { icon: MapPin, label: 'Live order tracking' },
];

function DeliveryVisual() {
  return (
    <div className="relative w-full max-w-md">
      <div className="rounded-3xl bg-navy-900 p-6 shadow-drawer sm:p-8">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-primary-400">Live delivery</p>
            <p className="text-lg font-bold text-white">Your order is on the way</p>
          </div>
          <span className="flex items-center gap-1.5 rounded-full bg-success-500/15 px-3 py-1.5 text-xs font-bold text-emerald-400">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
            Open now
          </span>
        </div>

        <div className="relative mb-6 overflow-hidden rounded-2xl bg-navy-800 p-5">
          <svg viewBox="0 0 320 140" className="h-36 w-full" aria-hidden="true">
            <path d="M40 120 Q100 40 180 70 T300 30" stroke="#1A2547" strokeWidth="14" fill="none" strokeLinecap="round" />
            <path d="M40 120 Q100 40 180 70 T300 30" stroke="#E50914" strokeWidth="3" fill="none" strokeLinecap="round" strokeDasharray="8 8" className="[animation:dash_1.2s_linear_infinite]" />
            <circle cx="40" cy="120" r="10" fill="#10B981" />
            <circle cx="40" cy="120" r="4" fill="#fff" />
            <circle cx="300" cy="30" r="10" fill="#E50914" />
            <circle cx="300" cy="30" r="4" fill="#fff" />
          </svg>
          <div className="absolute bottom-3 left-4 flex items-center gap-2 rounded-full bg-navy-900/90 px-3 py-1.5 text-[11px] font-semibold text-slate-300">
            <Store className="h-3 w-3 text-primary-400" /> Wellness Forever
          </div>
          <div className="absolute right-4 top-3 flex items-center gap-2 rounded-full bg-navy-900/90 px-3 py-1.5 text-[11px] font-semibold text-slate-300">
            <MapPin className="h-3 w-3 text-primary-400" /> Your doorstep
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-2xl bg-navy-800 p-4">
            <div className="mb-2 flex h-8 w-8 items-center justify-center rounded-lg bg-primary-600/20">
              <Timer className="h-4 w-4 text-primary-400" />
            </div>
            <p className="text-xl font-extrabold text-white">32 min</p>
            <p className="text-[11px] text-slate-400">Estimated delivery</p>
          </div>
          <div className="rounded-2xl bg-navy-800 p-4">
            <div className="mb-2 flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/20">
              <Navigation className="h-4 w-4 text-emerald-400" />
            </div>
            <p className="text-xl font-extrabold text-white">1.8 km</p>
            <p className="text-[11px] text-slate-400">From your pharmacy</p>
          </div>
        </div>

        <div className="mt-4 flex items-center gap-3 rounded-2xl bg-navy-800 p-4">
          <div className="flex -space-x-2">
            {['A', 'R', 'S'].map((ch, i) => (
              <span key={ch} className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold text-white ${['bg-primary-600', 'bg-emerald-500', 'bg-sky-500'][i]}`}>{ch}</span>
            ))}
          </div>
          <p className="text-xs text-slate-400">
            <b className="text-white">3 pharmacies</b> open near you in Dharampeth right now
          </p>
        </div>
      </div>
      <div className="pointer-events-none absolute -right-8 -top-8 -z-10 h-56 w-56 rounded-full bg-primary-600/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-10 -left-10 -z-10 h-56 w-56 rounded-full bg-emerald-500/10 blur-3xl" />
    </div>
  );
}

export default function HeroSection() {
  const navigate = useNavigate();
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="container-app grid items-center gap-12 py-12 lg:grid-cols-2 lg:py-20">
        <div className="animate-fade-in-up">
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary-200 bg-primary-50 px-4 py-1.5 text-xs font-bold text-primary-600">
            <MapPin className="h-3.5 w-3.5" />
            Now live in Nagpur, Maharashtra
          </span>
          <h1 className="mb-5 text-4xl font-extrabold leading-[1.15] tracking-tight text-navy-900 sm:text-5xl lg:text-[3.4rem]">
            Your Neighbourhood Pharmacy, <span className="text-primary-600">Now at Your Doorstep.</span>
          </h1>
          <p className="mb-8 max-w-xl text-base leading-relaxed text-subtle sm:text-lg">
            Order genuine medicines and everyday healthcare essentials from trusted pharmacies near you. No warehouse. Just your local pharmacist, connected.
          </p>
          <div className="mb-10 flex flex-wrap gap-3">
            <button
              onClick={() => navigate(ROUTES.PRODUCTS)}
              className="h-12 rounded-xl bg-primary-600 px-7 text-sm font-bold text-white shadow-sm transition hover:bg-primary-700 hover:shadow-card-hover"
            >
              Order Medicines
            </button>
            <button
              onClick={() => navigate(ROUTES.CHECKOUT)}
              className="h-12 rounded-xl border-2 border-navy-900 px-7 text-sm font-bold text-navy-900 transition hover:bg-navy-900 hover:text-white"
            >
              Upload Prescription
            </button>
          </div>
          <ul className="grid grid-cols-2 gap-3">
            {TRUST.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-2.5 text-sm font-medium text-body">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-success-50 text-success-600">
                  <Icon className="h-4 w-4" />
                </span>
                {label}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex justify-center lg:justify-end">
          <DeliveryVisual />
        </div>
      </div>
    </section>
  );
}
