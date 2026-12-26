import { useState } from 'react';
import { ExternalLink, Info, Play, Star } from 'lucide-react';
import { HUB_HERO_BACKDROP } from '../data/defaultApps';
import { HubApp, STATUS_LABELS, isSafeHttpUrl } from '../types/hub';

interface HeroSpotlightProps {
  app: HubApp | null;
  onOpenDetails: (app: HubApp) => void;
  onToggleFavorite: (appId: string) => void;
  onRecordLaunch: (appId: string) => void;
}

export function HeroSpotlight({
  app,
  onOpenDetails,
  onToggleFavorite,
  onRecordLaunch,
}: HeroSpotlightProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  const heroImage =
    app?.image && failedSrc !== app.image ? app.image : HUB_HERO_BACKDROP;
  const canLaunch = app ? isSafeHttpUrl(app.url) : false;

  if (!app) {
    return (
      <section className="relative overflow-hidden border-b border-white/[0.06] bg-[#10141c]">
        <img
          src={HUB_HERO_BACKDROP}
          alt="MultiHub Smart-Hub-Ansicht"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-50"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0b0d12] via-[#0b0d12]/80 to-[#0b0d12]/35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0b0d12] via-transparent to-[#0b0d12]/40"
        />
        <div className="relative mx-auto flex min-h-[340px] max-w-[1440px] flex-col justify-end px-5 py-12 sm:px-8 lg:min-h-[420px] lg:px-12 lg:py-16">
          <p className="text-sm font-medium text-[#ffb84d]">
            Persönlicher App-Tresor
          </p>
          <h1 className="mt-2 max-w-2xl text-balance font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            MultiHub Smart Hub
          </h1>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-[#cfd6e3]">
            Füge deine persönlichen Web-Apps hinzu und steuere alle Kacheln
            komfortabel per Maus oder Pfeiltasten.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section
      aria-label="Ausgewählte App"
      className="relative overflow-hidden border-b border-white/[0.06] bg-[#10141c]"
    >
      <img
        key={heroImage}
        src={heroImage}
        alt={app.name}
        referrerPolicy="no-referrer"
        onError={() => setFailedSrc(heroImage)}
        className="absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-300"
      />

      {/* Directional contrast scrims for strong legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#0b0d12] via-[#0b0d12]/82 to-[#0b0d12]/25"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#0b0d12] via-[#0b0d12]/20 to-[#0b0d12]/45"
      />

      <div className="relative mx-auto flex min-h-[340px] max-w-[1440px] flex-col justify-end px-5 py-10 sm:px-8 lg:min-h-[430px] lg:px-12 lg:py-14">
        <div className="max-w-2xl">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-[#d4dae6]">
            <span className="font-medium text-[#ffb84d] tabular-nums">
              {app.phase}
            </span>
            <span aria-hidden="true" className="text-white/35">
              ·
            </span>
            <span>{STATUS_LABELS[app.status]}</span>
            <span aria-hidden="true" className="text-white/35">
              ·
            </span>
            <span>{app.category}</span>
          </div>

          <h1 className="mt-2.5 text-balance font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            {app.name}
          </h1>

          <p className="mt-3.5 max-w-xl text-base leading-relaxed text-[#cfd6e3]">
            {app.description}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            {canLaunch ? (
              <a
                href={app.url.trim()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => onRecordLaunch(app.id)}
                className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg bg-[#ff9900] px-5 py-2.5 text-sm font-semibold text-[#0b0d12] transition-colors duration-150 hover:bg-[#ffb038]"
              >
                <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                <span>App starten</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : (
              <button
                type="button"
                onClick={() => onOpenDetails(app)}
                className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg bg-[#ff9900] px-5 py-2.5 text-sm font-semibold text-[#0b0d12] transition-colors duration-150 hover:bg-[#ffb038] cursor-pointer"
              >
                <Info className="h-4 w-4" aria-hidden="true" />
                <span>Details &amp; URL festlegen</span>
              </button>
            )}

            {canLaunch && (
              <button
                type="button"
                onClick={() => onOpenDetails(app)}
                className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg bg-white/10 px-5 py-2.5 text-sm font-medium text-white backdrop-blur-sm transition-colors duration-150 hover:bg-white/16 cursor-pointer"
              >
                <Info className="h-4 w-4" aria-hidden="true" />
                <span>Details</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => onToggleFavorite(app.id)}
              aria-pressed={app.isFavorite}
              className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg bg-white/8 px-4 py-2.5 text-sm font-medium text-[#e6ebf5] transition-colors duration-150 hover:bg-white/14 cursor-pointer"
            >
              <Star
                className={`h-4 w-4 ${
                  app.isFavorite ? 'fill-[#ff9900] text-[#ff9900]' : ''
                }`}
                aria-hidden="true"
              />
              <span>
                {app.isFavorite ? 'Favorit' : 'Merken'}
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
