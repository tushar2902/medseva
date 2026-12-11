import { Link } from 'react-router-dom';
import { FlaskConical, Stethoscope, HeartHandshake, Droplet, ArrowRight, CheckCircle2 } from 'lucide-react';
import { ROUTES } from '@/constants/routes';
import { HEALTHCARE_SERVICES } from '@/features/services/data/services';

const ICONS = { FlaskConical, Stethoscope, HeartHandshake, Droplet };

export default function ServicesPage() {
  return (
    <div className="container-app py-10">
      <div className="mb-10 max-w-2xl">
        <h1 className="mb-3 text-3xl font-extrabold text-navy-900 sm:text-4xl">Healthcare Services</h1>
        <p className="text-base leading-relaxed text-subtle">
          Beyond medicines — MedsSeva brings complete healthcare to your family in Nagpur. Diagnostics, doctors, therapy and blood bank support, all in one place.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {HEALTHCARE_SERVICES.map((svc) => {
          const Icon = ICONS[svc.icon];
          return (
            <Link
              key={svc.slug}
              to={ROUTES.service(svc.slug)}
              className="group relative overflow-hidden rounded-3xl border border-hairline bg-white p-8 shadow-card transition hover:-translate-y-1 hover:shadow-card-hover"
            >
              <span className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl" style={{ backgroundColor: svc.bg, color: svc.color }}>
                <Icon className="h-6 w-6" />
              </span>
              <h2 className="mb-1 text-xl font-extrabold text-body">{svc.name}</h2>
              <p className="mb-3 text-sm font-semibold" style={{ color: svc.color }}>{svc.tagline}</p>
              <p className="mb-5 text-sm leading-relaxed text-subtle">{svc.description}</p>
              <span className="inline-flex items-center gap-1.5 text-sm font-bold transition-all group-hover:gap-2.5" style={{ color: svc.color }}>
                Learn more <ArrowRight className="h-4 w-4" />
              </span>
              <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-60" style={{ backgroundColor: svc.bg }} />
            </Link>
          );
        })}
      </div>

      <div className="mt-10 grid gap-3 rounded-3xl bg-navy-900 p-8 sm:grid-cols-3">
        {['Certified partners only', 'Transparent pricing', 'Support 7 days a week'].map((point) => (
          <p key={point} className="flex items-center gap-2.5 text-sm font-semibold text-white">
            <CheckCircle2 className="h-5 w-5 shrink-0 text-success-500" /> {point}
          </p>
        ))}
      </div>
    </div>
  );
}
