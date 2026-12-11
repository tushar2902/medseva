import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { getStorageItem, setStorageItem, removeStorageItem } from '@/common/storage';

export const DEMO_ACCOUNTS = {
  customer: { email: 'customer@medsseva.in', password: 'demo1234', role: 'customer', name: 'Aarti Deshmukh' },
  pharmacy: { email: 'pharmacy@medsseva.in', password: 'demo1234', role: 'pharmacy', name: 'Wellness Forever' },
  rider: { email: 'rider@medsseva.in', password: 'demo1234', role: 'rider', name: 'Rahul Kamble' },
};

export const ROLE_LABELS = { customer: 'Customer', pharmacy: 'Pharmacy Partner', rider: 'Delivery Rider' };

const loadUser = () => getStorageItem('medsseva:user', null);

export const useAuthStore = create((set, get) => ({
  user: loadUser(),
  login: (user) => {
    set({ user });
    setStorageItem('medsseva:user', user);
  },
  logout: () => {
    set({ user: null });
    removeStorageItem('medsseva:user');
  },
}));

export const useAppStore = create((set) => ({
  authModalMode: null, // null | 'login' | 'register'
  isCartDrawerOpen: false,
  selectedLocation: 'Nagpur, Maharashtra',
  openAuthModal: (mode = 'login') => set({ authModalMode: mode }),
  closeAuthModal: () => set({ authModalMode: null }),
  openCartDrawer: () => set({ isCartDrawerOpen: true }),
  closeCartDrawer: () => set({ isCartDrawerOpen: false }),
  setLocation: (loc) => set({ selectedLocation: loc }),
}));
