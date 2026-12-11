import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import MainLayout from '@/layouts/MainLayout';
import AuthLayout from '@/layouts/AuthLayout';
import BlankLayout from '@/layouts/BlankLayout';
import ProtectedRoute, { CustomerSiteGate } from './ProtectedRoute';
import Loader from '@/components/ui/Loader';
import useLegacyAuthRedirect from './useLegacyAuthRedirect';
import { ROUTES } from '@/constants/routes';

import LandingPage from '@/pages/Landing/LandingPage';

const HomePage = lazy(() => import('@/pages/Home/HomePage'));
const ProductsPage = lazy(() => import('@/pages/Products/ProductsPage'));
const ProductDetailsPage = lazy(() => import('@/pages/ProductDetails/ProductDetailsPage'));
const CategoriesPage = lazy(() => import('@/pages/Categories/CategoriesPage'));
const CartPage = lazy(() => import('@/pages/Cart/CartPage'));
const CheckoutPage = lazy(() => import('@/pages/Checkout/CheckoutPage'));
const OrdersPage = lazy(() => import('@/pages/Orders/OrdersPage'));
const OrderDetailsPage = lazy(() => import('@/pages/OrderDetails/OrderDetailsPage'));
const ProfilePage = lazy(() => import('@/pages/Profile/ProfilePage'));
const ServicesPage = lazy(() => import('@/pages/Services/ServicesPage'));
const ServiceDetailPage = lazy(() => import('@/pages/Services/ServiceDetailPage'));
const MentalWellnessPage = lazy(() => import('@/pages/MentalWellness/MentalWellnessPage'));
const PharmacyAdminPage = lazy(() => import('@/pages/PharmacyAdmin/PharmacyAdminPage'));
const RiderDashboardPage = lazy(() => import('@/pages/Rider/RiderDashboardPage'));
const NotFoundPage = lazy(() => import('@/pages/Error/NotFoundPage'));

const withSuspense = (element) => <Suspense fallback={<Loader className="py-32" />}>{element}</Suspense>;

function AuthRedirectPage({ authView }) {
  useLegacyAuthRedirect(authView);
  return withSuspense(<HomePage />);
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<BlankLayout />}>
        <Route path={ROUTES.LANDING} element={<CustomerSiteGate><LandingPage /></CustomerSiteGate>} />
        <Route
          path={ROUTES.PHARMACY_ADMIN}
          element={withSuspense(<ProtectedRoute allowedRoles={['pharmacy']}><PharmacyAdminPage /></ProtectedRoute>)}
        />
        <Route
          path={ROUTES.RIDER_DASHBOARD}
          element={withSuspense(<ProtectedRoute allowedRoles={['rider']}><RiderDashboardPage /></ProtectedRoute>)}
        />
      </Route>

      <Route element={<CustomerSiteGate><MainLayout /></CustomerSiteGate>}>
        <Route path={ROUTES.HOME} element={withSuspense(<HomePage />)} />
        <Route path="/products" element={withSuspense(<ProductsPage />)} />
        <Route path="/products/:productId" element={withSuspense(<ProductDetailsPage />)} />
        <Route path="/categories" element={withSuspense(<CategoriesPage />)} />
        <Route path="/categories/:categorySlug" element={withSuspense(<ProductsPage />)} />
        <Route path="/medical-devices" element={withSuspense(<ProductsPage devices />)} />
        <Route path="/cart" element={withSuspense(<CartPage />)} />
        <Route path="/checkout" element={withSuspense(<CheckoutPage />)} />
        <Route path="/services" element={withSuspense(<ServicesPage />)} />
        <Route path="/services/:serviceSlug" element={withSuspense(<ServiceDetailPage />)} />
        <Route path="/mental-wellness" element={withSuspense(<MentalWellnessPage />)} />

        <Route path="/orders" element={withSuspense(<ProtectedRoute><OrdersPage /></ProtectedRoute>)} />
        <Route path="/orders/:orderId" element={withSuspense(<ProtectedRoute><OrderDetailsPage /></ProtectedRoute>)} />
        <Route path="/profile" element={withSuspense(<ProtectedRoute><ProfilePage /></ProtectedRoute>)} />
      </Route>

      <Route element={<AuthLayout />}>
        <Route path="/login" element={<AuthRedirectPage authView="login" />} />
        <Route path="/register" element={<AuthRedirectPage authView="register" />} />
      </Route>

      <Route path="*" element={withSuspense(<NotFoundPage />)} />
    </Routes>
  );
}
