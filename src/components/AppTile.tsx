import { useState } from 'react';
import { AppWindow, Star } from 'lucide-react';
import { HubApp, STATUS_LABELS } from '../types/hub';

interface AppTileProps {
  app: HubApp;
  isFocused: boolean;
  onFocus: () => void;
  onOpen: () => void;
  tileRef?: (node: HTMLButtonElement | null) => void;
}

export function AppTile({
  app,
  isFocused,
  onFocus,
  onOpen,
  tileRef,
}: AppTileProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <button
      ref={tileRef}
      type="button"
      onMouseEnter={onFocus}
      onFocus={onFocus}
      onClick={onOpen}
      aria-label={`${app.name}, ${app.phase}, ${STATUS_LABELS[app.status]}`}
      className={`group relative block w-full overflow-hidden rounded-xl text-left transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer focus-visible:outline-none ${
        isFocused
          ? 'z-10 scale-[1.03] ring-2 ring-[#ff9900] shadow-[0_18px_40px_rgba(0,0,0,0.62)]'
          : 'ring-1 ring-white/10 hover:ring-white/25'
      }`}
    >
      <div className={`relative aspect-video w-full bg-gradient-to-br ${app.fallbackGradient}`}>
        {app.image && !imageError ? (
          <img
            src={app.image}
            alt={app.name}
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className={`h-full w-full object-cover transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              isFocused ? 'scale-[1.04]' : 'group-hover:scale-[1.03]'
            }`}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
            <AppWindow className="h-9 w-9 text-[#ffb84d]/80" aria-hidden="true" />
            <span className="mt-2 font-display text-sm font-semibold text-white/80">
              {app.category}
            </span>
          </div>
        )}

        {/* Measured scrim for crisp text legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0b0d12]/95 via-[#0b0d12]/42 to-transparent"
        />

        {app.isFavorite && (
          <span
            aria-label="Favorit"
            className="absolute right-3 top-3 text-[#ff9900]"
          >
            <Star className="h-4 w-4 fill-current" aria-hidden="true" />
          </span>
        )}

        <div className="absolute inset-x-0 bottom-0 p-4">
          <div className="flex items-center gap-2 text-xs text-[#cfd6e3]">
            <span className="tabular-nums">{app.phase}</span>
            <span aria-hidden="true" className="text-white/35">
              ·
            </span>
            <span>{STATUS_LABELS[app.status]}</span>
          </div>
          <h3 className="mt-1 truncate font-display text-lg font-semibold text-white">
            {app.name}
          </h3>
        </div>
      </div>
    </button>
  );
}
