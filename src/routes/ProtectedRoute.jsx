import { useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuthStore, useAppStore } from '@/store/authStore';

export default function ProtectedRoute({ children }) {
  const user = useAuthStore((s) => s.user);
  const openAuthModal = useAppStore((s) => s.openAuthModal);

  useEffect(() => {
    if (!user) openAuthModal('login');
  }, [user, openAuthModal]);

  if (!user) return <Navigate to="/" replace />;
  return children;
}
