import { Link } from 'react-router-dom';
import { ArrowRight, Brain, Sparkles } from 'lucide-react';
import { ROUTES } from '@/constants/routes';

export default function WellnessBanner() {
  return (
    <section className="container-app py-10">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-navy-900 via-navy-800 to-navy-900 px-6 py-12 sm:px-12 sm:py-16">
        <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-primary-600/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 right-10 h-64 w-64 rounded-full bg-emerald-500/10 blur-3xl" />
        <div className="relative max-w-xl">
          <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold text-primary-300">
            <Brain className="h-3.5 w-3.5" /> Mental Wellness
          </span>
          <h2 className="mb-4 text-3xl font-extrabold leading-tight text-white sm:text-4xl">
            Check in with yourself.
          </h2>
          <p className="mb-8 max-w-md text-sm leading-relaxed text-slate-400 sm:text-base">
            Take a quick mental wellness quiz. Explore your emotions and begin your wellness journey.
          </p>
          <Link
            to={ROUTES.MENTAL_WELLNESS}
            className="inline-flex h-12 items-center gap-2 rounded-xl bg-primary-600 px-7 text-sm font-bold text-white transition hover:bg-primary-700"
          >
            <Sparkles className="h-4 w-4" /> Begin Now <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
