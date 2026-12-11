import { useMemo, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { useQuery, keepPreviousData } from '@tanstack/react-query';
import { Search, SlidersHorizontal, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { QUERY_KEYS } from '@/common/queryKeys';
import { productService } from '@/services/product.service';
import { categoryService } from '@/services/category.service';
import { CATEGORIES } from '@/common/mockData';
import useProductFilters from '@/features/products/hooks/useProductFilters';
import ProductCard from '@/features/products/components/ProductCard';
import { ProductGridSkeleton } from '@/components/ui/Loader';
import EmptyState from '@/components/ui/EmptyState';
import CategoryIcon from '@/features/categories/components/CategoryIcon';
import { useDebounce } from '@/common/hooks/useDebounce';
import { CATEGORY_SLUGS } from '@/constants/routes';

const SORT_OPTIONS = [
  { value: 'popularity', label: 'Popularity' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'discount', label: 'Biggest Discount' },
];

const PRICE_STOPS = [100, 250, 500, 1000, 5000];

export default function ProductsPage({ devices = false }) {
  const { categorySlug } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const urlSearch = searchParams.get('search') || '';
  const [searchInput, setSearchInput] = useState(urlSearch);
  const [showFilters, setShowFilters] = useState(false);
  const debouncedSearch = useDebounce(searchInput, 300);

  const effectiveSlug = devices ? CATEGORY_SLUGS.DEVICES : categorySlug;

  const { data: category } = useQuery({
    queryKey: [QUERY_KEYS.categories, effectiveSlug],
    queryFn: () => categoryService.getBySlug(effectiveSlug),
    enabled: Boolean(effectiveSlug),
  });

  const initial = useMemo(
    () => ({ search: urlSearch, categoryId: category?.id || '' }),
    [urlSearch, category?.id],
  );
  const { filters, update, setPage, reset } = useProductFilters(initial);

  const { data, isLoading, isError } = useQuery({
    queryKey: [QUERY_KEYS.products, filters],
    queryFn: () => productService.getAll(filters),
    placeholderData: keepPreviousData,
  });

  const activeFilterCount =
    (filters.search ? 1 : 0) +
    (filters.categoryId ? 1 : 0) +
    (filters.maxPrice ? 1 : 0) +
    (filters.prescriptionOnly !== null ? 1 : 0);

  const heading = devices ? 'Medical Devices' : category?.name || 'All Products';

  const filterPanel = (
    <div className="space-y-6">
      <div>
        <h4 className="mb-3 text-sm font-bold text-body">Category</h4>
        <div className="space-y-1">
          <button
            onClick={() => update({ categoryId: '' })}
            className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-sm transition ${!filters.categoryId ? 'bg-primary-50 font-bold text-primary-600' : 'text-body hover:bg-slate-50'}`}
          >
            <CategoryIcon size="sm" /> All Categories
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => update({ categoryId: cat.id })}
              className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-sm transition ${filters.categoryId === cat.id ? 'bg-primary-50 font-bold text-primary-600' : 'text-body hover:bg-slate-50'}`}
            >
              <CategoryIcon category={cat} size="sm" /> {cat.name}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h4 className="mb-3 text-sm font-bold text-body">Max price</h4>
        <div className="flex flex-wrap gap-2">
          {PRICE_STOPS.map((stop) => (
            <button
              key={stop}
              onClick={() => update({ maxPrice: filters.maxPrice === stop ? null : stop })}
              className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                filters.maxPrice === stop
                  ? 'border-primary-600 bg-primary-600 text-white'
                  : 'border-hairline bg-white text-body hover:border-primary-600'
              }`}
            >
              Under ₹{stop}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h4 className="mb-3 text-sm font-bold text-body">Prescription</h4>
        <label className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-hairline bg-white px-3.5 py-2.5 text-sm text-body">
          <input
            type="checkbox"
            checked={filters.prescriptionOnly === true}
            onChange={(e) => update({ prescriptionOnly: e.target.checked ? true : null })}
            className="h-4 w-4 accent-[#E50914]"
          />
          Prescription required only
        </label>
      </div>

      {activeFilterCount > 0 && (
        <button onClick={reset} className="flex w-full items-center justify-center gap-2 rounded-xl border border-hairline py-2.5 text-sm font-semibold text-error-500 transition hover:bg-error-50">
          <X className="h-4 w-4" /> Clear all filters
        </button>
      )}
    </div>
  );

  return (
    <div className="container-app py-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-navy-900 sm:text-3xl">{heading}</h1>
          <p className="mt-1 text-sm text-subtle">
            {isLoading ? 'Loading products…' : `${data?.total || 0} products found`}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowFilters(true)}
            className="relative flex h-11 items-center gap-2 rounded-xl border border-hairline bg-white px-4 text-sm font-semibold text-body lg:hidden"
          >
            <SlidersHorizontal className="h-4 w-4" /> Filters
            {activeFilterCount > 0 && (
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary-600 text-[11px] font-bold text-white">{activeFilterCount}</span>
            )}
          </button>
          <select
            value={filters.sort}
            onChange={(e) => update({ sort: e.target.value })}
            className="h-11 rounded-xl border border-hairline bg-white px-3.5 text-sm font-medium text-body focus:border-primary-600 focus:outline-none"
            aria-label="Sort products"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="relative mb-6 lg:hidden">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-subtle" />
        <input
          value={searchInput}
          onChange={(e) => { setSearchInput(e.target.value); update({ search: e.target.value }); }}
          placeholder="Search medicines, salts, brands..."
          className="input-base pl-11"
          aria-label="Search products"
        />
      </div>

      <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
        <aside className="hidden lg:block">
          <div className="sticky top-40 rounded-2xl border border-hairline bg-white p-5">{filterPanel}</div>
        </aside>

        <div>
          {isLoading ? (
            <ProductGridSkeleton count={8} />
          ) : isError ? (
            <EmptyState icon={Search} title="Something went wrong" description="We couldn't load products. Please try again." />
          ) : (data?.items?.length || 0) === 0 ? (
            <EmptyState
              icon={Search}
              title="No products found"
              description="Try a different search term, category, or clear your filters."
              action={
                <button onClick={reset} className="h-10 rounded-xl bg-primary-600 px-5 text-sm font-semibold text-white hover:bg-primary-700">
                  Clear filters
                </button>
              }
            />
          ) : (
            <>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4">
                {data.items.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              {data.totalPages > 1 && (
                <div className="mt-8 flex items-center justify-center gap-2">
                  <button
                    onClick={() => setPage(filters.page - 1)}
                    disabled={filters.page <= 1}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-hairline bg-white text-body transition hover:border-primary-600 disabled:opacity-40"
                    aria-label="Previous page"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  {Array.from({ length: data.totalPages }).map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setPage(i + 1)}
                      className={`h-10 w-10 rounded-xl border text-sm font-bold transition ${
                        filters.page === i + 1
                          ? 'border-primary-600 bg-primary-600 text-white'
                          : 'border-hairline bg-white text-body hover:border-primary-600'
                      }`}
                    >
                      {i + 1}
                    </button>
                  ))}
                  <button
                    onClick={() => setPage(filters.page + 1)}
                    disabled={filters.page >= data.totalPages}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-hairline bg-white text-body transition hover:border-primary-600 disabled:opacity-40"
                    aria-label="Next page"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {showFilters && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-navy-900/60 animate-fade-in" onClick={() => setShowFilters(false)} />
          <div className="absolute bottom-0 left-0 right-0 max-h-[80vh] overflow-y-auto rounded-t-3xl bg-white p-6 animate-fade-in-up">
            <div className="mb-5 flex items-center justify-between">
              <h3 className="text-lg font-bold text-body">Filters</h3>
              <button onClick={() => setShowFilters(false)} aria-label="Close filters" className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100">
                <X className="h-4 w-4" />
              </button>
            </div>
            {filterPanel}
            <button onClick={() => setShowFilters(false)} className="mt-6 h-12 w-full rounded-xl bg-primary-600 text-sm font-bold text-white">
              Show {data?.total || 0} results
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
