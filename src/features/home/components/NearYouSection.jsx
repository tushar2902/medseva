import { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Star, Search } from 'lucide-react';
import { QUERY_KEYS } from '@/common/queryKeys';
import { productService } from '@/services/product.service';
import { CATEGORIES, PHARMACIES } from '@/common/mockData';
import ProductCard from '@/features/products/components/ProductCard';
import { ProductGridSkeleton } from '@/components/ui/Loader';
import { useDebounce } from '@/common/hooks/useDebounce';

export default function NearYouSection() {
  const [activeTab, setActiveTab] = useState('all');
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 250);
  const pharmacy = PHARMACIES[0];

  const { data, isLoading } = useQuery({
    queryKey: [QUERY_KEYS.products, 'near-you'],
    queryFn: () => productService.getAll({ pageSize: 60, sort: 'popularity' }),
  });

  const products = data?.items || [];

  const tabOptions = useMemo(() => {
    const usedCats = [...new Set(products.map((p) => p.categoryId))];
    return [
      { id: 'all', name: 'All' },
      ...CATEGORIES.filter((c) => usedCats.includes(c.id)).map((c) => ({ id: c.id, name: c.name.split(' & ')[0] })),
    ];
  }, [products]);

  const filtered = useMemo(() => {
    let list = products;
    if (activeTab !== 'all') list = list.filter((p) => p.categoryId === activeTab);
    if (debouncedSearch.trim()) {
      const q = debouncedSearch.toLowerCase();
      list = list.filter((p) => p.name.toLowerCase().includes(q) || p.composition.toLowerCase().includes(q));
    }
    return list.slice(0, 8);
  }, [products, activeTab, debouncedSearch]);

  return (
    <section className="container-app py-10">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-navy-900 sm:text-3xl">Available Near You</h2>
          <p className="mt-1 flex flex-wrap items-center gap-x-2 text-sm text-subtle">
            <span>{data?.total || 0} products available from</span>
            <span className="inline-flex items-center gap-1.5 font-semibold text-body">
              {pharmacy.name}
              <span className="inline-flex items-center gap-1 rounded-full bg-success-50 px-2 py-0.5 text-xs font-bold text-success-600">
                <Star className="h-3 w-3 fill-current" /> {pharmacy.rating}
              </span>
            </span>
          </p>
        </div>
        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-subtle" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search in collection..."
            className="input-base pl-10"
            aria-label="Search within collection"
          />
        </div>
      </div>

      <div className="mb-6 flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {tabOptions.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition ${
              activeTab === tab.id
                ? 'border-primary-600 bg-primary-600 text-white'
                : 'border-hairline bg-white text-body hover:border-primary-600 hover:text-primary-600'
            }`}
          >
            {tab.name}
          </button>
        ))}
      </div>

      {isLoading ? (
        <ProductGridSkeleton count={8} />
      ) : filtered.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-hairline bg-white py-12 text-center text-sm text-subtle">
          No products match your search in this collection.
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}
