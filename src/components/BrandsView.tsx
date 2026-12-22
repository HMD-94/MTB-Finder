import { ArrowRight, ExternalLink } from 'lucide-react';
import { BikeModel, BrandId } from '../types/mtb';
import { BRANDS } from '../data/brands';
import { BrandMark } from './BrandMark';

interface BrandsViewProps {
  bikes: BikeModel[];
  onSelectBrand: (brandId: BrandId) => void;
}

export function BrandsView({ bikes, onSelectBrand }: BrandsViewProps) {
  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#F6F6F7] pb-24 animate-view-enter">
      <div className="border-b border-neutral-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#0E0F11] sm:text-4xl">
            Les 15 marques du catalogue
          </h1>
          <p className="mt-3 max-w-2xl text-base text-neutral-600">
            Des pionniers californiens aux spécialistes européens de la vente directe, découvre la
            signature technique de chaque constructeur et filtre directement ses modèles.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {BRANDS.map((brand) => {
            const count = bikes.filter((b) => b.brandId === brand.id).length;

            return (
              <article
                key={brand.id}
                className="flex h-full flex-col justify-between rounded-xl border border-neutral-200 bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-neutral-300 hover:shadow-[0_12px_28px_-14px_rgba(0,0,0,0.14)]"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <BrandMark brand={brand} size="lg" className="text-[#0E0F11]" />
                    <span className="font-mono text-xs tabular-nums text-neutral-500 shrink-0">
                      {brand.founded}
                    </span>
                  </div>

                  <p className="mt-2 text-xs text-neutral-500">
                    {brand.country} · {brand.specialties.join(' / ')}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-neutral-700">{brand.tagline}</p>

                  <dl className="mt-4 border-t border-neutral-100 pt-3.5 text-xs">
                    <dt className="text-neutral-500">Signature cinématique</dt>
                    <dd className="mt-0.5 font-medium text-[#0E0F11]">{brand.signatureTech}</dd>
                  </dl>
                </div>

                <div className="mt-6 flex items-center gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => onSelectBrand(brand.id)}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#0E0F11] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#EA580C] whitespace-nowrap cursor-pointer"
                  >
                    <span>
                      Voir les modèles ({count})
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                  <a
                    href={brand.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Site officiel ${brand.name}`}
                    className="inline-flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-lg border border-neutral-300 bg-white text-neutral-700 hover:border-[#0E0F11] hover:text-[#0E0F11]"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
