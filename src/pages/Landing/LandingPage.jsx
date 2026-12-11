import { useNavigate } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Clock, MapPin, Pill, Stethoscope, FlaskConical, Sparkles } from 'lucide-react';
import { ROUTES, SERVICE_SLUGS } from '@/constants/routes';

const PILLARS = [
  { icon: ShieldCheck, title: 'Verified pharmacies', desc: "Nagpur's trusted licensed pharmacy network." },
  { icon: Clock, title: 'Within 1 hour delivery', desc: 'Fast doorstep delivery across Nagpur, 24x7.' },
  { icon: Pill, title: 'Genuine medicines', desc: '20% off first order & 10% off every order.' },
  { icon: Stethoscope, title: 'Complete care', desc: 'Lab tests, doctors, physiotherapy & blood bank.' },
];

export default function LandingPage() {
  const navigate = useNavigate();
  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-navy-900">
      <div className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-primary-600/25 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-80 w-80 rounded-full bg-emerald-500/10 blur-3xl" />

      <header className="relative z-10">
        <div className="container-app flex h-20 items-center justify-between">
          <div className="flex items-center gap-2.5">
            <svg viewBox="0 0 36 36" className="h-10 w-10 shrink-0" aria-hidden="true">
              <rect width="36" height="36" rx="10" fill="#16A34A" />
              <path d="M15 8h6v7h7v6h-7v7h-6v-7H8v-6h7V8z" fill="#fff" />
            </svg>
            <span className="text-2xl font-extrabold tracking-tight text-white">
              Meds<span className="text-primary-400">Seva</span>
            </span>
          </div>
          <button
            onClick={() => navigate(ROUTES.HOME)}
            className="flex items-center gap-2 rounded-xl border border-white/20 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-white/10"
          >
            Enter Storefront <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </header>

      <main className="relative z-10 flex flex-1 items-center">
        <div className="container-app grid items-center gap-14 py-16 lg:grid-cols-2">
          <div className="animate-fade-in-up">
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-bold text-primary-300">
              <MapPin className="h-3.5 w-3.5" /> Nagpur, Maharashtra
            </span>
            <h1 className="mb-6 text-4xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Healthcare at Your Doorstep.
            </h1>
            <p className="mb-10 max-w-lg text-lg leading-relaxed text-slate-400">
              One hour, one promise, better care. Order genuine medicines from your local pharmacist — connected.
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => navigate(ROUTES.HOME)}
                className="group flex h-14 items-center gap-3 rounded-2xl bg-primary-600 px-8 text-base font-bold text-white shadow-lg transition hover:bg-primary-700"
              >
                <Pill className="h-5 w-5" />
                Order Medicines
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </button>
              <button
                onClick={() => navigate(ROUTES.service(SERVICE_SLUGS.LAB_TESTS))}
                className="flex h-14 items-center gap-3 rounded-2xl border-2 border-white/20 px-8 text-base font-bold text-white transition hover:bg-white/10"
              >
                <FlaskConical className="h-5 w-5" /> Explore Services
              </button>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {PILLARS.map(({ icon: Icon, title, desc }, i) => (
              <div
                key={title}
                className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm animate-fade-in-up"
                style={{ animationDelay: `${i * 90}ms` }}
              >
                <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-primary-600/20 text-primary-400">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mb-1 text-base font-bold text-white">{title}</h3>
                <p className="text-sm leading-relaxed text-slate-400">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </main>

      <footer className="relative z-10 border-t border-white/10">
        <div className="container-app flex h-16 items-center justify-between text-xs text-slate-500">
          <p>© {new Date().getFullYear()} MedsSeva. Serving Nagpur, Maharashtra.</p>
          <p className="flex items-center gap-1.5"><Sparkles className="h-3.5 w-3.5 text-primary-400" /> One Hour, One Promise, Better Care.</p>
        </div>
      </footer>
    </div>
  );
}
