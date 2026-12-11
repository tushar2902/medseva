import { useEffect, useState } from 'react';
import { Pill, Plus } from 'lucide-react';
import { BRANDS } from '@/common/mockData';

const BRAND_ACCENTS = [
  '#D97706', '#0284C7', '#4F46E5', '#16A34A', '#0D9488',
  '#2563EB', '#1E3A8A', '#059669', '#0369A1', '#DC2626',
];

function BrandCard({ brand, accent }) {
  const name = typeof brand === 'string' ? brand : brand?.name || '';
  const imageUrl = typeof brand === 'string' ? '' : brand?.imageUrl || '';
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [imageUrl]);

  const showImage = Boolean(imageUrl) && !imgFailed;

  return (
    <div
      className="flex min-w-0 flex-col items-center justify-center rounded-2xl border border-hairline bg-surface px-3 py-4 text-center transition hover:border-primary-300 hover:bg-primary-50/30"
      title={name}
    >
      {showImage ? (
        <>
          <div className="mb-2 flex h-12 w-full items-center justify-center">
            <img
              src={imageUrl}
              alt={name}
              className="max-h-full max-w-full object-contain sm:max-w-[110px]"
              onError={() => setImgFailed(true)}
            />
          </div>
          <span className="w-full truncate text-xs font-semibold text-navy-900 sm:text-sm">{name}</span>
        </>
      ) : (
        <>
          <span
            className="w-full truncate text-sm font-extrabold tracking-tight sm:text-base"
            style={{ color: accent }}
          >
            {name}
          </span>
          <span className="mt-1 w-full truncate text-[11px] font-medium text-subtle">{name}</span>
        </>
      )}
    </div>
  );
}

export default function BrandStrip() {
  return (
    <section className="border-y border-hairline bg-white py-10">
      <div className="container-app">
        <h2 className="mb-6 flex items-center justify-center gap-2 text-center text-xl font-extrabold text-navy-900 sm:text-2xl">
          Trusted Pharma Companies
          <Pill className="h-5 w-5 text-primary-600" />
        </h2>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
          {BRANDS.map((brand, idx) => {
            const key = typeof brand === 'string' ? brand : brand?.name || idx;
            return (
              <BrandCard
                key={key}
                brand={brand}
                accent={BRAND_ACCENTS[idx % BRAND_ACCENTS.length]}
              />
            );
          })}
        </div>

        <div className="mt-6 flex items-center justify-center gap-4 text-primary-600">
          <span className="h-px flex-1 max-w-[120px] bg-primary-200" />
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-primary-200 bg-primary-50 text-primary-600">
            <Plus className="h-4 w-4 stroke-[3]" />
          </span>
          <span className="h-px flex-1 max-w-[120px] bg-primary-200" />
        </div>
      </div>
    </section>
  );
}
