import { BRANDS } from '@/common/mockData';

export default function BrandStrip() {
  return (
    <section className="border-y border-hairline bg-white py-10">
      <div className="container-app">
        <p className="mb-6 text-center text-xs font-bold uppercase tracking-widest text-subtle">
          Trusted products from leading pharmaceutical companies
        </p>
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-9">
          {BRANDS.map((brand) => (
            <div
              key={brand}
              className="flex h-16 items-center justify-center rounded-xl border border-hairline bg-surface px-2 text-center"
              title={brand}
            >
              <span className="text-[13px] font-extrabold leading-tight tracking-tight text-navy-900/70">{brand}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
