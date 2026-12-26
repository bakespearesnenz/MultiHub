import { FormEvent, useEffect, useState } from 'react';
import { X } from 'lucide-react';
import {
  AppFormValues,
  AppStatus,
  FALLBACK_GRADIENTS,
  HubApp,
  isSafeHttpUrl,
} from '../types/hub';

interface AppFormModalProps {
  isOpen: boolean;
  editingApp: HubApp | null;
  onClose: () => void;
  onSave: (values: AppFormValues, existingId?: string) => void;
}

const EMPTY_FORM: AppFormValues = {
  name: '',
  subtitle: '',
  description: '',
  phase: 'Eigene App',
  status: 'active',
  category: 'Web-App',
  url: '',
  fallbackGradient: FALLBACK_GRADIENTS[0].value,
};

export function AppFormModal({
  isOpen,
  editingApp,
  onClose,
  onSave,
}: AppFormModalProps) {
  const [values, setValues] = useState<AppFormValues>(EMPTY_FORM);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setError(null);
    if (editingApp) {
      setValues({
        name: editingApp.name,
        subtitle: editingApp.subtitle,
        description: editingApp.description,
        phase: editingApp.phase,
        status: editingApp.status,
        category: editingApp.category,
        url: editingApp.url,
        fallbackGradient: editingApp.fallbackGradient,
      });
    } else {
      setValues(EMPTY_FORM);
    }
  }, [isOpen, editingApp]);

  if (!isOpen) return null;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedName = values.name.trim();
    const trimmedUrl = values.url.trim();

    if (!trimmedName) {
      setError('Bitte gib einen Namen für die App ein.');
      return;
    }

    if (trimmedUrl && !isSafeHttpUrl(trimmedUrl)) {
      setError('Bitte gib eine gültige URL beginnend mit https:// oder http:// ein.');
      return;
    }

    onSave(
      {
        ...values,
        name: trimmedName,
        subtitle: values.subtitle.trim() || 'Persönliche Web-App',
        description:
          values.description.trim() ||
          'Direkt über MultiHub erreichbare Web-Anwendung.',
        phase: values.phase.trim() || 'Eigene App',
        category: values.category.trim() || 'Web-App',
        url: trimmedUrl,
      },
      editingApp?.id
    );
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="app-form-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl bg-[#141821] p-6 ring-1 ring-white/10 shadow-[0_24px_80px_rgba(0,0,0,0.75)] sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4">
          <h2
            id="app-form-title"
            className="font-display text-xl font-bold text-white"
          >
            {editingApp ? 'App bearbeiten' : 'App hinzufügen'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Dialog schließen"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#a3adc2] transition-colors hover:bg-white/8 hover:text-white cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label
              htmlFor="hub-app-name"
              className="block text-sm font-medium text-[#cfd6e3]"
            >
              App-Name
            </label>
            <input
              id="hub-app-name"
              type="text"
              value={values.name}
              onChange={(e) =>
                setValues((prev) => ({ ...prev, name: e.target.value }))
              }
              placeholder="z. B. Medienserver"
              className="mt-1.5 w-full rounded-lg bg-[#0b0d12] px-3.5 py-2.5 text-sm text-white ring-1 ring-white/12 placeholder:text-[#667085] focus:ring-2 focus:ring-[#ff9900] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="hub-app-url"
              className="block text-sm font-medium text-[#cfd6e3]"
            >
              Ziel-URL (optional)
            </label>
            <input
              id="hub-app-url"
              type="url"
              value={values.url}
              onChange={(e) =>
                setValues((prev) => ({ ...prev, url: e.target.value }))
              }
              placeholder="https://meine-app.example.com"
              className="mt-1.5 w-full rounded-lg bg-[#0b0d12] px-3.5 py-2.5 text-sm text-white ring-1 ring-white/12 placeholder:text-[#667085] focus:ring-2 focus:ring-[#ff9900] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="hub-app-category"
                className="block text-sm font-medium text-[#cfd6e3]"
              >
                Kategorie
              </label>
              <input
                id="hub-app-category"
                type="text"
                value={values.category}
                onChange={(e) =>
                  setValues((prev) => ({ ...prev, category: e.target.value }))
                }
                placeholder="z. B. Gaming"
                className="mt-1.5 w-full rounded-lg bg-[#0b0d12] px-3.5 py-2.5 text-sm text-white ring-1 ring-white/12 placeholder:text-[#667085] focus:ring-2 focus:ring-[#ff9900] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="hub-app-status"
                className="block text-sm font-medium text-[#cfd6e3]"
              >
                Status
              </label>
              <select
                id="hub-app-status"
                value={values.status}
                onChange={(e) =>
                  setValues((prev) => ({
                    ...prev,
                    status: e.target.value as AppStatus,
                  }))
                }
                className="mt-1.5 w-full rounded-lg bg-[#0b0d12] px-3.5 py-2.5 text-sm text-white ring-1 ring-white/12 focus:ring-2 focus:ring-[#ff9900] focus:outline-none"
              >
                <option value="active">Einsatzbereit</option>
                <option value="in_preparation">In Vorbereitung</option>
                <option value="planned">Geplant</option>
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="hub-app-description"
              className="block text-sm font-medium text-[#cfd6e3]"
            >
              Beschreibung
            </label>
            <textarea
              id="hub-app-description"
              rows={3}
              value={values.description}
              onChange={(e) =>
                setValues((prev) => ({ ...prev, description: e.target.value }))
              }
              placeholder="Kurze Notiz, wofür diese App genutzt wird."
              className="mt-1.5 w-full resize-none rounded-lg bg-[#0b0d12] px-3.5 py-2.5 text-sm text-white ring-1 ring-white/12 placeholder:text-[#667085] focus:ring-2 focus:ring-[#ff9900] focus:outline-none"
            />
          </div>

          {!editingApp?.image && (
            <div>
              <span className="block text-sm font-medium text-[#cfd6e3]">
                Kachel-Farbton
              </span>
              <div className="mt-2 flex flex-wrap gap-2">
                {FALLBACK_GRADIENTS.map((preset) => {
                  const selected = values.fallbackGradient === preset.value;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() =>
                        setValues((prev) => ({
                          ...prev,
                          fallbackGradient: preset.value,
                        }))
                      }
                      className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                        selected
                          ? 'bg-[#ff9900] text-[#0b0d12]'
                          : 'bg-white/8 text-[#cfd6e3] hover:bg-white/14'
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {error && (
            <p role="alert" className="text-sm text-[#f7a8a8]">
              {error}
            </p>
          )}

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="whitespace-nowrap rounded-lg px-4 py-2 text-sm font-medium text-[#cfd6e3] transition-colors hover:bg-white/8 cursor-pointer"
            >
              Abbrechen
            </button>
            <button
              type="submit"
              className="whitespace-nowrap rounded-lg bg-[#ff9900] px-5 py-2 text-sm font-semibold text-[#0b0d12] transition-colors hover:bg-[#ffb038] cursor-pointer"
            >
              {editingApp ? 'Speichern' : 'Hinzufügen'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
