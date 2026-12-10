export type PortfolioSection =
  | 'overview'
  | 'film'
  | 'gaming'
  | 'music'
  | 'about'
  | 'preferences';

export type WindowMode = 'closed' | 'open' | 'minimized' | 'maximized';

export type DisciplineCategory = 'film' | 'gaming' | 'music';

export interface StatTile {
  id: string;
  value: string;
  label: string;
}

export interface CreditItem {
  id: string;
  title: string;
  organization: string;
  period: string;
  role: string;
  category: DisciplineCategory;
  summary: string;
  deliverables: string[];
  year: string;
  image?: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  category: DisciplineCategory;
  role: string;
  year: string;
  durationOrFormat: string;
  summary: string;
  highlights: string[];
  image: string;
  accentLabel: string;
}

export interface MusicTrack {
  id: string;
  title: string;
  subtitle: string;
  bpm: number;
  musicalKey: string;
  durationSec: number;
  mood: string;
  rootHz: number;
  scaleIntervals: number[];
}

export interface CollaboratorNote {
  id: string;
  author: string;
  role: string;
  rating: string;
  quote: string;
  targetSection: PortfolioSection;
}

export interface DesktopPreferences {
  auraIntensity: 'subtle' | 'radiant';
  filmGrainOverlay: boolean;
  soundEnabled: boolean;
}
