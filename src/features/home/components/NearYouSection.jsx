import { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Star, Search, Heart, Truck } from 'lucide-react';
import { QUERY_KEYS } from '@/common/queryKeys';
import { productService } from '@/services/product.service';
import { PHARMACIES } from '@/common/mockData';
import ProductCard from '@/features/products/components/ProductCard';
import { ProductGridSkeleton } from '@/components/ui/Loader';
import { useDebounce } from '@/common/hooks/useDebounce';

const MEDICINE_GROUPS = [
  { id: 'all', name: 'All Medicines' },
  { id: 'pain', name: 'Pain Relief Medicines', keywords: ['paracetamol', 'ibuprofen', 'pain', 'combiflam', 'saridon', 'meftal', 'dolo', 'volini', 'moov'] },
  { id: 'fever', name: 'Fever Medicines', keywords: ['dolo', 'paracetamol', 'sinarest', 'cheston'] },
  { id: 'cold', name: 'Cold & Cough Medicines', keywords: ['cold', 'sinarest', 'cheston', 'cetirizine', 'nasal'] },
  { id: 'digestion', name: 'Digestion Medicines', keywords: ['pan', 'pantoprazole', 'metrogyl'] },
  { id: 'allergy', name: 'Allergy Medicines', keywords: ['allegra', 'fexofenadine', 'cetirizine', 'ketoscalp'] },
  { id: 'antibiotic', name: 'Antibiotic Medicines', keywords: ['azithral', 'augmentin', 'amoxycillin', 'metrogyl'] },
  { id: 'vitamins', name: 'Vitamins Supplements', categoryId: 'cat-vitamins' },
  { id: 'firstaid', name: 'Anti-infective & First Aid', categoryId: 'cat-firstaid' },
  { id: 'personal', name: 'Personal Care', categoryId: 'cat-personal' },
];

export default function NearYouSection() {
  const [activeTab, setActiveTab] = useState('all');
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 250);
  const pharmacy = PHARMACIES[0];

  const { data, isLoading } = useQuery({
    queryKey: [QUERY_KEYS.products, 'near-you'],
    queryFn: () => productService.getAll({ pageSize: 80, sort: 'popularity' }),
  });

  const products = data?.items || [];

  const filtered = useMemo(() => {
    let list = products;
    const group = MEDICINE_GROUPS.find((g) => g.id === activeTab);
    if (group && group.id !== 'all') {
      if (group.categoryId) {
        list = list.filter((p) => p.categoryId === group.categoryId);
      } else if (group.keywords) {
        list = list.filter((p) => {
          const text = `${p.name} ${p.composition}`.toLowerCase();
          return group.keywords.some((kw) => text.includes(kw));
        });
      }
    }
    if (debouncedSearch.trim()) {
      const q = debouncedSearch.toLowerCase();
      list = list.filter((p) => p.name.toLowerCase().includes(q) || p.composition.toLowerCase().includes(q));
    }
    return list.slice(0, 8);
  }, [products, activeTab, debouncedSearch]);

  return (
    <section className="container-app py-8">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-navy-900 sm:text-3xl">
            Your Healthcare, Just A Tap Away!
          </h2>
          <p className="mt-1 flex flex-wrap items-center gap-x-2 text-sm text-subtle">
            <span>{data?.total || 0} genuine items from</span>
            <span className="inline-flex items-center gap-1.5 font-semibold text-body">
              {pharmacy.name}
              <span className="inline-flex items-center gap-1 rounded-full bg-primary-50 px-2 py-0.5 text-xs font-bold text-primary-700">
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
            placeholder="Search medicines..."
            className="input-base pl-10"
            aria-label="Search within collection"
          />
        </div>
      </div>

      <div className="mb-6 flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {MEDICINE_GROUPS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`shrink-0 rounded-full border px-4 py-2 text-xs font-semibold transition sm:text-sm ${
              activeTab === tab.id
                ? 'border-primary-600 bg-primary-600 text-white'
                : 'border-hairline bg-white text-body hover:border-primary-600 hover:text-primary-700'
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
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

      <div className="mt-8 rounded-2xl border border-primary-200 bg-primary-50/70 px-4 py-5 text-center sm:px-6">
        <p className="text-lg font-extrabold tracking-tight text-navy-900">
          Meds<span className="text-primary-600">Seva</span>
        </p>
        <p className="mt-1 text-sm font-semibold text-body">Medicines Delivered Fast Across Nagpur</p>
        <p className="mt-1 inline-flex items-center gap-1.5 text-sm font-extrabold text-primary-700">
          <Truck className="h-4 w-4" /> FREE DELIVERY ABOVE ₹199
        </p>
        <p className="mt-1 flex items-center justify-center gap-1 text-xs font-semibold text-subtle">
          Healthcare at Your Doorstep <Heart className="h-3.5 w-3.5 fill-red-500 text-red-500" />
        </p>
      </div>
    </section>
  );
}
