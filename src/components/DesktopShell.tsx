import React, { useEffect, useState } from 'react';
import { Clapperboard, FolderOpen, Gamepad2, Mail, Music2, User } from 'lucide-react';
import { CREATOR_PROFILE } from '../data/anubisData';
import { PortfolioSection, WindowMode } from '../types/portfolio';

interface DesktopShellProps {
  windowMode: WindowMode;
  activeSection: PortfolioSection;
  filmGrainOverlay: boolean;
  onOpenSection: (section: PortfolioSection) => void;
  onDockPortfolioClick: () => void;
  onOpenContact: () => void;
  children: React.ReactNode;
}

export const DesktopShell: React.FC<DesktopShellProps> = ({
  windowMode,
  activeSection,
  filmGrainOverlay,
  onOpenSection,
  onDockPortfolioClick,
  onOpenContact,
  children,
}) => {
  const [nowText, setNowText] = useState<string>(() =>
    new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  );

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNowText(
        new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      );
    }, 30000);
    return () => window.clearInterval(timer);
  }, []);

  const isWindowVisible = windowMode === 'open' || windowMode === 'maximized';

  return (
    <div
      className="relative w-screen h-screen overflow-hidden select-none bg-[#1C1B1B]"
      data-testid="desktop-shell"
    >
      {/* Blank Desktop Anime Wallpaper */}
      <img
        src={CREATOR_PROFILE.wallpaperUrl}
        alt="Desktop wallpaper showing an anime character resting peacefully on a sunlit green hill"
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
      />

      {/* Subtle warm atmospheric contrast scrim */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, rgba(28,27,27,0.18) 0%, rgba(28,27,27,0.03) 35%, rgba(28,27,27,0.22) 100%)',
        }}
      />

      {/* Optional subtle cinema grain */}
      {filmGrainOverlay && (
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.06] mix-blend-overlay"
          style={{
            backgroundImage:
              'radial-gradient(#1c1b1b 0.75px, transparent 0.75px), radial-gradient(#fbf5eb 0.75px, transparent 0.75px)',
            backgroundSize: '6px 6px',
            backgroundPosition: '0 0, 3px 3px',
          }}
        />
      )}

      {/* macOS Top Menu Bar */}
      <header className="relative z-20 h-8 px-4 flex items-center justify-between bg-[#FBF5EB]/85 backdrop-blur-md border-b border-[#1C1B1B]/20 text-[#1C1B1B] text-xs font-medium">
        <div className="flex items-center gap-4 min-w-0">
          <button
            type="button"
            onClick={onDockPortfolioClick}
            className="flex items-center gap-1.5 font-display font-bold tracking-tight text-sm hover:opacity-75 transition-opacity cursor-pointer whitespace-nowrap shrink-0"
            aria-label="Anubis OS menu"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="shrink-0"
            >
              <path
                d="M7 2L10 9H14L17 2L19 13L15 21H9L5 13L7 2Z"
                fill="#1C1B1B"
              />
              <circle cx="12" cy="13" r="2.2" fill="#FF9808" />
            </svg>
            <span>Anubis OS</span>
          </button>

          <nav
            aria-label="Desktop Menu"
            className="hidden sm:flex items-center gap-4 text-[#494848]"
          >
            <button
              type="button"
              onClick={() => onOpenSection('overview')}
              className="hover:text-[#1C1B1B] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Portfolio
            </button>
            <button
              type="button"
              onClick={() => onOpenSection('film')}
              className="hover:text-[#1C1B1B] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Film
            </button>
            <button
              type="button"
              onClick={() => onOpenSection('gaming')}
              className="hover:text-[#1C1B1B] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Gaming
            </button>
            <button
              type="button"
              onClick={() => onOpenSection('music')}
              className="hover:text-[#1C1B1B] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Music
            </button>
          </nav>
        </div>

        <div className="flex items-center gap-3 font-mono-tech text-[11px] text-[#1C1B1B] shrink-0">
          <span className="hidden md:inline text-[#494848]">
            {isWindowVisible ? 'Portfolio.app' : 'Desktop'}
          </span>
          <span aria-hidden="true" className="hidden md:inline text-[#494848]">
            ·
          </span>
          <span>{nowText}</span>
        </div>
      </header>

      {/* Top-Right Desktop Info Panel ("Afwani" + quick details) */}
      <aside
        aria-label="Afwani Desktop Info"
        className={`absolute top-12 right-4 sm:right-6 z-10 w-[290px] sm:w-[308px] bg-[#FBF5EB]/94 backdrop-blur-md border-2 border-[#1C1B1B] rounded-xl p-3.5 brutal-shadow transition-opacity duration-200 ${
          isWindowVisible ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
      >
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-lg bg-[#FF9808] border-2 border-[#1C1B1B] overflow-hidden shrink-0 flex items-end justify-center">
            <img
              src={CREATOR_PROFILE.portraitCutoutUrl}
              alt="Afwani portrait"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top"
            />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-baseline gap-1.5">
              <h1 className="font-display font-bold text-base text-[#1C1B1B] leading-tight">
                {CREATOR_PROFILE.fullName}
              </h1>
              <span className="text-xs font-mono-tech text-[#494848] shrink-0">
                aka {CREATOR_PROFILE.nickname}
              </span>
            </div>
            <p className="text-xs text-[#494848] mt-0.5 whitespace-nowrap">
              {CREATOR_PROFILE.disciplinesLine}
            </p>
          </div>
        </div>
        <div className="mt-2.5 pt-2.5 border-t border-[#1C1B1B]/15 flex items-center justify-between gap-2 text-[11px] text-[#494848]">
          <span className="truncate">{CREATOR_PROFILE.tagline}</span>
          <button
            type="button"
            onClick={() => onOpenSection('overview')}
            className="px-2.5 py-1 rounded-md bg-[#1C1B1B] text-[#FBF5EB] font-medium hover:bg-[#494848] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            Open
          </button>
        </div>
      </aside>

      {/* Desktop App Icons (positioned cleanly in lower-left meadow so anime girl stays unobstructed) */}
      <nav
        aria-label="Desktop Applications"
        className="absolute bottom-24 left-4 sm:left-7 z-10 flex flex-col gap-3"
      >
        <button
          type="button"
          onClick={() => onOpenSection('overview')}
          onDoubleClick={() => onOpenSection('overview')}
          aria-label="Open Portfolio"
          className="group flex flex-col items-center gap-1.5 w-20 p-2 rounded-xl hover:bg-[#FBF5EB]/25 focus-visible:outline-2 focus-visible:outline-[#FF9808] transition-colors cursor-pointer"
        >
          <span className="w-14 h-14 rounded-2xl bg-[#FF9808] border-2 border-[#1C1B1B] brutal-shadow-sm flex items-center justify-center group-hover:-translate-y-0.5 transition-transform">
            <FolderOpen className="w-7 h-7 text-[#1C1B1B]" strokeWidth={2.2} />
          </span>
          <span className="px-2 py-0.5 rounded bg-[#1C1B1B]/85 text-[#FBF5EB] text-xs font-medium tracking-tight shadow-sm whitespace-nowrap">
            Portfolio
          </span>
        </button>

        <button
          type="button"
          onClick={() => onOpenSection('film')}
          aria-label="Open Film Showreel"
          className="group flex flex-col items-center gap-1.5 w-20 p-2 rounded-xl hover:bg-[#FBF5EB]/25 focus-visible:outline-2 focus-visible:outline-[#FF9808] transition-colors cursor-pointer"
        >
          <span className="w-14 h-14 rounded-2xl bg-[#FBF5EB] border-2 border-[#1C1B1B] brutal-shadow-sm flex items-center justify-center group-hover:-translate-y-0.5 transition-transform">
            <Clapperboard className="w-7 h-7 text-[#1C1B1B]" strokeWidth={2.1} />
          </span>
          <span className="px-2 py-0.5 rounded bg-[#1C1B1B]/85 text-[#FBF5EB] text-xs font-medium tracking-tight shadow-sm whitespace-nowrap">
            Showreel
          </span>
        </button>

        <button
          type="button"
          onClick={() => onOpenSection('music')}
          aria-label="Open Musika Studio"
          className="group flex flex-col items-center gap-1.5 w-20 p-2 rounded-xl hover:bg-[#FBF5EB]/25 focus-visible:outline-2 focus-visible:outline-[#FF9808] transition-colors cursor-pointer"
        >
          <span className="w-14 h-14 rounded-2xl bg-[#ECCEA8] border-2 border-[#1C1B1B] brutal-shadow-sm flex items-center justify-center group-hover:-translate-y-0.5 transition-transform">
            <Music2 className="w-7 h-7 text-[#1C1B1B]" strokeWidth={2.1} />
          </span>
          <span className="px-2 py-0.5 rounded bg-[#1C1B1B]/85 text-[#FBF5EB] text-xs font-medium tracking-tight shadow-sm whitespace-nowrap">
            Musika
          </span>
        </button>
      </nav>

      {/* Active Window Layer */}
      {children}

      {/* macOS Dock */}
      <footer className="absolute bottom-3 left-1/2 -translate-x-1/2 z-30">
        <div
          aria-label="Desktop Dock"
          className="flex items-center gap-2 sm:gap-2.5 px-3 py-2 rounded-2xl bg-[#FBF5EB]/88 backdrop-blur-md border-2 border-[#1C1B1B] brutal-shadow"
        >
          <DockItem
            label="Portfolio"
            active={windowMode !== 'closed' && activeSection === 'overview'}
            running={windowMode !== 'closed'}
            bgClass="bg-[#FF9808]"
            onClick={onDockPortfolioClick}
            icon={<FolderOpen className="w-5 h-5 text-[#1C1B1B]" />}
          />
          <DockItem
            label="Film & Production"
            active={isWindowVisible && activeSection === 'film'}
            running={false}
            bgClass="bg-[#FBF5EB]"
            onClick={() => onOpenSection('film')}
            icon={<Clapperboard className="w-5 h-5 text-[#1C1B1B]" />}
          />
          <DockItem
            label="Gaming"
            active={isWindowVisible && activeSection === 'gaming'}
            running={false}
            bgClass="bg-[#ECCEA8]"
            onClick={() => onOpenSection('gaming')}
            icon={<Gamepad2 className="w-5 h-5 text-[#1C1B1B]" />}
          />
          <DockItem
            label="Music"
            active={isWindowVisible && activeSection === 'music'}
            running={false}
            bgClass="bg-[#C5A7A7]"
            onClick={() => onOpenSection('music')}
            icon={<Music2 className="w-5 h-5 text-[#1C1B1B]" />}
          />
          <DockItem
            label="About Afwani"
            active={isWindowVisible && activeSection === 'about'}
            running={false}
            bgClass="bg-[#FBF5EB]"
            onClick={() => onOpenSection('about')}
            icon={<User className="w-5 h-5 text-[#1C1B1B]" />}
          />
          <div className="w-px h-7 bg-[#1C1B1B]/20 mx-0.5" aria-hidden="true" />
          <DockItem
            label="Contact"
            active={false}
            running={false}
            bgClass="bg-[#1C1B1B] text-[#FBF5EB]"
            onClick={onOpenContact}
            icon={<Mail className="w-5 h-5 text-[#FBF5EB]" />}
          />
        </div>
      </footer>
    </div>
  );
};

interface DockItemProps {
  label: string;
  active: boolean;
  running: boolean;
  bgClass: string;
  onClick: () => void;
  icon: React.ReactNode;
}

const DockItem: React.FC<DockItemProps> = ({
  label,
  active,
  running,
  bgClass,
  onClick,
  icon,
}) => (
  <button
    type="button"
    onClick={onClick}
    aria-label={label}
    title={label}
    className="group relative flex flex-col items-center focus-visible:outline-2 focus-visible:outline-[#FF9808] rounded-xl cursor-pointer"
  >
    <span
      className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl border-2 border-[#1C1B1B] flex items-center justify-center transition-transform duration-150 group-hover:-translate-y-1 ${bgClass} ${
        active ? 'ring-2 ring-[#FF9808] ring-offset-1' : ''
      }`}
    >
      {icon}
    </span>
    <span
      aria-hidden="true"
      className={`mt-1 w-1.5 h-1.5 rounded-full transition-opacity ${
        running || active ? 'bg-[#1C1B1B] opacity-100' : 'opacity-0'
      }`}
    />
  </button>
);
