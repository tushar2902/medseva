import { getStorageItem, setStorageItem, removeStorageItem } from '@/common/storage';
import { DELIVERY_CONFIG, ORDER_STATUSES } from '@/common/mockData';
import { computeCartTotals } from '@/store/cartStore';
import env from '@/config/env';

const delay = (ms = 600) => new Promise((resolve) => setTimeout(resolve, ms));
const ORDERS_KEY = 'medsseva:orders';

const loadOrders = () => getStorageItem(ORDERS_KEY, []);
const saveOrders = (orders) => setStorageItem(ORDERS_KEY, orders);

export const orderService = {
  async createOrder({ items, address, paymentMethod, prescriptionFile }) {
    await delay(1000);
    if (!env.useMock) throw new Error('Backend not connected');

    const totals = computeCartTotals({ items });
    const orders = loadOrders();
    const seq = String(orders.length + 1).padStart(3, '0');
    const order = {
      id: `order-${Date.now()}`,
      orderNumber: `MSV-2026-${seq}`,
      items,
      address,
      paymentMethod,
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
  },

  async getOrders() {
    await delay(400);
    return loadOrders();
  },

  async getOrderById(orderId) {
    await delay(300);
    const order = loadOrders().find((o) => o.id === orderId || o.orderNumber === orderId);
    if (!order) throw new Error('Order not found');
    return order;
  },

  async advanceStatus(orderId) {
    await delay(200);
    const orders = loadOrders();
    const order = orders.find((o) => o.id === orderId || o.orderNumber === orderId);
    if (!order) throw new Error('Order not found');
    const idx = ORDER_STATUSES.indexOf(order.status);
    if (idx < ORDER_STATUSES.length - 1) {
      order.status = ORDER_STATUSES[idx + 1];
      saveOrders(orders);
    }
    return order;
  },
};

export { DELIVERY_CONFIG };
