import { ViewId } from '../types/mtb';

interface FooterProps {
  onNavigate: (view: ViewId) => void;
  onStartWizard: () => void;
}

export function Footer({ onNavigate, onStartWizard }: FooterProps) {
  return (
    <footer className="border-t border-neutral-200 bg-[#0E0F11] text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="font-display text-xl font-extrabold tracking-tight cursor-pointer"
            >
              MTB <span className="text-[#EA580C]">Finder</span>
            </button>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-neutral-400">
              Trouve le VTT qui te correspond. Une plateforme indépendante dédiée à la recherche et
              à la comparaison technique de VTT musculaires et électriques.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold text-white">Explorer</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-neutral-400">
              <li>
                <button
                  type="button"
                  onClick={onStartWizard}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Assistant de recherche
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('results')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Catalogue complet
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('brands')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Les 15 marques
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('compare')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Comparateur technique
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-sm font-semibold text-white">À propos des données</h3>
            <p className="mt-4 text-sm leading-relaxed text-neutral-400">
              Catalogue de démonstration réaliste fondé sur des modèles existants. Les prix publics
              indicatifs en euros, poids et montages peuvent évoluer selon les millésimes et les
              revendeurs. Consultez toujours le site officiel de la marque pour les spécifications
              définitives.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-neutral-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} MTB Finder — Tous droits réservés.</p>
          <p>Catalogue de référence France · Prix indicatifs TTC</p>
        </div>
      </div>
    </footer>
  );
}
