import { CATEGORIES } from '@/common/mockData';

const delay = (ms = 300) => new Promise((resolve) => setTimeout(resolve, ms));

export const categoryService = {
  async getAll() {
    await delay(250);
    return CATEGORIES;
  },

  async getBySlug(slug) {
    await delay(150);
    const category = CATEGORIES.find((c) => c.slug === slug);
    if (!category) throw new Error('Category not found');
    return category;
  },
};
