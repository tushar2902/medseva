import { Link } from 'react-router-dom';
import { HeartPulse, MapPin, Phone, Mail, Instagram, Facebook, Twitter, Youtube } from 'lucide-react';
import { ROUTES, CATEGORY_SLUGS } from '@/constants/routes';
import { CATEGORIES, SUPPORT } from '@/common/mockData';

const QUICK_LINKS = [
  { label: 'Home', to: ROUTES.HOME },
  { label: 'All Products', to: ROUTES.PRODUCTS },
  { label: 'Medicines', to: ROUTES.category(CATEGORY_SLUGS.MEDICINES) },
  { label: 'Medical Devices', to: ROUTES.MEDICAL_DEVICES },
  { label: 'Mental Wellness', to: ROUTES.MENTAL_WELLNESS },
  { label: 'My Orders', to: ROUTES.ORDERS },
];

const SERVICES = [
  { label: 'Lab Tests', to: ROUTES.service('lab-tests') },
  { label: 'Doctor Consultation', to: ROUTES.service('doctor-consultation') },
  { label: 'Therapy', to: ROUTES.service('therapy') },
  { label: 'Blood Bank', to: ROUTES.service('blood-bank') },
];

export default function Footer() {
  return (
    <footer className="mt-16 bg-navy-900 text-slate-300">
      <div className="container-app py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link to={ROUTES.HOME} className="mb-4 flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-600 text-white">
                <HeartPulse className="h-5 w-5" />
              </span>
              <span className="text-xl font-extrabold tracking-tight text-white">
                Meds<span className="text-primary-400">Seva</span>
              </span>
            </Link>
            <p className="mb-5 max-w-sm text-sm leading-relaxed text-slate-400">
              Healthcare at your doorstep. Order genuine medicines and everyday healthcare essentials from trusted pharmacies near you in Nagpur.
            </p>
            <div className="space-y-2.5 text-sm">
              <p className="flex items-center gap-2.5"><MapPin className="h-4 w-4 shrink-0 text-primary-400" />{SUPPORT.address}</p>
              <p className="flex items-center gap-2.5"><Phone className="h-4 w-4 shrink-0 text-primary-400" />{SUPPORT.phone}</p>
              <p className="flex items-center gap-2.5"><Mail className="h-4 w-4 shrink-0 text-primary-400" />{SUPPORT.email}</p>
            </div>
            <div className="mt-6 flex gap-2">
              {[Instagram, Facebook, Twitter, Youtube].map((Icon, i) => (
                <a key={i} href="#/" aria-label="Social link" className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-slate-300 transition hover:bg-primary-600 hover:text-white">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-bold uppercase tracking-wide text-white">Quick Links</h4>
            <ul className="space-y-2.5 text-sm">
              {QUICK_LINKS.map((l) => (
                <li key={l.label}><Link to={l.to} className="transition hover:text-white">{l.label}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-bold uppercase tracking-wide text-white">Categories</h4>
            <ul className="space-y-2.5 text-sm">
              {CATEGORIES.slice(0, 6).map((c) => (
                <li key={c.id}><Link to={ROUTES.category(c.slug)} className="transition hover:text-white">{c.name}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-bold uppercase tracking-wide text-white">Healthcare Services</h4>
            <ul className="space-y-2.5 text-sm">
              {SERVICES.map((s) => (
                <li key={s.label}><Link to={s.to} className="transition hover:text-white">{s.label}</Link></li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} MedsSeva. All rights reserved. Serving Nagpur, Maharashtra.</p>
          <div className="flex gap-5">
            <a href="#/" className="transition hover:text-white">Privacy Policy</a>
            <a href="#/" className="transition hover:text-white">Terms & Conditions</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
