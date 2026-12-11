import { MessageCircle, Phone, Mail } from 'lucide-react';
import { SUPPORT } from '@/common/mockData';

export default function SupportSection() {
  return (
    <section className="container-app py-8">
      <div className="grid items-center gap-5 rounded-3xl border border-primary-200 bg-white p-5 shadow-card sm:gap-6 sm:p-8 lg:grid-cols-2">
        <div className="min-w-0">
          <h2 className="mb-1.5 text-xl font-extrabold text-navy-900 underline decoration-primary-600/40 underline-offset-4 sm:text-2xl">
            Need Help? We&apos;re Just A Click Away.
          </h2>
          <p className="text-sm font-medium text-subtle">
            Need Help Ordering... Our Nagpur-based care team is available 24x7 to assist with medicines, prescriptions, or lab bookings.
          </p>
          <p className="mt-3 flex items-center gap-2 break-all text-xs font-medium text-subtle">
            <Mail className="h-4 w-4 shrink-0 text-primary-600" /> {SUPPORT.email}
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:items-center lg:justify-end">
          <a
            href={`https://wa.me/${SUPPORT.whatsapp.replace(/\D/g, '')}`}
            target="_blank"
            rel="noreferrer"
            className="flex h-12 items-center justify-center gap-2 rounded-xl bg-primary-600 px-6 text-sm font-bold text-white transition hover:bg-primary-700"
          >
            <MessageCircle className="h-5 w-5" /> WhatsApp
          </a>
          <a
            href={`tel:${SUPPORT.phone.replace(/\s/g, '')}`}
            className="flex h-12 items-center justify-center gap-2 rounded-xl border-2 border-navy-900 px-6 text-sm font-bold text-navy-900 transition hover:bg-navy-900 hover:text-white"
          >
            <Phone className="h-5 w-5" /> Call to Order
          </a>
        </div>
      </div>
    </section>
  );
}
