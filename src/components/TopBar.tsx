import { Plus } from 'lucide-react';
import { NavSection } from '../types/hub';

interface TopBarProps {
  activeSection: NavSection;
  onSelectSection: (section: NavSection) => void;
  onOpenAddModal: () => void;
}

const NAV_ITEMS: { id: NavSection; label: string }[] = [
  { id: 'start', label: 'Start' },
  { id: 'apps', label: 'Apps' },
  { id: 'favorites', label: 'Favoriten' },
  { id: 'roadmap', label: 'Planung' },
];

export function TopBar({
  activeSection,
  onSelectSection,
  onOpenAddModal,
}: TopBarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-white/[0.06] bg-[#0b0d12]/88 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-8 px-5 sm:px-8 lg:px-12">
        <button
          type="button"
          onClick={() => onSelectSection('start')}
          className="whitespace-nowrap shrink-0 font-display text-xl font-bold tracking-tight text-white transition-opacity hover:opacity-85 cursor-pointer"
        >
          MultiHub
        </button>

        <nav
          aria-label="Hauptnavigation"
          className="hidden md:flex items-center gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectSection(item.id)}
                className={`relative whitespace-nowrap shrink-0 py-1.5 text-sm font-medium transition-colors duration-150 cursor-pointer ${
                  isActive
                    ? 'text-white'
                    : 'text-[#a3adc2] hover:text-white'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-[19px] h-[2px] bg-[#ff9900] transition-opacity duration-150 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={onOpenAddModal}
          className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-[#ff9900] px-4 py-2 text-sm font-semibold text-[#0b0d12] transition-colors duration-150 hover:bg-[#ffb038] cursor-pointer"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>App hinzufügen</span>
        </button>
      </div>

      {/* Compact mobile section bar keeping single-line labels */}
      <nav
        aria-label="Mobile Navigation"
        className="flex md:hidden items-center gap-5 overflow-x-auto border-t border-white/[0.05] px-5 py-2.5 hub-shelf"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectSection(item.id)}
              className={`whitespace-nowrap shrink-0 text-sm font-medium transition-colors cursor-pointer ${
                isActive
                  ? 'text-[#ff9900]'
                  : 'text-[#a3adc2] hover:text-white'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
}
