import { useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Minus, Plus, Trash2, ShoppingBag, Truck, FileWarning, ArrowRight } from 'lucide-react';
import { ROUTES } from '@/constants/routes';
import { formatCurrency } from '@/common/utils';
import { DELIVERY_CONFIG } from '@/common/mockData';
import { MESSAGES } from '@/constants/messages';
import { useCartStore, computeCartTotals } from '@/store/cartStore';
import { useAppStore } from '@/store/authStore';
import PrescriptionUpload from '@/features/prescriptions/components/PrescriptionUpload';

export default function CartDrawer() {
  const navigate = useNavigate();
  const isOpen = useAppStore((s) => s.isCartDrawerOpen);
  const close = useAppStore((s) => s.closeCartDrawer);
  const items = useCartStore((s) => s.items);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const totals = useMemo(() => computeCartTotals(items), [items]);

  useEffect(() => {
    if (!isOpen) return undefined;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  if (!isOpen) return null;

  const needsRx = items.some((i) => i.requiresPrescription);
  const freeDeliveryRemaining = Math.max(0, DELIVERY_CONFIG.freeDeliveryThreshold - (totals.total - totals.deliveryFee));
  const progress = Math.min(100, ((totals.total - totals.deliveryFee) / DELIVERY_CONFIG.freeDeliveryThreshold) * 100);

  const goTo = (path) => { close(); navigate(path); };

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Shopping cart">
      <div className="absolute inset-0 bg-navy-900/60 animate-fade-in" onClick={close} />
      <aside className="absolute right-0 top-0 flex h-full w-[420px] max-w-[92vw] flex-col bg-surface shadow-drawer animate-slide-in-right">
        <header className="flex items-center justify-between border-b border-hairline bg-white px-5 py-4">
          <h2 className="flex items-center gap-2 text-base font-bold text-body">
            <ShoppingBag className="h-5 w-5 text-primary-600" />
            Your Cart
            {items.length > 0 && <span className="rounded-full bg-primary-50 px-2 py-0.5 text-xs font-bold text-primary-600">{items.length}</span>}
          </h2>
          <button onClick={close} aria-label="Close cart" className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 transition hover:bg-slate-200">
            <X className="h-4 w-4" />
          </button>
        </header>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
            <span className="flex h-20 w-20 items-center justify-center rounded-full bg-slate-100">
              <ShoppingBag className="h-9 w-9 text-slate-300" />
            </span>
            <div>
              <p className="text-lg font-bold text-body">{MESSAGES.EMPTY_CART}</p>
              <p className="mt-1 text-sm text-subtle">Browse our products and add items you need.</p>
            </div>
            <button onClick={() => goTo(ROUTES.PRODUCTS)} className="h-11 rounded-xl bg-primary-600 px-6 text-sm font-semibold text-white transition hover:bg-primary-700">
              Browse Products
            </button>
          </div>
        ) : (
          <>
            <div className="border-b border-hairline bg-success-50 px-5 py-3">
              {freeDeliveryRemaining > 0 ? (
                <p className="mb-2 text-xs font-medium text-success-700">
                  Add <b>{formatCurrency(freeDeliveryRemaining)}</b> more for FREE delivery
                </p>
              ) : (
                <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-success-700">
                  <Truck className="h-3.5 w-3.5" /> You've unlocked FREE delivery!
                </p>
              )}
              <div className="h-1.5 overflow-hidden rounded-full bg-white">
                <div className="h-full rounded-full bg-success-500 transition-all duration-500" style={{ width: `${progress}%` }} />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4">
              <div className="mb-4 rounded-xl border border-hairline bg-white p-3.5">
                <p className="text-xs font-semibold uppercase tracking-wide text-subtle">Fulfilling pharmacy</p>
                <p className="mt-1 text-sm font-bold text-body">Wellness Forever · Dharampeth, Nagpur</p>
                <p className="text-xs text-subtle">Verified pharmacy · Delivery in 30-60 minutes</p>
              </div>

              <ul className="space-y-3">
                {items.map((item) => (
                  <li key={item.id} className="flex gap-3 rounded-xl border border-hairline bg-white p-3">
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-lg bg-slate-50">
                      {item.image ? (
                        <img src={item.image} alt="" className="h-full w-full rounded-lg object-contain p-1" />
                      ) : (
                        <ShoppingBag className="h-5 w-5 text-slate-300" />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-body">{item.name}</p>
                      <p className="text-xs text-subtle">{item.packSize}</p>
                      {item.requiresPrescription && (
                        <p className="mt-0.5 flex items-center gap-1 text-[11px] font-semibold text-amber-600">
                          <FileWarning className="h-3 w-3" /> Prescription required
                        </p>
                      )}
                      <div className="mt-2 flex items-center justify-between">
                        <div className="flex items-center rounded-lg border border-hairline">
                          <button onClick={() => updateQuantity(item.id, item.quantity - 1)} aria-label="Decrease quantity" className="flex h-7 w-7 items-center justify-center text-subtle hover:text-primary-600"><Minus className="h-3 w-3" /></button>
                          <span className="w-7 text-center text-sm font-semibold">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.id, item.quantity + 1)} aria-label="Increase quantity" className="flex h-7 w-7 items-center justify-center text-subtle hover:text-primary-600"><Plus className="h-3 w-3" /></button>
                        </div>
                        <span className="text-sm font-bold text-body">{formatCurrency(item.discountedPrice * item.quantity)}</span>
                      </div>
                    </div>
                    <button onClick={() => removeItem(item.id)} aria-label="Remove item" className="self-start text-slate-300 transition hover:text-error-500">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </li>
                ))}
              </ul>

              {needsRx && (
                <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4">
                  <p className="mb-1 flex items-center gap-1.5 text-sm font-bold text-amber-700">
                    <FileWarning className="h-4 w-4" /> Prescription needed
                  </p>
                  <p className="mb-3 text-xs text-amber-700">Your cart has prescription medicines. Upload a valid prescription to proceed.</p>
                  <PrescriptionUpload file={null} onChange={() => {}} />
                </div>
              )}
            </div>

            <footer className="border-t border-hairline bg-white px-5 py-4">
              <div className="mb-1 flex justify-between text-sm text-subtle">
                <span>Subtotal</span><span>{formatCurrency(totals.subtotal)}</span>
              </div>
              <div className="mb-1 flex justify-between text-sm text-subtle">
                <span>Discount</span><span className="text-success-600">-{formatCurrency(totals.discount)}</span>
              </div>
              <div className="mb-3 flex justify-between text-sm text-subtle">
                <span>Delivery {totals.deliveryFee === 0 && <b className="text-success-600">(Free)</b>}</span>
                <span>{totals.deliveryFee === 0 ? formatCurrency(0) : formatCurrency(totals.deliveryFee)}</span>
              </div>
              <div className="mb-4 flex justify-between border-t border-hairline pt-3 text-base font-extrabold text-body">
                <span>Total</span><span>{formatCurrency(totals.total)}</span>
              </div>
              <button
                onClick={() => goTo(ROUTES.CHECKOUT)}
                className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary-600 text-sm font-bold text-white transition hover:bg-primary-700"
              >
                Proceed to Checkout <ArrowRight className="h-4 w-4" />
              </button>
            </footer>
          </>
        )}
      </aside>
    </div>
  );
}
