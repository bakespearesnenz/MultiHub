export type AppStatus = 'active' | 'in_preparation' | 'planned';

export type NavSection = 'start' | 'apps' | 'favorites' | 'roadmap';

export interface HubApp {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  phase: string;
  status: AppStatus;
  category: string;
  url: string;
  image?: string;
  fallbackGradient: string;
  isFavorite: boolean;
  isBuiltIn: boolean;
  lastLaunchedAt?: number;
}

export interface AppFormValues {
  name: string;
  subtitle: string;
  description: string;
  phase: string;
  status: AppStatus;
  category: string;
  url: string;
  fallbackGradient: string;
}

export const STATUS_LABELS: Record<AppStatus, string> = {
  active: 'Einsatzbereit',
  in_preparation: 'In Vorbereitung',
  planned: 'Geplant',
};

export const FALLBACK_GRADIENTS: { id: string; label: string; value: string }[] = [
  {
    id: 'amber',
    label: 'Bernstein',
    value: 'from-[#2a1d12] via-[#171b24] to-[#0f131a]',
  },
  {
    id: 'slate',
    label: 'Schieferblau',
    value: 'from-[#162235] via-[#131823] to-[#0f131a]',
  },
  {
    id: 'emerald',
    label: 'Tannengrün',
    value: 'from-[#122620] via-[#131823] to-[#0f131a]',
  },
  {
    id: 'bordeaux',
    label: 'Bordeaux',
    value: 'from-[#2b151e] via-[#171822] to-[#0f131a]',
  },
];

export function isSafeHttpUrl(rawUrl: string): boolean {
  const trimmed = rawUrl.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}
