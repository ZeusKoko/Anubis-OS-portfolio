import React, { useState } from 'react';
import {
  Clapperboard,
  Film,
  Gamepad2,
  Headphones,
  Pause,
  Play,
  SlidersHorizontal,
  Sparkles,
  Volume2,
} from 'lucide-react';
import {
  CREATOR_PROFILE,
  MUSIC_TRACKS,
  PORTFOLIO_PROJECTS,
} from '../data/anubisData';
import {
  DesktopPreferences,
  MusicTrack,
  PortfolioProject,
  PortfolioSection,
} from '../types/portfolio';
import { filterProjects, formatDuration } from '../utils/portfolioLogic';

interface DisciplineViewsProps {
  section: Exclude<PortfolioSection, 'overview'>;
  searchQuery: string;
  playingTrackId: string | null;
  playStep: number;
  preferences: DesktopPreferences;
  onToggleTrack: (track: MusicTrack) => void;
  onSelectProject: (project: PortfolioProject) => void;
  onOpenContact: () => void;
  onUpdatePreferences: (next: Partial<DesktopPreferences>) => void;
}

export const DisciplineViews: React.FC<DisciplineViewsProps> = ({
  section,
  searchQuery,
  playingTrackId,
  playStep,
  preferences,
  onToggleTrack,
  onSelectProject,
  onOpenContact,
  onUpdatePreferences,
}) => {
  const [selectedRigTab, setSelectedRigTab] = useState<'cinema' | 'gaming' | 'audio'>(
    'cinema'
  );

  if (section === 'film' || section === 'gaming') {
    const projects = filterProjects(PORTFOLIO_PROJECTS, searchQuery, section);
    const isFilm = section === 'film';
    const featured = projects[0] ?? PORTFOLIO_PROJECTS.find((p) => p.category === section)!;

    return (
      <div className="px-5 sm:px-7 pb-7 pt-2 space-y-6">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div>
            <h2 className="font-mono-tech font-bold text-2xl sm:text-[28px] text-[#1C1B1B]">
              {isFilm ? 'Film & Production' : 'Gaming & Worlds'}
            </h2>
            <p className="text-sm text-[#494848] mt-0.5">
              {isFilm
                ? 'Director, Assistant Director, and Editor reels crafted by Afwani.'
                : 'Worldbuilding, competitive culture, and interactive visual direction.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenContact}
            className="px-4 py-2 rounded bg-[#FF9808] border-2 border-[#1C1B1B] brutal-shadow-sm brutal-shadow-hover text-xs sm:text-sm font-bold text-[#1C1B1B] cursor-pointer whitespace-nowrap"
          >
            {isFilm ? 'Book on Set' : 'Collab on World'}
          </button>
        </div>

        {/* Featured Editorial Banner Card */}
        <div className="bg-[#ECCEA8] border-2 border-[#1C1B1B] rounded-lg p-4 sm:p-5 brutal-shadow grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
          <div className="md:col-span-5 rounded border-2 border-[#1C1B1B] overflow-hidden bg-[#1C1B1B] min-h-[210px]">
            <img
              src={featured.image}
              alt={featured.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="md:col-span-7 flex flex-col justify-between gap-3">
            <div>
              <div className="text-xs font-mono-tech font-semibold text-[#494848]">
                {featured.accentLabel} · {featured.year} · {featured.durationOrFormat}
              </div>
              <h3 className="font-display font-extrabold text-xl sm:text-2xl text-[#1C1B1B] mt-1">
                {featured.title}
              </h3>
              <p className="text-sm text-[#1C1B1B]/85 mt-2 leading-relaxed">
                {featured.summary}
              </p>
            </div>
            <ul className="space-y-1.5 text-xs sm:text-sm text-[#1C1B1B] font-medium">
              {featured.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span aria-hidden="true" className="font-mono-tech font-bold">
                    —
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="pt-1">
              <button
                type="button"
                onClick={() => onSelectProject(featured)}
                className="px-4 py-2 rounded bg-[#1C1B1B] text-[#FBF5EB] border-2 border-[#1C1B1B] text-xs font-semibold hover:bg-[#333131] transition-colors cursor-pointer"
              >
                Inspect Case Study
              </button>
            </div>
          </div>
        </div>

        {/* Project Grid */}
        {projects.length === 0 ? (
          <div className="bg-[#FFFBF4] border-2 border-[#1C1B1B] rounded-lg p-6 text-center text-sm text-[#494848]">
            No projects matched your search. Clear the search bar to see all {section} works.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {projects.map((project) => (
              <button
                key={project.id}
                type="button"
                onClick={() => onSelectProject(project)}
                className="text-left bg-[#FFFBF4] border-2 border-[#1C1B1B] rounded-lg overflow-hidden brutal-shadow brutal-shadow-hover flex flex-col cursor-pointer"
              >
                <div className="h-44 w-full border-b-2 border-[#1C1B1B] bg-[#1C1B1B] overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between gap-2">
                  <div>
                    <div className="text-[11px] font-mono-tech font-semibold text-[#494848]">
                      {project.role} · {project.year}
                    </div>
                    <h4 className="font-display font-bold text-lg text-[#1C1B1B] mt-0.5">
                      {project.title}
                    </h4>
                    <p className="text-xs text-[#494848] mt-1.5 leading-relaxed">
                      {project.summary}
                    </p>
                  </div>
                  <div className="text-xs font-bold text-[#1C1B1B] pt-1 flex items-center gap-1.5">
                    {isFilm ? (
                      <Clapperboard className="w-3.5 h-3.5" />
                    ) : (
                      <Gamepad2 className="w-3.5 h-3.5" />
                    )}
                    <span>Open breakdown</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    );
  }

  if (section === 'music') {
    const musicProjects = filterProjects(PORTFOLIO_PROJECTS, searchQuery, 'music');
    return (
      <div className="px-5 sm:px-7 pb-7 pt-2 space-y-6">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div>
            <h2 className="font-mono-tech font-bold text-2xl sm:text-[28px] text-[#1C1B1B]">
              Music &amp; Sound
            </h2>
            <p className="text-sm text-[#494848] mt-0.5">
              Musika studio sessions, cinematic scores, and interactive beat sketches.
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs font-mono-tech text-[#1C1B1B] bg-[#ECCEA8] border-2 border-[#1C1B1B] rounded px-3 py-1.5">
            <Headphones className="w-3.5 h-3.5" />
            <span>Live Synth Deck Ready</span>
          </div>
        </div>

        {/* Studio Hero + Interactive Track Deck */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div className="lg:col-span-5 bg-[#FF9808] border-2 border-[#1C1B1B] rounded-lg p-4 brutal-shadow flex flex-col justify-between gap-4">
            <div className="h-44 rounded border-2 border-[#1C1B1B] overflow-hidden bg-[#1C1B1B]">
              <img
                src="/src/assets/images/work_music_studio_1796945351571.jpg"
                alt="Anubis analog music production studio desk"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <div className="text-xs font-mono-tech font-semibold text-[#1C1B1B]/80">
                Anubis Sound Lab · Analog &amp; Sync
              </div>
              <h3 className="font-display font-extrabold text-xl text-[#1C1B1B] mt-1">
                Musika Sessions
              </h3>
              <p className="text-xs sm:text-sm text-[#1C1B1B] mt-1.5 leading-relaxed">
                Tap any track on the deck to audition a real-time synthesized sketch built right in the browser.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#FFFBF4] border-2 border-[#1C1B1B] rounded-lg p-4 brutal-shadow flex flex-col justify-between gap-2.5">
            {MUSIC_TRACKS.map((track) => {
              const isPlaying = playingTrackId === track.id;
              return (
                <div
                  key={track.id}
                  className={`p-3 rounded-lg border-2 border-[#1C1B1B] flex items-center justify-between gap-3 transition-colors ${
                    isPlaying ? 'bg-[#ECCEA8]' : 'bg-[#FBF5EB]'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <button
                      type="button"
                      onClick={() => onToggleTrack(track)}
                      aria-label={
                        isPlaying ? `Pause ${track.title}` : `Play ${track.title}`
                      }
                      className="w-10 h-10 rounded-md bg-[#1C1B1B] text-[#FBF5EB] flex items-center justify-center shrink-0 hover:bg-[#333131] transition-colors cursor-pointer"
                    >
                      {isPlaying ? (
                        <Pause className="w-4 h-4 fill-current" />
                      ) : (
                        <Play className="w-4 h-4 fill-current ml-0.5" />
                      )}
                    </button>
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-[#1C1B1B] truncate">
                        {track.title}
                      </div>
                      <div className="text-xs text-[#494848] truncate">
                        {track.subtitle} · {track.mood}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    {/* Equalizer Bars when playing */}
                    {isPlaying && (
                      <div
                        className="hidden sm:flex items-end gap-0.5 h-5"
                        aria-hidden="true"
                      >
                        {[0, 1, 2, 3].map((bar) => {
                          const h = 6 + ((playStep + bar * 3) % 4) * 4;
                          return (
                            <span
                              key={bar}
                              style={{ height: `${h}px` }}
                              className="w-1 bg-[#1C1B1B] rounded-full transition-all duration-100"
                            />
                          );
                        })}
                      </div>
                    )}
                    <div className="text-right font-mono-tech text-xs text-[#1C1B1B]">
                      <div>{track.bpm} BPM</div>
                      <div className="text-[11px] text-[#494848]">
                        {track.musicalKey} · {formatDuration(track.durationSec)}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Music Case Studies */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {musicProjects.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => onSelectProject(project)}
              className="text-left bg-[#FFFBF4] border-2 border-[#1C1B1B] rounded-lg p-4 brutal-shadow brutal-shadow-hover flex flex-col justify-between gap-2 cursor-pointer"
            >
              <div>
                <div className="text-xs font-mono-tech text-[#494848]">
                  {project.role} · {project.year}
                </div>
                <h4 className="font-display font-bold text-lg text-[#1C1B1B] mt-0.5">
                  {project.title}
                </h4>
                <p className="text-xs text-[#494848] mt-1.5 leading-relaxed">
                  {project.summary}
                </p>
              </div>
              <div className="text-xs font-bold text-[#1C1B1B] flex items-center gap-1.5 pt-1">
                <Volume2 className="w-3.5 h-3.5" />
                <span>View production notes</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (section === 'about') {
    const rigDetails = {
      cinema: [
        'Cinema Rig: Mirrorless & cinema glass paired with handheld gimbal choreography',
        'Post Suite: Timeline rhythm cutting, J/L dialogue sync, warm tungsten color passes',
        'Favorites: High-contrast framing, kinetic Steadicam long takes, atmospheric tension',
      ],
      gaming: [
        'Play Style: Narrative RPGs, tactical shooters, and atmospheric world design',
        'Creative Lens: Studying camera composition, sound cues, and boss arena architecture',
        'Tech Craft: 120fps capture workflows and custom HUD visual identity',
      ],
      audio: [
        'Sound Palette: Warm analog sub bass, rimshot percussion, detuned Rhodes textures',
        'Scoring Focus: Sync-to-picture rhythmic cues and late-night listening tapes',
        'Vibe Rule: Serve the emotional pulse of the scene first',
      ],
    };

    return (
      <div className="px-5 sm:px-7 pb-7 pt-2 space-y-6">
        <h2 className="font-mono-tech font-bold text-2xl sm:text-[28px] text-[#1C1B1B]">
          About Afwani
        </h2>

        <div className="bg-[#FF9808] border-2 border-[#1C1B1B] rounded-lg p-5 brutal-shadow grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
          <div className="md:col-span-4 rounded-md border-2 border-[#1C1B1B] bg-[#ECCEA8] h-64 overflow-hidden flex items-end justify-center relative">
            <div
              aria-hidden="true"
              className="anubis-aura-ring absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-44 h-44 rounded-full bg-[#FFF7DC]/55"
            />
            <img
              src={CREATOR_PROFILE.portraitCutoutUrl}
              alt="Afwani cutout portrait"
              referrerPolicy="no-referrer"
              className="relative z-10 w-full h-full object-cover object-bottom translate-y-3 scale-[1.04]"
            />
          </div>

          <div className="md:col-span-8 space-y-3">
            <div className="font-mono-tech text-xs font-semibold text-[#1C1B1B]/80">
              {CREATOR_PROFILE.fullName} ({CREATOR_PROFILE.nickname}) · {CREATOR_PROFILE.location}
            </div>
            <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-[#1C1B1B]">
              &ldquo;{CREATOR_PROFILE.manifesto}&rdquo;
            </h3>
            <p className="text-sm leading-relaxed text-[#1C1B1B] font-medium">
              Known across film sets and creative circles as Afwani — or Anubis — he bridges
              directorial discipline, sharp editorial pacing, gaming worldcraft, and tactile
              music production. Whether calling action on set or sculpting synth pads after
              midnight, every medium feeds the next.
            </p>
            <div className="pt-1 flex flex-wrap items-center gap-3 text-xs font-mono-tech text-[#1C1B1B]">
              <span>Instagram: {CREATOR_PROFILE.handle}</span>
              <span aria-hidden="true">·</span>
              <span>Links: {CREATOR_PROFILE.linktree}</span>
            </div>
          </div>
        </div>

        {/* Interactive Creative Gear & Craft Selector */}
        <div className="bg-[#FFFBF4] border-2 border-[#1C1B1B] rounded-lg p-5 brutal-shadow space-y-4">
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <h3 className="font-display font-bold text-lg text-[#1C1B1B]">
              Tools &amp; Creative Philosophy
            </h3>
            <div className="flex items-center gap-1 p-1 bg-[#ECCEA8] border-2 border-[#1C1B1B] rounded-lg">
              {(['cinema', 'gaming', 'audio'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setSelectedRigTab(tab)}
                  className={`px-3 py-1 rounded text-xs font-bold capitalize transition-colors cursor-pointer ${
                    selectedRigTab === tab
                      ? 'bg-[#1C1B1B] text-[#FBF5EB]'
                      : 'text-[#1C1B1B] hover:bg-[#FBF5EB]/50'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <ul className="space-y-2.5">
            {rigDetails[selectedRigTab].map((line) => (
              <li
                key={line}
                className="p-3 rounded border-2 border-[#1C1B1B] bg-[#FBF5EB] text-xs sm:text-sm font-medium text-[#1C1B1B] flex items-center gap-2.5"
              >
                <Film className="w-4 h-4 shrink-0 text-[#494848]" />
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    );
  }

  // Preferences View
  return (
    <div className="px-5 sm:px-7 pb-7 pt-2 space-y-5">
      <div>
        <h2 className="font-mono-tech font-bold text-2xl sm:text-[28px] text-[#1C1B1B]">
          Studio Preferences
        </h2>
        <p className="text-sm text-[#494848] mt-0.5">
          Tune how Afwani&apos;s desktop environment and portrait aura look and feel.
        </p>
      </div>

      <div className="bg-[#FFFBF4] border-2 border-[#1C1B1B] rounded-lg p-5 brutal-shadow space-y-4">
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#1C1B1B]/15">
          <div>
            <div className="text-sm font-bold text-[#1C1B1B] flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#FF9808]" />
              <span>Portrait Aura Intensity</span>
            </div>
            <p className="text-xs text-[#494848] mt-0.5">
              Adjust the luminous golden glow behind Afwani&apos;s cutout portrait.
            </p>
          </div>
          <div className="flex items-center gap-1 p-1 bg-[#ECCEA8] border-2 border-[#1C1B1B] rounded-lg">
            {(['subtle', 'radiant'] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => onUpdatePreferences({ auraIntensity: mode })}
                className={`px-3 py-1 rounded text-xs font-bold capitalize cursor-pointer ${
                  preferences.auraIntensity === mode
                    ? 'bg-[#1C1B1B] text-[#FBF5EB]'
                    : 'text-[#1C1B1B]'
                }`}
              >
                {mode}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between gap-4">
          <div>
            <div className="text-sm font-bold text-[#1C1B1B] flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-[#494848]" />
              <span>35mm Cinema Grain Overlay</span>
            </div>
            <p className="text-xs text-[#494848] mt-0.5">
              Subtle analog film texture layered over the desktop wallpaper.
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              onUpdatePreferences({
                filmGrainOverlay: !preferences.filmGrainOverlay,
              })
            }
            aria-pressed={preferences.filmGrainOverlay}
            className={`px-4 py-1.5 rounded border-2 border-[#1C1B1B] text-xs font-bold cursor-pointer ${
              preferences.filmGrainOverlay
                ? 'bg-[#FF9808] text-[#1C1B1B]'
                : 'bg-[#FBF5EB] text-[#494848]'
            }`}
          >
            {preferences.filmGrainOverlay ? 'Enabled' : 'Disabled'}
          </button>
        </div>
      </div>
    </div>
  );
};
