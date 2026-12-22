export type BikeCategory =
  | 'XC'
  | 'Trail'
  | 'All-Mountain'
  | 'Enduro'
  | 'DH'
  | 'VTTAE';

export type SuspensionType = 'Tout suspendu' | 'Semi-rigide';
export type PowerType = 'Musculaire' | 'Électrique';
export type WheelSize = '29"' | '27.5"' | 'Mullet (29"/27.5")';
export type Availability = 'En stock' | 'Sur commande';
export type FrameMaterial = 'Carbone' | 'Aluminium';

export type BrandId =
  | 'santa-cruz'
  | 'specialized'
  | 'trek'
  | 'canyon'
  | 'giant'
  | 'scott'
  | 'commencal'
  | 'orbea'
  | 'yt'
  | 'cube'
  | 'mondraker'
  | 'cannondale'
  | 'rocky-mountain'
  | 'norco'
  | 'marin';

export interface Brand {
  id: BrandId;
  name: string;
  country: string;
  founded: number;
  tagline: string;
  signatureTech: string;
  specialties: BikeCategory[];
  officialUrl: string;
  accentColor: string;
  wordmarkStyle: 'bold' | 'condensed' | 'wide' | 'italic' | 'geometric' | 'mono';
}

export interface CategoryInfo {
  id: BikeCategory;
  name: string;
  shortName: string;
  travelRange: string;
  description: string;
  terrain: string;
  image: string;
  imagePosition?: string;
}

export interface BikeVariant {
  id: string;
  name: string;
  priceEur: number;
  frameMaterial: FrameMaterial;
  fork: string;
  shock: string;
  drivetrain: string;
  brakes: string;
  wheels: string;
  weightKg: number | null;
  availability: Availability;
}

export interface BikeModel {
  id: string;
  brandId: BrandId;
  name: string;
  year: string;
  category: BikeCategory;
  secondaryCategory?: BikeCategory;
  powerType: PowerType;
  suspensionType: SuspensionType;
  wheelSize: WheelSize;
  frontTravelMm: number;
  rearTravelMm: number | null;
  frameMaterial: FrameMaterial;
  basePriceEur: number;
  priceNote: string;
  shortDescription: string;
  fullDescription: string;
  highlights: string[];
  kinematics: string;
  drivetrainSummary: string;
  brakesSummary: string;
  tiresSummary: string;
  motorSummary?: string;
  batteryWh?: number;
  weightKg: number | null;
  weightNote?: string;
  availability: Availability;
  officialUrl: string;
  image: string;
  imageBg: 'light' | 'warm' | 'dark';
  featured?: boolean;
  variants: BikeVariant[];
}

export type ViewId = 'home' | 'wizard' | 'results' | 'detail' | 'compare' | 'brands';

export type SortOption =
  | 'relevance'
  | 'price-asc'
  | 'price-desc'
  | 'travel-desc'
  | 'weight-asc';

export interface SearchFilters {
  query: string;
  minBudget: number;
  maxBudget: number;
  brands: BrandId[];
  categories: BikeCategory[];
  powerType: 'all' | PowerType;
  suspensionType: 'all' | SuspensionType;
  wheelSize: 'all' | WheelSize;
  availability: 'all' | Availability;
  sortBy: SortOption;
}

export interface BudgetPreset {
  id: string;
  label: string;
  description: string;
  min: number;
  max: number;
}
