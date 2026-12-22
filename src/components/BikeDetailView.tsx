import { useEffect, useState } from 'react';
import { ArrowLeft, Check, ExternalLink, Plus } from 'lucide-react';
import { BikeModel } from '../types/mtb';
import { BRAND_MAP } from '../data/brands';
import { formatPrice, formatTravel, formatWeight } from '../utils/format';
import { BikeImage } from './BikeImage';
import { BikeCard } from './BikeCard';
import { BrandMark } from './BrandMark';

interface BikeDetailViewProps {
  bike: BikeModel;
  similarBikes: BikeModel[];
  isCompared: boolean;
  compareIds: string[];
  onBack: () => void;
  onToggleCompare: (bikeId: string) => void;
  onViewBike: (bikeId: string) => void;
}

export function BikeDetailView({
  bike,
  similarBikes,
  isCompared,
  compareIds,
  onBack,
  onToggleCompare,
  onViewBike,
}: BikeDetailViewProps) {
  const brand = BRAND_MAP[bike.brandId];
  const [selectedVariantId, setSelectedVariantId] = useState(bike.variants[0]?.id);
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);

  useEffect(() => {
    setSelectedVariantId(bike.variants[0]?.id);
    setActivePhotoIndex(0);
  }, [bike.id, bike.variants]);

  const activeVariant =
    bike.variants.find((v) => v.id === selectedVariantId) ?? bike.variants[0];

  // Multi-angle gallery framed around high-res generated photography
  const galleryViews = [
    {
      label: 'Vue complète',
      src: bike.image,
      position: '50% 50%',
      scale: 'scale-100',
    },
    {
      label: 'Cockpit & suspension avant',
      src: bike.image,
      position: '78% 42%',
      scale: 'scale-150',
    },
    {
      label: 'Transmission & triangle arrière',
      src: bike.image,
      position: '26% 62%',
      scale: 'scale-150',
    },
    {
      label: 'Cinématique centrale',
      src: bike.image,
      position: '50% 52%',
      scale: 'scale-[1.65]',
    },
  ];

  const activePhoto = galleryViews[activePhotoIndex] ?? galleryViews[0];

  return (
    <div className="min-h-screen bg-[#F6F6F7] pb-24 animate-view-enter">
      {/* Top breadcrumb */}
      <div className="border-b border-neutral-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-sm font-medium text-neutral-700 hover:text-[#EA580C] transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Retour aux résultats</span>
          </button>

          <div className="hidden items-center gap-2 text-xs text-neutral-500 sm:flex">
            <span>{brand.name}</span>
            <span aria-hidden="true">/</span>
            <span>{bike.category}</span>
            <span aria-hidden="true">/</span>
            <span className="font-medium text-[#0E0F11]">{bike.name}</span>
          </div>
        </div>
      </div>

      {/* Main Split: Gallery Left / Contiguous Specs Module Right */}
      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 sm:pt-10 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Gallery */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-xl border border-neutral-200 bg-white">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <BikeImage
                  src={activePhoto.src}
                  alt={`${brand.name} ${bike.name} — ${activePhoto.label}`}
                  bgTone={bike.imageBg}
                  objectPosition={activePhoto.position}
                  className="h-full w-full"
                  imgClassName={activePhoto.scale}
                />
              </div>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {galleryViews.map((view, idx) => {
                const selected = idx === activePhotoIndex;
                return (
                  <button
                    key={view.label}
                    type="button"
                    onClick={() => setActivePhotoIndex(idx)}
                    className={`group overflow-hidden rounded-lg border text-left transition-colors cursor-pointer ${
                      selected
                        ? 'border-[#EA580C] ring-1 ring-[#EA580C]'
                        : 'border-neutral-200 bg-white hover:border-neutral-400'
                    }`}
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden">
                      <BikeImage
                        src={view.src}
                        alt={view.label}
                        bgTone={bike.imageBg}
                        objectPosition={view.position}
                        className="h-full w-full"
                        imgClassName={view.scale}
                      />
                    </div>
                    <p
                      className={`truncate px-2 py-1.5 text-[11px] font-medium ${
                        selected ? 'bg-[#FFF7ED] text-[#C2410C]' : 'bg-white text-neutral-600'
                      }`}
                    >
                      {view.label}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Contiguous Purchase / Info Module */}
          <div className="lg:sticky lg:top-24 lg:col-span-5">
            <div className="rounded-xl border border-neutral-200 bg-white p-6 sm:p-7">
              <div className="flex items-center justify-between gap-3">
                <BrandMark brand={brand} size="sm" className="text-neutral-800" />
                <span className="font-mono text-xs tabular-nums text-neutral-500">
                  {bike.category} · {bike.year}
                </span>
              </div>

              <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#0E0F11]">
                {bike.name}
              </h1>

              <div className="mt-3 flex flex-wrap items-baseline gap-3">
                <span className="font-mono text-2xl font-bold tabular-nums text-[#0E0F11]">
                  {formatPrice(activeVariant.priceEur)}
                </span>
                <span className="text-xs text-neutral-500">
                  {activeVariant.availability} · prix public indicatif
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-neutral-600">
                {bike.fullDescription}
              </p>

              {/* Version Selector */}
              {bike.variants.length > 0 && (
                <div className="mt-6 border-t border-neutral-100 pt-5">
                  <span className="text-xs font-semibold text-[#0E0F11]">
                    Version sélectionnée
                  </span>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {bike.variants.map((variant) => {
                      const active = variant.id === activeVariant.id;
                      return (
                        <button
                          key={variant.id}
                          type="button"
                          onClick={() => setSelectedVariantId(variant.id)}
                          aria-pressed={active}
                          className={`rounded-lg border px-3.5 py-2 text-left transition-colors cursor-pointer ${
                            active
                              ? 'border-[#EA580C] bg-[#FFF7ED] text-[#C2410C]'
                              : 'border-neutral-200 bg-white text-neutral-800 hover:border-neutral-400'
                          }`}
                        >
                          <span className="block text-xs font-semibold">{variant.name}</span>
                          <span className="mt-0.5 block font-mono text-[11px] tabular-nums opacity-80">
                            {formatPrice(variant.priceEur)}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Quick Spec Strip */}
              <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-neutral-100 pt-5 text-sm">
                <div>
                  <dt className="text-xs text-neutral-500">Débattement</dt>
                  <dd className="mt-0.5 font-mono font-semibold tabular-nums text-[#0E0F11]">
                    {formatTravel(bike.frontTravelMm, bike.rearTravelMm)}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-neutral-500">Cadre</dt>
                  <dd className="mt-0.5 font-semibold text-[#0E0F11]">
                    {activeVariant.frameMaterial}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-neutral-500">Roues</dt>
                  <dd className="mt-0.5 font-semibold text-[#0E0F11]">{bike.wheelSize}</dd>
                </div>
                <div>
                  <dt className="text-xs text-neutral-500">Poids indicatif</dt>
                  <dd className="mt-0.5 font-mono font-semibold tabular-nums text-[#0E0F11]">
                    {formatWeight(activeVariant.weightKg)}
                  </dd>
                </div>
              </dl>

              {/* Actions */}
              <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                <button
                  type="button"
                  onClick={() => onToggleCompare(bike.id)}
                  className={`inline-flex flex-1 items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    isCompared
                      ? 'border border-[#EA580C] bg-[#FFF7ED] text-[#C2410C]'
                      : 'bg-[#0E0F11] text-white hover:bg-[#EA580C]'
                  }`}
                >
                  {isCompared ? (
                    <>
                      <Check className="h-4 w-4" strokeWidth={2.5} />
                      <span>Ajouté au comparateur</span>
                    </>
                  ) : (
                    <>
                      <Plus className="h-4 w-4" strokeWidth={2} />
                      <span>Comparer ce vélo</span>
                    </>
                  )}
                </button>
                <a
                  href={bike.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-neutral-300 bg-white px-5 py-3 text-sm font-semibold text-[#0E0F11] hover:border-[#0E0F11] transition-colors whitespace-nowrap"
                >
                  <span>Site {brand.name}</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Technical Highlights & Full Specifications */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="rounded-xl border border-neutral-200 bg-white p-6 sm:p-7">
              <h2 className="font-display text-xl font-bold text-[#0E0F11]">
                Points forts & particularités
              </h2>
              <ul className="mt-5 space-y-3">
                {bike.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-neutral-700">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#EA580C]"
                      strokeWidth={2.5}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 border-t border-neutral-100 pt-5 text-sm">
                <p className="font-semibold text-[#0E0F11]">Signature {brand.name}</p>
                <p className="mt-1 text-neutral-600">{brand.tagline}</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-xl border border-neutral-200 bg-white p-6 sm:p-7">
              <div className="flex items-baseline justify-between gap-2">
                <h2 className="font-display text-xl font-bold text-[#0E0F11]">
                  Fiche technique détaillée
                </h2>
                <span className="font-mono text-xs text-neutral-500">
                  Version {activeVariant.name}
                </span>
              </div>

              <dl className="mt-5 divide-y divide-neutral-200 text-sm">
                {[
                  { label: 'Catégorie', value: bike.category },
                  { label: 'Motorisation', value: bike.powerType },
                  ...(bike.motorSummary
                    ? [{ label: 'Moteur électrique', value: bike.motorSummary }]
                    : []),
                  ...(bike.batteryWh
                    ? [{ label: 'Batterie', value: `${bike.batteryWh} Wh intégrée` }]
                    : []),
                  { label: 'Suspension', value: bike.suspensionType },
                  { label: 'Cinématique', value: bike.kinematics },
                  { label: 'Cadre', value: activeVariant.frameMaterial },
                  { label: 'Fourche', value: activeVariant.fork },
                  { label: 'Amortisseur', value: activeVariant.shock },
                  {
                    label: 'Débattement av. / arr.',
                    value: formatTravel(bike.frontTravelMm, bike.rearTravelMm),
                  },
                  { label: 'Transmission', value: activeVariant.drivetrain },
                  { label: 'Freins', value: activeVariant.brakes },
                  { label: 'Roues', value: `${activeVariant.wheels} (${bike.wheelSize})` },
                  { label: 'Pneus', value: bike.tiresSummary },
                  {
                    label: 'Poids indicatif',
                    value:
                      activeVariant.weightKg !== null
                        ? `${formatWeight(activeVariant.weightKg)}${
                            bike.weightNote ? ` — ${bike.weightNote}` : ''
                          }`
                        : 'Non communiqué par le constructeur',
                  },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-12 sm:gap-4"
                  >
                    <dt className="text-neutral-500 sm:col-span-5">{row.label}</dt>
                    <dd className="font-medium text-[#0E0F11] sm:col-span-7">{row.value}</dd>
                  </div>
                ))}
              </dl>

              <p className="mt-5 text-xs leading-relaxed text-neutral-500">
                Données de référence susceptibles d’évoluer selon le millésime et la taille du cadre.
                Vérifiez les spécifications définitives sur le site officiel de {brand.name}.
              </p>
            </div>
          </div>
        </div>

        {/* Similar Bikes */}
        {similarBikes.length > 0 && (
          <section className="mt-16 border-t border-neutral-200 pt-12">
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#0E0F11]">
              Modèles comparables
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {similarBikes.slice(0, 3).map((item) => (
                <BikeCard
                  key={item.id}
                  bike={item}
                  isCompared={compareIds.includes(item.id)}
                  onViewBike={onViewBike}
                  onToggleCompare={onToggleCompare}
                  compact
                />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
