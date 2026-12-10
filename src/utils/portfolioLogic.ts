import {
  CreditItem,
  DisciplineCategory,
  PortfolioProject,
  PortfolioSection,
  WindowMode,
} from '../types/portfolio';

export interface WindowBounds {
  x: number;
  y: number;
  width: number;
  height: number;
}

export function formatDuration(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function filterProjects(
  projects: PortfolioProject[],
  query: string,
  category?: DisciplineCategory | 'all'
): PortfolioProject[] {
  const normalized = query.trim().toLowerCase();
  return projects.filter((project) => {
    if (category && category !== 'all' && project.category !== category) {
      return false;
    }
    if (!normalized) {
      return true;
    }
    const haystack = [
      project.title,
      project.role,
      project.summary,
      project.accentLabel,
      project.year,
      ...project.highlights,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(normalized);
  });
}

export function filterCredits(credits: CreditItem[], query: string): CreditItem[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    return credits;
  }
  return credits.filter((credit) => {
    const haystack = [
      credit.title,
      credit.organization,
      credit.role,
      credit.summary,
      credit.period,
      ...credit.deliverables,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(normalized);
  });
}

export function countByCategory(
  projects: PortfolioProject[]
): Record<DisciplineCategory, number> {
  return projects.reduce<Record<DisciplineCategory, number>>(
    (acc, item) => {
      acc[item.category] += 1;
      return acc;
    },
    { film: 0, gaming: 0, music: 0 }
  );
}

export function nextWindowModeOnAction(
  current: WindowMode,
  action: 'open' | 'close' | 'minimize' | 'toggleMaximize' | 'dockClick'
): WindowMode {
  switch (action) {
    case 'open':
      return current === 'maximized' ? 'maximized' : 'open';
    case 'close':
      return 'closed';
    case 'minimize':
      return 'minimized';
    case 'toggleMaximize':
      return current === 'maximized' ? 'open' : 'maximized';
    case 'dockClick':
      if (current === 'closed' || current === 'minimized') {
        return 'open';
      }
      return 'minimized';
  }
}

export function clampWindowPosition(
  x: number,
  y: number,
  viewportWidth: number,
  viewportHeight: number,
  windowWidth: number
): { x: number; y: number } {
  const minVisibleX = 120;
  const minX = -Math.max(0, windowWidth - minVisibleX);
  const maxX = Math.max(0, viewportWidth - minVisibleX);
  const minY = 34; // Keep clear of macOS top menu bar
  const maxY = Math.max(minY, viewportHeight - 110);

  return {
    x: Math.min(maxX, Math.max(minX, Math.round(x))),
    y: Math.min(maxY, Math.max(minY, Math.round(y))),
  };
}

export function getInitialWindowModeFromUrl(search: string): WindowMode {
  const params = new URLSearchParams(search);
  return params.get('autostart') === '1' ? 'open' : 'closed';
}

export function getSectionTitle(section: PortfolioSection): string {
  switch (section) {
    case 'overview':
      return 'Creator info';
    case 'film':
      return 'Film & Production';
    case 'gaming':
      return 'Gaming & Worlds';
    case 'music':
      return 'Music & Sound';
    case 'about':
      return 'About Afwani';
    case 'preferences':
      return 'Studio Preferences';
  }
}
