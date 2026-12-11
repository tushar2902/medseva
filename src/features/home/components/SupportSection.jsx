import { MessageCircle, Phone, Mail } from 'lucide-react';
import { SUPPORT } from '@/common/mockData';

export default function SupportSection() {
  return (
    <section className="container-app py-10">
      <div className="grid gap-6 rounded-3xl border border-hairline bg-white p-8 shadow-card sm:p-10 lg:grid-cols-2">
        <div>
          <h2 className="mb-2 text-2xl font-extrabold text-navy-900 sm:text-3xl">Need Help? We're Just a Click Away.</h2>
          <p className="text-sm leading-relaxed text-subtle">
            Questions about your order, a medicine, or a service? Our Nagpur-based support team is here every day from 8 AM to 10 PM.
          </p>
          <p className="mt-4 flex items-center gap-2 text-sm text-subtle">
            <Mail className="h-4 w-4 text-primary-600" /> {SUPPORT.email}
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:justify-end lg:items-center">
          <a
            href={`https://wa.me/${SUPPORT.whatsapp.replace(/\D/g, '')}`}
            target="_blank"
            rel="noreferrer"
            className="flex h-12 items-center justify-center gap-2 rounded-xl bg-success-500 px-6 text-sm font-bold text-white transition hover:bg-success-600"
          >
            <MessageCircle className="h-5 w-5" /> Chat on WhatsApp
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
