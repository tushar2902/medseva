import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { toast } from 'sonner';
import { Package, CheckCircle2, Circle, ChevronLeft, MapPin, CreditCard, FileWarning, FlaskConical } from 'lucide-react';
import { QUERY_KEYS } from '@/common/queryKeys';
import { orderService } from '@/services/order.service';
import { ROUTES } from '@/constants/routes';
import { MESSAGES } from '@/constants/messages';
import { formatCurrency, formatDate, formatTime } from '@/common/utils';
import { ORDER_STATUSES, ORDER_STATUS_LABELS } from '@/common/mockData';
import Loader from '@/components/ui/Loader';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';

export default function OrderDetailsPage() {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data: order, isLoading, isError } = useQuery({
    queryKey: [QUERY_KEYS.order, orderId],
    queryFn: () => orderService.getOrderById(orderId),
  });

  const advanceMutation = useMutation({
    mutationFn: () => orderService.advanceStatus(order.id),
    onSuccess: (updated) => {
      queryClient.setQueryData([QUERY_KEYS.order, orderId], updated);
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.orders] });
      toast.success(`Status updated to "${ORDER_STATUS_LABELS[updated.status]}"`);
    },
  });

  if (isLoading) return <Loader className="py-32" label="Loading order…" />;

  if (isError || !order) {
    return (
      <div className="container-app py-24 text-center">
        <h1 className="mb-3 text-2xl font-extrabold text-navy-900">Order not found</h1>
        <p className="mb-6 text-sm text-subtle">This order doesn't exist on this device.</p>
        <button onClick={() => navigate(ROUTES.ORDERS)} className="h-11 rounded-xl bg-primary-600 px-6 text-sm font-bold text-white">
          View my orders
        </button>
      </div>
    );
  }

  const statusIndex = ORDER_STATUSES.indexOf(order.status);
  const isDelivered = order.status === 'DELIVERED';

  return (
    <div className="container-app py-8">
      <button onClick={() => navigate(ROUTES.ORDERS)} className="mb-6 flex items-center gap-1.5 text-sm font-semibold text-subtle transition hover:text-primary-600">
        <ChevronLeft className="h-4 w-4" /> All orders
      </button>

      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="flex items-center gap-2.5 text-2xl font-extrabold text-navy-900 sm:text-3xl">
            <Package className="h-7 w-7 text-primary-600" /> {order.orderNumber}
          </h1>
          <p className="mt-1 text-sm text-subtle">Placed on {formatDate(order.createdAt)} at {formatTime(order.createdAt)}</p>
        </div>
        <Badge tone={isDelivered ? 'green' : 'red'} size="md">{ORDER_STATUS_LABELS[order.status]}</Badge>
      </div>

      <div className="mb-6 rounded-2xl border border-primary-200 bg-primary-50/60 px-5 py-3 text-xs font-medium text-primary-700">
        {MESSAGES.TRACKING_SIMULATED}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
        <div className="space-y-6">
          <section className="rounded-2xl border border-hairline bg-white p-6 shadow-card">
            <h2 className="mb-6 text-lg font-bold text-body">Order Tracking</h2>
            <ol className="relative ml-3 space-y-8 border-l-2 border-dashed border-hairline">
              {ORDER_STATUSES.map((status, i) => {
                const done = i <= statusIndex;
                const current = i === statusIndex;
                return (
                  <li key={status} className="relative flex items-start gap-4">
                    <span
                      className={`absolute -left-[9.5px] top-0 flex h-5 w-5 items-center justify-center rounded-full ${
                        done ? 'bg-success-500 text-white' : 'border-2 border-hairline bg-white text-slate-300'
                      }`}
                    >
                      {done ? <CheckCircle2 className="h-3.5 w-3.5" /> : <Circle className="h-2 w-2 fill-current" />}
                    </span>
                    <div className="ml-6">
                      <p className={`text-sm font-bold ${done ? 'text-body' : 'text-slate-400'}`}>{ORDER_STATUS_LABELS[status]}</p>
                      {current && <p className="mt-0.5 text-xs font-medium text-success-600">Current status</p>}
                      {i === 0 && done && (
                        <p className="mt-0.5 text-xs text-subtle">{formatDate(order.createdAt)} at {formatTime(order.createdAt)}</p>
                      )}
                    </div>
                  </li>
                );
              })}
            </ol>
            {!isDelivered && (
              <Button
                variant="outline"
                size="sm"
                className="mt-6"
                loading={advanceMutation.isPending}
                onClick={() => advanceMutation.mutate()}
              >
                Simulate next status
              </Button>
            )}
          </section>

          <section className="rounded-2xl border border-hairline bg-white p-6 shadow-card">
            <h2 className="mb-4 text-lg font-bold text-body">Items ({order.items.length})</h2>
            <ul className="space-y-3">
              {order.items.map((item) => (
                <li key={item.id} className="flex items-center gap-3 rounded-xl bg-slate-50 p-3">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-white">
                    {item.image ? <img src={item.image} alt="" className="h-full w-full object-contain p-1" /> : <Package className="h-4 w-4 text-slate-300" />}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-semibold text-body">{item.name}</span>
                    <span className="text-xs text-subtle">Qty {item.quantity} · {item.packSize}</span>
                  </span>
                  <span className="text-sm font-bold text-body">{formatCurrency(item.discountedPrice * item.quantity)}</span>
                </li>
              ))}
            </ul>
            {order.prescriptionFileName && (
              <p className="mt-4 flex items-center gap-2 rounded-xl bg-amber-50 px-3.5 py-2.5 text-xs font-medium text-amber-700">
                <FileWarning className="h-4 w-4" /> Prescription uploaded: {order.prescriptionFileName}
              </p>
            )}
          </section>
        </div>

        <aside className="space-y-6">
          <div className="rounded-2xl border border-hairline bg-white p-6 shadow-card">
            <h2 className="mb-4 flex items-center gap-2 text-base font-bold text-body">
              <MapPin className="h-4 w-4 text-primary-600" /> Delivery Address
            </h2>
            <address className="text-sm not-italic leading-relaxed text-subtle">
              <b className="text-body">{order.address?.fullName}</b><br />
              {order.address?.house}, {order.address?.street}<br />
              {order.address?.city}, {order.address?.state} - {order.address?.pincode}<br />
              Mob: {order.address?.mobile}
              {order.address?.note && <><br /><span className="text-xs">Note: {order.address.note}</span></>}
            </address>
          </div>

          <div className="rounded-2xl border border-hairline bg-white p-6 shadow-card">
            <h2 className="mb-4 flex items-center gap-2 text-base font-bold text-body">
              <CreditCard className="h-4 w-4 text-primary-600" /> Payment & Summary
            </h2>
            <p className="mb-3 text-sm text-subtle">
              {order.paymentMethod === 'COD' ? 'Cash on Delivery' : 'UPI Payment'}
              {order.paymentDetails?.paymentId && (
                <span className="mt-1 block text-xs font-semibold text-primary-700">
                  Paid (Test Mode) · {order.paymentDetails.paymentId}
                </span>
              )}
            </p>
            <div className="space-y-2 border-t border-hairline pt-3 text-sm">
              <div className="flex justify-between text-subtle"><span>Subtotal</span><span>{formatCurrency(order.subtotal)}</span></div>
              <div className="flex justify-between text-subtle"><span>Discount</span><span className="text-success-600">-{formatCurrency(order.discount)}</span></div>
              <div className="flex justify-between text-subtle"><span>Delivery</span><span>{order.deliveryFee === 0 ? 'FREE' : formatCurrency(order.deliveryFee)}</span></div>
              <div className="flex justify-between border-t border-hairline pt-2.5 text-base font-extrabold text-body">
                <span>Total</span><span>{formatCurrency(order.totalAmount)}</span>
              </div>
            </div>
          </div>

          <Link to={ROUTES.PRODUCTS} className="flex h-12 items-center justify-center gap-2 rounded-xl bg-primary-600 text-sm font-bold text-white transition hover:bg-primary-700">
            <FlaskConical className="h-4 w-4" /> Continue Shopping
          </Link>
        </aside>
      </div>
    </div>
  );
}
