import { ArrowRight, X } from 'lucide-react';
import { BikeModel } from '../types/mtb';
import { BRAND_MAP } from '../data/brands';

interface CompareDockProps {
  bikes: BikeModel[];
  onRemove: (bikeId: string) => void;
  onOpenCompare: () => void;
  onClear: () => void;
}

export function CompareDock({
  bikes,
  onRemove,
  onOpenCompare,
  onClear,
}: CompareDockProps) {
  if (bikes.length === 0) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-neutral-800 bg-[#0E0F11]/95 text-white backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-3 overflow-x-auto">
          <span className="hidden font-mono text-xs tabular-nums text-neutral-400 sm:inline whitespace-nowrap">
            Comparateur ({bikes.length}/4)
          </span>
          <div className="flex items-center gap-2">
            {bikes.map((bike) => (
              <div
                key={bike.id}
                className="inline-flex shrink-0 items-center gap-2 rounded-md border border-white/15 bg-white/10 px-2.5 py-1 text-xs"
              >
                <span className="max-w-[120px] truncate font-medium">
                  {BRAND_MAP[bike.brandId].name} {bike.name}
                </span>
                <button
                  type="button"
                  onClick={() => onRemove(bike.id)}
                  aria-label={`Retirer ${bike.name}`}
                  className="text-neutral-300 hover:text-white cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2.5">
          <button
            type="button"
            onClick={onClear}
            className="hidden text-xs font-medium text-neutral-400 hover:text-white sm:inline cursor-pointer"
          >
            Effacer
          </button>
          <button
            type="button"
            onClick={onOpenCompare}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#EA580C] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#C2410C] whitespace-nowrap cursor-pointer"
          >
            <span>Comparer ({bikes.length})</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
