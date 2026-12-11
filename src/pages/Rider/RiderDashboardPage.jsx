import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import {
  Bike, LogOut, MapPin, Phone, Package, CheckCircle2, Truck, Clock, IndianRupee,
} from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import { authService } from '@/services/auth.service';
import { roleDashboardService } from '@/services/roleDashboard.service';
import { ORDER_STATUS_LABELS } from '@/common/mockData';
import { ROUTES } from '@/constants/routes';
import { formatCurrency, formatDate, formatTime } from '@/common/utils';
import Badge from '@/components/ui/Badge';
import Loader from '@/components/ui/Loader';

export default function RiderDashboardPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const user = useAuthStore((s) => s.user);
  const [isOnline, setIsOnline] = useState(true);

  const { data: orders = [], isLoading } = useQuery({
    queryKey: ['rider', 'orders'],
    queryFn: () => roleDashboardService.getRiderOrders(),
  });

  const statusMutation = useMutation({
    mutationFn: ({ orderId, status }) => roleDashboardService.updateRiderOrderStatus(orderId, status),
    onSuccess: (updated) => {
      queryClient.invalidateQueries({ queryKey: ['rider', 'orders'] });
      toast.success(`Order ${updated.orderNumber} marked as ${ORDER_STATUS_LABELS[updated.status]}`);
    },
    onError: (err) => toast.error(err.message),
  });

  const stats = useMemo(() => {
    const active = orders.filter((o) => o.status !== 'DELIVERED').length;
    const delivered = orders.filter((o) => o.status === 'DELIVERED').length;
    const codPending = orders
      .filter((o) => o.status !== 'DELIVERED' && o.paymentMethod === 'COD')
      .reduce((sum, o) => sum + Number(o.totalAmount || 0), 0);
    return { active, delivered, codPending };
  }, [orders]);

  const handleLogout = async () => {
    await authService.logout();
    navigate(ROUTES.HOME, { replace: true });
  };

  return (
    <div className="min-h-screen bg-surface">
      <header className="border-b border-hairline bg-white shadow-sm">
        <div className="container-app flex h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-600 text-white">
              <Bike className="h-5 w-5" />
            </span>
            <div>
              <p className="text-lg font-extrabold leading-none text-navy-900">
                Meds<span className="text-primary-600">Seva</span>{' '}
                <span className="ml-1 rounded-md bg-amber-50 px-2 py-0.5 text-xs font-bold text-amber-700">
                  Rider Partner
                </span>
              </p>
              <p className="mt-0.5 text-xs text-subtle">Nagpur Express 1-Hour Fleet</p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="inline-flex h-10 items-center gap-2 rounded-xl border border-hairline bg-white px-4 text-sm font-semibold text-error-500 transition hover:bg-error-50"
          >
            <LogOut className="h-4 w-4" /> Sign Out
          </button>
        </div>
      </header>

      <main className="container-app py-8">
        <div className="mb-6 grid gap-6 lg:grid-cols-[320px_1fr]">
          <aside className="space-y-4">
            <section className="rounded-2xl border border-hairline bg-white p-6 shadow-card">
              <div className="mb-4 flex items-center gap-3">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-navy-900 text-xl font-extrabold text-white">
                  {user?.name?.[0]?.toUpperCase() || 'R'}
                </span>
                <div>
                  <h1 className="text-lg font-extrabold text-navy-900">{user?.name}</h1>
                  <p className="text-xs text-subtle">{user?.email}</p>
                  {user?.mobile && <p className="text-xs font-semibold text-primary-700">Mob: {user.mobile}</p>}
                </div>
              </div>

              <div className="space-y-2.5 border-t border-hairline pt-4 text-xs">
                <div className="flex justify-between">
                  <span className="text-subtle">Assigned Zone</span>
                  <span className="font-bold text-body">Dharampeth &amp; Central Nagpur</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-subtle">Vehicle</span>
                  <span className="font-bold text-body">Two-Wheeler Express</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-subtle">SLA Target</span>
                  <span className="font-bold text-primary-700">Within 1 Hour</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsOnline((v) => !v)}
                className={`mt-5 flex h-10 w-full items-center justify-center gap-2 rounded-xl text-xs font-bold transition ${
                  isOnline
                    ? 'bg-primary-50 text-primary-700 ring-1 ring-primary-600/30'
                    : 'bg-slate-100 text-subtle'
                }`}
              >
                <span className={`h-2 w-2 rounded-full ${isOnline ? 'bg-primary-600' : 'bg-slate-400'}`} />
                {isOnline ? 'Online · Accepting Deliveries' : 'On Break · Offline'}
              </button>
            </section>

            <section className="grid grid-cols-3 gap-2.5 lg:grid-cols-1">
              <div className="rounded-2xl border border-hairline bg-white p-4 shadow-card">
                <p className="text-[11px] font-bold uppercase text-subtle">Active Deliveries</p>
                <p className="mt-1 text-2xl font-extrabold text-navy-900">{stats.active}</p>
              </div>
              <div className="rounded-2xl border border-hairline bg-white p-4 shadow-card">
                <p className="text-[11px] font-bold uppercase text-subtle">Completed</p>
                <p className="mt-1 text-2xl font-extrabold text-primary-700">{stats.delivered}</p>
              </div>
              <div className="rounded-2xl border border-hairline bg-white p-4 shadow-card">
                <p className="text-[11px] font-bold uppercase text-subtle">COD To Collect</p>
                <p className="mt-1 flex items-center gap-0.5 text-xl font-extrabold text-amber-700">
                  <IndianRupee className="h-4 w-4" />
                  {stats.codPending.toFixed(0)}
                </p>
              </div>
            </section>
          </aside>

          <section className="rounded-2xl border border-hairline bg-white p-6 shadow-card">
            <h2 className="mb-1 text-lg font-extrabold text-navy-900">Delivery Queue &amp; Order Details</h2>
            <p className="mb-5 text-xs text-subtle">Pick up verified orders and update live delivery status.</p>

            {isLoading ? (
              <Loader label="Loading delivery queue…" />
            ) : orders.length === 0 ? (
              <p className="rounded-xl border border-dashed border-hairline py-12 text-center text-sm text-subtle">
                No delivery orders in the queue right now.
              </p>
            ) : (
              <div className="space-y-4">
                {orders.map((order) => {
                  const delivered = order.status === 'DELIVERED';
                  const outForDelivery = order.status === 'OUT_FOR_DELIVERY';
                  return (
                    <div key={order.id} className="rounded-2xl border border-hairline bg-surface p-5">
                      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <p className="flex items-center gap-2 text-base font-extrabold text-navy-900">
                            <Package className="h-4 w-4 text-primary-600" />
                            {order.orderNumber}
                          </p>
                          <p className="mt-0.5 flex items-center gap-1 text-xs text-subtle">
                            <Clock className="h-3 w-3" /> {formatDate(order.createdAt)} at {formatTime(order.createdAt)}
                          </p>
                        </div>
                        <Badge tone={delivered ? 'green' : outForDelivery ? 'amber' : 'navy'}>
                          {ORDER_STATUS_LABELS[order.status] || order.status}
                        </Badge>
                      </div>

                      <div className="mb-3 rounded-xl border border-hairline bg-white p-3.5 text-xs">
                        <p className="font-bold text-body">{order.address?.fullName}</p>
                        <p className="mt-1 flex items-start gap-1.5 text-subtle">
                          <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary-600" />
                          <span>
                            {order.address?.house}, {order.address?.street}, {order.address?.city}, {order.address?.state} - {order.address?.pincode}
                            {order.address?.note && (
                              <span className="mt-0.5 block font-medium text-amber-700">Note: {order.address.note}</span>
                            )}
                          </span>
                        </p>
                        {order.address?.mobile && (
                          <a
                            href={`tel:${order.address.mobile}`}
                            className="mt-2 inline-flex items-center gap-1.5 font-bold text-primary-700 hover:underline"
                          >
                            <Phone className="h-3.5 w-3.5" /> Call {order.address.mobile}
                          </a>
                        )}
                      </div>

                      <div className="mb-3 flex flex-wrap gap-1.5">
                        {order.items?.map((item) => (
                          <span key={item.id} className="rounded-lg border border-hairline bg-white px-2.5 py-1 text-xs font-medium text-body">
                            {item.name} × {item.quantity}
                          </span>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-3">
                        <div className="text-xs">
                          <span className="font-extrabold text-body">{formatCurrency(order.totalAmount)}</span>
                          <span className="ml-2 text-subtle">
                            {order.paymentMethod === 'COD'
                              ? '· Collect Cash on Delivery'
                              : `· Paid via UPI (${order.paymentDetails?.paymentId || 'Test'})`}
                          </span>
                        </div>

                        {!delivered && (
                          <div className="flex gap-2">
                            {!outForDelivery && (
                              <button
                                type="button"
                                disabled={statusMutation.isPending}
                                onClick={() =>
                                  statusMutation.mutate({ orderId: order.id, status: 'OUT_FOR_DELIVERY' })
                                }
                                className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-navy-900 px-4 text-xs font-bold text-white transition hover:bg-navy-800"
                              >
                                <Truck className="h-3.5 w-3.5" /> Pick Up &amp; Deliver
                              </button>
                            )}
                            <button
                              type="button"
                              disabled={statusMutation.isPending}
                              onClick={() => statusMutation.mutate({ orderId: order.id, status: 'DELIVERED' })}
                              className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-primary-600 px-4 text-xs font-bold text-white transition hover:bg-primary-700"
                            >
                              <CheckCircle2 className="h-3.5 w-3.5" /> Mark Delivered
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}
