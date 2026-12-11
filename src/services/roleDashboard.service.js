import { getStorageItem, setStorageItem } from '@/common/storage';
import { slugify } from '@/common/utils';
import { DEMO_ACCOUNTS, TOKEN_STORAGE_KEY, useAuthStore } from '@/store/authStore';
import { MESSAGES } from '@/constants/messages';

const LOCAL_USERS_KEY = 'medsseva:users';
const LOCAL_ORDERS_KEY = 'medsseva:orders';
const LOCAL_DISCOUNTS_KEY = 'medsseva:product_discounts';
const LOCAL_CATALOG_KEY = 'medsseva:products_catalog';

function getAuthToken() {
  return useAuthStore.getState().token || getStorageItem(TOKEN_STORAGE_KEY, null);
}

function getLocalUsersSanitized() {
  const existing = getStorageItem(LOCAL_USERS_KEY, null);
  const users =
    Array.isArray(existing) && existing.length > 0
      ? existing
      : Object.values(DEMO_ACCOUNTS).map((acc) => ({
          id: `user-${acc.role}`,
          name: acc.name,
          mobile: '',
          email: acc.email,
          role: acc.role,
          createdAt: new Date().toISOString(),
        }));
  return users.map((u) => ({
    id: u.id,
    name: u.name,
    mobile: u.mobile || '',
    email: u.email,
    role: u.role,
    createdAt: u.createdAt || new Date().toISOString(),
  }));
}

function getLocalCatalog() {
  const raw = getStorageItem(LOCAL_CATALOG_KEY, {});
  return {
    added: Array.isArray(raw?.added) ? raw.added : [],
    updated: raw?.updated && typeof raw.updated === 'object' ? raw.updated : {},
    deletedIds: Array.isArray(raw?.deletedIds) ? raw.deletedIds : [],
  };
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
    const err = new Error('Role API unavailable');
    err.isApiUnavailable = true;
    throw err;
  }
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.message || MESSAGES.GENERIC_ERROR);
  }
  return data;
}

const isFallbackError = (err) => Boolean(err?.isApiUnavailable || err?.name === 'TypeError');

export const roleDashboardService = {
  async getAdminUsers() {
    try {
      const data = await requestRoleApi('/api/admin/users');
      return data.users || [];
    } catch (err) {
      if (!isFallbackError(err)) throw err;
      return getLocalUsersSanitized();
    }
  },

  async getAdminOrders() {
    try {
      const data = await requestRoleApi('/api/admin/orders');
      return data.orders || [];
    } catch (err) {
      if (!isFallbackError(err)) throw err;
      return getStorageItem(LOCAL_ORDERS_KEY, []);
    }
  },

  async updateAdminOrderStatus(orderId, status) {
    try {
      const data = await requestRoleApi(`/api/admin/orders/${encodeURIComponent(orderId)}/status`, {
        method: 'POST',
        body: { status },
      });
      return data.order;
    } catch (err) {
      if (!isFallbackError(err)) throw err;
      const orders = getStorageItem(LOCAL_ORDERS_KEY, []);
      const order = orders.find((o) => o.id === orderId || o.orderNumber === orderId);
      if (!order) throw new Error('Order not found');
      order.status = status;
      setStorageItem(LOCAL_ORDERS_KEY, orders);
      return order;
    }
  },

  async updateProductDiscount({ productId, productIds, discountPercentage }) {
    try {
      const data = await requestRoleApi('/api/admin/products/discount', {
        method: 'POST',
        body: { productId, productIds, discountPercentage },
      });
      return data.discounts || {};
    } catch (err) {
      if (!isFallbackError(err)) throw err;
      const val = Math.max(0, Math.min(80, Math.round(Number(discountPercentage))));
      const discounts = getStorageItem(LOCAL_DISCOUNTS_KEY, {});
      if (Array.isArray(productIds)) {
        for (const pid of productIds) discounts[String(pid)] = val;
      } else if (productId) {
        discounts[String(productId)] = val;
      }
      setStorageItem(LOCAL_DISCOUNTS_KEY, discounts);
      return discounts;
    }
  },

  async createProduct(payload) {
    try {
      const data = await requestRoleApi('/api/admin/products', {
        method: 'POST',
        body: payload,
      });
      return data.product;
    } catch (err) {
      if (!isFallbackError(err)) throw err;
      const name = String(payload.name || '').trim();
      const price = Number(payload.price);
      const discountPercentage = Math.max(0, Math.min(80, Math.round(Number(payload.discountPercentage || 0))));
      const discountedPrice = Math.round(price * (1 - discountPercentage / 100) * 100) / 100;
      const id = `prod-${Date.now()}`;
      const imageUrl = String(payload.imageUrl || '').trim();
      const product = {
        id,
        slug: `${slugify(name)}-${String(Date.now()).slice(-4)}`,
        name,
        categoryId: String(payload.categoryId || 'cat-medicines'),
        composition: String(payload.composition || '').trim() || 'Standard formulation',
        manufacturer: String(payload.manufacturer || '').trim() || 'MedsSeva Partner',
        packSize: String(payload.packSize || '').trim() || '1 unit',
        price,
        discountedPrice,
        discountPercentage,
        description: String(payload.description || '').trim() || `${name}.`,
        imageUrl,
        image: imageUrl || `/products/${slugify(name)}.png`,
        pharmacyId: 'pharmacy-001',
        rating: 4.5,
        requiresPrescription: Boolean(payload.requiresPrescription),
        stock: Math.max(0, Math.round(Number(payload.stock ?? 100))),
        popularity: 75,
        isActive: true,
      };
      const catalog = getLocalCatalog();
      catalog.added.unshift(product);
      setStorageItem(LOCAL_CATALOG_KEY, catalog);
      return product;
    }
  },

  async updateProduct(productId, payload) {
    try {
      return await requestRoleApi(`/api/admin/products/${encodeURIComponent(productId)}`, {
        method: 'PUT',
        body: payload,
      });
    } catch (err) {
      if (!isFallbackError(err)) throw err;
      const catalog = getLocalCatalog();
      const patch = {};
      if (payload.name !== undefined) patch.name = String(payload.name).trim();
      if (payload.categoryId !== undefined) patch.categoryId = String(payload.categoryId).trim();
      if (payload.composition !== undefined) patch.composition = String(payload.composition).trim();
      if (payload.manufacturer !== undefined) patch.manufacturer = String(payload.manufacturer).trim();
      if (payload.packSize !== undefined) patch.packSize = String(payload.packSize).trim();
      if (payload.description !== undefined) patch.description = String(payload.description).trim();
      if (payload.imageUrl !== undefined) {
        const cleanedUrl = String(payload.imageUrl).trim();
        patch.imageUrl = cleanedUrl;
        patch.image = cleanedUrl;
      }
      if (payload.requiresPrescription !== undefined) patch.requiresPrescription = Boolean(payload.requiresPrescription);
      if (payload.stock !== undefined) patch.stock = Math.max(0, Math.round(Number(payload.stock)));
      if (payload.price !== undefined) patch.price = Number(payload.price);
      if (payload.discountPercentage !== undefined) {
        patch.discountPercentage = Math.max(0, Math.min(80, Math.round(Number(payload.discountPercentage))));
      }

      const addedIdx = catalog.added.findIndex((p) => p.id === productId);
      if (addedIdx >= 0) {
        const merged = { ...catalog.added[addedIdx], ...patch };
        merged.discountedPrice = Math.round(merged.price * (1 - merged.discountPercentage / 100) * 100) / 100;
        catalog.added[addedIdx] = merged;
      } else {
        catalog.updated[productId] = { ...(catalog.updated[productId] || {}), ...patch };
        catalog.deletedIds = catalog.deletedIds.filter((id) => id !== productId);
      }
      setStorageItem(LOCAL_CATALOG_KEY, catalog);

      if (patch.discountPercentage !== undefined) {
        const discounts = getStorageItem(LOCAL_DISCOUNTS_KEY, {});
        discounts[productId] = patch.discountPercentage;
        setStorageItem(LOCAL_DISCOUNTS_KEY, discounts);
      }
      return { success: true, id: productId, patch };
    }
  },

  async deleteProduct(productId) {
    try {
      return await requestRoleApi(`/api/admin/products/${encodeURIComponent(productId)}`, {
        method: 'DELETE',
      });
    } catch (err) {
      if (!isFallbackError(err)) throw err;
      const catalog = getLocalCatalog();
      if (catalog.added.some((p) => p.id === productId)) {
        catalog.added = catalog.added.filter((p) => p.id !== productId);
      } else if (!catalog.deletedIds.includes(productId)) {
        catalog.deletedIds.push(productId);
      }
      delete catalog.updated[productId];
      setStorageItem(LOCAL_CATALOG_KEY, catalog);

      const discounts = getStorageItem(LOCAL_DISCOUNTS_KEY, {});
      if (productId in discounts) {
        delete discounts[productId];
        setStorageItem(LOCAL_DISCOUNTS_KEY, discounts);
      }
      return { success: true, id: productId };
    }
  },

  async getRiderOrders() {
    try {
      const data = await requestRoleApi('/api/rider/orders');
      return data.orders || [];
    } catch (err) {
      if (!isFallbackError(err)) throw err;
      return getStorageItem(LOCAL_ORDERS_KEY, []);
    }
  },

  async updateRiderOrderStatus(orderId, status) {
    try {
      const data = await requestRoleApi(`/api/rider/orders/${encodeURIComponent(orderId)}/status`, {
        method: 'POST',
        body: { status },
      });
      return data.order;
    } catch (err) {
      if (!isFallbackError(err)) throw err;
      const orders = getStorageItem(LOCAL_ORDERS_KEY, []);
      const order = orders.find((o) => o.id === orderId || o.orderNumber === orderId);
      if (!order) throw new Error('Order not found');
      order.status = status;
      setStorageItem(LOCAL_ORDERS_KEY, orders);
      return order;
    }
  },
};
