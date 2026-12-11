import { useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuthStore, useAppStore } from '@/store/authStore';
import { ROUTES, getHomeRouteForRole } from '@/constants/routes';

export default function ProtectedRoute({ children, allowedRoles = null }) {
  const user = useAuthStore((s) => s.user);
  const openAuthModal = useAppStore((s) => s.openAuthModal);

  useEffect(() => {
    if (!user) openAuthModal('login');
  }, [user, openAuthModal]);

  if (!user) return <Navigate to={ROUTES.HOME} replace />;
  if (Array.isArray(allowedRoles) && !allowedRoles.includes(user.role)) {
    return <Navigate to={getHomeRouteForRole(user.role)} replace />;
  }
  return children;
}

export function CustomerSiteGate({ children }) {
  const user = useAuthStore((s) => s.user);
  if (user?.role === 'pharmacy') return <Navigate to={ROUTES.PHARMACY_ADMIN} replace />;
  if (user?.role === 'rider') return <Navigate to={ROUTES.RIDER_DASHBOARD} replace />;
  return children;
}
