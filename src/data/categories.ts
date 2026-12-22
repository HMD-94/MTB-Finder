import { BudgetPreset, CategoryInfo } from '../types/mtb';
import heroAlpineMtb from '../assets/images/hero_alpine_mtb_1797876968205.jpg';
import bikeXcRace from '../assets/images/bike_xc_race_1797876968808.jpg';
import bikeTrailForest from '../assets/images/bike_trail_forest_1797876969542.jpg';
import bikeEnduroCarbon from '../assets/images/bike_enduro_carbon_1797876967380.jpg';
import bikeDownhillDh from '../assets/images/bike_downhill_dh_1797876969717.jpg';
import bikeEbikeVttae from '../assets/images/bike_ebike_vttae_1797876969111.jpg';

export const HERO_IMAGE = heroAlpineMtb;

export const BIKE_IMAGES = {
  xc: bikeXcRace,
  trail: bikeTrailForest,
  enduro: bikeEnduroCarbon,
  dh: bikeDownhillDh,
  vttae: bikeEbikeVttae,
};

export const CATEGORIES: CategoryInfo[] = [
  {
    id: 'XC',
    name: 'VTT Cross-Country (XC)',
    shortName: 'XC',
    travelRange: '100 – 120 mm',
    description:
      'Vélos légers et nerveux conçus pour le rendement, les longues montées, la randonnée sportive et les compétitions XC.',
    terrain: 'Sentiers roulants, pistes forestières, dénivelé positif',
    image: BIKE_IMAGES.xc,
  },
  {
    id: 'Trail',
    name: 'VTT Trail',
    shortName: 'Trail',
    travelRange: '120 – 145 mm',
    description:
      'L’équilibre idéal entre efficacité au pédalage et plaisir en descente. Le compagnon le plus polyvalent pour rouler partout.',
    terrain: 'Singletracks naturels, sorties mixtes, sous-bois techniques',
    image: BIKE_IMAGES.trail,
  },
  {
    id: 'All-Mountain',
    name: 'VTT All-Mountain',
    shortName: 'All-Mountain',
    travelRange: '140 – 160 mm',
    description:
      'Taillés pour la montagne : capables de grimper sereinement avant d’engager fort dans les descentes cassantes et raides.',
    terrain: 'Moyenne et haute montagne, longues boucles alpines',
    image: BIKE_IMAGES.trail,
    imagePosition: '58% 50%',
  },
  {
    id: 'Enduro',
    name: 'VTT Enduro',
    shortName: 'Enduro',
    travelRange: '160 – 180 mm',
    description:
      'Stabilité à haute vitesse, freinage puissant et gros débattement pour affronter les spéciales techniques et les journées en station.',
    terrain: 'Descentes engagées, dalles, racines, bike parks occasionnels',
    image: BIKE_IMAGES.enduro,
  },
  {
    id: 'DH',
    name: 'VTT Downhill / DH',
    shortName: 'DH',
    travelRange: '200 mm',
    description:
      'Machines exclusivement dédiées à la descente et aux remontées mécaniques. Fourche double T et châssis renforcé pour encaisser.',
    terrain: 'Bike parks, pistes de coupe du monde, gros sauts',
    image: BIKE_IMAGES.dh,
  },
  {
    id: 'VTTAE',
    name: 'VTT électrique (VTTAE)',
    shortName: 'VTTAE',
    travelRange: '150 – 170 mm',
    description:
      'Assistance électrique intégrée pour multiplier les descentes, franchir les côtes raides et allonger le plaisir sur les sentiers.',
    terrain: 'Tous terrains, grand dénivelé, longues sorties',
    image: BIKE_IMAGES.vttae,
  },
];

export const BUDGET_PRESETS: BudgetPreset[] = [
  {
    id: 'under-500',
    label: 'Moins de 500 €',
    description: 'Initiation, sentiers faciles et premières balades.',
    min: 0,
    max: 500,
  },
  {
    id: '500-1000',
    label: '500 € à 1 000 €',
    description: 'Semi-rigides fiables pour progresser en forêt.',
    min: 500,
    max: 1000,
  },
  {
    id: '1000-2000',
    label: '1 000 € à 2 000 €',
    description: 'Premiers tout-suspendus accessibles et XC solides.',
    min: 1000,
    max: 2000,
  },
  {
    id: '2000-3500',
    label: '2 000 € à 3 500 €',
    description: 'Le cœur du marché trail, all-mountain et enduro alu.',
    min: 2000,
    max: 3500,
  },
  {
    id: '3500-5000',
    label: '3 500 € à 5 000 €',
    description: 'Équipements experts, suspensions avancées et premiers carbones.',
    min: 3500,
    max: 5000,
  },
  {
    id: '5000-plus',
    label: '5 000 € et plus',
    description: 'Cadres carbone haut de gamme, DH de course et VTTAE.',
    min: 5000,
    max: 10000,
  },
];

export const MAX_BUDGET_LIMIT = 10000;
