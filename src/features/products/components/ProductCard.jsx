import { memo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Star, ShoppingCart, FileWarning, ImageOff } from 'lucide-react';
import { toast } from 'sonner';
import { ROUTES } from '@/constants/routes';
import { formatCurrency } from '@/common/utils';
import { MESSAGES } from '@/constants/messages';
import { useCartStore } from '@/store/cartStore';
import { useAppStore } from '@/store/authStore';
import Badge from '@/components/ui/Badge';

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
      className="group flex cursor-pointer flex-col rounded-2xl border border-hairline bg-white p-4 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card-hover"
    >
      <div className="relative mb-3 flex h-36 items-center justify-center overflow-hidden rounded-xl bg-slate-50">
        {product.image ? (
          <img src={product.image} alt={product.name} className="h-full w-full object-contain p-2 transition-transform duration-300 group-hover:scale-105" />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 text-slate-300">
            <ImageOff className="h-7 w-7" />
            <span className="text-[11px] font-medium text-slate-400">{product.packSize}</span>
          </div>
        )}
        <div className="absolute left-2 top-2 flex flex-col items-start gap-1.5">
          {product.discountPercentage > 0 && <Badge tone="red" size="sm">{product.discountPercentage}% OFF</Badge>}
          {product.requiresPrescription && (
            <Badge tone="amber" size="sm">
              <FileWarning className="h-3 w-3" /> Rx
            </Badge>
          )}
        </div>
      </div>

      <h3 className="mb-1 line-clamp-2 min-h-[2.5rem] text-sm font-bold leading-snug text-body">{product.name}</h3>
      <p className="mb-0.5 line-clamp-1 text-xs text-subtle">{product.composition}</p>
      <p className="mb-2 line-clamp-1 text-xs font-medium text-slate-500">{product.manufacturer}</p>

      <div className="mb-3 flex items-center justify-between text-xs">
        <span className="flex items-center gap-1 font-semibold text-body">
          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
          {product.rating.toFixed(1)}
        </span>
        <span className="truncate text-slate-500">{product.packSize}</span>
      </div>

      <div className="mt-auto">
        <div className="mb-3 flex items-baseline gap-2">
          <span className="text-base font-extrabold text-body">{formatCurrency(product.discountedPrice)}</span>
          {product.discountPercentage > 0 && (
            <span className="text-xs text-slate-400 line-through">{formatCurrency(product.price)}</span>
          )}
        </div>
        <button
          onClick={handleAdd}
          disabled={product.stock <= 0}
          className="flex h-9 w-full items-center justify-center gap-2 rounded-xl bg-primary-600 text-sm font-semibold text-white transition-colors hover:bg-primary-700 disabled:cursor-not-allowed disabled:bg-slate-300"
        >
          <ShoppingCart className="h-4 w-4" />
          {product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
        </button>
      </div>
    </div>
  );
}

export default memo(ProductCard);
