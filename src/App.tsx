import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Plus } from 'lucide-react';
import { DEFAULT_APPS } from './data/defaultApps';
import { TopBar } from './components/TopBar';
import { HeroSpotlight } from './components/HeroSpotlight';
import { AppTile } from './components/AppTile';
import { AppDetailModal } from './components/AppDetailModal';
import { AppFormModal } from './components/AppFormModal';
import {
  AppFormValues,
  HubApp,
  NavSection,
  STATUS_LABELS,
} from './types/hub';

const STORAGE_KEY = 'multihub.apps.v1';

function loadApps(): HubApp[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_APPS;
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return DEFAULT_APPS;

    const mergedById = new Map<string, HubApp>();
    for (const def of DEFAULT_APPS) {
      mergedById.set(def.id, def);
    }
    for (const item of parsed) {
      if (!item || typeof item !== 'object') continue;
      const candidate = item as Partial<HubApp>;
      if (typeof candidate.id !== 'string' || typeof candidate.name !== 'string') {
        continue;
      }
      const existingBuiltIn = mergedById.get(candidate.id);
      if (existingBuiltIn) {
        mergedById.set(candidate.id, {
          ...existingBuiltIn,
          ...candidate,
          image: existingBuiltIn.image,
          isBuiltIn: true,
        });
      } else {
        mergedById.set(candidate.id, {
          id: candidate.id,
          name: candidate.name,
          subtitle: candidate.subtitle ?? 'Persönliche Web-App',
          description: candidate.description ?? '',
          phase: candidate.phase ?? 'Eigene App',
          status:
            candidate.status === 'active' ||
            candidate.status === 'in_preparation' ||
            candidate.status === 'planned'
              ? candidate.status
              : 'active',
          category: candidate.category ?? 'Web-App',
          url: candidate.url ?? '',
          fallbackGradient:
            candidate.fallbackGradient ??
            DEFAULT_APPS[0].fallbackGradient,
          isFavorite: Boolean(candidate.isFavorite),
          isBuiltIn: false,
          lastLaunchedAt:
            typeof candidate.lastLaunchedAt === 'number'
              ? candidate.lastLaunchedAt
              : undefined,
        });
      }
    }
    return Array.from(mergedById.values());
  } catch {
    return DEFAULT_APPS;
  }
}

export function App() {
  const [apps, setApps] = useState<HubApp[]>(loadApps);
  const [activeSection, setActiveSection] = useState<NavSection>('start');
  const [focusedIndex, setFocusedIndex] = useState(0);
  const [detailAppId, setDetailAppId] = useState<string | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [editingApp, setEditingApp] = useState<HubApp | null>(null);

  const tileRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    try {
      const toStore = apps.map(({ image: _omitImage, ...rest }) => rest);
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(toStore));
    } catch {
      // Ignore storage quota errors in restricted contexts
    }
  }, [apps]);

  const visibleApps = useMemo(() => {
    if (activeSection === 'favorites') {
      return apps.filter((app) => app.isFavorite);
    }
    if (activeSection === 'roadmap') {
      return apps.filter(
        (app) => app.status === 'in_preparation' || app.status === 'planned'
      );
    }
    return apps;
  }, [apps, activeSection]);

  useEffect(() => {
    setFocusedIndex((current) => {
      if (visibleApps.length === 0) return 0;
      return Math.min(current, visibleApps.length - 1);
    });
  }, [visibleApps.length]);

  const focusedApp = visibleApps[focusedIndex] ?? visibleApps[0] ?? null;
  const detailApp = apps.find((app) => app.id === detailAppId) ?? null;

  const isModalOpen = Boolean(detailApp) || formOpen;

  const handleToggleFavorite = useCallback((appId: string) => {
    setApps((prev) =>
      prev.map((app) =>
        app.id === appId ? { ...app, isFavorite: !app.isFavorite } : app
      )
    );
  }, []);

  const handleRecordLaunch = useCallback((appId: string) => {
    setApps((prev) =>
      prev.map((app) =>
        app.id === appId ? { ...app, lastLaunchedAt: Date.now() } : app
      )
    );
  }, []);

  const handleSaveApp = useCallback(
    (values: AppFormValues, existingId?: string) => {
      if (existingId) {
        setApps((prev) =>
          prev.map((app) =>
            app.id === existingId ? { ...app, ...values } : app
          )
        );
        return;
      }

      const newApp: HubApp = {
        id: `custom-${Date.now()}`,
        ...values,
        isFavorite: false,
        isBuiltIn: false,
      };
      setApps((prev) => [...prev, newApp]);
      setActiveSection('apps');
    },
    []
  );

  const handleDeleteApp = useCallback((appId: string) => {
    setApps((prev) => prev.filter((app) => app.id !== appId));
    setDetailAppId((current) => (current === appId ? null : current));
  }, []);

  // Remote-control & keyboard D-Pad navigation
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        if (formOpen) {
          setFormOpen(false);
          setEditingApp(null);
        } else if (detailAppId) {
          setDetailAppId(null);
        }
        return;
      }

      if (isModalOpen) return;

      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT')
      ) {
        return;
      }

      if (visibleApps.length === 0) return;

      if (event.key === 'ArrowRight') {
        event.preventDefault();
        setFocusedIndex((prev) => {
          const next = (prev + 1) % visibleApps.length;
          tileRefs.current[next]?.focus({ preventScroll: true });
          tileRefs.current[next]?.scrollIntoView({
            behavior: 'smooth',
            block: 'nearest',
            inline: 'nearest',
          });
          return next;
        });
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        setFocusedIndex((prev) => {
          const next = (prev - 1 + visibleApps.length) % visibleApps.length;
          tileRefs.current[next]?.focus({ preventScroll: true });
          tileRefs.current[next]?.scrollIntoView({
            behavior: 'smooth',
            block: 'nearest',
            inline: 'nearest',
          });
          return next;
        });
      } else if (event.key === 'Enter' && target === document.body) {
        event.preventDefault();
        if (focusedApp) {
          setDetailAppId(focusedApp.id);
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [detailAppId, focusedApp, formOpen, isModalOpen, visibleApps.length]);

  const sectionHeading =
    activeSection === 'start'
      ? 'Schnellstart & Apps'
      : activeSection === 'apps'
      ? 'Alle Apps'
      : activeSection === 'favorites'
      ? 'Deine Favoriten'
      : 'Entwicklungsplanung';

  return (
    <div className="flex min-h-screen flex-col bg-[#0b0d12] text-[#f4f6fa]">
      <TopBar
        activeSection={activeSection}
        onSelectSection={(section) => {
          setActiveSection(section);
          setFocusedIndex(0);
        }}
        onOpenAddModal={() => {
          setEditingApp(null);
          setFormOpen(true);
        }}
      />

      <main className="flex-1">
        <HeroSpotlight
          app={focusedApp}
          onOpenDetails={(app) => setDetailAppId(app.id)}
          onToggleFavorite={handleToggleFavorite}
          onRecordLaunch={handleRecordLaunch}
        />

        <section
          aria-labelledby="hub-section-heading"
          className="mx-auto max-w-[1440px] px-5 py-10 sm:px-8 lg:px-12 lg:py-12"
        >
          <div className="flex items-baseline justify-between gap-4">
            <h2
              id="hub-section-heading"
              className="font-display text-2xl font-semibold tracking-tight text-white"
            >
              {sectionHeading}
            </h2>
            <p className="text-sm text-[#8e99b0] tabular-nums">
              {visibleApps.length}{' '}
              {visibleApps.length === 1 ? 'Eintrag' : 'Einträge'}
            </p>
          </div>

          {visibleApps.length === 0 ? (
            <div className="mt-6 flex flex-col items-start rounded-2xl bg-[#141821] px-6 py-10 ring-1 ring-white/[0.07] sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="font-display text-lg font-semibold text-white">
                  {activeSection === 'favorites'
                    ? 'Noch keine Favoriten gespeichert'
                    : 'Keine Einträge in dieser Ansicht'}
                </h3>
                <p className="mt-1 text-sm text-[#a3adc2]">
                  {activeSection === 'favorites'
                    ? 'Markiere eine App als Favorit, damit sie hier direkt griffbereit erscheint.'
                    : 'Füge eine neue Web-App hinzu, um dein MultiHub zu erweitern.'}
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  activeSection === 'favorites'
                    ? setActiveSection('apps')
                    : (setEditingApp(null), setFormOpen(true))
                }
                className="mt-5 inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[#ff9900] px-4 py-2 text-sm font-semibold text-[#0b0d12] transition-colors hover:bg-[#ffb038] sm:mt-0 cursor-pointer"
              >
                {activeSection === 'favorites' ? (
                  <span>Alle Apps ansehen</span>
                ) : (
                  <>
                    <Plus className="h-4 w-4" aria-hidden="true" />
                    <span>App hinzufügen</span>
                  </>
                )}
              </button>
            </div>
          ) : (
            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {visibleApps.map((app, index) => (
                <AppTile
                  key={app.id}
                  app={app}
                  isFocused={index === focusedIndex}
                  tileRef={(node) => {
                    tileRefs.current[index] = node;
                  }}
                  onFocus={() => setFocusedIndex(index)}
                  onOpen={() => {
                    setFocusedIndex(index);
                    setDetailAppId(app.id);
                  }}
                />
              ))}

              {activeSection !== 'roadmap' && activeSection !== 'favorites' && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingApp(null);
                    setFormOpen(true);
                  }}
                  className="group flex aspect-video w-full flex-col items-center justify-center rounded-xl bg-[#141821] p-6 text-center ring-1 ring-white/10 transition-colors duration-150 hover:bg-[#1a202d] hover:ring-white/25 cursor-pointer"
                >
                  <Plus
                    className="h-7 w-7 text-[#ff9900] transition-transform duration-150 group-hover:scale-110"
                    aria-hidden="true"
                  />
                  <span className="mt-2 font-display text-base font-semibold text-white">
                    Weitere App anlegen
                  </span>
                  <span className="mt-1 text-xs text-[#8e99b0]">
                    Eigene Web-App als Kachel speichern
                  </span>
                </button>
              )}
            </div>
          )}

          {activeSection === 'start' && (
            <section
              aria-labelledby="roadmap-summary-heading"
              className="mt-14 border-t border-white/[0.07] pt-10"
            >
              <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                <div className="max-w-md">
                  <h2
                    id="roadmap-summary-heading"
                    className="font-display text-xl font-semibold text-white"
                  >
                    Aktueller Ausbau
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#a3adc2]">
                    Übersicht der in MultiHub vorgesehenen Web-Apps und ihres
                    Vorbereitungsstands.
                  </p>
                </div>

                <div className="flex-1 divide-y divide-white/[0.07] lg:max-w-2xl">
                  {apps
                    .filter((app) => app.isBuiltIn)
                    .map((app) => (
                      <button
                        key={app.id}
                        type="button"
                        onClick={() => setDetailAppId(app.id)}
                        className="flex w-full items-center justify-between gap-4 py-4 text-left transition-colors hover:text-white cursor-pointer"
                      >
                        <div>
                          <div className="flex items-center gap-2 text-xs text-[#8e99b0]">
                            <span className="font-medium text-[#ffb84d] tabular-nums">
                              {app.phase}
                            </span>
                            <span aria-hidden="true" className="text-white/25">
                              ·
                            </span>
                            <span>{STATUS_LABELS[app.status]}</span>
                          </div>
                          <p className="mt-0.5 font-display text-base font-semibold text-white">
                            {app.name}
                          </p>
                        </div>
                        <span className="whitespace-nowrap text-sm text-[#a3adc2]">
                          Details
                        </span>
                      </button>
                    ))}
                </div>
              </div>
            </section>
          )}
        </section>
      </main>

      <footer className="border-t border-white/[0.06] bg-[#0b0d12]">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-5 py-5 text-xs text-[#8e99b0] sm:px-8 lg:px-12">
          <span>MultiHub — Persönlicher App-Tresor</span>
          <span>Steuerung: Pfeiltasten wechseln · Enter öffnen · Esc schließen</span>
        </div>
      </footer>

      <AppDetailModal
        app={detailApp}
        onClose={() => setDetailAppId(null)}
        onToggleFavorite={handleToggleFavorite}
        onEdit={(app) => {
          setDetailAppId(null);
          setEditingApp(app);
          setFormOpen(true);
        }}
        onDelete={handleDeleteApp}
        onRecordLaunch={handleRecordLaunch}
      />

      <AppFormModal
        isOpen={formOpen}
        editingApp={editingApp}
        onClose={() => {
          setFormOpen(false);
          setEditingApp(null);
        }}
        onSave={handleSaveApp}
      />
    </div>
  );
}

export default App;
