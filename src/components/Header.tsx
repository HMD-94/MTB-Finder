import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { ViewId } from '../types/mtb';

interface HeaderProps {
  currentView: ViewId;
  compareCount: number;
  onNavigate: (view: ViewId) => void;
  onStartWizard: () => void;
  solid?: boolean;
}

export function Header({
  currentView,
  compareCount,
  onNavigate,
  onStartWizard,
  solid = true,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: { id: ViewId; label: string }[] = [
    { id: 'results', label: 'Catalogue' },
    { id: 'brands', label: 'Marques' },
    { id: 'compare', label: compareCount > 0 ? `Comparateur (${compareCount})` : 'Comparateur' },
  ];

  const handleNav = (id: ViewId) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  const handleWizard = () => {
    setMobileOpen(false);
    onStartWizard();
  };

  const isOverlay = !solid && !mobileOpen;

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        isOverlay
          ? 'bg-[#0E0F11]/85 backdrop-blur-md border-b border-white/10 text-white'
          : 'bg-white/95 backdrop-blur-md border-b border-neutral-200 text-[#0E0F11]'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Wordmark (single line) */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="font-display text-lg font-extrabold tracking-tight whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EA580C]"
        >
          MTB <span className="text-[#EA580C]">Finder</span>
        </button>

        {/* Zone 2: Concise single-line nav links */}
        <nav
          aria-label="Navigation principale"
          className="hidden md:flex items-center gap-8 text-sm font-medium"
        >
          {navItems.map((item) => {
            const active =
              currentView === item.id ||
              (item.id === 'results' && currentView === 'detail');
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`relative py-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  active
                    ? isOverlay
                      ? 'text-white'
                      : 'text-[#0E0F11]'
                    : isOverlay
                    ? 'text-white/75 hover:text-white'
                    : 'text-neutral-600 hover:text-[#0E0F11]'
                }`}
              >
                {item.label}
                {active && (
                  <span
                    className="absolute inset-x-0 -bottom-[2px] h-[2px] bg-[#EA580C]"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleWizard}
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#EA580C] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#C2410C] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA580C]"
          >
            Trouver mon VTT
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-lg md:hidden cursor-pointer ${
              isOverlay ? 'text-white hover:bg-white/10' : 'text-[#0E0F11] hover:bg-neutral-100'
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="border-t border-neutral-200 bg-white px-4 py-4 md:hidden text-[#0E0F11]">
          <nav className="flex flex-col gap-1">
            {navItems.map((item) => {
              const active = currentView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`flex items-center justify-between rounded-lg px-3 py-3 text-left text-base font-medium cursor-pointer ${
                    active ? 'bg-neutral-100 text-[#EA580C]' : 'text-neutral-800 hover:bg-neutral-50'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={handleWizard}
              className="mt-3 flex w-full items-center justify-center rounded-lg bg-[#EA580C] px-4 py-3 text-base font-semibold text-white hover:bg-[#C2410C] cursor-pointer"
            >
              Trouver mon VTT
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
