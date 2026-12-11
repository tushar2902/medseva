import { getStorageItem } from '@/common/storage';
import { TOKEN_STORAGE_KEY, useAuthStore } from '@/store/authStore';
import { MESSAGES } from '@/constants/messages';

function getAuthToken() {
  return useAuthStore.getState().token || getStorageItem(TOKEN_STORAGE_KEY, null);
}

async function requestRoleApi(path, { method = 'GET', body } = {}) {
  const token = getAuthToken();
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(path, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });
  const contentType = res.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    throw new Error('Role API unavailable. Run via Vite dev or preview server.');
  }
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.message || MESSAGES.GENERIC_ERROR);
  }
  return data;
}

export const roleDashboardService = {
  async getAdminUsers() {
    const data = await requestRoleApi('/api/admin/users');
    return data.users || [];
  },

  async getAdminOrders() {
    const data = await requestRoleApi('/api/admin/orders');
    return data.orders || [];
  },

  async updateAdminOrderStatus(orderId, status) {
    const data = await requestRoleApi(`/api/admin/orders/${encodeURIComponent(orderId)}/status`, {
      method: 'POST',
      body: { status },
    });
    return data.order;
  },

  async updateProductDiscount({ productId, productIds, discountPercentage }) {
    const data = await requestRoleApi('/api/admin/products/discount', {
      method: 'POST',
      body: { productId, productIds, discountPercentage },
    });
    return data.discounts || {};
  },

  async createProduct(payload) {
    const data = await requestRoleApi('/api/admin/products', {
      method: 'POST',
      body: payload,
    });
    return data.product;
  },

  async updateProduct(productId, payload) {
    return requestRoleApi(`/api/admin/products/${encodeURIComponent(productId)}`, {
      method: 'PUT',
      body: payload,
    });
  },

  async deleteProduct(productId) {
    return requestRoleApi(`/api/admin/products/${encodeURIComponent(productId)}`, {
      method: 'DELETE',
    });
  },

  async getRiderOrders() {
    const data = await requestRoleApi('/api/rider/orders');
    return data.orders || [];
  },

  async updateRiderOrderStatus(orderId, status) {
    const data = await requestRoleApi(`/api/rider/orders/${encodeURIComponent(orderId)}/status`, {
      method: 'POST',
      body: { status },
    });
    return data.order;
  },
};
