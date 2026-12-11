import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { DELIVERY_CONFIG } from '@/common/mockData';

const computeTotals = (itemsOrState) => {
  const items = Array.isArray(itemsOrState) ? itemsOrState : itemsOrState?.items || [];
  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const discount = items.reduce((sum, i) => sum + (i.price - i.discountedPrice) * i.quantity, 0);
  const payable = items.reduce((sum, i) => sum + i.discountedPrice * i.quantity, 0);
  const deliveryFee = payable >= DELIVERY_CONFIG.freeDeliveryThreshold || payable === 0 ? 0 : DELIVERY_CONFIG.deliveryFee;
  return { subtotal, discount, deliveryFee, total: payable + deliveryFee };
};

export const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],
      addItem: (product, quantity = 1) => {
        const items = [...get().items];
        const existing = items.find((i) => i.id === product.id);
        if (existing) {
          existing.quantity = Math.min(existing.quantity + quantity, product.stock || 99);
        } else {
          items.push({
            id: product.id,
            name: product.name,
            packSize: product.packSize,
            price: product.price,
            discountedPrice: product.discountedPrice,
            image: product.image,
            pharmacyId: product.pharmacyId,
            requiresPrescription: product.requiresPrescription,
            maxStock: product.stock,
            quantity,
          });
        }
        set({ items });
      },
      updateQuantity: (id, quantity) => {
        const items = get().items
          .map((i) => (i.id === id ? { ...i, quantity: Math.max(1, Math.min(quantity, i.maxStock || 99)) } : i))
          .filter((i) => i.quantity > 0);
        set({ items });
      },
      removeItem: (id) => set({ items: get().items.filter((i) => i.id !== id) }),
      clearCart: () => set({ items: [] }),
    }),
    {
      name: 'medsseva:cart',
      partialize: (state) => ({ items: state.items }),
    },
  ),
);

export const selectCartTotals = (state) => computeTotals(state.items);

export const selectCartCount = (state) => state.items.reduce((sum, i) => sum + i.quantity, 0);

export const computeCartTotals = computeTotals;
