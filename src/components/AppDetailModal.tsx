import { useEffect, useState } from 'react';
import {
  ExternalLink,
  Pencil,
  Play,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import { HubApp, STATUS_LABELS, isSafeHttpUrl } from '../types/hub';

interface AppDetailModalProps {
  app: HubApp | null;
  onClose: () => void;
  onToggleFavorite: (appId: string) => void;
  onEdit: (app: HubApp) => void;
  onDelete: (appId: string) => void;
  onRecordLaunch: (appId: string) => void;
}

export function AppDetailModal({
  app,
  onClose,
  onToggleFavorite,
  onEdit,
  onDelete,
  onRecordLaunch,
}: AppDetailModalProps) {
  const [confirmingDelete, setConfirmingDelete] = useState(false);

  useEffect(() => {
    setConfirmingDelete(false);
  }, [app?.id]);

  if (!app) return null;

  const canLaunch = isSafeHttpUrl(app.url);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl overflow-hidden rounded-2xl bg-[#141821] ring-1 ring-white/10 shadow-[0_24px_80px_rgba(0,0,0,0.75)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className={`relative aspect-[21/9] w-full bg-gradient-to-br ${app.fallbackGradient}`}
        >
          {app.image && (
            <img
              src={app.image}
              alt={app.name}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          )}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#141821] via-[#141821]/45 to-transparent"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Dialog schließen"
            className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#0b0d12]/70 text-white transition-colors hover:bg-[#0b0d12] cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="px-6 pb-6 pt-2 sm:px-8 sm:pb-8">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-[#a8b2c7]">
            <span className="font-medium text-[#ffb84d] tabular-nums">
              {app.phase}
            </span>
            <span aria-hidden="true" className="text-white/25">
              ·
            </span>
            <span>{STATUS_LABELS[app.status]}</span>
            <span aria-hidden="true" className="text-white/25">
              ·
            </span>
            <span>{app.category}</span>
          </div>

          <h2
            id="detail-modal-title"
            className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl"
          >
            {app.name}
          </h2>

          <p className="mt-3 text-base leading-relaxed text-[#cfd6e3]">
            {app.description}
          </p>

          <div className="mt-6 border-t border-white/[0.08] pt-5">
            <dl className="grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-[#8e99b0]">Ziel-URL</dt>
                <dd className="mt-1 truncate text-[#e6ebf5]">
                  {canLaunch ? app.url : 'Noch keine URL hinterlegt'}
                </dd>
              </div>
              <div>
                <dt className="text-[#8e99b0]">Kurzbeschreibung</dt>
                <dd className="mt-1 text-[#e6ebf5]">{app.subtitle || '—'}</dd>
              </div>
            </dl>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              {canLaunch ? (
                <a
                  href={app.url.trim()}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => onRecordLaunch(app.id)}
                  className="inline-flex min-h-[42px] items-center gap-2 whitespace-nowrap rounded-lg bg-[#ff9900] px-5 py-2 text-sm font-semibold text-[#0b0d12] transition-colors hover:bg-[#ffb038]"
                >
                  <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                  <span>App öffnen</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => onEdit(app)}
                  className="inline-flex min-h-[42px] items-center gap-2 whitespace-nowrap rounded-lg bg-[#ff9900] px-5 py-2 text-sm font-semibold text-[#0b0d12] transition-colors hover:bg-[#ffb038] cursor-pointer"
                >
                  <Pencil className="h-4 w-4" aria-hidden="true" />
                  <span>URL hinterlegen</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => onToggleFavorite(app.id)}
                className="inline-flex min-h-[42px] items-center gap-2 whitespace-nowrap rounded-lg bg-white/10 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-white/16 cursor-pointer"
              >
                <Star
                  className={`h-4 w-4 ${
                    app.isFavorite ? 'fill-[#ff9900] text-[#ff9900]' : ''
                  }`}
                  aria-hidden="true"
                />
                <span>{app.isFavorite ? 'Gemerkt' : 'Merken'}</span>
              </button>
            </div>

            <div className="flex items-center gap-2">
              {canLaunch && (
                <button
                  type="button"
                  onClick={() => onEdit(app)}
                  className="inline-flex min-h-[42px] items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium text-[#cfd6e3] transition-colors hover:bg-white/8 hover:text-white cursor-pointer"
                >
                  <Pencil className="h-4 w-4" aria-hidden="true" />
                  <span>Bearbeiten</span>
                </button>
              )}

              {!app.isBuiltIn && !confirmingDelete && (
                <button
                  type="button"
                  onClick={() => setConfirmingDelete(true)}
                  className="inline-flex min-h-[42px] items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium text-[#f29b9b] transition-colors hover:bg-red-500/15 cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                  <span>Entfernen</span>
                </button>
              )}

              {!app.isBuiltIn && confirmingDelete && (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setConfirmingDelete(false)}
                    className="whitespace-nowrap rounded-lg px-3 py-2 text-sm text-[#cfd6e3] hover:bg-white/8 cursor-pointer"
                  >
                    Abbrechen
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onDelete(app.id);
                      onClose();
                    }}
                    className="whitespace-nowrap rounded-lg bg-red-600 px-3.5 py-2 text-sm font-semibold text-white hover:bg-red-500 cursor-pointer"
                  >
                    Löschen
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
