import { useNavigate } from 'react-router-dom';
import { TicketPercent, ChevronRight } from 'lucide-react';
import { ROUTES } from '@/constants/routes';
import { OFFERS } from '@/common/mockData';

export default function OfferBanners() {
  const navigate = useNavigate();
  return (
    <section className="container-app grid gap-4 py-8 sm:grid-cols-2">
      {OFFERS.map((offer) => (
        <button
          key={offer.id}
          onClick={() => navigate(ROUTES.PRODUCTS)}
          className="group relative flex items-center gap-4 overflow-hidden rounded-2xl p-6 text-left transition hover:shadow-card-hover"
          style={{ backgroundColor: offer.accent }}
        >
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white">
            <TicketPercent className="h-6 w-6" />
          </span>
          <div className="min-w-0 flex-1 text-white">
            <p className="text-base font-extrabold">{offer.title}</p>
            <p className="mt-0.5 truncate text-xs text-white/80">{offer.description}</p>
            <p className="mt-1.5 inline-block rounded-md bg-white/20 px-2 py-0.5 text-[11px] font-bold tracking-wide">{offer.code}</p>
          </div>
          <ChevronRight className="h-5 w-5 shrink-0 text-white/70 transition-transform group-hover:translate-x-1" />
          <div className="pointer-events-none absolute -right-6 -top-10 h-32 w-32 rounded-full bg-white/10" />
        </button>
      ))}
    </section>
  );
}
