import { useParams, Link, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { FlaskConical, Stethoscope, HeartHandshake, Droplet, CheckCircle2, ArrowLeft, ArrowRight, Phone } from 'lucide-react';
import { ROUTES } from '@/constants/routes';
import { HEALTHCARE_SERVICES } from '@/features/services/data/services';
import { SUPPORT } from '@/common/mockData';
import { formatCurrency } from '@/common/utils';
import EmptyState from '@/components/ui/EmptyState';

const ICONS = { FlaskConical, Stethoscope, HeartHandshake, Droplet };

export default function ServiceDetailPage() {
  const { serviceSlug } = useParams();
  const navigate = useNavigate();
  const svc = HEALTHCARE_SERVICES.find((s) => s.slug === serviceSlug);

  if (!svc) {
    return (
      <div className="container-app py-16">
        <EmptyState
          title="Service not found"
          description="The service you're looking for doesn't exist."
          action={
            <button onClick={() => navigate(ROUTES.SERVICES)} className="h-11 rounded-xl bg-primary-600 px-6 text-sm font-bold text-white">
              All services
            </button>
          }
        />
      </div>
    );
  }

  const Icon = ICONS[svc.icon];

  return (
    <div className="container-app py-8">
      <Link to={ROUTES.SERVICES} className="mb-6 inline-flex items-center gap-1.5 text-sm font-semibold text-subtle transition hover:text-primary-600">
        <ArrowLeft className="h-4 w-4" /> All services
      </Link>

      <div className="overflow-hidden rounded-3xl p-8 sm:p-12" style={{ backgroundColor: svc.bg }}>
        <div className="relative max-w-2xl">
          <span className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-soft" style={{ color: svc.color }}>
            <Icon className="h-6 w-6" />
          </span>
          <h1 className="mb-2 text-3xl font-extrabold text-navy-900 sm:text-4xl">{svc.name}</h1>
          <p className="mb-3 text-base font-bold" style={{ color: svc.color }}>{svc.tagline}</p>
          <p className="text-sm leading-relaxed text-subtle sm:text-base">{svc.description}</p>
        </div>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_340px]">
        <div>
          <h2 className="mb-5 text-xl font-extrabold text-body">What's included</h2>
          <div className="mb-8 grid gap-3 sm:grid-cols-2">
            {svc.highlights.map((h) => (
              <p key={h} className="flex items-center gap-2.5 rounded-xl border border-hairline bg-white px-4 py-3.5 text-sm font-medium text-body shadow-soft">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-success-500" /> {h}
              </p>
            ))}
          </div>

          <h2 className="mb-5 text-xl font-extrabold text-body">{svc.name === 'Blood Bank' ? 'Blood products' : 'Popular packages'}</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {svc.packages.map((pkg) => (
              <div key={pkg.name} className="rounded-2xl border border-hairline bg-white p-5 shadow-card">
                <h3 className="mb-1 text-base font-bold text-body">{pkg.name}</h3>
                <p className="mb-3 text-xs text-subtle">{pkg.tests ? `${pkg.tests} tests included` : pkg.detail}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-baseline gap-2">
                    <span className="text-lg font-extrabold text-navy-900">
                      {pkg.price ? formatCurrency(pkg.price) : 'Available'}
                    </span>
                    {pkg.oldPrice && <span className="text-xs text-slate-400 line-through">{formatCurrency(pkg.oldPrice)}</span>}
                  </div>
                  <button
                    onClick={() => toastComingSoon(pkg.name)}
                    className="h-9 rounded-lg px-4 text-xs font-bold text-white transition hover:opacity-90"
                    style={{ backgroundColor: svc.color }}
                  >
                    {pkg.info || 'Book Now'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <aside className="space-y-4 lg:sticky lg:top-40 lg:self-start">
          <div className="rounded-2xl bg-navy-900 p-6">
            <h3 className="mb-2 text-lg font-extrabold text-white">Need help booking?</h3>
            <p className="mb-5 text-sm leading-relaxed text-slate-400">
              Our care team can help you choose the right package and schedule a visit.
            </p>
            <a
              href={`tel:${SUPPORT.phone.replace(/\s/g, '')}`}
              className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-primary-600 text-sm font-bold text-white transition hover:bg-primary-700"
            >
              <Phone className="h-4 w-4" /> Call to Book
            </a>
            <p className="mt-3 text-center text-[11px] text-slate-500">Available 8 AM - 10 PM, all days</p>
          </div>
          <Link
            to={ROUTES.HOME}
            className="flex h-12 items-center justify-center gap-2 rounded-xl border-2 border-navy-900 text-sm font-bold text-navy-900 transition hover:bg-navy-900 hover:text-white"
          >
            Order Medicines <ArrowRight className="h-4 w-4" />
          </Link>
        </aside>
      </div>
    </div>
  );
}
function toastComingSoon(name) {
  toast.info(`${name} — online booking coming soon`, {
    description: 'Please call our care team to schedule this service for now.',
  });
}
