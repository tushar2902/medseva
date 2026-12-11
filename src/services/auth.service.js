import { DEMO_ACCOUNTS, TOKEN_STORAGE_KEY, useAuthStore } from '@/store/authStore';
import { getStorageItem, setStorageItem } from '@/common/storage';
import { MESSAGES } from '@/constants/messages';

const LOCAL_USERS_KEY = 'medsseva:users';
const LOCAL_TOKENS_KEY = 'medsseva:tokens';

function getLocalUsers() {
  const existing = getStorageItem(LOCAL_USERS_KEY, null);
  if (Array.isArray(existing) && existing.length > 0) return existing;
  const seeded = Object.values(DEMO_ACCOUNTS).map((acc) => ({
    id: `user-${acc.role}`,
    name: acc.name,
    mobile: '',
    email: acc.email,
    password: acc.password,
    role: acc.role,
  }));
  setStorageItem(LOCAL_USERS_KEY, seeded);
  return seeded;
}

function createLocalToken(user) {
  const token = `msv_local_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
  const tokens = getStorageItem(LOCAL_TOKENS_KEY, []);
  tokens.push({ token, userId: user.id, email: user.email, createdAt: new Date().toISOString() });
  setStorageItem(LOCAL_TOKENS_KEY, tokens);
  return token;
}

async function postAuth(path, body, token = null) {
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers.Authorization = `Bearer ${token}`;
  const res = await fetch(path, {
    method: 'POST',
    headers,
    body: JSON.stringify(body),
  });
  const contentType = res.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    const err = new Error('Auth API unavailable');
    err.isApiUnavailable = true;
    throw err;
  }
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.message || MESSAGES.GENERIC_ERROR);
  }
  return data;
}

export const authService = {
  async login({ email, password }) {
    const normalizedEmail = String(email || '').trim().toLowerCase();
    try {
      const data = await postAuth('/api/auth/login', { email: normalizedEmail, password });
      useAuthStore.getState().login(data.user, data.token);
      return data.user;
    } catch (err) {
      if (!err.isApiUnavailable && err.name !== 'TypeError') throw err;
      const users = getLocalUsers();
      const matched = users.find((u) => u.email.toLowerCase() === normalizedEmail);
      if (!matched || matched.password !== password) {
        throw new Error('Invalid email or password.');
      }
      const user = { id: matched.id, name: matched.name, mobile: matched.mobile, email: matched.email, role: matched.role };
      const token = createLocalToken(user);
      useAuthStore.getState().login(user, token);
      return user;
    }
  },

  async register({ fullName, mobile, email, password, role = 'customer' }) {
    const normalizedEmail = String(email || '').trim().toLowerCase();
    try {
      const data = await postAuth('/api/auth/register', {
        fullName: fullName.trim(),
        mobile: mobile.trim(),
        email: normalizedEmail,
        password,
        role,
      });
      useAuthStore.getState().login(data.user, data.token);
      return data.user;
    } catch (err) {
      if (!err.isApiUnavailable && err.name !== 'TypeError') throw err;
      const users = getLocalUsers();
      if (users.some((u) => u.email.toLowerCase() === normalizedEmail)) {
        throw new Error('An account with this email already exists. Please sign in.');
      }
      const newRecord = {
        id: `user-${Date.now()}`,
        name: fullName.trim(),
        mobile: mobile.trim(),
        email: normalizedEmail,
        password,
        role,
      };
      setStorageItem(LOCAL_USERS_KEY, [...users, newRecord]);
      const user = { id: newRecord.id, name: newRecord.name, mobile: newRecord.mobile, email: newRecord.email, role: newRecord.role };
      const token = createLocalToken(user);
      useAuthStore.getState().login(user, token);
      return user;
    }
  },

  async logout() {
    const token = useAuthStore.getState().token || getStorageItem(TOKEN_STORAGE_KEY, null);
    try {
      await postAuth('/api/auth/logout', { token }, token);
    } catch {
      const tokens = getStorageItem(LOCAL_TOKENS_KEY, []);
      if (token && Array.isArray(tokens)) {
        setStorageItem(LOCAL_TOKENS_KEY, tokens.filter((t) => t.token !== token));
      }
    }
    useAuthStore.getState().logout();
    return { success: true, message: MESSAGES.LOGOUT_SUCCESS };
  },
};
