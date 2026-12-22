import { useState } from 'react';
import { ArrowRight, ExternalLink, Plus, Trash2, X } from 'lucide-react';
import { BikeModel } from '../types/mtb';
import { BRAND_MAP } from '../data/brands';
import { formatPrice, formatTravel, formatWeight } from '../utils/format';
import { BikeImage } from './BikeImage';

interface CompareViewProps {
  selectedBikes: BikeModel[];
  allBikes: BikeModel[];
  onRemove: (bikeId: string) => void;
  onAdd: (bikeId: string) => void;
  onClear: () => void;
  onViewBike: (bikeId: string) => void;
  onBrowseCatalog: () => void;
}

export function CompareView({
  selectedBikes,
  allBikes,
  onRemove,
  onAdd,
  onClear,
  onViewBike,
  onBrowseCatalog,
}: CompareViewProps) {
  const [highlightDiffs, setHighlightDiffs] = useState(true);
  const [pickerValue, setPickerValue] = useState('');

  const availableToAdd = allBikes.filter(
    (b) => !selectedBikes.some((s) => s.id === b.id)
  );

  // Calculate objective highlights cleanly (text labels, never hue-only)
  const lowestPrice =
    selectedBikes.length > 1
      ? Math.min(...selectedBikes.map((b) => b.basePriceEur))
      : null;

  const validWeights = selectedBikes
    .map((b) => b.weightKg)
    .filter((w): w is number => w !== null);
  const lightestWeight = validWeights.length > 1 ? Math.min(...validWeights) : null;

  const maxTravel =
    selectedBikes.length > 1
      ? Math.max(...selectedBikes.map((b) => b.frontTravelMm))
      : null;

  const handleQuickAdd = (id: string) => {
    if (!id) return;
    onAdd(id);
    setPickerValue('');
  };

  const rows: {
    key: string;
    label: string;
    getValue: (b: BikeModel) => string;
    getSubNote?: (b: BikeModel) => string | null;
  }[] = [
    {
      key: 'price',
      label: 'Prix indicatif',
      getValue: (b) => formatPrice(b.basePriceEur),
      getSubNote: (b) =>
        lowestPrice !== null && b.basePriceEur === lowestPrice ? 'Le plus accessible' : null,
    },
    {
      key: 'brand',
      label: 'Marque',
      getValue: (b) => BRAND_MAP[b.brandId].name,
    },
    {
      key: 'category',
      label: 'Type de VTT',
      getValue: (b) => b.category,
    },
    {
      key: 'power',
      label: 'Motorisation',
      getValue: (b) => (b.motorSummary ? `${b.powerType} — ${b.motorSummary}` : b.powerType),
    },
    {
      key: 'suspension',
      label: 'Suspension',
      getValue: (b) => b.suspensionType,
    },
    {
      key: 'travel',
      label: 'Débattement',
      getValue: (b) => formatTravel(b.frontTravelMm, b.rearTravelMm),
      getSubNote: (b) =>
        maxTravel !== null && b.frontTravelMm === maxTravel ? 'Plus grand débattement' : null,
    },
    {
      key: 'kinematics',
      label: 'Cinématique',
      getValue: (b) => b.kinematics,
    },
    {
      key: 'material',
      label: 'Matériau du cadre',
      getValue: (b) => b.frameMaterial,
    },
    {
      key: 'wheels',
      label: 'Taille de roues',
      getValue: (b) => b.wheelSize,
    },
    {
      key: 'drivetrain',
      label: 'Transmission',
      getValue: (b) => b.drivetrainSummary,
    },
    {
      key: 'brakes',
      label: 'Freins',
      getValue: (b) => b.brakesSummary,
    },
    {
      key: 'weight',
      label: 'Poids indicatif',
      getValue: (b) => formatWeight(b.weightKg),
      getSubNote: (b) =>
        lightestWeight !== null && b.weightKg === lightestWeight ? 'Le plus léger' : null,
    },
    {
      key: 'availability',
      label: 'Disponibilité',
      getValue: (b) => b.availability,
    },
  ];

  // Quick curated starter duels if empty
  const loadSampleDuel = (ids: string[]) => {
    ids.forEach((id) => onAdd(id));
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#F6F6F7] pb-24 animate-view-enter">
      {/* Header bar */}
      <div className="border-b border-neutral-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <h1 className="font-display text-2xl font-extrabold tracking-tight text-[#0E0F11] sm:text-3xl">
                Comparateur technique
              </h1>
              <p className="mt-1.5 text-sm text-neutral-600">
                Compare jusqu’à 4 VTT côte à côte pour visualiser immédiatement les écarts de
                prix, de débattement, de transmission et de poids.
              </p>
            </div>

            {selectedBikes.length > 0 && (
              <div className="flex flex-wrap items-center gap-3">
                <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-neutral-700">
                  <input
                    type="checkbox"
                    checked={highlightDiffs}
                    onChange={(e) => setHighlightDiffs(e.target.checked)}
                    className="h-4 w-4 rounded border-neutral-300 accent-[#EA580C]"
                  />
                  <span>Souligner les différences</span>
                </label>

                <button
                  type="button"
                  onClick={onClear}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-300 bg-white px-3.5 py-2 text-xs font-semibold text-neutral-700 hover:border-red-300 hover:text-red-700 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>Tout effacer</span>
                </button>
              </div>
            )}
          </div>

          {/* Quick add control */}
          {selectedBikes.length < 4 && (
            <div className="mt-6 flex flex-col gap-2.5 border-t border-neutral-100 pt-5 sm:flex-row sm:items-center">
              <span className="text-xs font-semibold text-neutral-600 whitespace-nowrap">
                Ajouter un VTT ({selectedBikes.length}/4) :
              </span>
              <div className="flex flex-1 max-w-md items-center gap-2">
                <select
                  value={pickerValue}
                  onChange={(e) => setPickerValue(e.target.value)}
                  className="flex-1 rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm text-[#0E0F11] focus:border-[#EA580C] focus:outline-none"
                >
                  <option value="">Choisir un modèle du catalogue…</option>
                  {availableToAdd.map((bike) => (
                    <option key={bike.id} value={bike.id}>
                      {BRAND_MAP[bike.brandId].name} {bike.name} — {formatPrice(bike.basePriceEur)}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  disabled={!pickerValue}
                  onClick={() => handleQuickAdd(pickerValue)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#0E0F11] px-4 py-2 text-sm font-semibold text-white hover:bg-[#EA580C] disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer whitespace-nowrap"
                >
                  <Plus className="h-4 w-4" />
                  <span>Ajouter</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        {selectedBikes.length === 0 ? (
          <div className="rounded-xl border border-neutral-200 bg-white px-6 py-16 text-center">
            <h2 className="font-display text-xl font-bold text-[#0E0F11]">
              Aucun vélo dans le comparateur
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-neutral-600">
              Ajoute jusqu’à 4 modèles depuis le catalogue ou essaie l’un de ces duels populaires
              pour voir le comparateur en action.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={onBrowseCatalog}
                className="inline-flex items-center gap-2 rounded-lg bg-[#EA580C] px-6 py-3 text-sm font-semibold text-white hover:bg-[#C2410C] cursor-pointer"
              >
                <span>Parcourir le catalogue</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            <div className="mx-auto mt-10 grid max-w-3xl grid-cols-1 gap-4 border-t border-neutral-100 pt-8 sm:grid-cols-2">
              <button
                type="button"
                onClick={() =>
                  loadSampleDuel(['santa-cruz-megatower', 'trek-slash', 'yt-capra'])
                }
                className="rounded-xl border border-neutral-200 bg-[#F6F6F7] p-5 text-left transition-colors hover:border-[#EA580C] cursor-pointer"
              >
                <p className="text-xs font-semibold text-[#EA580C]">Comparatif Enduro</p>
                <p className="mt-1 font-display text-base font-bold text-[#0E0F11]">
                  Megatower vs Slash vs Capra
                </p>
                <p className="mt-1 text-xs text-neutral-600">
                  Trois visions de l’enduro en 170 mm : carbone VPP, High Pivot alu et MX direct.
                </p>
              </button>

              <button
                type="button"
                onClick={() =>
                  loadSampleDuel(['specialized-stumpjumper', 'trek-fuel-ex', 'canyon-spectral'])
                }
                className="rounded-xl border border-neutral-200 bg-[#F6F6F7] p-5 text-left transition-colors hover:border-[#EA580C] cursor-pointer"
              >
                <p className="text-xs font-semibold text-[#EA580C]">Comparatif Trail</p>
                <p className="mt-1 font-display text-base font-bold text-[#0E0F11]">
                  Stumpjumper vs Fuel EX vs Spectral
                </p>
                <p className="mt-1 text-xs text-neutral-600">
                  Les trois grands classiques du trail polyvalent autour de 140–150 mm.
                </p>
              </button>
            </div>
          </div>
        ) : (
          <div className="overflow-hidden rounded-xl border border-neutral-200 bg-white">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-neutral-200 bg-[#FAFAFB]">
                    <th className="w-48 p-5 align-bottom text-xs font-semibold text-neutral-500">
                      Caractéristique
                    </th>
                    {selectedBikes.map((bike) => {
                      const brand = BRAND_MAP[bike.brandId];
                      return (
                        <th key={bike.id} className="min-w-[210px] p-5 align-top">
                          <div className="relative">
                            <button
                              type="button"
                              onClick={() => onRemove(bike.id)}
                              aria-label={`Retirer ${brand.name} ${bike.name}`}
                              className="absolute right-2 top-2 z-10 inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-neutral-600 shadow-xs hover:bg-[#0E0F11] hover:text-white cursor-pointer"
                            >
                              <X className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => onViewBike(bike.id)}
                              className="block w-full overflow-hidden rounded-lg border border-neutral-200 cursor-pointer"
                            >
                              <BikeImage
                                src={bike.image}
                                alt={`${brand.name} ${bike.name}`}
                                bgTone={bike.imageBg}
                                className="aspect-[4/3] w-full"
                              />
                            </button>
                            <p className="mt-3 text-xs font-medium text-neutral-500">
                              {brand.name}
                            </p>
                            <button
                              type="button"
                              onClick={() => onViewBike(bike.id)}
                              className="mt-0.5 block text-left font-display text-lg font-bold text-[#0E0F11] hover:text-[#EA580C] cursor-pointer"
                            >
                              {bike.name}
                            </button>
                          </div>
                        </th>
                      );
                    })}
                  </tr>
                </thead>

                <tbody className="divide-y divide-neutral-200 text-sm">
                  {rows.map((row) => {
                    const values = selectedBikes.map((b) => row.getValue(b));
                    const isDifferent =
                      selectedBikes.length > 1 && new Set(values).size > 1;

                    return (
                      <tr
                        key={row.key}
                        className={
                          highlightDiffs && isDifferent ? 'bg-[#FFFBF7]' : 'bg-white'
                        }
                      >
                        <th
                          scope="row"
                          className="p-4 pl-5 align-top text-xs font-semibold text-neutral-600"
                        >
                          {row.label}
                        </th>
                        {selectedBikes.map((bike) => {
                          const subNote = row.getSubNote ? row.getSubNote(bike) : null;
                          const isMono =
                            row.key === 'price' ||
                            row.key === 'travel' ||
                            row.key === 'weight';
                          return (
                            <td key={bike.id} className="p-4 align-top">
                              <span
                                className={`block text-[#0E0F11] ${
                                  isMono
                                    ? 'font-mono font-semibold tabular-nums'
                                    : 'font-medium'
                                }`}
                              >
                                {row.getValue(bike)}
                              </span>
                              {subNote && (
                                <span className="mt-1 block text-xs font-semibold text-[#EA580C]">
                                  {subNote}
                                </span>
                              )}
                            </td>
                          );
                        })}
                      </tr>
                    );
                  })}

                  {/* Bottom action row */}
                  <tr className="bg-[#FAFAFB]">
                    <th className="p-4 pl-5 text-xs font-semibold text-neutral-500">Liens</th>
                    {selectedBikes.map((bike) => (
                      <td key={bike.id} className="p-4">
                        <div className="flex flex-col gap-2">
                          <button
                            type="button"
                            onClick={() => onViewBike(bike.id)}
                            className="w-full rounded-lg bg-[#0E0F11] px-3 py-2 text-xs font-semibold text-white hover:bg-[#EA580C] cursor-pointer"
                          >
                            Voir la fiche complète
                          </button>
                          <a
                            href={bike.officialUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-neutral-300 bg-white px-3 py-2 text-xs font-semibold text-[#0E0F11] hover:border-[#0E0F11]"
                          >
                            <span>Site officiel</span>
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        </div>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
