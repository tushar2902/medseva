import { create } from 'zustand';
import { getStorageItem, setStorageItem, removeStorageItem } from '@/common/storage';

export const DEMO_ACCOUNTS = {
  customer: { email: 'customer@medsseva.in', password: 'demo1234', role: 'customer', name: 'Aarti Deshmukh' },
  pharmacy: { email: 'pharmacy@medsseva.in', password: 'demo1234', role: 'pharmacy', name: 'Wellness Forever' },
  rider: { email: 'rider@medsseva.in', password: 'demo1234', role: 'rider', name: 'Rahul Kamble' },
};

export const ROLE_LABELS = { customer: 'Customer', pharmacy: 'Pharmacy Partner', rider: 'Delivery Rider' };

export const USER_STORAGE_KEY = 'medsseva:user';
export const TOKEN_STORAGE_KEY = 'medsseva:token';

const loadUser = () => getStorageItem(USER_STORAGE_KEY, null);
const loadToken = () => getStorageItem(TOKEN_STORAGE_KEY, null);

export const useAuthStore = create((set) => ({
  user: loadUser(),
  token: loadToken(),
  login: (user, token = null) => {
    set({ user, token });
    setStorageItem(USER_STORAGE_KEY, user);
    if (token) setStorageItem(TOKEN_STORAGE_KEY, token);
    else removeStorageItem(TOKEN_STORAGE_KEY);
  },
  logout: () => {
    set({ user: null, token: null });
    removeStorageItem(USER_STORAGE_KEY);
    removeStorageItem(TOKEN_STORAGE_KEY);
  },
}));

export const useAppStore = create((set) => ({
  authModalMode: null, // null | 'login' | 'register'
  isCartDrawerOpen: false,
  selectedLocation: 'Home Address · Nagpur',
  openAuthModal: (mode = 'login') => set({ authModalMode: mode }),
  closeAuthModal: () => set({ authModalMode: null }),
  openCartDrawer: () => set({ isCartDrawerOpen: true }),
  closeCartDrawer: () => set({ isCartDrawerOpen: false }),
  setLocation: (loc) => set({ selectedLocation: loc }),
}));
