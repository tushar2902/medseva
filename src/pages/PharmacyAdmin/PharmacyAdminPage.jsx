import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import {
  Percent, Users, Package, LogOut, Search, Check, ShieldCheck, IndianRupee,
  Plus, Pencil, Trash2, Boxes,
} from 'lucide-react';
import { useAuthStore, ROLE_LABELS } from '@/store/authStore';
import { authService } from '@/services/auth.service';
import { productService } from '@/services/product.service';
import { roleDashboardService } from '@/services/roleDashboard.service';
import { QUERY_KEYS } from '@/common/queryKeys';
import { CATEGORIES, ORDER_STATUSES, ORDER_STATUS_LABELS } from '@/common/mockData';
import { ROUTES } from '@/constants/routes';
import { formatCurrency, formatDate, formatTime } from '@/common/utils';
import Badge from '@/components/ui/Badge';
import Loader from '@/components/ui/Loader';
import Modal from '@/components/ui/Modal';
import ProductImage from '@/features/products/components/ProductImage';

const TABS = [
  { id: 'products', label: 'Products (Add / Edit)', icon: Boxes },
  { id: 'discounts', label: 'Change Discounts', icon: Percent },
  { id: 'orders', label: 'Orders List', icon: Package },
  { id: 'users', label: 'Users List', icon: Users },
];

const EMPTY_PRODUCT_FORM = {
  name: '',
  categoryId: 'cat-medicines',
  composition: '',
  manufacturer: '',
  packSize: '',
  price: '',
  discountPercentage: '10',
  stock: '100',
  imageUrl: '',
  description: '',
  requiresPrescription: false,
};

export default function PharmacyAdminPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const user = useAuthStore((s) => s.user);
  const [activeTab, setActiveTab] = useState('products');
  const [productSearch, setProductSearch] = useState('');
  const [draftDiscounts, setDraftDiscounts] = useState({});
  const [bulkDiscount, setBulkDiscount] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');

  const [productModalOpen, setProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [productForm, setProductForm] = useState(EMPTY_PRODUCT_FORM);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  const { data: productsData, isLoading: productsLoading } = useQuery({
    queryKey: [QUERY_KEYS.products, 'admin-all'],
    queryFn: () => productService.getAll({ pageSize: 200 }),
  });

  const { data: users = [], isLoading: usersLoading } = useQuery({
    queryKey: ['admin', 'users'],
    queryFn: () => roleDashboardService.getAdminUsers(),
  });

  const { data: orders = [], isLoading: ordersLoading } = useQuery({
    queryKey: ['admin', 'orders'],
    queryFn: () => roleDashboardService.getAdminOrders(),
  });

  const discountMutation = useMutation({
    mutationFn: (payload) => roleDashboardService.updateProductDiscount(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.products] });
      toast.success('Discount updated');
    },
    onError: (err) => toast.error(err.message),
  });

  const createProductMutation = useMutation({
    mutationFn: (payload) => roleDashboardService.createProduct(payload),
    onSuccess: (created) => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.products] });
      toast.success(`Added "${created.name}"`);
      setProductModalOpen(false);
    },
    onError: (err) => toast.error(err.message),
  });

  const updateProductMutation = useMutation({
    mutationFn: ({ id, payload }) => roleDashboardService.updateProduct(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.products] });
      toast.success('Product updated');
      setProductModalOpen(false);
      setEditingProduct(null);
    },
    onError: (err) => toast.error(err.message),
  });

  const deleteProductMutation = useMutation({
    mutationFn: (id) => roleDashboardService.deleteProduct(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.products] });
      setConfirmDeleteId(null);
      toast.success('Product removed');
    },
    onError: (err) => toast.error(err.message),
  });

  const orderStatusMutation = useMutation({
    mutationFn: ({ orderId, status }) => roleDashboardService.updateAdminOrderStatus(orderId, status),
    onSuccess: (updated) => {
      queryClient.invalidateQueries({ queryKey: ['admin', 'orders'] });
      toast.success(`Order ${updated.orderNumber} updated to ${ORDER_STATUS_LABELS[updated.status]}`);
    },
    onError: (err) => toast.error(err.message),
  });

  const products = productsData?.items || [];

  const filteredProducts = useMemo(() => {
    const q = productSearch.trim().toLowerCase();
    if (!q) return products;
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.composition.toLowerCase().includes(q) ||
        p.manufacturer.toLowerCase().includes(q),
    );
  }, [products, productSearch]);

  const filteredUsers = useMemo(() => {
    if (roleFilter === 'all') return users;
    return users.filter((u) => u.role === roleFilter);
  }, [users, roleFilter]);

  const totalRevenue = useMemo(
    () => orders.reduce((sum, o) => sum + Number(o.totalAmount || 0), 0),
    [orders],
  );

  const handleLogout = async () => {
    await authService.logout();
    navigate(ROUTES.HOME, { replace: true });
  };

  const handleBulkApply = () => {
    const val = Number(bulkDiscount);
    if (bulkDiscount === '' || Number.isNaN(val) || val < 0 || val > 80) {
      toast.error('Enter a discount between 0 and 80%');
      return;
    }
    const ids = filteredProducts.map((p) => p.id);
    if (ids.length === 0) return;
    discountMutation.mutate({ productIds: ids, discountPercentage: val });
  };

  const openAddModal = () => {
    setEditingProduct(null);
    setProductForm(EMPTY_PRODUCT_FORM);
    setProductModalOpen(true);
  };

  const openEditModal = (product) => {
    setEditingProduct(product);
    setProductForm({
      name: product.name || '',
      categoryId: product.categoryId || 'cat-medicines',
      composition: product.composition || '',
      manufacturer: product.manufacturer || '',
      packSize: product.packSize || '',
      price: String(product.price ?? ''),
      discountPercentage: String(product.discountPercentage ?? 0),
      stock: String(product.stock ?? 100),
      imageUrl: product.imageUrl || '',
      description: product.description || '',
      requiresPrescription: Boolean(product.requiresPrescription),
    });
    setProductModalOpen(true);
  };

  const handleProductSubmit = (e) => {
    e.preventDefault();
    const mrp = Number(productForm.price);
    const discount = Number(productForm.discountPercentage || 0);
    const stock = Number(productForm.stock || 0);
    if (!productForm.name.trim()) {
      toast.error('Product name is required');
      return;
    }
    if (Number.isNaN(mrp) || mrp <= 0) {
      toast.error('Enter a valid positive MRP');
      return;
    }
    if (Number.isNaN(discount) || discount < 0 || discount > 80) {
      toast.error('Discount must be between 0 and 80%');
      return;
    }

    const payload = {
      name: productForm.name.trim(),
      categoryId: productForm.categoryId,
      composition: productForm.composition.trim(),
      manufacturer: productForm.manufacturer.trim(),
      packSize: productForm.packSize.trim(),
      price: mrp,
      discountPercentage: discount,
      stock: Number.isNaN(stock) ? 0 : stock,
      imageUrl: productForm.imageUrl.trim(),
      description: productForm.description.trim(),
      requiresPrescription: productForm.requiresPrescription,
    };

    if (editingProduct) {
      updateProductMutation.mutate({ id: editingProduct.id, payload });
    } else {
      createProductMutation.mutate(payload);
    }
  };

  const getCategoryName = (catId) => CATEGORIES.find((c) => c.id === catId)?.name || catId;
  const savingProduct = createProductMutation.isPending || updateProductMutation.isPending;

  return (
    <div className="min-h-screen bg-surface">
      <header className="border-b border-hairline bg-white shadow-sm">
        <div className="container-app flex h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <svg viewBox="0 0 36 36" className="h-9 w-9 shrink-0" aria-hidden="true">
              <rect width="36" height="36" rx="10" fill="#16A34A" />
              <path d="M15 8h6v7h7v6h-7v7h-6v-7H8v-6h7V8z" fill="#fff" />
            </svg>
            <div>
              <p className="text-lg font-extrabold leading-none text-navy-900">
                Meds<span className="text-primary-600">Seva</span>{' '}
                <span className="ml-1 rounded-md bg-primary-50 px-2 py-0.5 text-xs font-bold text-primary-700">
                  Pharmacy Admin
                </span>
              </p>
              <p className="mt-0.5 text-xs text-subtle">
                {user?.name} · {user?.email}
              </p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="inline-flex h-10 items-center gap-2 rounded-xl border border-hairline bg-white px-4 text-sm font-semibold text-error-500 transition hover:bg-error-50"
          >
            <LogOut className="h-4 w-4" /> Sign Out
          </button>
        </div>
      </header>

      <main className="container-app py-8">
        <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          <div className="rounded-2xl border border-hairline bg-white p-5 shadow-card">
            <p className="text-xs font-semibold uppercase tracking-wide text-subtle">Catalog Products</p>
            <p className="mt-1 text-2xl font-extrabold text-navy-900">{products.length}</p>
          </div>
          <div className="rounded-2xl border border-hairline bg-white p-5 shadow-card">
            <p className="text-xs font-semibold uppercase tracking-wide text-subtle">Registered Users</p>
            <p className="mt-1 text-2xl font-extrabold text-navy-900">{users.length}</p>
          </div>
          <div className="rounded-2xl border border-hairline bg-white p-5 shadow-card">
            <p className="text-xs font-semibold uppercase tracking-wide text-subtle">Total Orders</p>
            <p className="mt-1 text-2xl font-extrabold text-navy-900">{orders.length}</p>
          </div>
          <div className="rounded-2xl border border-hairline bg-white p-5 shadow-card">
            <p className="text-xs font-semibold uppercase tracking-wide text-subtle">Order Volume</p>
            <p className="mt-1 flex items-center gap-1 text-2xl font-extrabold text-primary-700">
              <IndianRupee className="h-5 w-5" />
              {totalRevenue.toFixed(0)}
            </p>
          </div>
        </div>

        <div className="mb-6 flex flex-wrap gap-2">
          {TABS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`inline-flex h-11 items-center gap-2 rounded-xl px-5 text-sm font-bold transition ${
                activeTab === id
                  ? 'bg-primary-600 text-white shadow-sm'
                  : 'border border-hairline bg-white text-body hover:border-primary-600'
              }`}
            >
              <Icon className="h-4 w-4" />
              {label}
            </button>
          ))}
        </div>

        {activeTab === 'products' && (
          <section className="rounded-2xl border border-hairline bg-white p-6 shadow-card">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-extrabold text-navy-900">Manage Catalog Products</h2>
                <p className="text-xs text-subtle">Add new medicines/items, update details, or remove products from the store.</p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <div className="relative">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-subtle" />
                  <input
                    value={productSearch}
                    onChange={(e) => setProductSearch(e.target.value)}
                    placeholder="Search products..."
                    className="input-base h-10 w-56 pl-9"
                  />
                </div>
                <button
                  type="button"
                  onClick={openAddModal}
                  className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-primary-600 px-4 text-xs font-bold text-white shadow-sm transition hover:bg-primary-700"
                >
                  <Plus className="h-4 w-4" /> Add Product
                </button>
              </div>
            </div>

            {productsLoading ? (
              <Loader label="Loading catalog…" />
            ) : filteredProducts.length === 0 ? (
              <p className="rounded-xl border border-dashed border-hairline py-10 text-center text-sm text-subtle">
                No matching products found.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-hairline text-xs font-bold uppercase tracking-wide text-subtle">
                      <th className="py-3 pr-4">Product</th>
                      <th className="py-3 pr-4">Category</th>
                      <th className="py-3 pr-4">MRP</th>
                      <th className="py-3 pr-4">Offer Price</th>
                      <th className="py-3 pr-4">Stock</th>
                      <th className="py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-hairline">
                    {filteredProducts.map((p) => (
                      <tr key={p.id} className="hover:bg-slate-50/70">
                        <td className="py-3 pr-4">
                          <div className="flex items-center gap-3">
                            <span className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-hairline bg-slate-50">
                              <ProductImage product={p} className="h-full w-full object-contain p-0.5" iconClassName="h-4 w-4" labelClassName="hidden" />
                            </span>
                            <div>
                              <div className="flex items-center gap-2">
                                <p className="font-bold text-body">{p.name}</p>
                                {p.requiresPrescription && <Badge tone="amber" size="sm">Rx</Badge>}
                              </div>
                              <p className="text-xs text-subtle">
                                {p.composition} · {p.manufacturer} · {p.packSize}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="py-3 pr-4 text-xs font-medium text-subtle">{getCategoryName(p.categoryId)}</td>
                        <td className="py-3 pr-4 text-subtle">{formatCurrency(p.price)}</td>
                        <td className="py-3 pr-4">
                          <span className="font-bold text-primary-700">{formatCurrency(p.discountedPrice)}</span>
                          <span className="ml-1.5 text-xs text-subtle">({p.discountPercentage}% off)</span>
                        </td>
                        <td className="py-3 pr-4 text-xs font-semibold text-body">{p.stock}</td>
                        <td className="py-3 text-right">
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => openEditModal(p)}
                              className="inline-flex h-8 items-center gap-1 rounded-lg border border-hairline bg-white px-2.5 text-xs font-semibold text-body transition hover:border-primary-600 hover:text-primary-700"
                            >
                              <Pencil className="h-3.5 w-3.5" /> Edit
                            </button>
                            {confirmDeleteId === p.id ? (
                              <div className="inline-flex items-center gap-1">
                                <button
                                  type="button"
                                  disabled={deleteProductMutation.isPending}
                                  onClick={() => deleteProductMutation.mutate(p.id)}
                                  className="inline-flex h-8 items-center rounded-lg bg-error-500 px-2.5 text-xs font-bold text-white transition hover:bg-error-600"
                                >
                                  Confirm
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteId(null)}
                                  className="inline-flex h-8 items-center rounded-lg border border-hairline px-2 text-xs font-medium text-subtle"
                                >
                                  Cancel
                                </button>
                              </div>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(p.id)}
                                className="inline-flex h-8 items-center gap-1 rounded-lg border border-hairline bg-white px-2.5 text-xs font-semibold text-error-500 transition hover:border-error-500/40 hover:bg-error-50"
                              >
                                <Trash2 className="h-3.5 w-3.5" /> Remove
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}

        {activeTab === 'discounts' && (
          <section className="rounded-2xl border border-hairline bg-white p-6 shadow-card">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-extrabold text-navy-900">Manage Product Discounts</h2>
                <p className="text-xs text-subtle">Changes save to the store and update customer prices immediately.</p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <div className="relative">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-subtle" />
                  <input
                    value={productSearch}
                    onChange={(e) => setProductSearch(e.target.value)}
                    placeholder="Filter products..."
                    className="input-base h-10 w-56 pl-9"
                  />
                </div>
                <div className="flex items-center gap-1.5 rounded-xl border border-hairline bg-surface p-1">
                  <input
                    type="number"
                    min={0}
                    max={80}
                    value={bulkDiscount}
                    onChange={(e) => setBulkDiscount(e.target.value)}
                    placeholder="Bulk %"
                    className="h-8 w-20 rounded-lg border border-hairline bg-white px-2 text-xs font-semibold focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleBulkApply}
                    disabled={discountMutation.isPending}
                    className="h-8 rounded-lg bg-navy-900 px-3 text-xs font-bold text-white transition hover:bg-navy-800"
                  >
                    Apply to {filteredProducts.length}
                  </button>
                </div>
              </div>
            </div>

            {productsLoading ? (
              <Loader label="Loading catalog…" />
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-hairline text-xs font-bold uppercase tracking-wide text-subtle">
                      <th className="py-3 pr-4">Product</th>
                      <th className="py-3 pr-4">MRP</th>
                      <th className="py-3 pr-4">Current Price</th>
                      <th className="py-3 pr-4">Discount %</th>
                      <th className="py-3 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-hairline">
                    {filteredProducts.map((p) => {
                      const draftVal = draftDiscounts[p.id] ?? p.discountPercentage;
                      const previewPrice = Math.round(p.price * (1 - Number(draftVal || 0) / 100) * 100) / 100;
                      return (
                        <tr key={p.id} className="hover:bg-slate-50/70">
                          <td className="py-3 pr-4">
                            <p className="font-bold text-body">{p.name}</p>
                            <p className="text-xs text-subtle">{p.manufacturer} · {p.packSize}</p>
                          </td>
                          <td className="py-3 pr-4 text-subtle">{formatCurrency(p.price)}</td>
                          <td className="py-3 pr-4 font-bold text-primary-700">{formatCurrency(previewPrice)}</td>
                          <td className="py-3 pr-4">
                            <input
                              type="number"
                              min={0}
                              max={80}
                              value={draftVal}
                              onChange={(e) =>
                                setDraftDiscounts((prev) => ({ ...prev, [p.id]: e.target.value }))
                              }
                              className="h-9 w-20 rounded-lg border border-hairline bg-white px-2.5 text-sm font-semibold text-body focus:border-primary-600 focus:outline-none"
                            />
                          </td>
                          <td className="py-3 text-right">
                            <button
                              type="button"
                              disabled={discountMutation.isPending}
                              onClick={() =>
                                discountMutation.mutate({
                                  productId: p.id,
                                  discountPercentage: Number(draftVal),
                                })
                              }
                              className="inline-flex h-9 items-center gap-1 rounded-lg bg-primary-600 px-3 text-xs font-bold text-white transition hover:bg-primary-700"
                            >
                              <Check className="h-3.5 w-3.5" /> Save
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}

        {activeTab === 'orders' && (
          <section className="rounded-2xl border border-hairline bg-white p-6 shadow-card">
            <h2 className="mb-1 text-lg font-extrabold text-navy-900">All Customer Orders</h2>
            <p className="mb-5 text-xs text-subtle">View placed orders and update fulfillment status.</p>

            {ordersLoading ? (
              <Loader label="Loading orders…" />
            ) : orders.length === 0 ? (
              <p className="rounded-xl border border-dashed border-hairline py-10 text-center text-sm text-subtle">
                No orders placed yet.
              </p>
            ) : (
              <div className="space-y-4">
                {orders.map((order) => (
                  <div key={order.id} className="rounded-2xl border border-hairline bg-surface p-4 sm:p-5">
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <p className="text-base font-extrabold text-navy-900">{order.orderNumber}</p>
                        <p className="text-xs text-subtle">
                          {order.address?.fullName || order.userEmail} · {formatDate(order.createdAt)} {formatTime(order.createdAt)}
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge tone={order.status === 'DELIVERED' ? 'green' : 'navy'}>
                          {ORDER_STATUS_LABELS[order.status] || order.status}
                        </Badge>
                        <select
                          value={order.status}
                          onChange={(e) =>
                            orderStatusMutation.mutate({ orderId: order.id, status: e.target.value })
                          }
                          className="h-9 rounded-lg border border-hairline bg-white px-2.5 text-xs font-semibold text-body focus:border-primary-600 focus:outline-none"
                          aria-label={`Update status for ${order.orderNumber}`}
                        >
                          {ORDER_STATUSES.map((st) => (
                            <option key={st} value={st}>
                              {ORDER_STATUS_LABELS[st]}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="mb-3 flex flex-wrap gap-2">
                      {order.items?.map((item) => (
                        <span key={item.id} className="rounded-lg border border-hairline bg-white px-2.5 py-1 text-xs font-medium text-body">
                          {item.name} × {item.quantity}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-hairline pt-2.5 text-xs text-subtle">
                      <span>
                        {order.address?.house}, {order.address?.street}, {order.address?.city} - {order.address?.pincode} · Mob: {order.address?.mobile}
                      </span>
                      <span className="font-extrabold text-body">
                        {formatCurrency(order.totalAmount)} · {order.paymentMethod === 'COD' ? 'COD' : `UPI (${order.paymentDetails?.status || 'TEST'})`}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {activeTab === 'users' && (
          <section className="rounded-2xl border border-hairline bg-white p-6 shadow-card">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-extrabold text-navy-900">Registered Users</h2>
                <p className="text-xs text-subtle">Accounts stored in `data/auth-users.json`.</p>
              </div>
              <div className="flex gap-1.5">
                {['all', 'customer', 'pharmacy', 'rider'].map((role) => (
                  <button
                    key={role}
                    onClick={() => setRoleFilter(role)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-bold capitalize transition ${
                      roleFilter === role
                        ? 'bg-primary-600 text-white'
                        : 'border border-hairline bg-white text-body hover:border-primary-600'
                    }`}
                  >
                    {role}
                  </button>
                ))}
              </div>
            </div>

            {usersLoading ? (
              <Loader label="Loading users…" />
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-hairline text-xs font-bold uppercase tracking-wide text-subtle">
                      <th className="py-3 pr-4">Name</th>
                      <th className="py-3 pr-4">Email</th>
                      <th className="py-3 pr-4">Mobile</th>
                      <th className="py-3 pr-4">Role</th>
                      <th className="py-3">Created</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-hairline">
                    {filteredUsers.map((u) => (
                      <tr key={u.id} className="hover:bg-slate-50/70">
                        <td className="py-3 pr-4 font-bold text-body">{u.name}</td>
                        <td className="py-3 pr-4 text-subtle">{u.email}</td>
                        <td className="py-3 pr-4 text-subtle">{u.mobile || '—'}</td>
                        <td className="py-3 pr-4">
                          <Badge tone={u.role === 'pharmacy' ? 'green' : u.role === 'rider' ? 'amber' : 'navy'}>
                            <ShieldCheck className="h-3 w-3" /> {ROLE_LABELS[u.role] || u.role}
                          </Badge>
                        </td>
                        <td className="py-3 text-xs text-subtle">{formatDate(u.createdAt)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}
      </main>

      <Modal
        isOpen={productModalOpen}
        onClose={() => setProductModalOpen(false)}
        title={editingProduct ? `Update ${editingProduct.name}` : 'Add New Product'}
        size="lg"
      >
        <form onSubmit={handleProductSubmit} className="p-6">
          <h3 className="mb-1 text-lg font-extrabold text-navy-900">
            {editingProduct ? 'Update Product' : 'Add New Product'}
          </h3>
          <p className="mb-5 text-xs text-subtle">
            {editingProduct ? 'Edit product details and pricing.' : 'Create a new medicine or healthcare item in the store.'}
          </p>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label-base">Product Name *</label>
              <input
                required
                value={productForm.name}
                onChange={(e) => setProductForm((f) => ({ ...f, name: e.target.value }))}
                placeholder="e.g. Paracetamol 500 Tablet"
                className="input-base"
              />
            </div>

            <div>
              <label className="label-base">Category *</label>
              <select
                value={productForm.categoryId}
                onChange={(e) => setProductForm((f) => ({ ...f, categoryId: e.target.value }))}
                className="input-base"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="label-base">Composition / Salt</label>
              <input
                value={productForm.composition}
                onChange={(e) => setProductForm((f) => ({ ...f, composition: e.target.value }))}
                placeholder="e.g. Paracetamol 500mg"
                className="input-base"
              />
            </div>

            <div>
              <label className="label-base">Manufacturer</label>
              <input
                value={productForm.manufacturer}
                onChange={(e) => setProductForm((f) => ({ ...f, manufacturer: e.target.value }))}
                placeholder="e.g. Cipla"
                className="input-base"
              />
            </div>

            <div>
              <label className="label-base">Pack Size</label>
              <input
                value={productForm.packSize}
                onChange={(e) => setProductForm((f) => ({ ...f, packSize: e.target.value }))}
                placeholder="e.g. Strip of 10 tablets"
                className="input-base"
              />
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className="label-base">MRP (₹) *</label>
                <input
                  required
                  type="number"
                  step="0.01"
                  min="1"
                  value={productForm.price}
                  onChange={(e) => setProductForm((f) => ({ ...f, price: e.target.value }))}
                  placeholder="100"
                  className="input-base"
                />
              </div>
              <div>
                <label className="label-base">Disc %</label>
                <input
                  type="number"
                  min="0"
                  max="80"
                  value={productForm.discountPercentage}
                  onChange={(e) => setProductForm((f) => ({ ...f, discountPercentage: e.target.value }))}
                  className="input-base"
                />
              </div>
              <div>
                <label className="label-base">Stock</label>
                <input
                  type="number"
                  min="0"
                  value={productForm.stock}
                  onChange={(e) => setProductForm((f) => ({ ...f, stock: e.target.value }))}
                  className="input-base"
                />
              </div>
            </div>

            <div className="sm:col-span-2">
              <label className="label-base">Image URL (fallback when not in public/products/)</label>
              <div className="flex items-center gap-3">
                <input
                  value={productForm.imageUrl}
                  onChange={(e) => setProductForm((f) => ({ ...f, imageUrl: e.target.value }))}
                  placeholder="https://example.com/medicine.png or /products/item.png"
                  className="input-base flex-1"
                />
                {productForm.imageUrl.trim() && (
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-hairline bg-slate-50">
                    <ProductImage
                      product={{ name: productForm.name, image: productForm.imageUrl.trim(), imageUrl: productForm.imageUrl.trim() }}
                      className="h-full w-full object-contain p-1"
                      iconClassName="h-4 w-4"
                      labelClassName="hidden"
                    />
                  </span>
                )}
              </div>
              <p className="mt-1 text-[11px] text-subtle">
                If a matching file exists in <code className="text-body">public/products/</code> (by product slug or ID), that local image is used first; otherwise this Image URL is used.
              </p>
            </div>

            <div className="sm:col-span-2">
              <label className="label-base">Description</label>
              <textarea
                rows={2}
                value={productForm.description}
                onChange={(e) => setProductForm((f) => ({ ...f, description: e.target.value }))}
                placeholder="Short product usage & storage notes..."
                className="input-base"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="flex cursor-pointer items-center gap-2 text-sm font-medium text-body">
                <input
                  type="checkbox"
                  checked={productForm.requiresPrescription}
                  onChange={(e) => setProductForm((f) => ({ ...f, requiresPrescription: e.target.checked }))}
                  className="h-4 w-4 accent-[#16A34A]"
                />
                Prescription required (Rx)
              </label>
            </div>
          </div>

          <div className="mt-6 flex justify-end gap-2.5">
            <button
              type="button"
              onClick={() => setProductModalOpen(false)}
              className="h-10 rounded-xl border border-hairline px-5 text-sm font-semibold text-body hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={savingProduct}
              className="h-10 rounded-xl bg-primary-600 px-6 text-sm font-bold text-white transition hover:bg-primary-700 disabled:opacity-60"
            >
              {savingProduct ? 'Saving…' : editingProduct ? 'Save Changes' : 'Add Product'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
