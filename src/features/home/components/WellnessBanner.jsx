import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { ROUTES } from '@/constants/routes';

export default function WellnessBanner() {
  return (
    <section className="container-app py-8">
      <div className="overflow-hidden rounded-3xl border border-primary-200 bg-gradient-to-br from-white via-primary-50/60 to-emerald-50 p-5 shadow-card sm:p-10">
        <div className="grid items-center gap-6 md:grid-cols-[1.2fr_1fr] md:gap-8">
          <div>
            <img
              src="/medseva-keeplife.png"
              alt="MedsSeva | Keep Life"
              className="mb-4 h-9 w-auto object-contain sm:h-11"
            />
            <h2 className="mb-3 text-2xl font-extrabold leading-tight text-navy-900 sm:text-4xl">
              Check in with yourself
            </h2>
            <p className="mb-6 max-w-md text-sm leading-relaxed text-subtle sm:text-base">
              Take a quick mental wellness quiz to understand your emotions and explore support.
            </p>
            <Link
              to={ROUTES.MENTAL_WELLNESS}
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-primary-800 px-7 text-sm font-bold text-white shadow-sm transition hover:bg-primary-900 sm:w-auto"
            >
              Begin now <ChevronRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="flex justify-center md:justify-end">
            <img
              src="/cta-img.png"
              alt="Mental wellness and emotional support illustration"
              className="max-h-48 w-auto rounded-2xl object-contain mix-blend-multiply sm:max-h-64"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
