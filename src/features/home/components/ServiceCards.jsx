import { Link } from 'react-router-dom';
import { FlaskConical, Stethoscope, HeartHandshake, Droplet, ArrowRight } from 'lucide-react';
import { ROUTES, SERVICE_SLUGS } from '@/constants/routes';

const SERVICES = [
  { slug: SERVICE_SLUGS.LAB_TESTS, icon: FlaskConical, name: 'Lab Test', desc: 'NABL-certified labs, free home sample collection.', bg: '#F0FDF4', color: '#16A34A' },
  { slug: SERVICE_SLUGS.DOCTOR_CONSULTATION, icon: Stethoscope, name: 'Doctor Consult', desc: 'Talk to expert doctors within 15 minutes.', bg: '#F0F9FF', color: '#0EA5E9' },
  { slug: SERVICE_SLUGS.THERAPY, icon: HeartHandshake, name: 'Physio Therapy', desc: 'Care & therapy sessions at home or clinic.', bg: '#ECFDF5', color: '#059669' },
  { slug: SERVICE_SLUGS.BLOOD_BANK, icon: Droplet, name: 'Blood Bank', desc: 'Live blood availability across Nagpur.', bg: '#FEF2F2', color: '#DC2626' },
];

export default function ServiceCards() {
  return (
    <section className="container-app py-8">
      <div className="mb-5 flex items-end justify-between">
        <div>
          <h2 className="text-xl font-extrabold text-navy-900 sm:text-2xl">Healthcare Services</h2>
          <p className="mt-0.5 text-sm text-subtle">Lab tests, doctors, physiotherapy and blood bank support.</p>
        </div>
        <Link to={ROUTES.SERVICES} className="hidden items-center gap-1 text-sm font-bold text-primary-600 hover:gap-2 sm:flex">
          View all <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {SERVICES.map(({ slug, icon: Icon, name, desc, bg, color }) => (
          <Link
            key={slug}
            to={ROUTES.service(slug)}
            className="group flex flex-col rounded-2xl border border-hairline bg-white p-4 shadow-card transition hover:-translate-y-0.5 hover:border-primary-300 hover:shadow-card-hover sm:p-5"
          >
            <span className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl" style={{ backgroundColor: bg, color }}>
              <Icon className="h-5 w-5" />
            </span>
            <h3 className="mb-1 text-sm font-bold text-body sm:text-base">{name}</h3>
            <p className="mb-3 text-xs leading-relaxed text-subtle sm:text-sm">{desc}</p>
            <span className="mt-auto inline-flex items-center gap-1 text-xs font-bold transition-all group-hover:gap-2 sm:text-sm" style={{ color }}>
              Explore <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
