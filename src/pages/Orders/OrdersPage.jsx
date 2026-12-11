import { useQuery } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { Package, ChevronRight, ShoppingBag } from 'lucide-react';
import { QUERY_KEYS } from '@/common/queryKeys';
import { orderService } from '@/services/order.service';
import { ROUTES } from '@/constants/routes';
import { formatCurrency, formatDate, formatTime } from '@/common/utils';
import { ORDER_STATUS_LABELS } from '@/common/mockData';
import Badge from '@/components/ui/Badge';
import Loader from '@/components/ui/Loader';
import EmptyState from '@/components/ui/EmptyState';
import { useAuthStore } from '@/store/authStore';

const statusTone = (status) => {
  if (status === 'DELIVERED') return 'green';
  if (status === 'OUT_FOR_DELIVERY') return 'amber';
  return 'navy';
};

export default function OrdersPage() {
  const navigate = useNavigate();
  const user = useAuthStore((s) => s.user);

  const { data: orders, isLoading } = useQuery({
    queryKey: [QUERY_KEYS.orders],
    queryFn: () => orderService.getOrders(),
  });

  return (
    <div className="container-app py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-extrabold text-navy-900 sm:text-3xl">My Orders</h1>
        <p className="mt-1 text-sm text-subtle">Hello {user?.name?.split(' ')[0]}, here's your order history.</p>
      </div>

      {isLoading ? (
        <Loader label="Loading your orders…" />
      ) : (orders?.length || 0) === 0 ? (
        <EmptyState
          icon={ShoppingBag}
          title="No orders yet"
          description="When you place your first order, it will show up here."
          action={
            <button onClick={() => navigate(ROUTES.PRODUCTS)} className="h-11 rounded-xl bg-primary-600 px-6 text-sm font-bold text-white hover:bg-primary-700">
              Start Shopping
            </button>
          }
        />
      ) : (
        <ul className="space-y-4">
          {orders.map((order) => (
            <li key={order.id}>
              <button
                onClick={() => navigate(ROUTES.order(order.id))}
                className="group w-full rounded-2xl border border-hairline bg-white p-5 text-left shadow-card transition hover:border-primary-600/40 hover:shadow-card-hover sm:p-6"
              >
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="flex items-center gap-2 text-base font-extrabold text-body">
                      <Package className="h-4 w-4 text-primary-600" /> {order.orderNumber}
                    </p>
                    <p className="mt-0.5 text-xs text-subtle">{formatDate(order.createdAt)} at {formatTime(order.createdAt)}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge tone={statusTone(order.status)}>{ORDER_STATUS_LABELS[order.status]}</Badge>
                    <ChevronRight className="h-4 w-4 text-slate-300 transition group-hover:translate-x-0.5 group-hover:text-primary-600" />
                  </div>
                </div>
                <div className="mb-3 flex flex-wrap gap-2">
                  {order.items.slice(0, 3).map((item) => (
                    <span key={item.id} className="rounded-lg bg-slate-50 px-2.5 py-1 text-xs font-medium text-body">
                      {item.name} × {item.quantity}
                    </span>
                  ))}
                  {order.items.length > 3 && (
                    <span className="rounded-lg bg-slate-50 px-2.5 py-1 text-xs font-medium text-subtle">
                      +{order.items.length - 3} more
                    </span>
                  )}
                </div>
                <div className="flex items-center justify-between border-t border-hairline pt-3 text-sm">
                  <span className="text-subtle">{order.items.length} items · {order.paymentMethod === 'COD' ? 'Cash on Delivery' : 'UPI on Delivery'}</span>
                  <span className="font-extrabold text-body">{formatCurrency(order.totalAmount)}</span>
                </div>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
