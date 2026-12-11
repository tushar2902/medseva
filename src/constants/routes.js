export const ROUTES = {
  LANDING: '/',
  HOME: '/home',
  PRODUCTS: '/products',
  PRODUCT_DETAILS: '/products/:productId',
  product: (id) => `/products/${id}`,
  CATEGORY: '/categories/:categorySlug',
  category: (slug) => `/categories/${slug}`,
  MEDICAL_DEVICES: '/medical-devices',
  CART: '/cart',
  CHECKOUT: '/checkout',
  ORDERS: '/orders',
  ORDER_DETAILS: '/orders/:orderId',
  order: (id) => `/orders/${id}`,
  SERVICES: '/services',
  SERVICE_DETAIL: '/services/:serviceSlug',
  service: (slug) => `/services/${slug}`,
  MENTAL_WELLNESS: '/mental-wellness',
  PROFILE: '/profile',
  LOGIN: '/login',
  REGISTER: '/register',
  NOT_FOUND: '*',
};

export const SERVICE_SLUGS = {
  LAB_TESTS: 'lab-tests',
  DOCTOR_CONSULTATION: 'doctor-consultation',
  THERAPY: 'therapy',
  BLOOD_BANK: 'blood-bank',
};

export const CATEGORY_SLUGS = {
  MEDICINES: 'medicines',
  BABY_CARE: 'kids-baby-care',
  WOMENS_WELLNESS: 'womens-wellness',
  MENS_CARE: 'mens-care',
  COSMETICS: 'cosmetics-skincare',
  VITAMINS: 'vitamins-supplements',
  FIRST_AID: 'first-aid',
  HAIR_CARE: 'hair-care',
  PERSONAL_CARE: 'personal-care',
  DEVICES: 'medical-devices',
};
