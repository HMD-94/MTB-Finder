import { Check, Plus } from 'lucide-react';
import { BikeModel } from '../types/mtb';
import { BRAND_MAP } from '../data/brands';
import { formatPrice, formatTravel, formatWeight } from '../utils/format';
import { BikeImage } from './BikeImage';

interface BikeCardProps {
  bike: BikeModel;
  isCompared: boolean;
  onViewBike: (bikeId: string) => void;
  onToggleCompare: (bikeId: string) => void;
  compact?: boolean;
}

export function BikeCard({
  bike,
  isCompared,
  onViewBike,
  onToggleCompare,
  compact = false,
}: BikeCardProps) {
  const brand = BRAND_MAP[bike.brandId];

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-neutral-300 hover:shadow-[0_12px_28px_-14px_rgba(0,0,0,0.16)]">
      <button
        type="button"
        onClick={() => onViewBike(bike.id)}
        className="relative block aspect-[4/3] w-full overflow-hidden text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#EA580C]"
        aria-label={`Voir ${brand.name} ${bike.name}`}
      >
        <BikeImage
          src={bike.image}
          alt={`${brand.name} ${bike.name}`}
          bgTone={bike.imageBg}
          className="h-full w-full"
          imgClassName="group-hover:scale-[1.03]"
        />
      </button>

      <div className="flex flex-1 flex-col p-5">
        {/* Clean unboxed metadata row — zero pills */}
        <div className="flex items-center justify-between gap-2 text-xs text-neutral-500">
          <div className="flex min-w-0 items-center gap-1.5 truncate">
            <span className="font-semibold text-[#0E0F11]">{brand.name}</span>
            <span aria-hidden="true">·</span>
            <span>{bike.category}</span>
            {bike.powerType === 'Électrique' && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-medium text-[#EA580C]">Électrique</span>
              </>
            )}
          </div>
          <span className="shrink-0 font-mono text-[11px] tabular-nums text-neutral-500">
            {bike.availability}
          </span>
        </div>

        {/* Title & price */}
        <div className="mt-2 flex items-baseline justify-between gap-3">
          <h3 className="font-display text-lg font-bold tracking-tight text-[#0E0F11]">
            <button
              type="button"
              onClick={() => onViewBike(bike.id)}
              className="text-left hover:text-[#EA580C] transition-colors cursor-pointer"
            >
              {bike.name}
            </button>
          </h3>
          <span className="shrink-0 font-mono text-base font-semibold tabular-nums text-[#0E0F11]">
            {formatPrice(bike.basePriceEur)}
          </span>
        </div>

        {!compact && (
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-neutral-600">
            {bike.shortDescription}
          </p>
        )}

        {/* Technical summary grid (hairline divider, tabular numerals) */}
        <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 border-t border-neutral-100 pt-3.5 text-xs">
          <div>
            <dt className="text-neutral-500">Débattement</dt>
            <dd className="mt-0.5 font-mono font-medium tabular-nums text-[#0E0F11]">
              {formatTravel(bike.frontTravelMm, bike.rearTravelMm)}
            </dd>
          </div>
          <div>
            <dt className="text-neutral-500">Suspension</dt>
            <dd className="mt-0.5 font-medium text-[#0E0F11]">{bike.suspensionType}</dd>
          </div>
          <div>
            <dt className="text-neutral-500">Cadre</dt>
            <dd className="mt-0.5 font-medium text-[#0E0F11]">{bike.frameMaterial}</dd>
          </div>
          <div>
            <dt className="text-neutral-500">Poids</dt>
            <dd className="mt-0.5 font-mono font-medium tabular-nums text-[#0E0F11]">
              {bike.weightKg !== null ? formatWeight(bike.weightKg) : '—'}
            </dd>
          </div>
        </dl>

        {!compact && (
          <p className="mt-2.5 text-xs text-neutral-500 truncate">
            Transmission : <span className="text-neutral-700">{bike.drivetrainSummary}</span>
          </p>
        )}

        {/* Actions locked to bottom baseline */}
        <div className="mt-auto flex items-center gap-2 pt-5">
          <button
            type="button"
            onClick={() => onViewBike(bike.id)}
            className="flex-1 rounded-lg bg-[#0E0F11] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#EA580C] whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA580C]"
          >
            Voir le vélo
          </button>
          <button
            type="button"
            onClick={() => onToggleCompare(bike.id)}
            aria-pressed={isCompared}
            className={`inline-flex items-center justify-center gap-1.5 rounded-lg border px-3.5 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA580C] ${
              isCompared
                ? 'border-[#EA580C] bg-[#FFF7ED] text-[#C2410C]'
                : 'border-neutral-300 bg-white text-neutral-800 hover:border-[#0E0F11] hover:text-[#0E0F11]'
            }`}
          >
            {isCompared ? (
              <>
                <Check className="h-4 w-4" strokeWidth={2.25} />
                <span>Ajouté</span>
              </>
            ) : (
              <>
                <Plus className="h-4 w-4" strokeWidth={2} />
                <span>Comparer</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
