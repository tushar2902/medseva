import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { useQuery } from '@tanstack/react-query';
import { User, LogOut, Package, MapPin, ShieldCheck, ChevronRight } from 'lucide-react';
import { QUERY_KEYS } from '@/common/queryKeys';
import { orderService } from '@/services/order.service';
import { authService } from '@/services/auth.service';
import { useAuthStore, ROLE_LABELS } from '@/store/authStore';
import { ROUTES } from '@/constants/routes';
import { MESSAGES } from '@/constants/messages';
import { getStorageItem } from '@/common/storage';
import Badge from '@/components/ui/Badge';

export default function ProfilePage() {
  const navigate = useNavigate();
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);

  const { data: orders } = useQuery({
    queryKey: [QUERY_KEYS.orders],
    queryFn: () => orderService.getOrders(),
  });

  const addresses = getStorageItem('medsseva:addresses', []);

  const handleLogout = async () => {
    await authService.logout();
    logout();
    toast.success(MESSAGES.LOGOUT_SUCCESS);
    navigate(ROUTES.HOME);
  };

  if (!user) return null;

  return (
    <div className="container-app py-8">
      <h1 className="mb-8 text-2xl font-extrabold text-navy-900 sm:text-3xl">My Account</h1>

      <div className="grid gap-6 lg:grid-cols-3">
        <section className="rounded-2xl border border-hairline bg-white p-6 shadow-card">
          <div className="mb-5 flex items-center gap-4">
            <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-navy-900 text-xl font-extrabold text-white">
              {user.name?.[0]?.toUpperCase()}
            </span>
            <div>
              <p className="text-lg font-extrabold text-body">{user.name}</p>
              <p className="text-sm text-subtle">{user.email}</p>
              <Badge tone="red" className="mt-1.5">{ROLE_LABELS[user.role] || 'Customer'}</Badge>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-hairline text-sm font-semibold text-error-500 transition hover:bg-error-50"
          >
            <LogOut className="h-4 w-4" /> Sign Out
          </button>
        </section>

        <section className="rounded-2xl border border-hairline bg-white p-6 shadow-card">
          <h2 className="mb-4 flex items-center gap-2 text-base font-bold text-body">
            <User className="h-4 w-4 text-primary-600" /> Account Overview
          </h2>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3">
              <span className="flex items-center gap-2 text-subtle"><Package className="h-4 w-4" /> Total orders</span>
              <span className="font-extrabold text-body">{orders?.length || 0}</span>
            </li>
            <li className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3">
              <span className="flex items-center gap-2 text-subtle"><MapPin className="h-4 w-4" /> Saved addresses</span>
              <span className="font-extrabold text-body">{addresses.length}</span>
            </li>
            <li className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3">
              <span className="flex items-center gap-2 text-subtle"><ShieldCheck className="h-4 w-4" /> Account status</span>
              <span className="font-bold text-success-600">Active</span>
            </li>
          </ul>
        </section>

        <section className="rounded-2xl border border-hairline bg-white p-6 shadow-card">
          <h2 className="mb-4 text-base font-bold text-body">Quick Actions</h2>
          <ul className="space-y-2">
            {[
              { label: 'View my orders', to: ROUTES.ORDERS },
              { label: 'Browse products', to: ROUTES.PRODUCTS },
              { label: 'Explore services', to: ROUTES.SERVICES },
              { label: 'Mental wellness check', to: ROUTES.MENTAL_WELLNESS },
            ].map((action) => (
              <li key={action.label}>
                <button
                  onClick={() => navigate(action.to)}
                  className="flex w-full items-center justify-between rounded-xl px-4 py-3 text-left text-sm font-medium text-body transition hover:bg-slate-50"
                >
                  {action.label} <ChevronRight className="h-4 w-4 text-slate-300" />
                </button>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
