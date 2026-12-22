import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { BikeCategory, BikeModel, BrandId, SearchFilters } from '../types/mtb';
import { BRANDS } from '../data/brands';
import { BUDGET_PRESETS, CATEGORIES, MAX_BUDGET_LIMIT } from '../data/categories';
import { countMatchingBikes, formatPrice } from '../utils/format';
import { BrandMark } from './BrandMark';
import { BikeImage } from './BikeImage';

interface WizardViewProps {
  step: 1 | 2 | 3;
  filters: SearchFilters;
  bikes: BikeModel[];
  onStepChange: (step: 1 | 2 | 3) => void;
  onUpdateFilters: (partial: Partial<SearchFilters>) => void;
  onFinish: () => void;
  onCancel: () => void;
}

export function WizardView({
  step,
  filters,
  bikes,
  onStepChange,
  onUpdateFilters,
  onFinish,
  onCancel,
}: WizardViewProps) {
  const matchingCount = countMatchingBikes(bikes, filters);

  const steps = [
    { id: 1 as const, label: 'Budget' },
    { id: 2 as const, label: 'Marques' },
    { id: 3 as const, label: 'Pratique' },
  ];

  const handleBudgetPreset = (min: number, max: number) => {
    onUpdateFilters({ minBudget: min, maxBudget: max });
  };

  const handleToggleBrand = (brandId: BrandId) => {
    const exists = filters.brands.includes(brandId);
    const next = exists
      ? filters.brands.filter((id) => id !== brandId)
      : [...filters.brands, brandId];
    onUpdateFilters({ brands: next });
  };

  const handleAllBrands = () => {
    onUpdateFilters({ brands: [] });
  };

  const handleToggleCategory = (cat: BikeCategory) => {
    const exists = filters.categories.includes(cat);
    const next = exists
      ? filters.categories.filter((c) => c !== cat)
      : [...filters.categories, cat];
    onUpdateFilters({ categories: next });
  };

  const handleNotSure = () => {
    onUpdateFilters({ categories: [] });
  };

  const minPercent = (filters.minBudget / MAX_BUDGET_LIMIT) * 100;
  const maxPercent = (filters.maxBudget / MAX_BUDGET_LIMIT) * 100;

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#F6F6F7] pb-20">
      {/* Clean step progression bar */}
      <div className="border-b border-neutral-200 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={onCancel}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-600 hover:text-[#0E0F11] whitespace-nowrap cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            <span className="hidden sm:inline">Accueil</span>
          </button>

          <ol className="flex items-center gap-3 sm:gap-6">
            {steps.map((s) => {
              const isCurrent = step === s.id;
              const isPast = step > s.id;
              return (
                <li key={s.id} className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onStepChange(s.id)}
                    className={`flex items-center gap-2 text-sm font-medium whitespace-nowrap cursor-pointer ${
                      isCurrent
                        ? 'text-[#0E0F11]'
                        : isPast
                        ? 'text-[#EA580C]'
                        : 'text-neutral-400 hover:text-neutral-600'
                    }`}
                  >
                    <span
                      className={`inline-flex h-6 w-6 items-center justify-center rounded-full font-mono text-xs font-semibold tabular-nums ${
                        isCurrent
                          ? 'bg-[#0E0F11] text-white'
                          : isPast
                          ? 'bg-[#FFF7ED] text-[#EA580C] border border-[#EA580C]'
                          : 'bg-neutral-100 text-neutral-500'
                      }`}
                    >
                      {isPast ? <Check className="h-3.5 w-3.5" strokeWidth={2.5} /> : s.id}
                    </span>
                    <span>{s.label}</span>
                  </button>
                  {s.id < 3 && (
                    <span className="hidden h-px w-6 bg-neutral-200 sm:block" aria-hidden="true" />
                  )}
                </li>
              );
            })}
          </ol>

          <div className="font-mono text-xs tabular-nums text-neutral-600 whitespace-nowrap">
            {matchingCount} {matchingCount > 1 ? 'vélos' : 'vélo'}
          </div>
        </div>
      </div>

      {/* Main Step Container */}
      <div className="mx-auto max-w-5xl px-4 pt-10 sm:px-6 sm:pt-14 lg:px-8">
        {/* STEP 1: BUDGET */}
        {step === 1 && (
          <section className="animate-view-enter" aria-labelledby="step-budget-title">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#EA580C]">Étape 1 sur 3</p>
              <h1
                id="step-budget-title"
                className="mt-1 font-display text-3xl font-extrabold tracking-tight text-[#0E0F11] sm:text-4xl"
              >
                Quel est ton budget ?
              </h1>
              <p className="mt-3 text-base text-neutral-600">
                Sélectionne une tranche prédéfinie ou ajuste le montant exact pour afficher les VTT
                adaptés.
              </p>
            </div>

            {/* 6 Preset Cards */}
            <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {BUDGET_PRESETS.map((preset) => {
                const isSelected =
                  filters.minBudget === preset.min && filters.maxBudget === preset.max;
                const count = bikes.filter((b) => {
                  const effMax = preset.max >= MAX_BUDGET_LIMIT ? Infinity : preset.max;
                  return b.variants.some((v) => v.priceEur >= preset.min && v.priceEur <= effMax);
                }).length;

                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => handleBudgetPreset(preset.min, preset.max)}
                    aria-pressed={isSelected}
                    className={`group flex flex-col justify-between rounded-xl border p-5 text-left transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA580C] ${
                      isSelected
                        ? 'border-[#EA580C] bg-[#FFF7ED] shadow-[0_0_0_1px_#EA580C]'
                        : 'border-neutral-200 bg-white hover:border-neutral-400'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-display text-lg font-bold text-[#0E0F11]">
                        {preset.label}
                      </span>
                      <span
                        className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                          isSelected
                            ? 'border-[#EA580C] bg-[#EA580C] text-white'
                            : 'border-neutral-300 bg-white'
                        }`}
                      >
                        {isSelected && <Check className="h-3 w-3" strokeWidth={3} />}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                      {preset.description}
                    </p>
                    <p className="mt-4 font-mono text-xs tabular-nums text-neutral-500">
                      {count} {count > 1 ? 'modèles disponibles' : 'modèle disponible'}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Custom Budget Sliders + Direct Euro Inputs */}
            <div className="mt-8 rounded-xl border border-neutral-200 bg-white p-6 sm:p-7">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <h2 className="font-display text-lg font-bold text-[#0E0F11]">
                  Budget personnalisé
                </h2>
                <p className="font-mono text-sm font-semibold tabular-nums text-[#EA580C]">
                  {formatPrice(filters.minBudget)} —{' '}
                  {filters.maxBudget >= MAX_BUDGET_LIMIT
                    ? '10 000 € et plus'
                    : formatPrice(filters.maxBudget)}
                </p>
              </div>

              {/* Dual visual range slider */}
              <div className="relative mt-6 h-8 flex items-center">
                <div className="h-1.5 w-full rounded-full bg-neutral-200">
                  <div
                    className="h-full rounded-full bg-[#EA580C]"
                    style={{
                      marginLeft: `${minPercent}%`,
                      width: `${Math.max(2, maxPercent - minPercent)}%`,
                    }}
                  />
                </div>
                <input
                  type="range"
                  aria-label="Budget minimum"
                  min={0}
                  max={MAX_BUDGET_LIMIT - 250}
                  step={100}
                  value={filters.minBudget}
                  onChange={(e) => {
                    const val = Math.min(Number(e.target.value), filters.maxBudget - 200);
                    onUpdateFilters({ minBudget: Math.max(0, val) });
                  }}
                  className="mtb-range pointer-events-none absolute inset-0 [&::-webkit-slider-thumb]:pointer-events-auto [&::-moz-range-thumb]:pointer-events-auto"
                />
                <input
                  type="range"
                  aria-label="Budget maximum"
                  min={250}
                  max={MAX_BUDGET_LIMIT}
                  step={100}
                  value={filters.maxBudget}
                  onChange={(e) => {
                    const val = Math.max(Number(e.target.value), filters.minBudget + 200);
                    onUpdateFilters({ maxBudget: Math.min(MAX_BUDGET_LIMIT, val) });
                  }}
                  className="mtb-range pointer-events-none absolute inset-0 [&::-webkit-slider-thumb]:pointer-events-auto [&::-moz-range-thumb]:pointer-events-auto"
                />
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="text-xs font-medium text-neutral-600">Minimum (€)</span>
                  <input
                    type="number"
                    min={0}
                    max={MAX_BUDGET_LIMIT}
                    step={50}
                    value={filters.minBudget}
                    onChange={(e) => {
                      const raw = Number(e.target.value);
                      if (Number.isNaN(raw)) return;
                      onUpdateFilters({
                        minBudget: Math.max(0, Math.min(raw, filters.maxBudget)),
                      });
                    }}
                    className="mt-1.5 w-full rounded-lg border border-neutral-300 bg-neutral-50 px-3.5 py-2.5 font-mono text-sm tabular-nums text-[#0E0F11] focus:border-[#EA580C] focus:bg-white focus:outline-none"
                  />
                </label>
                <label className="block">
                  <span className="text-xs font-medium text-neutral-600">Maximum (€)</span>
                  <input
                    type="number"
                    min={0}
                    max={MAX_BUDGET_LIMIT}
                    step={50}
                    value={filters.maxBudget}
                    onChange={(e) => {
                      const raw = Number(e.target.value);
                      if (Number.isNaN(raw)) return;
                      onUpdateFilters({
                        maxBudget: Math.max(filters.minBudget, Math.min(raw, MAX_BUDGET_LIMIT)),
                      });
                    }}
                    className="mt-1.5 w-full rounded-lg border border-neutral-300 bg-neutral-50 px-3.5 py-2.5 font-mono text-sm tabular-nums text-[#0E0F11] focus:border-[#EA580C] focus:bg-white focus:outline-none"
                  />
                </label>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="mt-8 flex flex-col-reverse items-stretch justify-between gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={() =>
                  onUpdateFilters({ minBudget: 0, maxBudget: MAX_BUDGET_LIMIT })
                }
                className="text-sm font-medium text-neutral-600 hover:text-[#0E0F11] cursor-pointer"
              >
                Tout budget (réinitialiser)
              </button>
              <button
                type="button"
                onClick={() => onStepChange(2)}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0E0F11] px-7 py-3.5 text-base font-semibold text-white transition-colors hover:bg-[#EA580C] whitespace-nowrap cursor-pointer"
              >
                <span>Continuer</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </section>
        )}

        {/* STEP 2: BRANDS */}
        {step === 2 && (
          <section className="animate-view-enter" aria-labelledby="step-brands-title">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-2xl">
                <p className="text-sm font-semibold text-[#EA580C]">Étape 2 sur 3</p>
                <h1
                  id="step-brands-title"
                  className="mt-1 font-display text-3xl font-extrabold tracking-tight text-[#0E0F11] sm:text-4xl"
                >
                  Quelles marques t’intéressent ?
                </h1>
                <p className="mt-3 text-base text-neutral-600">
                  Sélectionne une ou plusieurs marques. Si tu es ouvert à toutes les options, clique
                  sur « Toutes les marques ».
                </p>
              </div>
              <button
                type="button"
                onClick={handleAllBrands}
                className={`rounded-lg border px-4 py-2.5 text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  filters.brands.length === 0
                    ? 'border-[#EA580C] bg-[#FFF7ED] text-[#C2410C]'
                    : 'border-neutral-300 bg-white text-[#0E0F11] hover:border-[#0E0F11]'
                }`}
              >
                Toutes les marques
              </button>
            </div>

            <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {BRANDS.map((brand) => {
                const isSelected = filters.brands.includes(brand.id);
                const totalModelCount = bikes.filter((b) => b.brandId === brand.id).length;
                const inBudgetCount = countMatchingBikes(bikes, {
                  ...filters,
                  brands: [brand.id],
                  categories: [],
                });

                return (
                  <button
                    key={brand.id}
                    type="button"
                    onClick={() => handleToggleBrand(brand.id)}
                    aria-pressed={isSelected}
                    className={`flex flex-col justify-between rounded-xl border p-5 text-left transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA580C] ${
                      isSelected
                        ? 'border-[#EA580C] bg-[#FFF7ED] shadow-[0_0_0_1px_#EA580C]'
                        : inBudgetCount === 0
                        ? 'border-neutral-200 bg-neutral-50/70 opacity-75 hover:opacity-100 hover:border-neutral-400'
                        : 'border-neutral-200 bg-white hover:border-neutral-400'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <BrandMark brand={brand} size="md" className="text-[#0E0F11]" />
                      <span
                        className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                          isSelected
                            ? 'border-[#EA580C] bg-[#EA580C] text-white'
                            : 'border-neutral-300 bg-white'
                        }`}
                      >
                        {isSelected && <Check className="h-3 w-3" strokeWidth={3} />}
                      </span>
                    </div>

                    <p className="mt-3 text-sm text-neutral-600">{brand.tagline}</p>

                    <div className="mt-4 flex items-center justify-between gap-2 border-t border-neutral-100 pt-3 text-xs text-neutral-500">
                      <span>
                        {brand.country} · {brand.founded}
                      </span>
                      <span
                        className={`font-mono tabular-nums ${
                          inBudgetCount > 0 ? 'font-medium text-[#0E0F11]' : 'text-neutral-400'
                        }`}
                      >
                        {inBudgetCount > 0
                          ? `${inBudgetCount} dans le budget`
                          : `${totalModelCount} hors budget`}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-8 flex flex-col-reverse items-stretch justify-between gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={() => onStepChange(1)}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-neutral-300 bg-white px-6 py-3.5 text-base font-semibold text-[#0E0F11] hover:border-[#0E0F11] whitespace-nowrap cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Retour</span>
              </button>
              <button
                type="button"
                onClick={() => onStepChange(3)}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0E0F11] px-7 py-3.5 text-base font-semibold text-white transition-colors hover:bg-[#EA580C] whitespace-nowrap cursor-pointer"
              >
                <span>
                  Continuer
                  {filters.brands.length > 0 ? ` (${filters.brands.length})` : ''}
                </span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </section>
        )}

        {/* STEP 3: CATEGORY */}
        {step === 3 && (
          <section className="animate-view-enter" aria-labelledby="step-category-title">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-2xl">
                <p className="text-sm font-semibold text-[#EA580C]">Étape 3 sur 3</p>
                <h1
                  id="step-category-title"
                  className="mt-1 font-display text-3xl font-extrabold tracking-tight text-[#0E0F11] sm:text-4xl"
                >
                  Quel type de VTT recherches-tu ?
                </h1>
                <p className="mt-3 text-base text-neutral-600">
                  Choisis une ou plusieurs disciplines selon tes terrains habituels, ou laisse-nous
                  tout afficher si tu hésites encore.
                </p>
              </div>
              <button
                type="button"
                onClick={handleNotSure}
                className={`rounded-lg border px-4 py-2.5 text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  filters.categories.length === 0
                    ? 'border-[#EA580C] bg-[#FFF7ED] text-[#C2410C]'
                    : 'border-neutral-300 bg-white text-[#0E0F11] hover:border-[#0E0F11]'
                }`}
              >
                Je ne sais pas
              </button>
            </div>

            <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {CATEGORIES.map((category) => {
                const isSelected = filters.categories.includes(category.id);
                const categoryCount = countMatchingBikes(bikes, {
                  ...filters,
                  categories: [category.id],
                });

                return (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => handleToggleCategory(category.id)}
                    aria-pressed={isSelected}
                    className={`group flex flex-col overflow-hidden rounded-xl border text-left transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA580C] ${
                      isSelected
                        ? 'border-[#EA580C] bg-[#FFF7ED] shadow-[0_0_0_1px_#EA580C]'
                        : categoryCount === 0
                        ? 'border-neutral-200 bg-neutral-50/70 opacity-75 hover:opacity-100 hover:border-neutral-400'
                        : 'border-neutral-200 bg-white hover:border-neutral-400'
                    }`}
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden">
                      <BikeImage
                        src={category.image}
                        alt={category.name}
                        objectPosition={category.imagePosition ?? '50% 50%'}
                        bgTone={category.id === 'DH' ? 'dark' : 'light'}
                        className="h-full w-full"
                        imgClassName="group-hover:scale-[1.03]"
                      />
                    </div>

                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-display text-lg font-bold text-[#0E0F11]">
                          {category.name}
                        </h3>
                        <span
                          className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                            isSelected
                              ? 'border-[#EA580C] bg-[#EA580C] text-white'
                              : 'border-neutral-300 bg-white'
                          }`}
                        >
                          {isSelected && <Check className="h-3 w-3" strokeWidth={3} />}
                        </span>
                      </div>

                      <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                        {category.description}
                      </p>

                      <div className="mt-auto flex items-center justify-between gap-2 pt-4 font-mono text-xs tabular-nums">
                        <span className="text-neutral-500">{category.travelRange}</span>
                        <span
                          className={
                            categoryCount > 0 ? 'font-semibold text-[#0E0F11]' : 'text-neutral-400'
                          }
                        >
                          {categoryCount > 0
                            ? `${categoryCount} ${categoryCount > 1 ? 'vélos' : 'vélo'}`
                            : 'Aucun'}
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {matchingCount === 0 && (
              <div className="mt-8 flex flex-col gap-3 rounded-xl border border-neutral-200 bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-neutral-700">
                  Aucun modèle exact pour cette combinaison stricte. Tu peux élargir en un clic :
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      onUpdateFilters({ minBudget: 0, maxBudget: MAX_BUDGET_LIMIT })
                    }
                    className="rounded-lg border border-neutral-300 bg-white px-3.5 py-2 text-xs font-semibold text-[#0E0F11] hover:border-[#EA580C] cursor-pointer"
                  >
                    Élargir le budget
                  </button>
                  {filters.brands.length > 0 && (
                    <button
                      type="button"
                      onClick={() => onUpdateFilters({ brands: [] })}
                      className="rounded-lg border border-neutral-300 bg-white px-3.5 py-2 text-xs font-semibold text-[#0E0F11] hover:border-[#EA580C] cursor-pointer"
                    >
                      Toutes les marques
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => onUpdateFilters({ categories: [] })}
                    className="rounded-lg border border-neutral-300 bg-white px-3.5 py-2 text-xs font-semibold text-[#0E0F11] hover:border-[#EA580C] cursor-pointer"
                  >
                    Toutes catégories
                  </button>
                </div>
              </div>
            )}

            <div className="mt-8 flex flex-col-reverse items-stretch justify-between gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={() => onStepChange(2)}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-neutral-300 bg-white px-6 py-3.5 text-base font-semibold text-[#0E0F11] hover:border-[#0E0F11] whitespace-nowrap cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Retour</span>
              </button>
              <button
                type="button"
                onClick={onFinish}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#EA580C] px-7 py-3.5 text-base font-semibold text-white transition-colors hover:bg-[#C2410C] whitespace-nowrap cursor-pointer"
              >
                <span>
                  Voir les résultats ({matchingCount}{' '}
                  {matchingCount > 1 ? 'vélos' : 'vélo'})
                </span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
