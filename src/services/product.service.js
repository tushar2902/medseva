import { PRODUCTS, PHARMACIES } from '@/common/mockData';
import { getStorageItem } from '@/common/storage';

const delay = (ms = 200) => new Promise((resolve) => setTimeout(resolve, ms));
const LOCAL_DISCOUNTS_KEY = 'medsseva:product_discounts';
const LOCAL_CATALOG_KEY = 'medsseva:products_catalog';

const getPharmacy = (pharmacyId) => PHARMACIES.find((p) => p.id === pharmacyId) || PHARMACIES[0];

async function fetchCatalogState() {
  try {
    const res = await fetch('/api/products/catalog');
    const contentType = res.headers.get('content-type') || '';
    if (res.ok && contentType.includes('application/json')) {
      const data = await res.json();
      return {
        added: Array.isArray(data?.added) ? data.added : [],
        updated: data?.updated && typeof data.updated === 'object' ? data.updated : {},
        deletedIds: Array.isArray(data?.deletedIds) ? data.deletedIds : [],
        discounts: data?.discounts && typeof data.discounts === 'object' ? data.discounts : {},
        localImages: data?.localImages && typeof data.localImages === 'object' ? data.localImages : {},
      };
    }
  } catch {
    // fallback below for static deployments (e.g. Vercel)
  }
  const localCatalog = getStorageItem(LOCAL_CATALOG_KEY, {});
  return {
    added: Array.isArray(localCatalog?.added) ? localCatalog.added : [],
    updated: localCatalog?.updated && typeof localCatalog.updated === 'object' ? localCatalog.updated : {},
    deletedIds: Array.isArray(localCatalog?.deletedIds) ? localCatalog.deletedIds : [],
    discounts: getStorageItem(LOCAL_DISCOUNTS_KEY, {}),
    localImages: {},
  };
}

const resolveProductImage = (product, localImages = {}) => {
  const slugKey = String(product.slug || '').toLowerCase();
  const idKey = String(product.id || '').toLowerCase();
  const customMatch = String(product.image || '').match(/^\/products\/([^/.]+)/i);
  const customKey = customMatch ? customMatch[1].toLowerCase() : '';
  const localImg = localImages[customKey] || localImages[slugKey] || localImages[idKey] || '';
  const imageUrl = product.imageUrl || '';
  // Prefer local file in public/products/; fall back to configured imageUrl, then mockData path.
  return {
    image: localImg || imageUrl || product.image || '',
    imageUrl,
  };
};

const decorate = (product, overrides = {}, localImages = {}) => {
  const overrideDiscount = overrides[product.id];
  const discountPercentage = typeof overrideDiscount === 'number' ? overrideDiscount : product.discountPercentage;
  const discountedPrice = Math.round(product.price * (1 - discountPercentage / 100) * 100) / 100;
  const { image, imageUrl } = resolveProductImage(product, localImages);
  return {
    ...product,
    image,
    imageUrl,
    discountPercentage,
    discountedPrice,
    pharmacy: getPharmacy(product.pharmacyId),
  };
};

async function getMergedProducts() {
  const { added, updated, deletedIds, discounts, localImages } = await fetchCatalogState();
  const deletedSet = new Set(deletedIds);
  const base = PRODUCTS.filter((p) => p.isActive && !deletedSet.has(p.id)).map((p) =>
    decorate(updated[p.id] ? { ...p, ...updated[p.id] } : p, discounts, localImages),
  );
  const addedList = added
    .filter((p) => p && p.isActive !== false && !deletedSet.has(p.id))
    .map((p) => decorate(p, discounts, localImages));
  return [...addedList, ...base];
}

export const productService = {
  async getAll({ search = '', categoryId = '', maxPrice = null, prescriptionOnly = null, sort = 'popularity', page = 1, pageSize = 12 } = {}) {
    await delay(150);
    let list = await getMergedProducts();

    if (search) {
      const q = search.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.composition.toLowerCase().includes(q) ||
          p.manufacturer.toLowerCase().includes(q),
      );
    }
    if (categoryId) list = list.filter((p) => p.categoryId === categoryId);
    if (maxPrice) list = list.filter((p) => p.discountedPrice <= maxPrice);
    if (prescriptionOnly !== null) list = list.filter((p) => p.requiresPrescription === prescriptionOnly);

    const sorters = {
      'price-asc': (a, b) => a.discountedPrice - b.discountedPrice,
      'price-desc': (a, b) => b.discountedPrice - a.discountedPrice,
      popularity: (a, b) => b.popularity - a.popularity,
      discount: (a, b) => b.discountPercentage - a.discountPercentage,
    };
    list = [...list].sort(sorters[sort] || sorters.popularity);

    const total = list.length;
    const totalPages = Math.ceil(total / pageSize);
    const start = (page - 1) * pageSize;
    return { items: list.slice(start, start + pageSize), total, page, totalPages };
  },

  async getById(productId) {
    await delay(150);
    const list = await getMergedProducts();
    const product = list.find((p) => p.slug === productId || p.id === productId);
    if (!product) throw new Error('Product not found');
    return product;
  },

  async getRelated(productId, limit = 4) {
    await delay(150);
    const list = await getMergedProducts();
    const product = list.find((p) => p.slug === productId || p.id === productId);
    if (!product) return [];
    return list.filter((p) => p.categoryId === product.categoryId && p.id !== product.id).slice(0, limit);
  },

  async getPopular(limit = 8) {
    await delay(150);
    const list = await getMergedProducts();
    return [...list].sort((a, b) => b.popularity - a.popularity).slice(0, limit);
  },

  async getByCategory(categoryId, limit = 8) {
    await delay(150);
    const list = await getMergedProducts();
    return list.filter((p) => p.categoryId === categoryId).slice(0, limit);
  },
};
