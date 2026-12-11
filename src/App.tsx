import { useEffect, useState } from 'react';
import { BootIntro } from './components/BootIntro';
import { DesktopShell } from './components/DesktopShell';
import { DisciplineViews } from './components/DisciplineViews';
import { MacWindowFrame } from './components/MacWindowFrame';
import { OverviewView } from './components/OverviewView';
import { ContactModal, ProjectLightbox } from './components/PortfolioModals';
import { PortfolioSidebar } from './components/PortfolioSidebar';
import { WindowTopBar } from './components/WindowTopBar';
import {
  CreditItem,
  DesktopPreferences,
  MusicTrack,
  PortfolioProject,
  PortfolioSection,
  WindowMode,
} from './types/portfolio';
import { audioEngine } from './utils/audioEngine';
import {
  getInitialWindowModeFromUrl,
  getSectionTitle,
  nextWindowModeOnAction,
} from './utils/portfolioLogic';

const PREFS_KEY = 'anubis_portfolio_prefs_v1';

const DEFAULT_PREFS: DesktopPreferences = {
  auraIntensity: 'radiant',
  filmGrainOverlay: false,
  soundEnabled: true,
};

export default function App() {
  const [isBooting, setIsBooting] = useState(true);
  const [windowMode, setWindowMode] = useState<WindowMode>(() =>
    typeof window !== 'undefined'
      ? getInitialWindowModeFromUrl(window.location.search)
      : 'closed'
  );
  const [activeSection, setActiveSection] = useState<PortfolioSection>('overview');
  const [history, setHistory] = useState<PortfolioSection[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(
    null
  );
  const [selectedCredit, setSelectedCredit] = useState<CreditItem | null>(null);
  const [showreelOpen, setShowreelOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);

  const [playingTrackId, setPlayingTrackId] = useState<string | null>(null);
  const [playStep, setPlayStep] = useState(0);

  const [preferences, setPreferences] = useState<DesktopPreferences>(() => {
    if (typeof window === 'undefined') return DEFAULT_PREFS;
    try {
      const saved = window.localStorage.getItem(PREFS_KEY);
      return saved ? { ...DEFAULT_PREFS, ...JSON.parse(saved) } : DEFAULT_PREFS;
    } catch {
      return DEFAULT_PREFS;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(PREFS_KEY, JSON.stringify(preferences));
    } catch {
      // Ignore storage quota errors
    }
  }, [preferences]);

  useEffect(() => {
    return () => {
      audioEngine.stop();
    };
  }, []);

  const navigateToSection = (section: PortfolioSection) => {
    setWindowMode((prev) => nextWindowModeOnAction(prev, 'open'));
    if (section !== activeSection) {
      setHistory((prev) => [...prev, activeSection]);
      setActiveSection(section);
    }
  };

  const handleGoBack = () => {
    if (history.length > 0) {
      const previous = history[history.length - 1];
      setHistory((prev) => prev.slice(0, -1));
      setActiveSection(previous);
    } else if (activeSection !== 'overview') {
      setActiveSection('overview');
    } else {
      setWindowMode((prev) => nextWindowModeOnAction(prev, 'minimize'));
    }
  };

  const handleDockPortfolioClick = () => {
    setWindowMode((prev) => nextWindowModeOnAction(prev, 'dockClick'));
  };

  const handleToggleTrack = (track: MusicTrack) => {
    if (playingTrackId === track.id) {
      audioEngine.stop();
      setPlayingTrackId(null);
      return;
    }
    setPlayingTrackId(track.id);
    audioEngine.startTrack(track, (step) => setPlayStep(step));
  };

  const handleUpdatePreferences = (next: Partial<DesktopPreferences>) => {
    setPreferences((prev) => ({ ...prev, ...next }));
  };

  return (
    <>
      {isBooting && <BootIntro onComplete={() => setIsBooting(false)} />}
      <DesktopShell
        windowMode={windowMode}
        activeSection={activeSection}
        filmGrainOverlay={preferences.filmGrainOverlay}
        onOpenSection={navigateToSection}
        onDockPortfolioClick={handleDockPortfolioClick}
        onOpenContact={() => setContactOpen(true)}
      >
      <MacWindowFrame
        windowMode={windowMode}
        title={`Afwani (Anubis) — ${getSectionTitle(activeSection)}`}
        onClose={() => {
          setWindowMode((prev) => nextWindowModeOnAction(prev, 'close'));
          audioEngine.stop();
          setPlayingTrackId(null);
        }}
        onMinimize={() =>
          setWindowMode((prev) => nextWindowModeOnAction(prev, 'minimize'))
        }
        onToggleMaximize={() =>
          setWindowMode((prev) => nextWindowModeOnAction(prev, 'toggleMaximize'))
        }
        sidebar={
          <PortfolioSidebar
            activeSection={activeSection}
            onSelectSection={navigateToSection}
            onCloseWindow={() =>
              setWindowMode((prev) => nextWindowModeOnAction(prev, 'close'))
            }
          />
        }
      >
        <WindowTopBar
          canGoBack={history.length > 0 || activeSection !== 'overview'}
          onGoBack={handleGoBack}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onSelectProject={(project) => setSelectedProject(project)}
          onSelectCredit={(credit) => setSelectedCredit(credit)}
          onOpenSection={navigateToSection}
        />

        {activeSection === 'overview' ? (
          <OverviewView
            preferences={preferences}
            onOpenSection={navigateToSection}
            onOpenShowreel={() => setShowreelOpen(true)}
            onOpenContact={() => setContactOpen(true)}
            onSelectCredit={(credit) => setSelectedCredit(credit)}
          />
        ) : (
          <DisciplineViews
            section={activeSection}
            searchQuery={searchQuery}
            playingTrackId={playingTrackId}
            playStep={playStep}
            preferences={preferences}
            onToggleTrack={handleToggleTrack}
            onSelectProject={(project) => setSelectedProject(project)}
            onOpenContact={() => setContactOpen(true)}
            onUpdatePreferences={handleUpdatePreferences}
          />
        )}
      </MacWindowFrame>

      <ProjectLightbox
        project={selectedProject}
        credit={selectedCredit}
        showreelOpen={showreelOpen}
        onClose={() => {
          setSelectedProject(null);
          setSelectedCredit(null);
          setShowreelOpen(false);
        }}
        onBookNow={() => setContactOpen(true)}
      />

      <ContactModal
        open={contactOpen}
        onClose={() => setContactOpen(false)}
      />
    </DesktopShell>
    </>
  );
}
