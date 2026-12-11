import { getStorageItem, setStorageItem } from '@/common/storage';
import { DELIVERY_CONFIG, ORDER_STATUSES } from '@/common/mockData';
import { computeCartTotals } from '@/store/cartStore';
import { TOKEN_STORAGE_KEY, useAuthStore } from '@/store/authStore';
import { MESSAGES } from '@/constants/messages';

const ORDERS_KEY = 'medsseva:orders';

const loadOrders = () => getStorageItem(ORDERS_KEY, []);
const saveOrders = (orders) => setStorageItem(ORDERS_KEY, orders);

function getAuthToken() {
  return useAuthStore.getState().token || getStorageItem(TOKEN_STORAGE_KEY, null);
}

async function requestOrders(path, { method = 'GET', body } = {}) {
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
    const err = new Error('Orders API unavailable');
    err.isApiUnavailable = true;
    throw err;
  }
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.message || MESSAGES.GENERIC_ERROR);
  }
  return data;
}

export const orderService = {
  async createOrder({ items, address, paymentMethod, prescriptionFile, paymentDetails = null }) {
    try {
      const data = await requestOrders('/api/orders', {
        method: 'POST',
        body: {
          items,
          address,
          paymentMethod,
          prescriptionFileName: prescriptionFile?.name || null,
          paymentDetails,
        },
      });
      return data.order;
    } catch (err) {
      if (!err.isApiUnavailable && err.name !== 'TypeError') throw err;
      const totals = computeCartTotals(items);
      const orders = loadOrders();
      const seq = String(orders.length + 1).padStart(3, '0');
      const order = {
        id: `order-${Date.now()}`,
        orderNumber: `MSV-2026-${seq}`,
        items,
        address,
        paymentMethod,
        paymentDetails,
        prescriptionFileName: prescriptionFile?.name || null,
        subtotal: totals.subtotal,
        discount: totals.discount,
        deliveryFee: totals.deliveryFee,
        totalAmount: totals.total,
        status: 'ORDER_PLACED',
        createdAt: new Date().toISOString(),
      };
      saveOrders([order, ...orders]);
      return order;
    }
  },

  async getOrders() {
    try {
      const data = await requestOrders('/api/orders');
      return data.orders || [];
    } catch (err) {
      if (!err.isApiUnavailable && err.name !== 'TypeError') throw err;
      return loadOrders();
    }
  },

  async getOrderById(orderId) {
    try {
      const data = await requestOrders(`/api/orders/${encodeURIComponent(orderId)}`);
      return data.order;
    } catch (err) {
      if (!err.isApiUnavailable && err.name !== 'TypeError') throw err;
      const order = loadOrders().find((o) => o.id === orderId || o.orderNumber === orderId);
      if (!order) throw new Error('Order not found');
      return order;
    }
  },

  async advanceStatus(orderId) {
    try {
      const data = await requestOrders(`/api/orders/${encodeURIComponent(orderId)}/advance`, {
        method: 'POST',
      });
      return data.order;
    } catch (err) {
      if (!err.isApiUnavailable && err.name !== 'TypeError') throw err;
      const orders = loadOrders();
      const order = orders.find((o) => o.id === orderId || o.orderNumber === orderId);
      if (!order) throw new Error('Order not found');
      const idx = ORDER_STATUSES.indexOf(order.status);
      if (idx < ORDER_STATUSES.length - 1) {
        order.status = ORDER_STATUSES[idx + 1];
        saveOrders(orders);
      }
      return order;
    }
  },
};

export { DELIVERY_CONFIG };
