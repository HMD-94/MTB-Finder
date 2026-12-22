import { ArrowRight } from 'lucide-react';
import { BikeCategory, BikeModel, BrandId } from '../types/mtb';
import { HERO_IMAGE, CATEGORIES } from '../data/categories';
import { BRANDS } from '../data/brands';
import { BrandMark } from './BrandMark';
import { BikeCard } from './BikeCard';
import { BikeImage } from './BikeImage';

interface HomeViewProps {
  featuredBikes: BikeModel[];
  totalBikes: number;
  compareIds: string[];
  onStartWizard: () => void;
  onExploreBrands: () => void;
  onSelectBrand: (brandId: BrandId) => void;
  onSelectCategory: (category: BikeCategory) => void;
  onViewBike: (bikeId: string) => void;
  onToggleCompare: (bikeId: string) => void;
  onViewCatalog: () => void;
}

export function HomeView({
  featuredBikes,
  totalBikes,
  compareIds,
  onStartWizard,
  onExploreBrands,
  onSelectBrand,
  onSelectCategory,
  onViewBike,
  onToggleCompare,
  onViewCatalog,
}: HomeViewProps) {
  return (
    <div className="animate-view-enter">
      {/* 1. Dramatic Full-Width Alpine Hero */}
      <section className="relative min-h-[580px] sm:min-h-[650px] lg:min-h-[78vh] w-full overflow-hidden bg-[#0E0F11] text-white flex items-end">
        <img
          src={HERO_IMAGE}
          alt="VTT enduro carbone sur une crête rocheuse dans les Alpes au coucher du soleil"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        {/* Measured contrast scrim for WCAG AA legibility */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#0E0F11] via-[#0E0F11]/55 to-[#0E0F11]/25"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#0E0F11]/80 via-[#0E0F11]/30 to-transparent"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-16 pt-28 sm:px-6 sm:pb-20 lg:px-8 lg:pb-24">
          <div className="max-w-2xl">
            <h1 className="font-display text-[clamp(2.4rem,5vw,4.15rem)] font-extrabold leading-[1.06] tracking-[-0.025em] text-white">
              Le VTT parfait existe. Trouvons-le.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-neutral-200 sm:text-lg">
              MTB Finder t’aide à identifier et comparer les meilleurs vélos selon ton budget, tes
              marques préférées et ton terrain de jeu — du cross-country rapide jusqu’à l’enduro
              alpin.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onStartWizard}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#EA580C] px-7 py-3.5 text-base font-semibold text-white transition-colors hover:bg-[#C2410C] whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA580C]"
              >
                <span>Trouver mon VTT</span>
                <ArrowRight className="h-4 w-4" strokeWidth={2.25} />
              </button>
              <button
                type="button"
                onClick={onExploreBrands}
                className="inline-flex items-center justify-center rounded-lg border border-white/30 bg-white/10 px-6 py-3.5 text-base font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Découvrir les marques
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Full-width 4-column key facts bar */}
      <section className="border-b border-neutral-200 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-y divide-neutral-200 px-4 sm:px-6 lg:grid-cols-4 lg:divide-x lg:divide-y-0 lg:px-8">
          {[
            { value: '15', label: 'Marques emblématiques référencées' },
            { value: `${totalBikes}`, label: 'Modèles réels documentés' },
            { value: '6', label: 'Disciplines, du XC au VTTAE' },
            { value: '4 max', label: 'Vélos comparés côte à côte' },
          ].map((item, idx) => (
            <div
              key={item.label}
              className={`py-6 ${idx % 2 === 1 ? 'pl-6 lg:pl-8' : 'pr-4 lg:pr-8'} ${
                idx >= 2 ? 'lg:pl-8' : ''
              }`}
            >
              <p className="font-mono text-2xl font-semibold tabular-nums text-[#0E0F11]">
                {item.value}
              </p>
              <p className="mt-1 text-sm text-neutral-600">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Featured Collection Grid */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#0E0F11] sm:text-3xl">
              Sélection du moment
            </h2>
            <p className="mt-2 max-w-xl text-sm text-neutral-600 sm:text-base">
              Des modèles phares représentatifs de chaque discipline, prêts à être explorés ou
              comparés point par point.
            </p>
          </div>
          <button
            type="button"
            onClick={onViewCatalog}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0E0F11] hover:text-[#EA580C] transition-colors whitespace-nowrap self-start sm:self-auto cursor-pointer"
          >
            <span>Voir tout le catalogue</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {featuredBikes.slice(0, 6).map((bike) => (
            <BikeCard
              key={bike.id}
              bike={bike}
              isCompared={compareIds.includes(bike.id)}
              onViewBike={onViewBike}
              onToggleCompare={onToggleCompare}
            />
          ))}
        </div>
      </section>

      {/* 3. Disciplines Showcase */}
      <section className="border-t border-neutral-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#0E0F11] sm:text-3xl">
              Explorer par style de pratique
            </h2>
            <p className="mt-2 text-sm text-neutral-600 sm:text-base">
              Chaque terrain réclame une géométrie et un débattement adaptés. Choisis une catégorie
              pour filtrer directement le catalogue.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {CATEGORIES.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => onSelectCategory(category.id)}
                className="group relative flex flex-col overflow-hidden rounded-xl border border-neutral-200 bg-[#F6F6F7] text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-neutral-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA580C]"
              >
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <BikeImage
                    src={category.image}
                    alt={category.name}
                    objectPosition={category.imagePosition ?? '50% 50%'}
                    bgTone={category.id === 'DH' ? 'dark' : 'light'}
                    className="h-full w-full"
                    imgClassName="group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-lg font-bold text-[#0E0F11] group-hover:text-[#EA580C] transition-colors">
                      {category.name}
                    </h3>
                    <span className="font-mono text-xs tabular-nums text-neutral-500 shrink-0">
                      {category.travelRange}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                    {category.description}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Brands Strip + Direct CTA */}
      <section className="border-t border-neutral-200 bg-[#F6F6F7]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-[#0E0F11] sm:text-3xl">
                Les marques de référence
              </h2>
              <p className="mt-2 text-sm text-neutral-600 sm:text-base">
                Quinze constructeurs reconnus en cross-country, trail, enduro, descente et
                électrique.
              </p>
            </div>
            <button
              type="button"
              onClick={onExploreBrands}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0E0F11] hover:text-[#EA580C] transition-colors whitespace-nowrap self-start sm:self-auto cursor-pointer"
            >
              <span>Voir toutes les marques</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-neutral-200 bg-neutral-200 sm:grid-cols-3 lg:grid-cols-5">
            {BRANDS.map((brand) => (
              <button
                key={brand.id}
                type="button"
                onClick={() => onSelectBrand(brand.id)}
                className="flex h-24 flex-col items-center justify-center gap-1.5 bg-white px-4 text-center text-[#0E0F11] transition-colors hover:bg-[#FFF7ED] hover:text-[#C2410C] cursor-pointer"
              >
                <BrandMark brand={brand} size="sm" />
                <span className="text-[11px] text-neutral-500">{brand.country}</span>
              </button>
            ))}
          </div>

          {/* Focused final conversion band */}
          <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-2xl bg-[#0E0F11] px-6 py-10 text-white sm:px-10 md:flex-row md:items-center">
            <div className="max-w-xl">
              <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
                Prêt à trouver ton prochain vélo ?
              </h2>
              <p className="mt-2 text-sm text-neutral-300 sm:text-base">
                Définis ton budget, choisis tes marques préférées et indique ta pratique en trois
                étapes simples.
              </p>
            </div>
            <button
              type="button"
              onClick={onStartWizard}
              className="inline-flex items-center gap-2 rounded-lg bg-[#EA580C] px-7 py-3.5 text-base font-semibold text-white transition-colors hover:bg-[#C2410C] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Trouver mon VTT</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
