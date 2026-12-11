import { Link, useNavigate } from 'react-router-dom';
import {
  MapPin, Search, ShoppingCart, ChevronDown, User, Menu, X,
  Coins, FlaskConical, Pill, Stethoscope, Sparkles, Clock,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { ROUTES, CATEGORY_SLUGS, SERVICE_SLUGS } from '@/constants/routes';
import { CATEGORIES } from '@/common/mockData';
import { useDebounce } from '@/common/hooks/useDebounce';
import { productService } from '@/services/product.service';
import { useAuthStore, useAppStore } from '@/store/authStore';
import { useCartStore, selectCartCount } from '@/store/cartStore';

const NAV_LINKS = [
  { label: 'Home', to: ROUTES.HOME },
  { label: 'Labs', to: ROUTES.service(SERVICE_SLUGS.LAB_TESTS), icon: FlaskConical },
  { label: 'Pharmacy', to: ROUTES.category(CATEGORY_SLUGS.MEDICINES), icon: Pill },
  { label: 'Doctor', to: ROUTES.service(SERVICE_SLUGS.DOCTOR_CONSULTATION), icon: Stethoscope },
  { label: 'Devices', to: ROUTES.MEDICAL_DEVICES },
  { label: 'Wellness', to: ROUTES.MENTAL_WELLNESS, icon: Sparkles },
];

const LOCATIONS = ['Home Address · Nagpur', 'Dharampeth, Nagpur', 'Sitabuldi, Nagpur', 'Civil Lines, Nagpur', 'Ramdaspeth, Nagpur'];

function HeaderSearch({
  search,
  onSearchChange,
  onFocus,
  onSubmit,
  showSuggestions,
  suggestions,
  onSelectSuggestion,
  inputClassName,
  iconLeftClassName,
}) {
  return (
    <div className="relative w-full">
      <form onSubmit={onSubmit}>
        <Search className={`pointer-events-none absolute top-1/2 h-4 w-4 -translate-y-1/2 text-subtle ${iconLeftClassName}`} />
        <input
          value={search}
          onChange={onSearchChange}
          onFocus={onFocus}
          placeholder="Search medicines, salts, baby care, skincare..."
          className={`input-base ${inputClassName}`}
          aria-label="Search products"
        />
      </form>
      {showSuggestions && suggestions.length > 0 && (
        <div className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-xl border border-hairline bg-white shadow-card-hover">
          {suggestions.map((s) => (
            <button
              key={s.id}
              onClick={() => onSelectSuggestion(s)}
              className="flex w-full items-center gap-3 px-4 py-2.5 text-left transition hover:bg-slate-50"
            >
              <Search className="h-3.5 w-3.5 shrink-0 text-subtle" />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-medium text-body">{s.name}</span>
                <span className="block truncate text-xs text-subtle">{s.composition}</span>
              </span>
            </button>
          ))}
          <button
            onClick={onSubmit}
            className="w-full border-t border-hairline px-4 py-2.5 text-left text-sm font-semibold text-primary-600 hover:bg-slate-50"
          >
            See all results for &ldquo;{search}&rdquo;
          </button>
        </div>
      )}
    </div>
  );
}

export default function Header() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [showLocation, setShowLocation] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const debounced = useDebounce(search, 250);
  const [suggestions, setSuggestions] = useState([]);
  const headerRef = useRef(null);

  const user = useAuthStore((s) => s.user);
  const openAuthModal = useAppStore((s) => s.openAuthModal);
  const openCartDrawer = useAppStore((s) => s.openCartDrawer);
  const selectedLocation = useAppStore((s) => s.selectedLocation);
  const setLocation = useAppStore((s) => s.setLocation);
  const cartCount = useCartStore(selectCartCount);

  useEffect(() => {
    if (!debounced.trim()) {
      setSuggestions([]);
      return undefined;
    }
    let cancelled = false;
    productService.getAll({ search: debounced, pageSize: 5 }).then((res) => {
      if (!cancelled) setSuggestions(res.items);
    });
    return () => {
      cancelled = true;
    };
  }, [debounced]);

  useEffect(() => {
    const onClick = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setShowSuggestions(false);
        setShowLocation(false);
      }
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  const submitSearch = (e) => {
    e.preventDefault();
    if (!search.trim()) return;
    navigate(`${ROUTES.PRODUCTS}?search=${encodeURIComponent(search.trim())}`);
    setShowSuggestions(false);
  };

  const goAccount = () => {
    if (user) navigate(ROUTES.PROFILE);
    else openAuthModal('login');
  };

  return (
    <header ref={headerRef} className="sticky top-0 z-40 border-b border-hairline bg-white shadow-sm">
      <div className="border-b border-hairline bg-primary-50/70">
        <div className="container-app flex h-8 items-center justify-between text-xs font-semibold text-navy-900">
          <span className="inline-flex items-center gap-1.5 text-primary-700">
            <span className="h-2 w-2 rounded-full bg-primary-600" />
            Available 24x7
          </span>
          <span className="hidden text-subtle sm:inline">
            20% Off On First Order · 10% Off On Every Order · Free Delivery Above ₹199
          </span>
          <span className="inline-flex items-center gap-1 text-primary-700">
            <Clock className="h-3.5 w-3.5" /> Within 1 Hour
          </span>
        </div>
      </div>

      <div className="container-app">
        <div className="flex h-16 items-center gap-3 lg:h-[72px] lg:gap-4">
          <Link to={ROUTES.HOME} className="flex shrink-0 items-center gap-2">
            <svg viewBox="0 0 36 36" className="h-9 w-9 shrink-0" aria-hidden="true">
              <rect width="36" height="36" rx="10" fill="#16A34A" />
              <path d="M15 8h6v7h7v6h-7v7h-6v-7H8v-6h7V8z" fill="#fff" />
            </svg>
            <div className="leading-none">
              <span className="block text-xl font-extrabold tracking-tight text-navy-900">
                Meds<span className="text-primary-600">Seva</span>
              </span>
              <span className="hidden text-[10px] font-semibold text-primary-700 sm:block">Keep Life · 1 Hr Delivery</span>
            </div>
          </Link>

          <div className="relative hidden lg:block">
            <button
              onClick={() => setShowLocation((v) => !v)}
              className="flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-left transition hover:bg-primary-50"
            >
              <MapPin className="h-4 w-4 shrink-0 text-primary-600" />
              <span className="leading-tight">
                <span className="block text-[10px] font-bold text-primary-600">Delivering within 1 Hour</span>
                <span className="block max-w-[155px] truncate text-xs font-semibold text-body">{selectedLocation}</span>
              </span>
              <ChevronDown className="h-3.5 w-3.5 text-subtle" />
            </button>
            {showLocation && (
              <div className="absolute left-0 top-full mt-2 w-64 rounded-xl border border-hairline bg-white py-2 shadow-card-hover">
                <p className="px-4 pb-2 text-xs font-semibold uppercase tracking-wide text-subtle">Delivering to</p>
                {LOCATIONS.map((loc) => (
                  <button
                    key={loc}
                    onClick={() => { setLocation(loc); setShowLocation(false); }}
                    className={`flex w-full items-center gap-2 px-4 py-2.5 text-left text-sm transition hover:bg-slate-50 ${loc === selectedLocation ? 'font-semibold text-primary-600' : 'text-body'}`}
                  >
                    <MapPin className="h-3.5 w-3.5" />
                    {loc}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="hidden flex-1 md:block">
            <HeaderSearch
              search={search}
              onSearchChange={(e) => { setSearch(e.target.value); setShowSuggestions(true); }}
              onFocus={() => setShowSuggestions(true)}
              onSubmit={submitSearch}
              showSuggestions={showSuggestions}
              suggestions={suggestions}
              onSelectSuggestion={(s) => { navigate(ROUTES.product(s.slug)); setShowSuggestions(false); setSearch(''); }}
              inputClassName="pl-11"
              iconLeftClassName="left-4"
            />
          </div>

          <div className="ml-auto flex items-center gap-2">
            <Link
              to={ROUTES.PRODUCTS}
              className="hidden items-center gap-1.5 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-xs font-bold text-amber-800 transition hover:bg-amber-100 sm:inline-flex"
              title="Save wallet & active offers"
            >
              <Coins className="h-4 w-4 text-amber-500" />
              Save Wallet
            </Link>

            <button
              onClick={openCartDrawer}
              className="relative flex h-11 items-center gap-1.5 rounded-xl px-3 text-body transition hover:bg-primary-50 hover:text-primary-700"
              aria-label="Open cart"
            >
              <ShoppingCart className="h-5 w-5" />
              <span className="hidden text-sm font-semibold sm:inline">Cart</span>
              {cartCount > 0 && (
                <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-primary-600 px-1.5 text-[11px] font-bold text-white">
                  {cartCount}
                </span>
              )}
            </button>

            {user ? (
              <button
                onClick={goAccount}
                className="hidden items-center gap-2.5 rounded-xl border border-hairline px-3.5 py-2 text-left transition hover:border-primary-600 sm:flex"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-navy-900 text-xs font-bold text-white">
                  {user.name?.[0]?.toUpperCase()}
                </span>
                <span>
                  <span className="block text-[11px] text-subtle">Hello,</span>
                  <span className="block max-w-[100px] truncate text-sm font-semibold text-body">{user.name?.split(' ')[0]}</span>
                </span>
              </button>
            ) : (
              <button
                onClick={() => openAuthModal('login')}
                className="hidden items-center gap-2 rounded-xl bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-navy-800 sm:flex"
              >
                <User className="h-4 w-4" />
                Sign In
              </button>
            )}

            <button
              onClick={() => setShowMobileMenu(true)}
              className="flex h-11 w-11 items-center justify-center rounded-xl text-body transition hover:bg-slate-50 lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="pb-3 md:hidden">
          <HeaderSearch
            search={search}
            onSearchChange={(e) => { setSearch(e.target.value); setShowSuggestions(true); }}
            onFocus={() => setShowSuggestions(true)}
            onSubmit={submitSearch}
            showSuggestions={showSuggestions}
            suggestions={suggestions}
            onSelectSuggestion={(s) => { navigate(ROUTES.product(s.slug)); setShowSuggestions(false); setSearch(''); }}
            inputClassName="py-2 pl-10"
            iconLeftClassName="left-3.5"
          />
        </div>

        <nav className="hidden items-center gap-1 border-t border-hairline py-1.5 lg:flex">
          {NAV_LINKS.map((link) => {
            const Icon = link.icon;
            return (
              <Link
                key={link.label}
                to={link.to}
                className="flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-semibold text-body transition hover:bg-primary-50 hover:text-primary-700"
              >
                {Icon && <Icon className="h-4 w-4 text-primary-600" />}
                {link.label}
              </Link>
            );
          })}
          <span className="ml-auto flex items-center gap-1.5 rounded-lg bg-primary-50 px-3 py-1.5 text-xs font-semibold text-primary-700">
            <span className="h-1.5 w-1.5 rounded-full bg-primary-600" />
            Open 24x7 · Delivery within 1 hour
          </span>
        </nav>
      </div>

      {showMobileMenu && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-navy-900/60 animate-fade-in" onClick={() => setShowMobileMenu(false)} />
          <div className="absolute right-0 top-0 h-full w-[300px] max-w-[85vw] overflow-y-auto bg-white p-6 shadow-drawer animate-slide-in-right">
            <div className="mb-6 flex items-center justify-between">
              <span className="text-lg font-extrabold text-navy-900">Menu</span>
              <button onClick={() => setShowMobileMenu(false)} aria-label="Close menu" className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100">
                <X className="h-4 w-4" />
              </button>
            </div>
            <nav className="mb-6 flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.label}
                  to={link.to}
                  onClick={() => setShowMobileMenu(false)}
                  className="rounded-xl px-4 py-3 text-sm font-semibold text-body transition hover:bg-slate-50"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <p className="mb-3 px-4 text-xs font-semibold uppercase tracking-wide text-subtle">Categories</p>
            <nav className="flex flex-col gap-1">
              {CATEGORIES.map((cat) => (
                <Link
                  key={cat.id}
                  to={ROUTES.category(cat.slug)}
                  onClick={() => setShowMobileMenu(false)}
                  className="rounded-xl px-4 py-2.5 text-sm text-body transition hover:bg-slate-50"
                >
                  {cat.name}
                </Link>
              ))}
            </nav>
            {!user && (
              <button
                onClick={() => { setShowMobileMenu(false); openAuthModal('login'); }}
                className="mt-6 flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-navy-900 text-sm font-semibold text-white"
              >
                <User className="h-4 w-4" /> Sign In
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
