import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { Home, ShoppingCart, Package, User } from 'lucide-react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import CartDrawer from '@/components/layout/CartDrawer';
import AuthModal from '@/features/auth/components/AuthModal';
import { ROUTES } from '@/constants/routes';
import { useAppStore, useAuthStore } from '@/store/authStore';
import { useCartStore, selectCartCount } from '@/store/cartStore';

export default function MainLayout() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const user = useAuthStore((s) => s.user);
  const openAuthModal = useAppStore((s) => s.openAuthModal);
  const openCartDrawer = useAppStore((s) => s.openCartDrawer);
  const cartCount = useCartStore(selectCartCount);

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip pb-16 lg:pb-0">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <CartDrawer />
      <AuthModal />

      <nav
        aria-label="Mobile bottom navigation"
        className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 border-t border-hairline bg-white py-1.5 shadow-soft lg:hidden"
      >
        <Link
          to={ROUTES.HOME}
          className={`flex flex-col items-center justify-center gap-0.5 py-1 text-[11px] font-semibold ${pathname === ROUTES.HOME ? 'text-primary-600' : 'text-subtle'}`}
        >
          <Home className="h-4 w-4" />
          Home
        </Link>
        <button
          onClick={openCartDrawer}
          className="flex flex-col items-center justify-center gap-0.5 py-1 text-[11px] font-semibold text-subtle"
        >
          <span className="relative">
            <ShoppingCart className="h-4 w-4" />
            {cartCount > 0 && (
              <span className="absolute -right-2.5 -top-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-primary-600 px-1 text-[10px] font-bold text-white">
                {cartCount}
              </span>
            )}
          </span>
          Cart
        </button>
        <Link
          to={ROUTES.ORDERS}
          className={`flex flex-col items-center justify-center gap-0.5 py-1 text-[11px] font-semibold ${pathname.startsWith(ROUTES.ORDERS) ? 'text-primary-600' : 'text-subtle'}`}
        >
          <Package className="h-4 w-4" />
          My Order
        </Link>
        <button
          onClick={() => (user ? navigate(ROUTES.PROFILE) : openAuthModal('login'))}
          className={`flex flex-col items-center justify-center gap-0.5 py-1 text-[11px] font-semibold ${pathname === ROUTES.PROFILE ? 'text-primary-600' : 'text-subtle'}`}
        >
          <User className="h-4 w-4" />
          Account
        </button>
      </nav>
    </div>
  );
}
