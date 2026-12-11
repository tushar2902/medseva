import env from '@/config/env';
import { DEMO_ACCOUNTS, useAuthStore } from '@/store/authStore';
import { MESSAGES } from '@/constants/messages';

const delay = (ms = 700) => new Promise((resolve) => setTimeout(resolve, ms));

export const authService = {
  async login({ email, password }) {
    await delay();
    if (!env.useMock) throw new Error('Backend not connected');
    const account = Object.values(DEMO_ACCOUNTS).find((a) => a.email === email.toLowerCase());
    if (!account || account.password !== password) {
      throw new Error('Invalid email or password. Try a demo account below.');
    }
    const user = { id: `user-${account.role}`, name: account.name, email: account.email, role: account.role };
    useAuthStore.getState().login(user);
    return user;
  },

  async register({ fullName, mobile, email, password, role = 'customer' }) {
    await delay(900);
    if (!env.useMock) throw new Error('Backend not connected');
    const user = { id: `user-${Date.now()}`, name: fullName, mobile, email, role };
    useAuthStore.getState().login(user);
    return user;
  },

  async logout() {
    await delay(200);
    useAuthStore.getState().logout();
    return { success: true, message: MESSAGES.LOGOUT_SUCCESS };
  },
};
