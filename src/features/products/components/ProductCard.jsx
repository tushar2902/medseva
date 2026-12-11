import { memo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Star, ShoppingCart, FileWarning } from 'lucide-react';
import { toast } from 'sonner';
import { ROUTES } from '@/constants/routes';
import { formatCurrency } from '@/common/utils';
import { MESSAGES } from '@/constants/messages';
import { useCartStore } from '@/store/cartStore';
import { useAppStore } from '@/store/authStore';
import Badge from '@/components/ui/Badge';
import ProductImage from './ProductImage';

function ProductCard({ product }) {
  const navigate = useNavigate();
  const addItem = useCartStore((s) => s.addItem);
  const openCartDrawer = useAppStore((s) => s.openCartDrawer);

  const handleAdd = (e) => {
    e.stopPropagation();
    if (product.requiresPrescription) {
      toast.info(MESSAGES.PRESCRIPTION_REQUIRED, { description: 'Add it to your cart, then upload your prescription at checkout.' });
    }
    addItem(product, 1);
    toast.success(MESSAGES.CART_ADDED, { description: product.name });
    openCartDrawer();
  };

  const open = () => navigate(ROUTES.product(product.slug));

  return (
    <div
      onClick={open}
      role="link"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && open()}
      className="group flex min-w-0 cursor-pointer flex-col rounded-2xl border border-hairline bg-white p-3 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card-hover sm:p-4"
    >
      <div className="relative mb-2.5 flex h-28 items-center justify-center overflow-hidden rounded-xl bg-slate-50 sm:mb-3 sm:h-36">
        <ProductImage
          product={product}
          className="h-full w-full object-contain p-2 transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute left-2 top-2 flex flex-col items-start gap-1.5">
          {product.discountPercentage > 0 && <Badge tone="red" size="sm">{product.discountPercentage}% OFF</Badge>}
          {product.requiresPrescription && (
            <Badge tone="amber" size="sm">
              <FileWarning className="h-3 w-3" /> Rx
            </Badge>
          )}
        </div>
      </div>

      <h3 className="mb-1 line-clamp-2 min-h-[2.35rem] text-xs font-bold leading-snug text-body sm:min-h-[2.5rem] sm:text-sm">{product.name}</h3>
      <p className="mb-0.5 line-clamp-1 text-[11px] text-subtle sm:text-xs">{product.composition}</p>
      <p className="mb-2 line-clamp-1 text-[11px] font-medium text-slate-500 sm:text-xs">{product.manufacturer}</p>

      <div className="mb-2.5 flex items-center justify-between gap-2 text-[11px] sm:mb-3 sm:text-xs">
        <span className="flex shrink-0 items-center gap-1 font-semibold text-body">
          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
          {product.rating.toFixed(1)}
        </span>
        <span className="truncate text-slate-500">{product.packSize}</span>
      </div>

      <div className="mt-auto">
        <div className="mb-2.5 flex flex-wrap items-baseline gap-x-2 gap-y-0.5 sm:mb-3">
          <span className="text-sm font-extrabold text-body sm:text-base">{formatCurrency(product.discountedPrice)}</span>
          {product.discountPercentage > 0 && (
            <span className="text-[11px] text-slate-400 line-through sm:text-xs">{formatCurrency(product.price)}</span>
          )}
        </div>
        <button
          onClick={handleAdd}
          disabled={product.stock <= 0}
          className="flex h-9 w-full items-center justify-center gap-1.5 rounded-xl bg-primary-600 px-2 text-xs font-semibold text-white transition-colors hover:bg-primary-700 disabled:cursor-not-allowed disabled:bg-slate-300 sm:gap-2 sm:text-sm"
        >
          <ShoppingCart className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
          <span className="truncate">{product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}</span>
        </button>
      </div>
    </div>
  );
}

export default memo(ProductCard);
