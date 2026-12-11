import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import type { IncomingMessage, ServerResponse } from 'node:http';
import type { Plugin } from 'vite';

interface StoredUser {
  id: string;
  name: string;
  mobile: string;
  email: string;
  passwordHash: string;
  role: string;
  createdAt: string;
}

interface StoredToken {
  token: string;
  userId: string;
  email: string;
  createdAt: string;
}

interface AuthDb {
  users: StoredUser[];
  tokens: StoredToken[];
}

interface OrderItemRecord {
  id: string;
  name: string;
  packSize?: string;
  price: number;
  discountedPrice: number;
  quantity: number;
  image?: string;
  pharmacyId?: string;
  requiresPrescription?: boolean;
}

interface StoredOrder {
  id: string;
  orderNumber: string;
  userId: string;
  userEmail: string;
  items: OrderItemRecord[];
  address: Record<string, unknown>;
  paymentMethod: string;
  paymentDetails: Record<string, unknown> | null;
  prescriptionFileName: string | null;
  subtotal: number;
  discount: number;
  deliveryFee: number;
  totalAmount: number;
  status: string;
  createdAt: string;
}

interface OrdersDb {
  orders: StoredOrder[];
}

interface DiscountsDb {
  discounts: Record<string, number>;
}

interface ProductCatalogOverride {
  id: string;
  slug: string;
  name: string;
  categoryId: string;
  composition: string;
  manufacturer: string;
  packSize: string;
  price: number;
  discountedPrice: number;
  discountPercentage: number;
  description: string;
  imageUrl?: string;
  image?: string;
  pharmacyId: string;
  rating: number;
  requiresPrescription: boolean;
  stock: number;
  popularity: number;
  isActive: boolean;
}

interface CatalogDb {
  added: ProductCatalogOverride[];
  updated: Record<string, Partial<ProductCatalogOverride>>;
  deletedIds: string[];
}

const ORDER_STATUSES = [
  'ORDER_PLACED',
  'PHARMACY_CONFIRMED',
  'PREPARING_ORDER',
  'OUT_FOR_DELIVERY',
  'DELIVERED',
];

const DELIVERY_FEE = 29;
const FREE_DELIVERY_THRESHOLD = 199;

function hashPassword(password: string, salt = crypto.randomBytes(16).toString('hex')): string {
  const derived = crypto.scryptSync(password, salt, 32).toString('hex');
  return `${salt}:${derived}`;
}

function verifyPassword(password: string, storedHash: string): boolean {
  const [salt, key] = storedHash.split(':');
  if (!salt || !key) return false;
  const derived = crypto.scryptSync(password, salt, 32);
  const storedBuf = Buffer.from(key, 'hex');
  if (derived.length !== storedBuf.length) return false;
  return crypto.timingSafeEqual(derived, storedBuf);
}

function sanitizeUser(user: StoredUser) {
  return {
    id: user.id,
    name: user.name,
    mobile: user.mobile,
    email: user.email,
    role: user.role,
    createdAt: user.createdAt,
  };
}

function createInitialDb(): AuthDb {
  const now = new Date().toISOString();
  return {
    users: [
      {
        id: 'user-customer',
        name: 'Aarti Deshmukh',
        mobile: '9876543210',
        email: 'customer@medsseva.in',
        passwordHash: hashPassword('demo1234'),
        role: 'customer',
        createdAt: now,
      },
      {
        id: 'user-pharmacy',
        name: 'Wellness Forever',
        mobile: '9876543211',
        email: 'pharmacy@medsseva.in',
        passwordHash: hashPassword('demo1234'),
        role: 'pharmacy',
        createdAt: now,
      },
      {
        id: 'user-rider',
        name: 'Rahul Kamble',
        mobile: '9876543212',
        email: 'rider@medsseva.in',
        passwordHash: hashPassword('demo1234'),
        role: 'rider',
        createdAt: now,
      },
    ],
    tokens: [],
  };
}

function readDb(dbPath: string): AuthDb {
  if (!fs.existsSync(dbPath)) {
    fs.mkdirSync(path.dirname(dbPath), { recursive: true });
    const initial = createInitialDb();
    fs.writeFileSync(dbPath, JSON.stringify(initial, null, 2), 'utf8');
    return initial;
  }
  const raw = fs.readFileSync(dbPath, 'utf8').replace(/^\uFEFF/, '');
  const parsed = JSON.parse(raw) as Partial<AuthDb>;
  return {
    users: Array.isArray(parsed.users) ? parsed.users.filter((u): u is StoredUser => Boolean(u && typeof u === 'object')) : [],
    tokens: Array.isArray(parsed.tokens) ? parsed.tokens.filter((t): t is StoredToken => Boolean(t && typeof t === 'object')) : [],
  };
}

function writeDb(dbPath: string, db: AuthDb) {
  fs.mkdirSync(path.dirname(dbPath), { recursive: true });
  fs.writeFileSync(dbPath, JSON.stringify(db, null, 2), 'utf8');
}

function readOrdersDb(ordersPath: string): OrdersDb {
  if (!fs.existsSync(ordersPath)) {
    fs.mkdirSync(path.dirname(ordersPath), { recursive: true });
    const initial: OrdersDb = { orders: [] };
    fs.writeFileSync(ordersPath, JSON.stringify(initial, null, 2), 'utf8');
    return initial;
  }
  const raw = fs.readFileSync(ordersPath, 'utf8').replace(/^\uFEFF/, '');
  const parsed = JSON.parse(raw) as Partial<OrdersDb>;
  return {
    orders: Array.isArray(parsed.orders) ? parsed.orders.filter((o): o is StoredOrder => Boolean(o && typeof o === 'object')) : [],
  };
}

function writeOrdersDb(ordersPath: string, db: OrdersDb) {
  fs.mkdirSync(path.dirname(ordersPath), { recursive: true });
  fs.writeFileSync(ordersPath, JSON.stringify(db, null, 2), 'utf8');
}

function readDiscountsDb(discountsPath: string): DiscountsDb {
  if (!fs.existsSync(discountsPath)) {
    fs.mkdirSync(path.dirname(discountsPath), { recursive: true });
    const initial: DiscountsDb = { discounts: {} };
    fs.writeFileSync(discountsPath, JSON.stringify(initial, null, 2), 'utf8');
    return initial;
  }
  const raw = fs.readFileSync(discountsPath, 'utf8').replace(/^\uFEFF/, '');
  const parsed = JSON.parse(raw) as Partial<DiscountsDb>;
  return {
    discounts: parsed.discounts && typeof parsed.discounts === 'object' ? parsed.discounts : {},
  };
}

function writeDiscountsDb(discountsPath: string, db: DiscountsDb) {
  fs.mkdirSync(path.dirname(discountsPath), { recursive: true });
  fs.writeFileSync(discountsPath, JSON.stringify(db, null, 2), 'utf8');
}

function readCatalogDb(catalogPath: string): CatalogDb {
  if (!fs.existsSync(catalogPath)) {
    fs.mkdirSync(path.dirname(catalogPath), { recursive: true });
    const initial: CatalogDb = { added: [], updated: {}, deletedIds: [] };
    fs.writeFileSync(catalogPath, JSON.stringify(initial, null, 2), 'utf8');
    return initial;
  }
  const raw = fs.readFileSync(catalogPath, 'utf8').replace(/^\uFEFF/, '');
  const parsed = JSON.parse(raw) as Partial<CatalogDb>;
  return {
    added: Array.isArray(parsed.added)
      ? parsed.added.filter((p): p is ProductCatalogOverride => Boolean(p && typeof p === 'object'))
      : [],
    updated: parsed.updated && typeof parsed.updated === 'object' ? parsed.updated : {},
    deletedIds: Array.isArray(parsed.deletedIds) ? parsed.deletedIds.map(String) : [],
  };
}

function writeCatalogDb(catalogPath: string, db: CatalogDb) {
  fs.mkdirSync(path.dirname(catalogPath), { recursive: true });
  fs.writeFileSync(catalogPath, JSON.stringify(db, null, 2), 'utf8');
}

function slugifyName(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

const IMAGE_EXT_RE = /\.(png|jpe?g|webp|svg|avif|gif)$/i;

function readLocalProductImages(rootDir: string): Record<string, string> {
  const productsDir = path.join(rootDir, 'public', 'products');
  if (!fs.existsSync(productsDir)) return {};
  const map: Record<string, string> = {};
  for (const entry of fs.readdirSync(productsDir, { withFileTypes: true })) {
    if (!entry.isFile() || !IMAGE_EXT_RE.test(entry.name)) continue;
    const stem = entry.name.replace(/\.[^.]+$/, '').toLowerCase();
    map[stem] = `/products/${entry.name}`;
  }
  return map;
}

function computeOrderTotals(items: OrderItemRecord[]) {
  const subtotal = items.reduce((sum, i) => sum + Number(i.price || 0) * Number(i.quantity || 0), 0);
  const discount = items.reduce((sum, i) => sum + (Number(i.price || 0) - Number(i.discountedPrice || 0)) * Number(i.quantity || 0), 0);
  const payable = items.reduce((sum, i) => sum + Number(i.discountedPrice || 0) * Number(i.quantity || 0), 0);
  const deliveryFee = payable >= FREE_DELIVERY_THRESHOLD || payable === 0 ? 0 : DELIVERY_FEE;
  return { subtotal, discount, deliveryFee, total: payable + deliveryFee };
}

function readJsonBody(req: IncomingMessage): Promise<Record<string, unknown>> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    req.on('data', (chunk) => chunks.push(Buffer.from(chunk)));
    req.on('end', () => {
      const text = Buffer.concat(chunks).toString('utf8').trim();
      if (!text) return resolve({});
      try {
        resolve(JSON.parse(text));
      } catch {
        reject(new Error('Invalid JSON body'));
      }
    });
    req.on('error', reject);
  });
}

function sendJson(res: ServerResponse, status: number, payload: unknown) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(payload));
}

function extractBearerToken(req: IncomingMessage): string | null {
  const auth = req.headers.authorization;
  if (typeof auth === 'string' && auth.startsWith('Bearer ')) {
    return auth.slice(7).trim() || null;
  }
  return null;
}

function createAuthMiddleware(rootDir: string) {
  const dbPath = path.join(rootDir, 'data', 'auth-users.json');
  const ordersPath = path.join(rootDir, 'data', 'orders.json');
  const discountsPath = path.join(rootDir, 'data', 'product-discounts.json');
  const catalogPath = path.join(rootDir, 'data', 'products-catalog.json');
  // Ensure files exist on server startup.
  readDb(dbPath);
  readOrdersDb(ordersPath);
  readDiscountsDb(discountsPath);
  readCatalogDb(catalogPath);

  const getAuthenticatedUser = (req: IncomingMessage): StoredUser | null => {
    const token = extractBearerToken(req);
    if (!token) return null;
    const db = readDb(dbPath);
    const session = db.tokens.find((t) => t.token === token);
    if (!session) return null;
    return db.users.find((u) => u.id === session.userId) || null;
  };

  return async (req: IncomingMessage, res: ServerResponse, next: () => void) => {
    const urlPath = (req.url || '').split('?')[0];
    const isHandled =
      urlPath.startsWith('/api/auth') ||
      urlPath.startsWith('/api/orders') ||
      urlPath.startsWith('/api/admin') ||
      urlPath.startsWith('/api/rider') ||
      urlPath === '/api/products/discounts' ||
      urlPath === '/api/products/catalog';
    if (!isHandled) return next();

    try {
      if (urlPath === '/api/products/discounts' && req.method === 'GET') {
        const discountsDb = readDiscountsDb(discountsPath);
        return sendJson(res, 200, { discounts: discountsDb.discounts });
      }

      if (urlPath === '/api/products/catalog' && req.method === 'GET') {
        const catalogDb = readCatalogDb(catalogPath);
        const discountsDb = readDiscountsDb(discountsPath);
        const localImages = readLocalProductImages(rootDir);
        return sendJson(res, 200, {
          added: catalogDb.added,
          updated: catalogDb.updated,
          deletedIds: catalogDb.deletedIds,
          discounts: discountsDb.discounts,
          localImages,
        });
      }

      if (urlPath.startsWith('/api/admin')) {
        const authedUser = getAuthenticatedUser(req);
        if (!authedUser) return sendJson(res, 401, { message: 'Please sign in to continue.' });
        if (authedUser.role !== 'pharmacy') {
          return sendJson(res, 403, { message: 'Pharmacy admin access required.' });
        }

        if (urlPath === '/api/admin/users' && req.method === 'GET') {
          const db = readDb(dbPath);
          return sendJson(res, 200, { users: db.users.map(sanitizeUser) });
        }

        if (urlPath === '/api/admin/orders' && req.method === 'GET') {
          const ordersDb = readOrdersDb(ordersPath);
          return sendJson(res, 200, { orders: ordersDb.orders });
        }

        const adminOrderStatusMatch = urlPath.match(/^\/api\/admin\/orders\/([^/]+)\/status$/);
        if (adminOrderStatusMatch && req.method === 'POST') {
          const orderId = decodeURIComponent(adminOrderStatusMatch[1]);
          const body = await readJsonBody(req);
          const nextStatus = String(body.status || '');
          if (!ORDER_STATUSES.includes(nextStatus)) {
            return sendJson(res, 400, { message: 'Invalid order status.' });
          }
          const ordersDb = readOrdersDb(ordersPath);
          const order = ordersDb.orders.find((o) => o.id === orderId || o.orderNumber === orderId);
          if (!order) return sendJson(res, 404, { message: 'Order not found' });
          order.status = nextStatus;
          writeOrdersDb(ordersPath, ordersDb);
          return sendJson(res, 200, { order });
        }

        if (urlPath === '/api/admin/products/discount' && req.method === 'POST') {
          const body = await readJsonBody(req);
          const discountVal = Number(body.discountPercentage);
          if (Number.isNaN(discountVal) || discountVal < 0 || discountVal > 80) {
            return sendJson(res, 400, { message: 'Discount percentage must be between 0 and 80.' });
          }
          const discountsDb = readDiscountsDb(discountsPath);
          if (Array.isArray(body.productIds)) {
            for (const pid of body.productIds) {
              discountsDb.discounts[String(pid)] = Math.round(discountVal);
            }
          } else if (body.productId) {
            discountsDb.discounts[String(body.productId)] = Math.round(discountVal);
          } else {
            return sendJson(res, 400, { message: 'productId or productIds is required.' });
          }
          writeDiscountsDb(discountsPath, discountsDb);
          return sendJson(res, 200, { discounts: discountsDb.discounts });
        }

        if (urlPath === '/api/admin/products' && req.method === 'POST') {
          const body = await readJsonBody(req);
          const name = String(body.name || '').trim();
          const categoryId = String(body.categoryId || 'cat-medicines').trim();
          const composition = String(body.composition || '').trim();
          const manufacturer = String(body.manufacturer || '').trim();
          const packSize = String(body.packSize || '').trim();
          const price = Number(body.price);
          const discountPercentage = Math.max(0, Math.min(80, Math.round(Number(body.discountPercentage || 0))));
          const stock = Math.max(0, Math.round(Number(body.stock ?? 100)));
          const requiresPrescription = Boolean(body.requiresPrescription);
          const description = String(body.description || '').trim();
          const imageUrl = String(body.imageUrl || '').trim();

          if (!name || !categoryId || Number.isNaN(price) || price <= 0) {
            return sendJson(res, 400, { message: 'Valid product name, category, and positive MRP are required.' });
          }

          const discountedPrice = Math.round(price * (1 - discountPercentage / 100) * 100) / 100;
          const id = `prod-${Date.now()}`;
          const newProduct: ProductCatalogOverride = {
            id,
            slug: `${slugifyName(name)}-${String(Date.now()).slice(-4)}`,
            name,
            categoryId,
            composition: composition || 'Standard formulation',
            manufacturer: manufacturer || 'MedsSeva Partner',
            packSize: packSize || '1 unit',
            price,
            discountedPrice,
            discountPercentage,
            description: description || `${name} by ${manufacturer || 'MedsSeva Partner'}.`,
            imageUrl,
            image: imageUrl,
            pharmacyId: 'pharmacy-001',
            rating: 4.5,
            requiresPrescription,
            stock,
            popularity: 75,
            isActive: true,
          };

          const catalogDb = readCatalogDb(catalogPath);
          catalogDb.added.unshift(newProduct);
          writeCatalogDb(catalogPath, catalogDb);
          return sendJson(res, 201, { product: newProduct });
        }

        const updateProductMatch = urlPath.match(/^\/api\/admin\/products\/([^/]+)$/);
        if (updateProductMatch && (req.method === 'PUT' || req.method === 'PATCH')) {
          const productId = decodeURIComponent(updateProductMatch[1]);
          const body = await readJsonBody(req);
          const price = body.price !== undefined ? Number(body.price) : undefined;
          const discountPercentage =
            body.discountPercentage !== undefined
              ? Math.max(0, Math.min(80, Math.round(Number(body.discountPercentage))))
              : undefined;

          if (price !== undefined && (Number.isNaN(price) || price <= 0)) {
            return sendJson(res, 400, { message: 'MRP must be greater than 0.' });
          }

          const catalogDb = readCatalogDb(catalogPath);
          const patch: Partial<ProductCatalogOverride> = {};
          if (body.name !== undefined) patch.name = String(body.name).trim();
          if (body.categoryId !== undefined) patch.categoryId = String(body.categoryId).trim();
          if (body.composition !== undefined) patch.composition = String(body.composition).trim();
          if (body.manufacturer !== undefined) patch.manufacturer = String(body.manufacturer).trim();
          if (body.packSize !== undefined) patch.packSize = String(body.packSize).trim();
          if (body.description !== undefined) patch.description = String(body.description).trim();
          if (body.imageUrl !== undefined) {
            const cleanedUrl = String(body.imageUrl).trim();
            patch.imageUrl = cleanedUrl;
            patch.image = cleanedUrl;
          }
          if (body.requiresPrescription !== undefined) patch.requiresPrescription = Boolean(body.requiresPrescription);
          if (body.stock !== undefined) patch.stock = Math.max(0, Math.round(Number(body.stock)));
          if (price !== undefined) patch.price = price;
          if (discountPercentage !== undefined) patch.discountPercentage = discountPercentage;

          const addedIdx = catalogDb.added.findIndex((p) => p.id === productId);
          if (addedIdx >= 0) {
            const merged = { ...catalogDb.added[addedIdx], ...patch };
            merged.discountedPrice =
              Math.round(merged.price * (1 - merged.discountPercentage / 100) * 100) / 100;
            catalogDb.added[addedIdx] = merged;
          } else {
            catalogDb.updated[productId] = { ...(catalogDb.updated[productId] || {}), ...patch };
            catalogDb.deletedIds = catalogDb.deletedIds.filter((id) => id !== productId);
          }

          if (discountPercentage !== undefined) {
            const discountsDb = readDiscountsDb(discountsPath);
            discountsDb.discounts[productId] = discountPercentage;
            writeDiscountsDb(discountsPath, discountsDb);
          }

          writeCatalogDb(catalogPath, catalogDb);
          return sendJson(res, 200, { success: true, id: productId, patch });
        }

        if (updateProductMatch && req.method === 'DELETE') {
          const productId = decodeURIComponent(updateProductMatch[1]);
          const catalogDb = readCatalogDb(catalogPath);
          const hadAdded = catalogDb.added.some((p) => p.id === productId);
          if (hadAdded) {
            catalogDb.added = catalogDb.added.filter((p) => p.id !== productId);
          } else if (!catalogDb.deletedIds.includes(productId)) {
            catalogDb.deletedIds.push(productId);
          }
          delete catalogDb.updated[productId];
          writeCatalogDb(catalogPath, catalogDb);

          const discountsDb = readDiscountsDb(discountsPath);
          if (productId in discountsDb.discounts) {
            delete discountsDb.discounts[productId];
            writeDiscountsDb(discountsPath, discountsDb);
          }

          return sendJson(res, 200, { success: true, id: productId });
        }

        return sendJson(res, 404, { message: 'Admin endpoint not found' });
      }

      if (urlPath.startsWith('/api/rider')) {
        const authedUser = getAuthenticatedUser(req);
        if (!authedUser) return sendJson(res, 401, { message: 'Please sign in to continue.' });
        if (authedUser.role !== 'rider') {
          return sendJson(res, 403, { message: 'Rider access required.' });
        }

        if (urlPath === '/api/rider/orders' && req.method === 'GET') {
          const ordersDb = readOrdersDb(ordersPath);
          return sendJson(res, 200, { orders: ordersDb.orders });
        }

        const riderOrderStatusMatch = urlPath.match(/^\/api\/rider\/orders\/([^/]+)\/status$/);
        if (riderOrderStatusMatch && req.method === 'POST') {
          const orderId = decodeURIComponent(riderOrderStatusMatch[1]);
          const body = await readJsonBody(req);
          const nextStatus = String(body.status || '');
          if (!['OUT_FOR_DELIVERY', 'DELIVERED'].includes(nextStatus)) {
            return sendJson(res, 400, { message: 'Riders can only update status to OUT_FOR_DELIVERY or DELIVERED.' });
          }
          const ordersDb = readOrdersDb(ordersPath);
          const order = ordersDb.orders.find((o) => o.id === orderId || o.orderNumber === orderId);
          if (!order) return sendJson(res, 404, { message: 'Order not found' });
          order.status = nextStatus;
          (order as unknown as Record<string, unknown>).riderName = authedUser.name;
          (order as unknown as Record<string, unknown>).riderEmail = authedUser.email;
          writeOrdersDb(ordersPath, ordersDb);
          return sendJson(res, 200, { order });
        }

        return sendJson(res, 404, { message: 'Rider endpoint not found' });
      }
      if (urlPath.startsWith('/api/orders')) {
        const authedUser = getAuthenticatedUser(req);
        if (!authedUser) {
          return sendJson(res, 401, { message: 'Please sign in to continue.' });
        }

        if (urlPath === '/api/orders' && req.method === 'GET') {
          const ordersDb = readOrdersDb(ordersPath);
          const userOrders = ordersDb.orders.filter((o) => o.userId === authedUser.id);
          return sendJson(res, 200, { orders: userOrders });
        }

        if (urlPath === '/api/orders' && req.method === 'POST') {
          const body = await readJsonBody(req);
          const items = Array.isArray(body.items) ? (body.items as OrderItemRecord[]) : [];
          if (items.length === 0) {
            return sendJson(res, 400, { message: 'Cannot place an order with an empty cart.' });
          }

          const ordersDb = readOrdersDb(ordersPath);
          const totals = computeOrderTotals(items);
          const seq = String(ordersDb.orders.length + 1).padStart(3, '0');
          const order: StoredOrder = {
            id: `order-${Date.now()}`,
            orderNumber: `MSV-2026-${seq}`,
            userId: authedUser.id,
            userEmail: authedUser.email,
            items,
            address: (body.address && typeof body.address === 'object' ? body.address : {}) as Record<string, unknown>,
            paymentMethod: String(body.paymentMethod || 'COD'),
            paymentDetails:
              body.paymentDetails && typeof body.paymentDetails === 'object'
                ? (body.paymentDetails as Record<string, unknown>)
                : null,
            prescriptionFileName: typeof body.prescriptionFileName === 'string' ? body.prescriptionFileName : null,
            subtotal: totals.subtotal,
            discount: totals.discount,
            deliveryFee: totals.deliveryFee,
            totalAmount: totals.total,
            status: 'ORDER_PLACED',
            createdAt: new Date().toISOString(),
          };
          ordersDb.orders.unshift(order);
          writeOrdersDb(ordersPath, ordersDb);
          return sendJson(res, 201, { order });
        }

        const advanceMatch = urlPath.match(/^\/api\/orders\/([^/]+)\/advance$/);
        if (advanceMatch && req.method === 'POST') {
          const orderId = decodeURIComponent(advanceMatch[1]);
          const ordersDb = readOrdersDb(ordersPath);
          const order = ordersDb.orders.find(
            (o) => (o.id === orderId || o.orderNumber === orderId) && o.userId === authedUser.id,
          );
          if (!order) return sendJson(res, 404, { message: 'Order not found' });
          const idx = ORDER_STATUSES.indexOf(order.status);
          if (idx >= 0 && idx < ORDER_STATUSES.length - 1) {
            order.status = ORDER_STATUSES[idx + 1];
            writeOrdersDb(ordersPath, ordersDb);
          }
          return sendJson(res, 200, { order });
        }

        const singleMatch = urlPath.match(/^\/api\/orders\/([^/]+)$/);
        if (singleMatch && req.method === 'GET') {
          const orderId = decodeURIComponent(singleMatch[1]);
          const ordersDb = readOrdersDb(ordersPath);
          const order = ordersDb.orders.find(
            (o) => (o.id === orderId || o.orderNumber === orderId) && o.userId === authedUser.id,
          );
          if (!order) return sendJson(res, 404, { message: 'Order not found' });
          return sendJson(res, 200, { order });
        }

        return sendJson(res, 404, { message: 'Order endpoint not found' });
      }
      if (urlPath === '/api/auth/register' && req.method === 'POST') {
        const body = await readJsonBody(req);
        const fullName = String(body.fullName || body.name || '').trim();
        const mobile = String(body.mobile || '').trim();
        const email = String(body.email || '').trim().toLowerCase();
        const password = String(body.password || '');
        const role = String(body.role || 'customer').trim() || 'customer';

        if (!fullName || !email || password.length < 6) {
          return sendJson(res, 400, { message: 'Full name, valid email, and password (min 6 chars) are required.' });
        }

        const db = readDb(dbPath);
        if (db.users.some((u) => u.email.toLowerCase() === email)) {
          return sendJson(res, 409, { message: 'An account with this email already exists. Please sign in.' });
        }

        const now = new Date().toISOString();
        const newUser: StoredUser = {
          id: `user-${Date.now()}`,
          name: fullName,
          mobile,
          email,
          passwordHash: hashPassword(password),
          role,
          createdAt: now,
        };
        const token = `msv_${crypto.randomBytes(24).toString('hex')}`;

        db.users.push(newUser);
        db.tokens.push({ token, userId: newUser.id, email: newUser.email, createdAt: now });
        writeDb(dbPath, db);

        return sendJson(res, 201, { user: sanitizeUser(newUser), token });
      }

      if (urlPath === '/api/auth/login' && req.method === 'POST') {
        const body = await readJsonBody(req);
        const email = String(body.email || '').trim().toLowerCase();
        const password = String(body.password || '');

        if (!email || !password) {
          return sendJson(res, 400, { message: 'Email and password are required.' });
        }

        const db = readDb(dbPath);
        const user = db.users.find((u) => u.email.toLowerCase() === email);
        if (!user || !verifyPassword(password, user.passwordHash)) {
          return sendJson(res, 401, { message: 'Invalid email or password.' });
        }

        const token = `msv_${crypto.randomBytes(24).toString('hex')}`;
        db.tokens.push({ token, userId: user.id, email: user.email, createdAt: new Date().toISOString() });
        writeDb(dbPath, db);

        return sendJson(res, 200, { user: sanitizeUser(user), token });
      }

      if (urlPath === '/api/auth/logout' && req.method === 'POST') {
        const body = await readJsonBody(req);
        const token = extractBearerToken(req) || (typeof body.token === 'string' ? body.token : null);
        if (token) {
          const db = readDb(dbPath);
          db.tokens = db.tokens.filter((t) => t.token !== token);
          writeDb(dbPath, db);
        }
        return sendJson(res, 200, { success: true });
      }

      if (urlPath === '/api/auth/me' && req.method === 'GET') {
        const token = extractBearerToken(req);
        if (!token) return sendJson(res, 401, { message: 'Missing token' });
        const db = readDb(dbPath);
        const session = db.tokens.find((t) => t.token === token);
        const user = session ? db.users.find((u) => u.id === session.userId) : null;
        if (!user) return sendJson(res, 401, { message: 'Invalid or expired token' });
        return sendJson(res, 200, { user: sanitizeUser(user), token });
      }

      return sendJson(res, 404, { message: 'Auth endpoint not found' });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Authentication error';
      return sendJson(res, 500, { message });
    }
  };
}

export function authFilePlugin(): Plugin {
  return {
    name: 'medseva-file-auth',
    configureServer(server) {
      server.middlewares.use(createAuthMiddleware(server.config.root));
    },
    configurePreviewServer(server) {
      server.middlewares.use(createAuthMiddleware(server.config.root));
    },
  };
}
