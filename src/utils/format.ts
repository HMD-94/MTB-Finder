import { BikeModel, SearchFilters } from '../types/mtb';
import { BRAND_MAP } from '../data/brands';
import { MAX_BUDGET_LIMIT } from '../data/categories';

export function formatPrice(priceEur: number): string {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(priceEur);
}

export function formatTravel(front: number, rear: number | null): string {
  if (rear === null) {
    return `${front} mm (av.)`;
  }
  return `${front} / ${rear} mm`;
}

export function formatWeight(weightKg: number | null): string {
  if (weightKg === null) {
    return 'Non communiqué';
  }
  return `${weightKg.toFixed(1).replace('.', ',')} kg`;
}

export function filterAndSortBikes(bikes: BikeModel[], filters: SearchFilters): BikeModel[] {
  const query = filters.query.trim().toLowerCase();

  const filtered = bikes.filter((bike) => {
    const brand = BRAND_MAP[bike.brandId];

    // Budget range check: bike's base price or any variant falls inside the selected bracket
    const effectiveMax = filters.maxBudget >= MAX_BUDGET_LIMIT ? Infinity : filters.maxBudget;
    const minPrice = Math.min(bike.basePriceEur, ...bike.variants.map((v) => v.priceEur));
    if (minPrice < filters.minBudget || minPrice > effectiveMax) {
      // Allow matching if at least one variant fits nicely inside the budget
      const hasMatchingVariant = bike.variants.some(
        (v) => v.priceEur >= filters.minBudget && v.priceEur <= effectiveMax
      );
      if (!hasMatchingVariant) return false;
    }

    // Text search across brand, model name, category, and specs
    if (query.length > 0) {
      const searchable = [
        brand.name,
        bike.name,
        bike.category,
        bike.secondaryCategory ?? '',
        bike.shortDescription,
        bike.frameMaterial,
        bike.suspensionType,
        bike.powerType,
        bike.drivetrainSummary,
      ]
        .join(' ')
        .toLowerCase();
      if (!searchable.includes(query)) return false;
    }

    // Brands
    if (filters.brands.length > 0 && !filters.brands.includes(bike.brandId)) {
      return false;
    }

    // Categories (match primary or secondary)
    if (filters.categories.length > 0) {
      const matchPrimary = filters.categories.includes(bike.category);
      const matchSecondary = bike.secondaryCategory
        ? filters.categories.includes(bike.secondaryCategory)
        : false;
      if (!matchPrimary && !matchSecondary) return false;
    }

    // Power type (Musculaire / Électrique)
    if (filters.powerType !== 'all' && bike.powerType !== filters.powerType) {
      return false;
    }

    // Suspension type
    if (filters.suspensionType !== 'all' && bike.suspensionType !== filters.suspensionType) {
      return false;
    }

    // Wheel size
    if (filters.wheelSize !== 'all' && bike.wheelSize !== filters.wheelSize) {
      return false;
    }

    // Availability
    if (filters.availability !== 'all' && bike.availability !== filters.availability) {
      return false;
    }

    return true;
  });

  const sorted = [...filtered];
  switch (filters.sortBy) {
    case 'price-asc':
      sorted.sort((a, b) => a.basePriceEur - b.basePriceEur);
      break;
    case 'price-desc':
      sorted.sort((a, b) => b.basePriceEur - a.basePriceEur);
      break;
    case 'travel-desc':
      sorted.sort((a, b) => b.frontTravelMm - a.frontTravelMm);
      break;
    case 'weight-asc':
      sorted.sort((a, b) => {
        if (a.weightKg === null && b.weightKg === null) return 0;
        if (a.weightKg === null) return 1;
        if (b.weightKg === null) return -1;
        return a.weightKg - b.weightKg;
      });
      break;
    case 'relevance':
    default:
      sorted.sort((a, b) => {
        if (a.featured && !b.featured) return -1;
        if (!a.featured && b.featured) return 1;
        return a.basePriceEur - b.basePriceEur;
      });
      break;
  }

  return sorted;
}

export function countMatchingBikes(bikes: BikeModel[], filters: SearchFilters): number {
  return filterAndSortBikes(bikes, filters).length;
}
