import axios from 'axios';
import env from '@/config/env';
import { getStorageItem } from '@/common/storage';
import { TOKEN_STORAGE_KEY } from '@/store/authStore';

const apiClient = axios.create({
  baseURL: env.apiUrl,
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
});

apiClient.interceptors.request.use((config) => {
  const token = getStorageItem(TOKEN_STORAGE_KEY, null);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const message = error.response?.data?.message || 'Something went wrong. Please try again.';
    return Promise.reject(new Error(message));
  },
);

export default apiClient;
