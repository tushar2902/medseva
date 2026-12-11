import { Link } from 'react-router-dom';
import { FlaskConical, Stethoscope, HeartHandshake, Droplet, ArrowRight } from 'lucide-react';
import { ROUTES } from '@/constants/routes';

const SERVICES = [
  { slug: 'lab-tests', icon: FlaskConical, name: 'Lab Tests', desc: 'NABL-certified labs, free home sample collection.', bg: '#FEF2F2', color: '#E50914' },
  { slug: 'doctor-consultation', icon: Stethoscope, name: 'Doctor Consultation', desc: 'Talk to expert doctors within 15 minutes.', bg: '#F0F9FF', color: '#0EA5E9' },
  { slug: 'therapy', icon: HeartHandshake, name: 'Therapy', desc: 'Confidential sessions with licensed therapists.', bg: '#F0FDF4', color: '#16A34A' },
  { slug: 'blood-bank', icon: Droplet, name: 'Blood Bank', desc: 'Live blood availability across Nagpur.', bg: '#FEF2F2', color: '#DC2626' },
];

export default function ServiceCards() {
  return (
    <section className="container-app py-10">
      <div className="mb-6 flex items-end justify-between">
        <div>
          <h2 className="text-2xl font-extrabold text-navy-900 sm:text-3xl">Healthcare Services</h2>
          <p className="mt-1 text-sm text-subtle">More than a pharmacy — complete care for your family.</p>
        </div>
        <Link to={ROUTES.SERVICES} className="hidden items-center gap-1 text-sm font-bold text-primary-600 hover:gap-2 sm:flex">
          View all <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {SERVICES.map(({ slug, icon: Icon, name, desc, bg, color }) => (
          <Link
            key={slug}
            to={ROUTES.service(slug)}
            className="group rounded-2xl border border-hairline bg-white p-6 shadow-card transition hover:-translate-y-1 hover:shadow-card-hover"
          >
            <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl" style={{ backgroundColor: bg, color }}>
              <Icon className="h-6 w-6" />
            </span>
            <h3 className="mb-1.5 text-base font-bold text-body">{name}</h3>
            <p className="mb-4 text-sm leading-relaxed text-subtle">{desc}</p>
            <span className="inline-flex items-center gap-1 text-sm font-bold transition-all group-hover:gap-2" style={{ color }}>
              Explore <ArrowRight className="h-4 w-4" />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
