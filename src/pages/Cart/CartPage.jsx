import { useMemo } from 'react';
import { Minus, Plus, Trash2, ShoppingBag, FileWarning } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { formatCurrency } from '@/common/utils';
import { ROUTES } from '@/constants/routes';
import { useCartStore } from '@/store/cartStore';
import EmptyState from '@/components/ui/EmptyState';

export default function CartPage() {
  const navigate = useNavigate();
  const items = useCartStore((s) => s.items);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const totals = useMemo(() => {
    const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
    const discount = items.reduce((sum, i) => sum + (i.price - i.discountedPrice) * i.quantity, 0);
    const payable = items.reduce((sum, i) => sum + i.discountedPrice * i.quantity, 0);
    return { subtotal, discount, payable };
  }, [items]);

  if (items.length === 0) {
    return (
      <div className="container-app py-16">
        <EmptyState
          icon={ShoppingBag}
          title="Your cart is empty"
          description="Browse our range of medicines, wellness products and devices."
          action={
            <button onClick={() => navigate(ROUTES.PRODUCTS)} className="h-11 rounded-xl bg-primary-600 px-6 text-sm font-bold text-white hover:bg-primary-700">
              Browse Products
            </button>
          }
        />
      </div>
    );
  }

  return (
    <div className="container-app py-8">
      <h1 className="mb-8 text-2xl font-extrabold text-navy-900 sm:text-3xl">Shopping Cart</h1>
      <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
        <ul className="space-y-4">
          {items.map((item) => (
            <li key={item.id} className="flex gap-4 rounded-2xl border border-hairline bg-white p-4 shadow-card">
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl bg-slate-50">
                {item.image ? (
                  <img src={item.image} alt="" className="h-full w-full rounded-xl object-contain p-1" />
                ) : (
                  <ShoppingBag className="h-6 w-6 text-slate-300" />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-bold text-body">{item.name}</p>
                <p className="text-xs text-subtle">{item.packSize}</p>
                {item.requiresPrescription && (
                  <p className="mt-1 flex items-center gap-1 text-xs font-semibold text-amber-600">
                    <FileWarning className="h-3.5 w-3.5" /> Prescription required
                  </p>
                )}
                <div className="mt-3 flex items-center justify-between">
                  <div className="flex items-center rounded-xl border border-hairline">
                    <button onClick={() => updateQuantity(item.id, item.quantity - 1)} aria-label="Decrease" className="flex h-9 w-9 items-center justify-center text-subtle hover:text-primary-600"><Minus className="h-4 w-4" /></button>
                    <span className="w-8 text-center text-sm font-bold">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)} aria-label="Increase" className="flex h-9 w-9 items-center justify-center text-subtle hover:text-primary-600"><Plus className="h-4 w-4" /></button>
                  </div>
                  <div className="text-right">
                    <p className="text-base font-extrabold text-body">{formatCurrency(item.discountedPrice * item.quantity)}</p>
                    {item.price > item.discountedPrice && (
                      <p className="text-xs text-slate-400 line-through">{formatCurrency(item.price * item.quantity)}</p>
                    )}
                  </div>
                </div>
              </div>
              <button onClick={() => removeItem(item.id)} aria-label="Remove item" className="self-start text-slate-300 transition hover:text-error-500">
                <Trash2 className="h-5 w-5" />
              </button>
            </li>
          ))}
        </ul>

        <aside className="lg:sticky lg:top-40 lg:self-start">
          <div className="rounded-2xl border border-hairline bg-white p-6 shadow-card">
            <h2 className="mb-4 text-base font-bold text-body">Price Summary</h2>
            <div className="space-y-2.5 text-sm">
              <div className="flex justify-between text-subtle"><span>Subtotal</span><span>{formatCurrency(totals.subtotal)}</span></div>
              <div className="flex justify-between text-subtle"><span>Total discount</span><span className="text-success-600">-{formatCurrency(totals.discount)}</span></div>
              <div className="flex justify-between border-t border-hairline pt-3 text-base font-extrabold text-body">
                <span>Payable</span><span>{formatCurrency(totals.payable)}</span>
              </div>
            </div>
            <button onClick={() => navigate(ROUTES.CHECKOUT)} className="mt-6 h-12 w-full rounded-xl bg-primary-600 text-sm font-bold text-white transition hover:bg-primary-700">
              Proceed to Checkout
            </button>
            <button onClick={() => navigate(ROUTES.PRODUCTS)} className="mt-3 h-11 w-full rounded-xl border border-hairline text-sm font-semibold text-body transition hover:border-primary-600 hover:text-primary-600">
              Continue Shopping
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}
