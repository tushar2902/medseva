import { PRODUCTS, PHARMACIES } from '@/common/mockData';

const delay = (ms = 400) => new Promise((resolve) => setTimeout(resolve, ms));

const getPharmacy = (pharmacyId) => PHARMACIES.find((p) => p.id === pharmacyId) || PHARMACIES[0];

const decorate = (product) => ({ ...product, pharmacy: getPharmacy(product.pharmacyId) });

export const productService = {
  async getAll({ search = '', categoryId = '', maxPrice = null, prescriptionOnly = null, sort = 'popularity', page = 1, pageSize = 12 } = {}) {
    await delay(300);
    let list = PRODUCTS.filter((p) => p.isActive);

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
    return { items: list.slice(start, start + pageSize).map(decorate), total, page, totalPages };
  },

  async getById(productId) {
    await delay(250);
    const product = PRODUCTS.find((p) => p.slug === productId || p.id === productId);
    if (!product) throw new Error('Product not found');
    return decorate(product);
  },

  async getRelated(productId, limit = 4) {
    await delay(200);
    const product = PRODUCTS.find((p) => p.slug === productId || p.id === productId);
    if (!product) return [];
    return PRODUCTS.filter((p) => p.categoryId === product.categoryId && p.id !== product.id)
      .slice(0, limit)
      .map(decorate);
  },

  async getPopular(limit = 8) {
    await delay(200);
    return [...PRODUCTS].sort((a, b) => b.popularity - a.popularity).slice(0, limit).map(decorate);
  },

  async getByCategory(categoryId, limit = 8) {
    await delay(200);
    return PRODUCTS.filter((p) => p.categoryId === categoryId).slice(0, limit).map(decorate);
  },
};
