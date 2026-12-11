import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { toast } from 'sonner';
import {
  Star, Minus, Plus, ShoppingCart, FileWarning, ShieldCheck, Truck, MapPin, ChevronRight, ArrowLeft, ImageOff,
} from 'lucide-react';
import { QUERY_KEYS } from '@/common/queryKeys';
import { productService } from '@/services/product.service';
import { ROUTES } from '@/constants/routes';
import { formatCurrency } from '@/common/utils';
import { MESSAGES } from '@/constants/messages';
import { useCartStore } from '@/store/cartStore';
import { useAppStore } from '@/store/authStore';
import Badge from '@/components/ui/Badge';
import { ProductGridSkeleton } from '@/components/ui/Loader';
import ProductCard from '@/features/products/components/ProductCard';

export default function ProductDetailsPage() {
  const { productId } = useParams();
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);

  const addItem = useCartStore((s) => s.addItem);
  const openCartDrawer = useAppStore((s) => s.openCartDrawer);

  const { data: product, isLoading, isError } = useQuery({
    queryKey: [QUERY_KEYS.product, productId],
    queryFn: () => productService.getById(productId),
  });

  const { data: related } = useQuery({
    queryKey: [QUERY_KEYS.product, productId, 'related'],
    queryFn: () => productService.getRelated(productId),
    enabled: Boolean(product),
  });

  useEffect(() => {
    setQuantity(1);
    window.scrollTo(0, 0);
  }, [productId]);

  if (isLoading) {
    return (
      <div className="container-app grid gap-10 py-10 lg:grid-cols-2">
        <div className="skeleton h-96 rounded-3xl" />
        <div className="space-y-4 py-4">
          <div className="skeleton h-8 w-3/4" />
          <div className="skeleton h-4 w-1/2" />
          <div className="skeleton h-4 w-2/3" />
          <div className="skeleton h-12 w-1/3" />
          <div className="skeleton h-12 w-full" />
        </div>
      </div>
    );
  }

  if (isError || !product) {
    return (
      <div className="container-app py-24 text-center">
        <h1 className="mb-3 text-2xl font-extrabold text-navy-900">Product not found</h1>
        <p className="mb-6 text-sm text-subtle">The product you're looking for doesn't exist or is unavailable.</p>
        <button onClick={() => navigate(ROUTES.PRODUCTS)} className="h-11 rounded-xl bg-primary-600 px-6 text-sm font-bold text-white">
          Browse all products
        </button>
      </div>
    );
  }

  const handleAdd = () => {
    if (product.requiresPrescription) {
      toast.info(MESSAGES.PRESCRIPTION_REQUIRED, { description: 'Add it to your cart, then upload your prescription at checkout.' });
    }
    addItem(product, quantity);
    toast.success(MESSAGES.CART_ADDED, { description: `${quantity} × ${product.name}` });
    openCartDrawer();
  };

  return (
    <div className="container-app py-8">
      <nav className="mb-6 flex items-center gap-1.5 text-sm text-subtle" aria-label="Breadcrumb">
        <Link to={ROUTES.PRODUCTS} className="hover:text-primary-600">Products</Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="max-w-[200px] truncate font-medium text-body sm:max-w-none">{product.name}</span>
      </nav>

      <button onClick={() => navigate(-1)} className="mb-6 flex items-center gap-1.5 text-sm font-semibold text-subtle transition hover:text-primary-600 lg:hidden">
        <ArrowLeft className="h-4 w-4" /> Back
      </button>

      <div className="grid gap-10 lg:grid-cols-2">
        <div className="relative flex h-80 items-center justify-center rounded-3xl border border-hairline bg-white p-8 shadow-card sm:h-[420px]">
          {product.image ? (
            <img src={product.image} alt={product.name} className="h-full w-full object-contain" />
          ) : (
            <div className="flex flex-col items-center gap-3 text-slate-300">
              <ImageOff className="h-14 w-14" />
              <span className="text-sm font-semibold text-slate-400">{product.packSize}</span>
            </div>
          )}
          <div className="absolute left-4 top-4 flex flex-col items-start gap-2">
            {product.discountPercentage > 0 && <Badge tone="red">{product.discountPercentage}% OFF</Badge>}
            {product.requiresPrescription && <Badge tone="amber"><FileWarning className="h-3 w-3" /> Prescription Required</Badge>}
            {product.stock <= 20 && product.stock > 0 && <Badge tone="green">Only {product.stock} left</Badge>}
          </div>
        </div>

        <div>
          <h1 className="mb-2 text-2xl font-extrabold text-navy-900 sm:text-3xl">{product.name}</h1>
          <p className="mb-1 text-sm text-subtle">{product.composition}</p>
          <p className="mb-4 text-sm font-medium text-slate-500">By {product.manufacturer} · {product.packSize}</p>

          <div className="mb-5 flex items-center gap-3">
            <span className="flex items-center gap-1 rounded-full bg-success-50 px-2.5 py-1 text-sm font-bold text-success-600">
              <Star className="h-3.5 w-3.5 fill-current" /> {product.rating.toFixed(1)}
            </span>
            <span className="text-sm text-subtle">({product.stock > 0 ? 'In stock' : 'Out of stock'})</span>
          </div>

          <div className="mb-6 flex flex-wrap items-baseline gap-3">
            <span className="text-3xl font-extrabold text-navy-900">{formatCurrency(product.discountedPrice)}</span>
            {product.discountPercentage > 0 && (
              <>
                <span className="text-lg text-slate-400 line-through">{formatCurrency(product.price)}</span>
                <span className="rounded-lg bg-primary-50 px-2.5 py-1 text-sm font-bold text-primary-600">
                  Save {formatCurrency(product.price - product.discountedPrice)}
                </span>
              </>
            )}
          </div>

          {product.requiresPrescription && (
            <div className="mb-6 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4">
              <FileWarning className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
              <p className="text-sm leading-relaxed text-amber-700">
                <b>Schedule H medicine.</b> This medicine requires a valid prescription from a registered medical practitioner. Your order will be verified by our pharmacist before dispatch.
              </p>
            </div>
          )}

          <div className="mb-6 flex flex-wrap items-center gap-3">
            <div className="flex h-12 items-center rounded-xl border border-hairline bg-white">
              <button onClick={() => setQuantity((q) => Math.max(1, q - 1))} aria-label="Decrease quantity" className="flex h-full w-11 items-center justify-center text-subtle hover:text-primary-600"><Minus className="h-4 w-4" /></button>
              <span className="w-10 text-center text-base font-bold">{quantity}</span>
              <button onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))} aria-label="Increase quantity" className="flex h-full w-11 items-center justify-center text-subtle hover:text-primary-600"><Plus className="h-4 w-4" /></button>
            </div>
            <button
              onClick={handleAdd}
              disabled={product.stock <= 0}
              className="flex h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-primary-600 px-8 text-sm font-bold text-white transition hover:bg-primary-700 disabled:cursor-not-allowed disabled:bg-slate-300 sm:flex-none sm:px-12"
            >
              <ShoppingCart className="h-5 w-5" />
              {product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
            </button>
          </div>

          <div className="mb-6 grid gap-3 rounded-2xl border border-hairline bg-white p-5 sm:grid-cols-2">
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-success-500" />
              <div>
                <p className="text-sm font-bold text-body">{product.pharmacy.name}</p>
                <p className="text-xs text-subtle">{product.pharmacy.area} · Verified pharmacy</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Truck className="mt-0.5 h-5 w-5 shrink-0 text-primary-600" />
              <div>
                <p className="text-sm font-bold text-body">Delivery in {product.pharmacy.deliveryTime}</p>
                <p className="text-xs text-subtle">Free delivery on orders above ₹499</p>
              </div>
            </div>
          </div>

          <div>
            <h2 className="mb-2 text-base font-bold text-body">Product Description</h2>
            <p className="text-sm leading-relaxed text-subtle">{product.description}</p>
            <p className="mt-3 text-xs text-slate-400">
              Always take medicines as prescribed by your doctor. Consult your pharmacist or physician before use.
            </p>
          </div>
        </div>
      </div>

      {related?.length > 0 && (
        <section className="mt-14">
          <h2 className="mb-6 text-2xl font-extrabold text-navy-900">Similar Products</h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {related.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}
    </div>
  );
}
