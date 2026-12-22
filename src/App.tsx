import { useEffect, useMemo, useRef, useState } from 'react';
import { BikeCategory, BrandId, SearchFilters, ViewId } from './types/mtb';
import { BIKES } from './data/bikes';
import { MAX_BUDGET_LIMIT } from './data/categories';
import { filterAndSortBikes } from './utils/format';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { WizardView } from './components/WizardView';
import { ResultsView } from './components/ResultsView';
import { BikeDetailView } from './components/BikeDetailView';
import { CompareView } from './components/CompareView';
import { BrandsView } from './components/BrandsView';
import { CompareDock } from './components/CompareDock';

const STORAGE_KEYS = {
  filters: 'mtb-finder:filters:v1',
  compare: 'mtb-finder:compare:v1',
};

const DEFAULT_FILTERS: SearchFilters = {
  query: '',
  minBudget: 0,
  maxBudget: MAX_BUDGET_LIMIT,
  brands: [],
  categories: [],
  powerType: 'all',
  suspensionType: 'all',
  wheelSize: 'all',
  availability: 'all',
  sortBy: 'relevance',
};

function readInitialFilters(): SearchFilters {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.filters);
    if (!raw) return DEFAULT_FILTERS;
    const parsed = JSON.parse(raw) as Partial<SearchFilters>;
    return { ...DEFAULT_FILTERS, ...parsed };
  } catch {
    return DEFAULT_FILTERS;
  }
}

function readInitialCompareIds(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.compare);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((id): id is string => typeof id === 'string' && BIKES.some((b) => b.id === id))
      .slice(0, 4);
  } catch {
    return [];
  }
}

export default function App() {
  const [view, setView] = useState<ViewId>('home');
  const [wizardStep, setWizardStep] = useState<1 | 2 | 3>(1);
  const [filters, setFilters] = useState<SearchFilters>(readInitialFilters);
  const [compareIds, setCompareIds] = useState<string[]>(readInitialCompareIds);
  const [activeBikeId, setActiveBikeId] = useState<string | null>(null);
  const [isResultsLoading, setIsResultsLoading] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const loadingTimerRef = useRef<number | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  // Persist user selections
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.filters, JSON.stringify(filters));
    } catch {
      // Ignore storage quota issues
    }
  }, [filters]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.compare, JSON.stringify(compareIds));
    } catch {
      // Ignore storage quota issues
    }
  }, [compareIds]);

  // Cleanup timers on unmount
  useEffect(() => {
    return () => {
      if (loadingTimerRef.current) window.clearTimeout(loadingTimerRef.current);
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastMessage(null), 2600);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goToView = (nextView: ViewId, withLoading = false) => {
    setView(nextView);
    scrollToTop();
    if (withLoading) {
      setIsResultsLoading(true);
      if (loadingTimerRef.current) window.clearTimeout(loadingTimerRef.current);
      loadingTimerRef.current = window.setTimeout(() => {
        setIsResultsLoading(false);
      }, 360);
    }
  };

  const handleUpdateFilters = (partial: Partial<SearchFilters>) => {
    setFilters((prev) => ({ ...prev, ...partial }));
  };

  const handleResetFilters = () => {
    setFilters(DEFAULT_FILTERS);
  };

  const handleStartWizard = () => {
    setWizardStep(1);
    goToView('wizard');
  };

  const handleFinishWizard = () => {
    goToView('results', true);
  };

  const handleSelectBrand = (brandId: BrandId) => {
    setFilters({ ...DEFAULT_FILTERS, brands: [brandId] });
    goToView('results', true);
  };

  const handleSelectCategory = (category: BikeCategory) => {
    setFilters({
      ...DEFAULT_FILTERS,
      categories: [category],
      powerType: category === 'VTTAE' ? 'Électrique' : 'all',
    });
    goToView('results', true);
  };

  const handleViewBike = (bikeId: string) => {
    setActiveBikeId(bikeId);
    goToView('detail');
  };

  const handleToggleCompare = (bikeId: string) => {
    const bike = BIKES.find((b) => b.id === bikeId);
    if (!bike) return;
    setCompareIds((prev) => {
      if (prev.includes(bikeId)) {
        return prev.filter((id) => id !== bikeId);
      }
      if (prev.length >= 4) {
        showToast('Le comparateur est limité à 4 VTT simultanément.');
        return prev;
      }
      showToast(`${bike.name} ajouté au comparateur.`);
      return [...prev, bikeId];
    });
  };

  const handleAddCompare = (bikeId: string) => {
    setCompareIds((prev) => {
      if (prev.includes(bikeId)) return prev;
      if (prev.length >= 4) {
        showToast('Maximum de 4 VTT atteint dans le comparateur.');
        return prev;
      }
      return [...prev, bikeId];
    });
  };

  const handleRemoveCompare = (bikeId: string) => {
    setCompareIds((prev) => prev.filter((id) => id !== bikeId));
  };

  const handleClearCompare = () => {
    setCompareIds([]);
  };

  const filteredBikes = useMemo(
    () => filterAndSortBikes(BIKES, filters),
    [filters]
  );

  const featuredBikes = useMemo(
    () => BIKES.filter((b) => b.featured),
    []
  );

  const comparedBikes = useMemo(
    () =>
      compareIds
        .map((id) => BIKES.find((b) => b.id === id))
        .filter((b): b is NonNullable<typeof b> => Boolean(b)),
    [compareIds]
  );

  const activeBike = useMemo(
    () => BIKES.find((b) => b.id === activeBikeId) ?? BIKES[0],
    [activeBikeId]
  );

  const similarBikes = useMemo(() => {
    return BIKES.filter(
      (b) =>
        b.id !== activeBike.id &&
        (b.category === activeBike.category ||
          Math.abs(b.basePriceEur - activeBike.basePriceEur) <= 1200)
    )
      .sort(
        (a, b) =>
          Math.abs(a.basePriceEur - activeBike.basePriceEur) -
          Math.abs(b.basePriceEur - activeBike.basePriceEur)
      )
      .slice(0, 3);
  }, [activeBike]);

  return (
    <div className="flex min-h-screen flex-col bg-[#F6F6F7] text-[#0E0F11]">
      <Header
        currentView={view}
        compareCount={compareIds.length}
        onNavigate={(next) => goToView(next)}
        onStartWizard={handleStartWizard}
        solid={view !== 'home'}
      />

      <main className="flex-1">
        {view === 'home' && (
          <HomeView
            featuredBikes={featuredBikes}
            totalBikes={BIKES.length}
            compareIds={compareIds}
            onStartWizard={handleStartWizard}
            onExploreBrands={() => goToView('brands')}
            onSelectBrand={handleSelectBrand}
            onSelectCategory={handleSelectCategory}
            onViewBike={handleViewBike}
            onToggleCompare={handleToggleCompare}
            onViewCatalog={() => goToView('results', true)}
          />
        )}

        {view === 'wizard' && (
          <WizardView
            step={wizardStep}
            filters={filters}
            bikes={BIKES}
            onStepChange={(step) => {
              setWizardStep(step);
              scrollToTop();
            }}
            onUpdateFilters={handleUpdateFilters}
            onFinish={handleFinishWizard}
            onCancel={() => goToView('home')}
          />
        )}

        {view === 'results' && (
          <ResultsView
            bikes={filteredBikes}
            allBikes={BIKES}
            filters={filters}
            compareIds={compareIds}
            isLoading={isResultsLoading}
            onUpdateFilters={handleUpdateFilters}
            onResetFilters={handleResetFilters}
            onViewBike={handleViewBike}
            onToggleCompare={handleToggleCompare}
            onOpenWizard={() => {
              setWizardStep(1);
              goToView('wizard');
            }}
          />
        )}

        {view === 'detail' && (
          <BikeDetailView
            bike={activeBike}
            similarBikes={similarBikes}
            isCompared={compareIds.includes(activeBike.id)}
            compareIds={compareIds}
            onBack={() => goToView('results')}
            onToggleCompare={handleToggleCompare}
            onViewBike={handleViewBike}
          />
        )}

        {view === 'compare' && (
          <CompareView
            selectedBikes={comparedBikes}
            allBikes={BIKES}
            onRemove={handleRemoveCompare}
            onAdd={handleAddCompare}
            onClear={handleClearCompare}
            onViewBike={handleViewBike}
            onBrowseCatalog={() => goToView('results')}
          />
        )}

        {view === 'brands' && (
          <BrandsView bikes={BIKES} onSelectBrand={handleSelectBrand} />
        )}
      </main>

      <Footer onNavigate={(next) => goToView(next)} onStartWizard={handleStartWizard} />

      {/* Compact Comparison Dock (hidden on compare page & home to keep chrome minimal) */}
      {view !== 'compare' && view !== 'home' && (
        <CompareDock
          bikes={comparedBikes}
          onRemove={handleRemoveCompare}
          onOpenCompare={() => goToView('compare')}
          onClear={handleClearCompare}
        />
      )}

      {/* Subtle feedback toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 left-1/2 z-50 -translate-x-1/2 rounded-lg bg-[#0E0F11] px-4 py-2.5 text-sm font-medium text-white shadow-lg"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
