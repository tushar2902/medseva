import { useEffect, useState } from 'react';
import { ImageOff } from 'lucide-react';

export default function ProductImage({
  product,
  className = 'h-full w-full object-contain',
  iconClassName = 'h-7 w-7',
  labelClassName = 'text-[11px] font-medium text-slate-400',
}) {
  const primary = product?.image || product?.imageUrl || '';
  const secondary = product?.imageUrl && product.imageUrl !== primary ? product.imageUrl : '';
  const [src, setSrc] = useState(primary);

  useEffect(() => {
    setSrc(primary);
  }, [primary]);

  if (!src) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 text-slate-300">
        <ImageOff className={iconClassName} />
        {product?.packSize && <span className={labelClassName}>{product.packSize}</span>}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={product?.name || 'Product'}
      className={className}
      onError={() => {
        if (secondary && src !== secondary) setSrc(secondary);
        else setSrc('');
      }}
    />
  );
}
