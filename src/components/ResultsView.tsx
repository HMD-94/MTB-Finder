import { useState } from 'react';
import {
  RotateCcw,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import {
  Availability,
  BikeCategory,
  BikeModel,
  BrandId,
  PowerType,
  SearchFilters,
  SortOption,
  SuspensionType,
  WheelSize,
} from '../types/mtb';
import { BRANDS, BRAND_MAP } from '../data/brands';
import { CATEGORIES, MAX_BUDGET_LIMIT } from '../data/categories';
import { formatPrice } from '../utils/format';
import { BikeCard } from './BikeCard';

interface ResultsViewProps {
  bikes: BikeModel[];
  allBikes: BikeModel[];
  filters: SearchFilters;
  compareIds: string[];
  isLoading: boolean;
  onUpdateFilters: (partial: Partial<SearchFilters>) => void;
  onResetFilters: () => void;
  onViewBike: (bikeId: string) => void;
  onToggleCompare: (bikeId: string) => void;
  onOpenWizard: () => void;
}

export function ResultsView({
  bikes,
  allBikes,
  filters,
  compareIds,
  isLoading,
  onUpdateFilters,
  onResetFilters,
  onViewBike,
  onToggleCompare,
  onOpenWizard,
}: ResultsViewProps) {
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const toggleBrand = (brandId: BrandId) => {
    const next = filters.brands.includes(brandId)
      ? filters.brands.filter((id) => id !== brandId)
      : [...filters.brands, brandId];
    onUpdateFilters({ brands: next });
  };

  const toggleCategory = (cat: BikeCategory) => {
    const next = filters.categories.includes(cat)
      ? filters.categories.filter((c) => c !== cat)
      : [...filters.categories, cat];
    onUpdateFilters({ categories: next });
  };

  const hasActiveFilters =
    filters.query.trim().length > 0 ||
    filters.minBudget > 0 ||
    filters.maxBudget < MAX_BUDGET_LIMIT ||
    filters.brands.length > 0 ||
    filters.categories.length > 0 ||
    filters.powerType !== 'all' ||
    filters.suspensionType !== 'all' ||
    filters.wheelSize !== 'all' ||
    filters.availability !== 'all';

  const filterPanelContent = (
    <div className="space-y-6">
      {/* Search query */}
      <div>
        <label
          htmlFor="catalog-search"
          className="block text-xs font-semibold text-[#0E0F11]"
        >
          Rechercher un modèle ou une marque
        </label>
        <div className="relative mt-2">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
          <input
            id="catalog-search"
            type="search"
            value={filters.query}
            onChange={(e) => onUpdateFilters({ query: e.target.value })}
            placeholder="Bronson, Slash, VTTAE…"
            className="w-full rounded-lg border border-neutral-300 bg-white py-2 pl-9 pr-3 text-sm text-[#0E0F11] placeholder:text-neutral-400 focus:border-[#EA580C] focus:outline-none"
          />
        </div>
      </div>

      {/* Budget min / max */}
      <div className="border-t border-neutral-200 pt-5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-[#0E0F11]">Budget (€)</span>
          <span className="font-mono text-[11px] tabular-nums text-neutral-500">
            {formatPrice(filters.minBudget)} –{' '}
            {filters.maxBudget >= MAX_BUDGET_LIMIT
              ? '10 000+ €'
              : formatPrice(filters.maxBudget)}
          </span>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2.5">
          <label className="block">
            <span className="text-[11px] text-neutral-500">Min</span>
            <input
              type="number"
              min={0}
              max={filters.maxBudget}
              step={100}
              value={filters.minBudget}
              onChange={(e) => {
                const v = Number(e.target.value);
                if (!Number.isNaN(v)) {
                  onUpdateFilters({
                    minBudget: Math.max(0, Math.min(v, filters.maxBudget)),
                  });
                }
              }}
              className="mt-1 w-full rounded-lg border border-neutral-300 bg-white px-2.5 py-1.5 font-mono text-xs tabular-nums text-[#0E0F11] focus:border-[#EA580C] focus:outline-none"
            />
          </label>
          <label className="block">
            <span className="text-[11px] text-neutral-500">Max</span>
            <input
              type="number"
              min={filters.minBudget}
              max={MAX_BUDGET_LIMIT}
              step={100}
              value={filters.maxBudget}
              onChange={(e) => {
                const v = Number(e.target.value);
                if (!Number.isNaN(v)) {
                  onUpdateFilters({
                    maxBudget: Math.max(
                      filters.minBudget,
                      Math.min(v, MAX_BUDGET_LIMIT)
                    ),
                  });
                }
              }}
              className="mt-1 w-full rounded-lg border border-neutral-300 bg-white px-2.5 py-1.5 font-mono text-xs tabular-nums text-[#0E0F11] focus:border-[#EA580C] focus:outline-none"
            />
          </label>
        </div>
      </div>

      {/* Category */}
      <div className="border-t border-neutral-200 pt-5">
        <span className="block text-xs font-semibold text-[#0E0F11]">Type de VTT</span>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {CATEGORIES.map((cat) => {
            const active = filters.categories.includes(cat.id);
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => toggleCategory(cat.id)}
                aria-pressed={active}
                className={`rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'border-[#EA580C] bg-[#FFF7ED] text-[#C2410C]'
                    : 'border-neutral-200 bg-white text-neutral-700 hover:border-neutral-400'
                }`}
              >
                {cat.shortName}
              </button>
            );
          })}
        </div>
      </div>

      {/* Motorisation */}
      <div className="border-t border-neutral-200 pt-5">
        <span className="block text-xs font-semibold text-[#0E0F11]">Motorisation</span>
        <div className="mt-2.5 grid grid-cols-3 gap-1 rounded-lg bg-neutral-100 p-1">
          {(['all', 'Musculaire', 'Électrique'] as ('all' | PowerType)[]).map((val) => {
            const active = filters.powerType === val;
            return (
              <button
                key={val}
                type="button"
                onClick={() => onUpdateFilters({ powerType: val })}
                className={`rounded-md px-2 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-white text-[#0E0F11] shadow-xs'
                    : 'text-neutral-600 hover:text-[#0E0F11]'
                }`}
              >
                {val === 'all' ? 'Tous' : val}
              </button>
            );
          })}
        </div>
      </div>

      {/* Suspension */}
      <div className="border-t border-neutral-200 pt-5">
        <span className="block text-xs font-semibold text-[#0E0F11]">Suspension</span>
        <div className="mt-2.5 grid grid-cols-1 gap-1.5">
          {(['all', 'Tout suspendu', 'Semi-rigide'] as ('all' | SuspensionType)[]).map(
            (val) => {
              const active = filters.suspensionType === val;
              return (
                <button
                  key={val}
                  type="button"
                  onClick={() => onUpdateFilters({ suspensionType: val })}
                  className={`flex items-center justify-between rounded-lg border px-3 py-2 text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? 'border-[#EA580C] bg-[#FFF7ED] text-[#C2410C]'
                      : 'border-neutral-200 bg-white text-neutral-700 hover:border-neutral-400'
                  }`}
                >
                  <span>{val === 'all' ? 'Toutes suspensions' : val}</span>
                </button>
              );
            }
          )}
        </div>
      </div>

      {/* Wheel size */}
      <div className="border-t border-neutral-200 pt-5">
        <span className="block text-xs font-semibold text-[#0E0F11]">Taille de roues</span>
        <div className="mt-2.5 grid grid-cols-2 gap-1.5">
          {(
            ['all', '29"', '27.5"', 'Mullet (29"/27.5")'] as ('all' | WheelSize)[]
          ).map((val) => {
            const active = filters.wheelSize === val;
            return (
              <button
                key={val}
                type="button"
                onClick={() => onUpdateFilters({ wheelSize: val })}
                className={`rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'border-[#EA580C] bg-[#FFF7ED] text-[#C2410C]'
                    : 'border-neutral-200 bg-white text-neutral-700 hover:border-neutral-400'
                }`}
              >
                {val === 'all' ? 'Toutes' : val === 'Mullet (29"/27.5")' ? 'Mullet' : val}
              </button>
            );
          })}
        </div>
      </div>

      {/* Availability */}
      <div className="border-t border-neutral-200 pt-5">
        <span className="block text-xs font-semibold text-[#0E0F11]">Disponibilité</span>
        <div className="mt-2.5 grid grid-cols-3 gap-1 rounded-lg bg-neutral-100 p-1">
          {(['all', 'En stock', 'Sur commande'] as ('all' | Availability)[]).map((val) => {
            const active = filters.availability === val;
            return (
              <button
                key={val}
                type="button"
                onClick={() => onUpdateFilters({ availability: val })}
                className={`rounded-md px-1.5 py-1.5 text-[11px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-white text-[#0E0F11] shadow-xs'
                    : 'text-neutral-600 hover:text-[#0E0F11]'
                }`}
              >
                {val === 'all' ? 'Toutes' : val === 'En stock' ? 'En stock' : 'Commande'}
              </button>
            );
          })}
        </div>
      </div>

      {/* Brands */}
      <div className="border-t border-neutral-200 pt-5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-[#0E0F11]">Marques</span>
          {filters.brands.length > 0 && (
            <button
              type="button"
              onClick={() => onUpdateFilters({ brands: [] })}
              className="text-xs font-medium text-[#EA580C] hover:underline cursor-pointer"
            >
              Effacer
            </button>
          )}
        </div>
        <div className="mt-2.5 max-h-60 space-y-1 overflow-y-auto pr-1">
          {BRANDS.map((brand) => {
            const checked = filters.brands.includes(brand.id);
            const count = allBikes.filter((b) => b.brandId === brand.id).length;
            return (
              <label
                key={brand.id}
                className="flex cursor-pointer items-center justify-between rounded-md px-2 py-1.5 text-xs hover:bg-neutral-50"
              >
                <span className="flex items-center gap-2.5">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleBrand(brand.id)}
                    className="h-4 w-4 rounded border-neutral-300 accent-[#EA580C] cursor-pointer"
                  />
                  <span className={checked ? 'font-semibold text-[#0E0F11]' : 'text-neutral-700'}>
                    {brand.name}
                  </span>
                </span>
                <span className="font-mono tabular-nums text-neutral-400">{count}</span>
              </label>
            );
          })}
        </div>
      </div>

      {hasActiveFilters && (
        <button
          type="button"
          onClick={onResetFilters}
          className="flex w-full items-center justify-center gap-2 rounded-lg border border-neutral-300 bg-white px-4 py-2.5 text-xs font-semibold text-[#0E0F11] hover:border-[#0E0F11] cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Réinitialiser les filtres</span>
        </button>
      )}
    </div>
  );

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#F6F6F7] pb-24">
      {/* Top heading bar */}
      <div className="border-b border-neutral-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <h1 className="font-display text-2xl font-extrabold tracking-tight text-[#0E0F11] sm:text-3xl">
                Résultats de recherche
              </h1>
              <p className="mt-1.5 text-sm text-neutral-600">
                <span className="font-mono font-semibold tabular-nums text-[#0E0F11]">
                  {bikes.length}
                </span>{' '}
                {bikes.length > 1 ? 'VTT correspondent' : 'VTT correspond'} à tes critères
                <span className="mx-2 text-neutral-300" aria-hidden="true">
                  ·
                </span>
                <span className="font-mono text-xs tabular-nums">
                  {formatPrice(filters.minBudget)} –{' '}
                  {filters.maxBudget >= MAX_BUDGET_LIMIT
                    ? '10 000+ €'
                    : formatPrice(filters.maxBudget)}
                </span>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenWizard}
                className="rounded-lg border border-neutral-300 bg-white px-4 py-2 text-sm font-medium text-[#0E0F11] hover:border-[#0E0F11] whitespace-nowrap cursor-pointer"
              >
                Modifier via l’assistant
              </button>

              <button
                type="button"
                onClick={() => setMobileFiltersOpen(true)}
                className="inline-flex items-center gap-2 rounded-lg border border-neutral-300 bg-white px-4 py-2 text-sm font-medium text-[#0E0F11] lg:hidden cursor-pointer"
              >
                <SlidersHorizontal className="h-4 w-4" />
                <span>Filtres</span>
              </button>

              <label className="inline-flex items-center gap-2 text-sm text-neutral-600">
                <span className="hidden sm:inline whitespace-nowrap">Trier :</span>
                <select
                  value={filters.sortBy}
                  onChange={(e) => onUpdateFilters({ sortBy: e.target.value as SortOption })}
                  className="rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm font-medium text-[#0E0F11] focus:border-[#EA580C] focus:outline-none cursor-pointer"
                >
                  <option value="relevance">Pertinence</option>
                  <option value="price-asc">Prix croissant</option>
                  <option value="price-desc">Prix décroissant</option>
                  <option value="travel-desc">Plus grand débattement</option>
                  <option value="weight-asc">Plus léger d’abord</option>
                </select>
              </label>
            </div>
          </div>

          {/* Active criteria summary strip */}
          {hasActiveFilters && (
            <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-neutral-100 pt-4">
              {filters.brands.map((brandId) => (
                <button
                  key={brandId}
                  type="button"
                  onClick={() => toggleBrand(brandId)}
                  className="inline-flex items-center gap-1.5 rounded-md border border-neutral-300 bg-neutral-50 px-2.5 py-1 text-xs font-medium text-[#0E0F11] hover:border-[#EA580C] hover:text-[#C2410C] cursor-pointer"
                >
                  <span>{BRAND_MAP[brandId].name}</span>
                  <X className="h-3 w-3" />
                </button>
              ))}
              {filters.categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => toggleCategory(cat)}
                  className="inline-flex items-center gap-1.5 rounded-md border border-neutral-300 bg-neutral-50 px-2.5 py-1 text-xs font-medium text-[#0E0F11] hover:border-[#EA580C] hover:text-[#C2410C] cursor-pointer"
                >
                  <span>{cat}</span>
                  <X className="h-3 w-3" />
                </button>
              ))}
              {filters.powerType !== 'all' && (
                <button
                  type="button"
                  onClick={() => onUpdateFilters({ powerType: 'all' })}
                  className="inline-flex items-center gap-1.5 rounded-md border border-neutral-300 bg-neutral-50 px-2.5 py-1 text-xs font-medium text-[#0E0F11] hover:border-[#EA580C] cursor-pointer"
                >
                  <span>{filters.powerType}</span>
                  <X className="h-3 w-3" />
                </button>
              )}
              {filters.suspensionType !== 'all' && (
                <button
                  type="button"
                  onClick={() => onUpdateFilters({ suspensionType: 'all' })}
                  className="inline-flex items-center gap-1.5 rounded-md border border-neutral-300 bg-neutral-50 px-2.5 py-1 text-xs font-medium text-[#0E0F11] hover:border-[#EA580C] cursor-pointer"
                >
                  <span>{filters.suspensionType}</span>
                  <X className="h-3 w-3" />
                </button>
              )}
              {filters.wheelSize !== 'all' && (
                <button
                  type="button"
                  onClick={() => onUpdateFilters({ wheelSize: 'all' })}
                  className="inline-flex items-center gap-1.5 rounded-md border border-neutral-300 bg-neutral-50 px-2.5 py-1 text-xs font-medium text-[#0E0F11] hover:border-[#EA580C] cursor-pointer"
                >
                  <span>Roues {filters.wheelSize}</span>
                  <X className="h-3 w-3" />
                </button>
              )}
              <button
                type="button"
                onClick={onResetFilters}
                className="ml-1 text-xs font-semibold text-[#EA580C] hover:underline cursor-pointer"
              >
                Tout réinitialiser
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Main Layout */}
      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Desktop filter sidebar */}
          <aside className="hidden lg:col-span-3 lg:block">
            <div className="sticky top-24 rounded-xl border border-neutral-200 bg-white p-5">
              <h2 className="mb-4 font-display text-sm font-bold text-[#0E0F11]">
                Filtrer le catalogue
              </h2>
              {filterPanelContent}
            </div>
          </aside>

          {/* Results Grid */}
          <main className="lg:col-span-9">
            {isLoading ? (
              <div
                className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3"
                aria-label="Chargement des résultats"
              >
                {Array.from({ length: 6 }).map((_, idx) => (
                  <div
                    key={idx}
                    className="overflow-hidden rounded-xl border border-neutral-200 bg-white"
                  >
                    <div className="aspect-[4/3] w-full animate-pulse bg-neutral-200" />
                    <div className="space-y-3 p-5">
                      <div className="h-3 w-24 animate-pulse rounded bg-neutral-200" />
                      <div className="h-5 w-40 animate-pulse rounded bg-neutral-200" />
                      <div className="h-3 w-full animate-pulse rounded bg-neutral-100" />
                      <div className="h-3 w-3/4 animate-pulse rounded bg-neutral-100" />
                      <div className="mt-4 h-10 w-full animate-pulse rounded-lg bg-neutral-200" />
                    </div>
                  </div>
                ))}
              </div>
            ) : bikes.length === 0 ? (
              <div className="flex flex-col items-center justify-center rounded-xl border border-neutral-200 bg-white px-6 py-20 text-center">
                <h2 className="font-display text-xl font-bold text-[#0E0F11]">
                  Aucun VTT ne correspond à ces critères
                </h2>
                <p className="mt-2 max-w-md text-sm text-neutral-600">
                  Essaie d’élargir la tranche de budget, d’inclure davantage de marques ou de
                  réinitialiser un filtre technique.
                </p>
                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      onUpdateFilters({
                        minBudget: 0,
                        maxBudget: MAX_BUDGET_LIMIT,
                      })
                    }
                    className="rounded-lg bg-[#0E0F11] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#EA580C] cursor-pointer"
                  >
                    Élargir le budget
                  </button>
                  <button
                    type="button"
                    onClick={onResetFilters}
                    className="rounded-lg border border-neutral-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#0E0F11] hover:border-[#0E0F11] cursor-pointer"
                  >
                    Réinitialiser tous les filtres
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {bikes.map((bike) => (
                  <BikeCard
                    key={bike.id}
                    bike={bike}
                    isCompared={compareIds.includes(bike.id)}
                    onViewBike={onViewBike}
                    onToggleCompare={onToggleCompare}
                  />
                ))}
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFiltersOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Filtres de recherche"
        >
          <div className="flex h-full w-full max-w-sm flex-col bg-white">
            <div className="flex items-center justify-between border-b border-neutral-200 px-5 py-4">
              <h2 className="font-display text-base font-bold text-[#0E0F11]">Filtres</h2>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg hover:bg-neutral-100 cursor-pointer"
                aria-label="Fermer les filtres"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-5 py-5">{filterPanelContent}</div>
            <div className="border-t border-neutral-200 px-5 py-4">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="w-full rounded-lg bg-[#EA580C] px-4 py-3 text-sm font-semibold text-white cursor-pointer"
              >
                Afficher {bikes.length} {bikes.length > 1 ? 'vélos' : 'vélo'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
