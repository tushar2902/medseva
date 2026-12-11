import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore, useAppStore } from '@/store/authStore';
import { ROUTES, getHomeRouteForRole } from '@/constants/routes';

// /login and /register open the auth modal over the storefront and redirect home.
export default function useLegacyAuthRedirect(authView) {
  const navigate = useNavigate();
  const user = useAuthStore((s) => s.user);
  const openAuthModal = useAppStore((s) => s.openAuthModal);

  useEffect(() => {
    if (!authView) return;
    if (user) {
      navigate(getHomeRouteForRole(user.role), { replace: true });
      return;
    }
    openAuthModal(authView === 'register' ? 'register' : 'login');
    navigate(ROUTES.HOME, { replace: true });
  }, [authView, user, openAuthModal, navigate]);
}
