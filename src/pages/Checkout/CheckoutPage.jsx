import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useQuery } from '@tanstack/react-query';
import { toast } from 'sonner';
import {
  MapPin, FileWarning, CreditCard, ShoppingBag, Banknote, Smartphone, ArrowLeft, CheckCircle2,
} from 'lucide-react';
import { checkoutFormSchema } from '@/features/checkout/schemas/checkout.schema';
import { PAYMENT_METHODS } from '@/common/mockData';
import { DELIVERY_CONFIG } from '@/common/mockData';
import { QUERY_KEYS } from '@/common/queryKeys';
import { productService } from '@/services/product.service';
import { orderService } from '@/services/order.service';
import { useCartStore, computeCartTotals } from '@/store/cartStore';
import { useAuthStore, useAppStore } from '@/store/authStore';
import { ROUTES } from '@/constants/routes';
import { MESSAGES } from '@/constants/messages';
import { formatCurrency } from '@/common/utils';
import { getStorageItem, setStorageItem } from '@/common/storage';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import PrescriptionUpload from '@/features/prescriptions/components/PrescriptionUpload';
import EmptyState from '@/components/ui/EmptyState';
import UpiPaymentModal from '@/features/checkout/components/UpiPaymentModal';

const ADDRESSES_KEY = 'medsseva:addresses';

function AddressSection({ register, errors, savedAddresses, selectedAddressIdx, onSelectSavedAddress }) {
  return (
    <section className="rounded-2xl border border-hairline bg-white p-6 shadow-card">
      <h2 className="mb-1 flex items-center gap-2 text-lg font-bold text-body">
        <MapPin className="h-5 w-5 text-primary-600" /> Delivery Address
      </h2>
      <p className="mb-5 text-sm text-subtle">Where should we deliver your order?</p>

      {savedAddresses.length > 0 && (
        <div className="mb-5">
          <p className="mb-2.5 text-xs font-bold uppercase tracking-wide text-subtle">
            Saved Addresses (tap to autofill)
          </p>
          <div className="grid gap-2.5 sm:grid-cols-2">
            {savedAddresses.map((addr, idx) => {
              const isSelected = selectedAddressIdx === idx;
              return (
                <button
                  key={`${addr.house}-${addr.pincode}-${idx}`}
                  type="button"
                  onClick={() => onSelectSavedAddress(addr, idx)}
                  className={`flex flex-col items-start rounded-xl border p-3.5 text-left transition ${
                    isSelected
                      ? 'border-primary-600 bg-primary-50/60 ring-1 ring-primary-600/30'
                      : 'border-hairline bg-surface hover:border-primary-400 hover:bg-white'
                  }`}
                >
                  <div className="flex w-full items-center justify-between gap-2">
                    <span className="truncate text-sm font-bold text-body">{addr.fullName}</span>
                    {isSelected && <CheckCircle2 className="h-4 w-4 shrink-0 text-primary-600" />}
                  </div>
                  <span className="mt-0.5 line-clamp-2 text-xs text-subtle">
                    {addr.house}, {addr.street}, {addr.city}, {addr.state} - {addr.pincode}
                  </span>
                  <span className="mt-1 text-[11px] font-semibold text-primary-700">Mob: {addr.mobile}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <Input label="Full name" placeholder="Recipient's full name" error={errors.fullName?.message} {...register('fullName')} />
        <Input label="Mobile number" type="tel" placeholder="10-digit mobile number" error={errors.mobile?.message} {...register('mobile')} />
        <Input label="House / Building" placeholder="Flat, house no., building" error={errors.house?.message} {...register('house')} />
        <Input label="Street / Area" placeholder="Street, locality, area" error={errors.street?.message} {...register('street')} />
        <Input label="City" placeholder="City" error={errors.city?.message} {...register('city')} />
        <Input label="State" placeholder="State" error={errors.state?.message} {...register('state')} />
        <Input label="PIN code" placeholder="6-digit PIN" error={errors.pincode?.message} {...register('pincode')} />
        <Input label="Delivery note (optional)" placeholder="Landmark, gate code, etc." error={errors.note?.message} {...register('note')} />
      </div>
    </section>
  );
}

function PaymentSection({ register, errors, watched }) {
  return (
    <section className="rounded-2xl border border-hairline bg-white p-6 shadow-card">
      <h2 className="mb-1 flex items-center gap-2 text-lg font-bold text-body">
        <CreditCard className="h-5 w-5 text-primary-600" /> Payment Method
      </h2>
      <p className="mb-5 text-sm text-subtle">Choose how you'd like to pay on delivery.</p>
      <div className="grid gap-3 sm:grid-cols-2">
        {PAYMENT_METHODS.map((method) => {
          const Icon = method.id === 'COD' ? Banknote : Smartphone;
          return (
            <label key={method.id} className="cursor-pointer">
              <input type="radio" value={method.id} className="peer sr-only" {...register('paymentMethod')} />
              <span className="flex items-start gap-3 rounded-2xl border border-hairline bg-white p-4 transition peer-checked:border-primary-600 peer-checked:bg-primary-50/50 peer-checked:ring-1 peer-checked:ring-primary-600/40">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-body">
                  <Icon className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-sm font-bold text-body">{method.label}</span>
                  <span className="block text-xs text-subtle">{method.description}</span>
                </span>
                {watched?.paymentMethod === method.id && <CheckCircle2 className="ml-auto h-5 w-5 text-primary-600" />}
              </span>
            </label>
          );
        })}
      </div>
      {errors.paymentMethod && <p className="mt-2 text-xs text-error-500">{errors.paymentMethod.message}</p>}
    </section>
  );
}

export default function CheckoutPage() {
  const navigate = useNavigate();
  const user = useAuthStore((s) => s.user);
  const openAuthModal = useAppStore((s) => s.openAuthModal);
  const isLoggedIn = Boolean(user);
  const items = useCartStore((s) => s.items);
  const clearCart = useCartStore((s) => s.clearCart);
  const [prescriptionFile, setPrescriptionFile] = useState(null);
  const [placing, setPlacing] = useState(false);
  const [pendingUpiValues, setPendingUpiValues] = useState(null);
  const [selectedAddressIdx, setSelectedAddressIdx] = useState(null);

  const { data: pastOrders = [] } = useQuery({
    queryKey: [QUERY_KEYS.orders, 'saved-addresses', user?.id],
    queryFn: () => orderService.getOrders(),
    enabled: isLoggedIn,
  });

  const savedAddresses = useMemo(() => {
    const localAddrs = getStorageItem(ADDRESSES_KEY, []);
    const orderAddrs = pastOrders.map((o) => o.address).filter((a) => a && a.house && a.pincode);
    const merged = [];
    for (const addr of [...localAddrs, ...orderAddrs]) {
      if (!merged.some((m) => m.house === addr.house && m.street === addr.street && m.pincode === addr.pincode)) {
        merged.push(addr);
      }
    }
    return merged.slice(0, 5);
  }, [pastOrders]);

  const { register, handleSubmit, watch, setValue, getValues, formState: { errors } } = useForm({
    resolver: zodResolver(checkoutFormSchema),
    defaultValues: {
      fullName: user?.name || '',
      mobile: user?.mobile || '',
      house: '', street: '', city: 'Nagpur', state: 'Maharashtra', pincode: '', note: '',
      paymentMethod: 'COD',
    },
  });

  const handleSelectSavedAddress = (addr, idx) => {
    setSelectedAddressIdx(idx);
    const fields = ['fullName', 'mobile', 'house', 'street', 'city', 'state', 'pincode', 'note'];
    fields.forEach((field) => {
      setValue(field, addr[field] ?? '', { shouldValidate: true, shouldDirty: true });
    });
    toast.success('Address autofilled');
  };

  useEffect(() => {
    if (!user) return;
    if (!getValues('fullName') && user.name) setValue('fullName', user.name);
    if (!getValues('mobile') && user.mobile) setValue('mobile', user.mobile);
  }, [user, getValues, setValue]);

  const watched = watch();
  const totals = computeCartTotals({ items });
  const needsRx = items.some((i) => i.requiresPrescription);

  const { data: products } = useQuery({
    queryKey: [QUERY_KEYS.products, 'checkout-verify'],
    queryFn: () => productService.getAll({ pageSize: 100 }),
  });

  if (items.length === 0) {
    return (
      <div className="container-app py-16">
        <EmptyState
          icon={ShoppingBag}
          title="Nothing to check out"
          description="Your cart is empty. Add some products first."
          action={
            <button onClick={() => navigate(ROUTES.PRODUCTS)} className="h-11 rounded-xl bg-primary-600 px-6 text-sm font-bold text-white hover:bg-primary-700">
              Browse Products
            </button>
          }
        />
      </div>
    );
  }

  const finalizeOrder = async (values, paymentDetails = null) => {
    setPlacing(true);
    try {
      const order = await orderService.createOrder({
        items,
        address: values,
        paymentMethod: values.paymentMethod,
        prescriptionFile,
        paymentDetails,
      });
      const addresses = getStorageItem(ADDRESSES_KEY, []);
      const addressEntry = {
        fullName: values.fullName,
        mobile: values.mobile,
        house: values.house,
        street: values.street,
        city: values.city,
        state: values.state,
        pincode: values.pincode,
        note: values.note || '',
      };
      const deduped = addresses.filter(
        (a) => !(a.house === addressEntry.house && a.street === addressEntry.street && a.pincode === addressEntry.pincode),
      );
      setStorageItem(ADDRESSES_KEY, [addressEntry, ...deduped].slice(0, 5));
      clearCart();
      toast.success(MESSAGES.ORDER_PLACED, { description: `Order ${order.orderNumber} confirmed` });
      navigate(ROUTES.order(order.id), { replace: true });
    } catch (err) {
      toast.error(err.message || MESSAGES.GENERIC_ERROR);
    } finally {
      setPlacing(false);
    }
  };

  const onSubmit = async (values) => {
    if (!isLoggedIn) {
      openAuthModal('login');
      return;
    }
    if (needsRx && !prescriptionFile) {
      toast.error('Please upload your prescription to continue.', { description: 'Your cart contains prescription-required medicines.' });
      return;
    }
    if (values.paymentMethod === 'UPI_ON_DELIVERY') {
      setPendingUpiValues(values);
      return;
    }
    await finalizeOrder(values);
  };

  return (
    <div className="container-app py-8">
      <button onClick={() => navigate(ROUTES.CART)} className="mb-6 flex items-center gap-1.5 text-sm font-semibold text-subtle transition hover:text-primary-600">
        <ArrowLeft className="h-4 w-4" /> Back to cart
      </button>
      <h1 className="mb-8 text-2xl font-extrabold text-navy-900 sm:text-3xl">Checkout</h1>

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
          <div className="space-y-6">
            <AddressSection
              register={register}
              errors={errors}
              savedAddresses={savedAddresses}
              selectedAddressIdx={selectedAddressIdx}
              onSelectSavedAddress={handleSelectSavedAddress}
            />

            {needsRx && (
              <section className="rounded-2xl border border-amber-200 bg-amber-50/60 p-6">
                <h2 className="mb-1 flex items-center gap-2 text-lg font-bold text-amber-700">
                  <FileWarning className="h-5 w-5" /> Prescription Required
                </h2>
                <p className="mb-4 text-sm text-amber-700">
                  Your order contains prescription-required medicines. Please upload a valid prescription. Our pharmacist will verify it before dispatch.
                </p>
                <PrescriptionUpload file={prescriptionFile} onChange={setPrescriptionFile} />
              </section>
            )}

            {isLoggedIn && <PaymentSection register={register} errors={errors} watched={watched} />}
          </div>

          <aside className="lg:sticky lg:top-40 lg:self-start">
            <div className="rounded-2xl border border-hairline bg-white p-6 shadow-card">
              <h2 className="mb-4 text-base font-bold text-body">Order Summary</h2>
              <ul className="mb-4 max-h-64 space-y-3 overflow-y-auto">
                {items.map((item) => (
                  <li key={item.id} className="flex items-center justify-between gap-3 text-sm">
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-medium text-body">{item.name}</span>
                      <span className="text-xs text-subtle">Qty {item.quantity} · {item.packSize}</span>
                    </span>
                    <span className="font-bold text-body">{formatCurrency(item.discountedPrice * item.quantity)}</span>
                  </li>
                ))}
              </ul>
              <div className="space-y-2 border-t border-hairline pt-4 text-sm">
                <div className="flex justify-between text-subtle"><span>Subtotal</span><span>{formatCurrency(totals.subtotal)}</span></div>
                <div className="flex justify-between text-subtle"><span>Discount</span><span className="text-success-600">-{formatCurrency(totals.discount)}</span></div>
                <div className="flex justify-between text-subtle">
                  <span>Delivery</span>
                  <span>{totals.deliveryFee === 0 ? <b className="text-success-600">FREE</b> : formatCurrency(totals.deliveryFee)}</span>
                </div>
                {totals.deliveryFee > 0 && (
                  <p className="text-xs text-slate-400">Free delivery on orders above {formatCurrency(DELIVERY_CONFIG.freeDeliveryThreshold)}</p>
                )}
                <div className="flex justify-between border-t border-hairline pt-3 text-base font-extrabold text-body">
                  <span>Total payable</span><span>{formatCurrency(totals.total)}</span>
                </div>
              </div>
              {isLoggedIn ? (
                <>
                  <Button type="submit" loading={placing} className="mt-6 w-full" size="lg">
                    {watched?.paymentMethod === 'UPI_ON_DELIVERY'
                      ? `Pay via UPI · ${formatCurrency(totals.total)}`
                      : `Place Order · ${formatCurrency(totals.total)}`}
                  </Button>
                  <p className="mt-3 text-center text-[11px] text-slate-400">
                    {watched?.paymentMethod === 'UPI_ON_DELIVERY'
                      ? 'Opens Razorpay-style test UPI dialog to complete payment.'
                      : 'Payment is collected on delivery. No advance payment needed.'}
                  </p>
                </>
              ) : (
                <>
                  <Button
                    type="button"
                    onClick={() => openAuthModal('login')}
                    className="mt-6 w-full"
                    size="lg"
                  >
                    Sign In
                  </Button>
                  <p className="mt-3 text-center text-[11px] text-slate-400">
                    Please sign in to choose a payment method and place your order.
                  </p>
                </>
              )}
            </div>
          </aside>
        </div>
      </form>

      <UpiPaymentModal
        isOpen={Boolean(pendingUpiValues)}
        amount={totals.total}
        userEmail={user?.email}
        userMobile={pendingUpiValues?.mobile || user?.mobile}
        onClose={() => {
          setPendingUpiValues(null);
          toast.info('UPI payment cancelled');
        }}
        onSuccess={async (paymentDetails) => {
          const values = pendingUpiValues;
          setPendingUpiValues(null);
          if (values) await finalizeOrder(values, paymentDetails);
        }}
      />
    </div>
  );
}
