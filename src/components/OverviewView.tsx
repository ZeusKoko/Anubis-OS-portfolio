import React from 'react';
import {
  Briefcase,
  Clapperboard,
  Film,
  Gamepad2,
  Instagram,
  Mail,
  Music2,
  Play,
  Star,
} from 'lucide-react';
import {
  COLLABORATOR_NOTES,
  CREATIVE_MOMENTUM_POINTS,
  CREATOR_PROFILE,
  HERO_STATS,
  WORK_CREDITS,
} from '../data/anubisData';
import { CreditItem, DesktopPreferences, PortfolioSection } from '../types/portfolio';

interface OverviewViewProps {
  preferences: DesktopPreferences;
  onOpenSection: (section: PortfolioSection) => void;
  onOpenShowreel: () => void;
  onOpenContact: () => void;
  onSelectCredit: (credit: CreditItem) => void;
}

export const OverviewView: React.FC<OverviewViewProps> = ({
  preferences,
  onOpenSection,
  onOpenShowreel,
  onOpenContact,
  onSelectCredit,
}) => {
  const isRadiant = preferences.auraIntensity === 'radiant';

  return (
    <div className="px-4 sm:px-7 pb-5 pt-1 space-y-4">
      {/* Row 1: Creator Info + Work Experience (matching Portfolio Inspo split) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left Main Hero Card */}
        <section className="lg:col-span-8 flex flex-col">
          <h2 className="font-mono-tech font-bold text-xl sm:text-[26px] tracking-tight text-[#1C1B1B] mb-2.5">
            Creator info
          </h2>

          <div className="flex-1 bg-[#FF9808] border-2 border-[#1C1B1B] rounded-lg p-3.5 sm:p-4 brutal-shadow flex flex-col sm:flex-row gap-4 items-stretch">
            {/* Cutout Portrait Frame with Luminous Golden Aura */}
            <div className="relative sm:w-[196px] md:w-[210px] min-h-[215px] shrink-0 rounded-md border-2 border-[#1C1B1B] bg-[#ECCEA8] overflow-hidden flex items-end justify-center">
              {/* Warm Ambient Gradient */}
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background: isRadiant
                    ? 'radial-gradient(circle at 50% 42%, #FFF5D6 0%, #FFBE47 45%, #FF9808 100%)'
                    : 'radial-gradient(circle at 50% 44%, #FFF3D4 0%, #ECCEA8 60%, #E0B784 100%)',
                }}
              />

              {/* Concentric Geometric Aura Rings behind Cutout */}
              <div
                aria-hidden="true"
                className={`anubis-aura-ring absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full ${
                  isRadiant
                    ? 'bg-[#FFF7DC]/55 shadow-[0_0_48px_16px_rgba(255,244,200,0.75)]'
                    : 'bg-[#FFF7DC]/40 shadow-[0_0_28px_8px_rgba(255,244,200,0.45)]'
                }`}
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-8 -right-6 w-32 h-32 rounded-full bg-[#FF9808]/45 border border-[#1C1B1B]/15"
              />
              <div
                aria-hidden="true"
                className="absolute top-3 left-3 w-10 h-10 rounded-full bg-[#FFF7DC]/40"
              />

              {/* Transparent Cutout Portrait of Afwani */}
              <img
                src={CREATOR_PROFILE.portraitCutoutUrl}
                alt="Afwani (Anubis) studio cutout portrait"
                referrerPolicy="no-referrer"
                className="relative z-10 w-full max-h-[240px] scale-[1.08] origin-bottom object-contain object-bottom drop-shadow-[0_0_18px_rgba(255,248,220,0.85)]"
              />
            </div>

            {/* Right Profile Details, 4 Stat Boxes & 2 CTAs */}
            <div className="flex-1 min-w-0 flex flex-col justify-between gap-3">
              {/* Name + Social Buttons Row */}
              <div className="flex items-start justify-between gap-2 flex-wrap">
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline gap-2 flex-wrap">
                    <h3 className="font-display font-extrabold text-2xl leading-tight text-[#1C1B1B]">
                      {CREATOR_PROFILE.fullName}
                    </h3>
                    <span className="font-mono-tech text-xs sm:text-sm font-semibold text-[#1C1B1B]/80">
                      &ldquo;{CREATOR_PROFILE.nickname}&rdquo;
                    </span>
                  </div>
                  <p className="text-xs font-medium text-[#1C1B1B]/85 mt-0.5">
                    {CREATOR_PROFILE.handle} · Director &amp; Producer
                  </p>
                </div>

                {/* 3 Crisp Square Discipline / Social Buttons matching Inspo */}
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => onOpenSection('film')}
                    aria-label="Jump to Film & Production"
                    className="w-8 h-8 rounded bg-[#FFFBF4] border-2 border-[#1C1B1B] flex items-center justify-center text-[#1C1B1B] hover:bg-[#ECCEA8] transition-colors cursor-pointer"
                  >
                    <Film className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenSection('gaming')}
                    aria-label="Jump to Gaming"
                    className="w-8 h-8 rounded bg-[#FFFBF4] border-2 border-[#1C1B1B] flex items-center justify-center text-[#1C1B1B] hover:bg-[#ECCEA8] transition-colors cursor-pointer"
                  >
                    <Gamepad2 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenSection('music')}
                    aria-label="Jump to Music"
                    className="w-8 h-8 rounded bg-[#FFFBF4] border-2 border-[#1C1B1B] flex items-center justify-center text-[#1C1B1B] hover:bg-[#ECCEA8] transition-colors cursor-pointer"
                  >
                    <Instagram className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* 4 Boxed Stat Tiles */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {HERO_STATS.map((stat) => (
                  <div
                    key={stat.id}
                    className="bg-[#FFAC33] border-2 border-[#1C1B1B] rounded px-2 py-1.5 flex flex-col justify-center"
                  >
                    <div className="font-mono-tech font-bold text-base leading-tight text-[#1C1B1B]">
                      {stat.value}
                    </div>
                    <div className="text-[11px] font-medium text-[#1C1B1B]/85 leading-tight mt-0.5 whitespace-nowrap">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Bio Copy */}
              <p className="text-xs sm:text-[13px] leading-relaxed text-[#1C1B1B] font-medium">
                {CREATOR_PROFILE.bio}
              </p>

              {/* Two Primary Actions */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={onOpenShowreel}
                  className="h-9 px-4 rounded bg-[#1C1B1B] text-[#FBF5EB] border-2 border-[#1C1B1B] text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 hover:bg-[#333131] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Watch Showreel</span>
                </button>
                <button
                  type="button"
                  onClick={onOpenContact}
                  className="h-9 px-4 rounded bg-[#FFFBF4] text-[#1C1B1B] border-2 border-[#1C1B1B] text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 hover:bg-[#ECCEA8] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Book / Contact</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Right Column: Stacked Work Experience / Credits Cards */}
        <section className="lg:col-span-4 flex flex-col">
          <h2 className="font-mono-tech font-bold text-xl sm:text-[22px] tracking-tight text-[#1C1B1B] mb-2.5 lg:mt-1">
            Work experience
          </h2>

          <div className="flex-1 flex flex-col justify-between gap-2">
            {WORK_CREDITS.map((credit) => {
              const Icon =
                credit.category === 'music'
                  ? Music2
                  : credit.category === 'film'
                  ? Clapperboard
                  : Briefcase;
              return (
                <button
                  key={credit.id}
                  type="button"
                  onClick={() => onSelectCredit(credit)}
                  className="w-full text-left bg-[#FFFBF4] border-2 border-[#1C1B1B] rounded-lg p-3 brutal-shadow-sm brutal-shadow-hover flex items-start gap-2.5 cursor-pointer flex-1"
                >
                  <span className="w-8 h-8 rounded bg-[#ECCEA8] border-2 border-[#1C1B1B] flex items-center justify-center shrink-0 mt-0.5">
                    <Icon className="w-4 h-4 text-[#1C1B1B]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="text-[13px] font-bold text-[#1C1B1B] leading-snug truncate">
                      {credit.title}
                    </div>
                    <div className="text-xs font-medium text-[#494848] mt-0.5 truncate">
                      {credit.organization}
                    </div>
                    <div className="text-[11px] font-mono-tech text-[#494848] mt-0.5">
                      {credit.period}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </div>

      {/* Row 2: Disciplines & Highlights (matching Inspo bottom 1+3 section) */}
      <section>
        <div className="flex items-center justify-between gap-4 mb-2.5">
          <h2 className="font-mono-tech font-bold text-xl sm:text-[24px] tracking-tight text-[#1C1B1B]">
            Creative pillars
          </h2>
          <button
            type="button"
            onClick={() => onOpenSection('film')}
            className="px-3.5 py-1 rounded bg-[#FFFBF4] border-2 border-[#1C1B1B] brutal-shadow-sm brutal-shadow-hover text-xs font-semibold text-[#1C1B1B] cursor-pointer whitespace-nowrap"
          >
            View all
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5 items-stretch">
          {/* Bottom-Left Mauve Metric Card */}
          <div className="md:col-span-4 bg-[#D8BDBD] border-2 border-[#1C1B1B] rounded-lg brutal-shadow flex flex-col overflow-hidden">
            <div className="px-3.5 py-2.5 border-b-2 border-[#1C1B1B] flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Star className="w-4 h-4 fill-[#1C1B1B] text-[#1C1B1B]" />
                <span className="font-mono-tech font-bold text-base text-[#1C1B1B]">
                  4.9 / 5.0
                </span>
              </div>
              <button
                type="button"
                onClick={onOpenShowreel}
                className="px-2.5 py-1 rounded bg-[#FFFBF4] border-2 border-[#1C1B1B] text-xs font-semibold text-[#1C1B1B] hover:bg-[#ECCEA8] transition-colors cursor-pointer whitespace-nowrap"
              >
                See reel
              </button>
            </div>

            <div className="px-3.5 py-3 flex items-center justify-between gap-3 flex-1">
              <div>
                <div className="font-mono-tech font-bold text-2xl text-[#1C1B1B]">
                  127
                </div>
                <div className="text-[11px] font-medium text-[#1C1B1B]/80 leading-snug mt-0.5">
                  cuts, sets &amp; sessions
                </div>
              </div>

              {/* Clean SVG Rhythm Curve matching Inspo */}
              <svg
                width="126"
                height="48"
                viewBox="0 0 126 48"
                fill="none"
                aria-label="Creative output rhythm graph"
                className="shrink-0"
              >
                <path
                  d={buildSmoothSparklinePath(CREATIVE_MOMENTUM_POINTS, 122, 44)}
                  stroke="#1C1B1B"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>

          {/* Bottom-Right 3 Discipline Spotlight Cards */}
          <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-3">
            {COLLABORATOR_NOTES.map((note) => (
              <button
                key={note.id}
                type="button"
                onClick={() => onOpenSection(note.targetSection)}
                className="text-left bg-[#FFFBF4] border-2 border-[#1C1B1B] rounded-lg p-3 brutal-shadow brutal-shadow-hover flex flex-col justify-between gap-2 cursor-pointer"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="text-[13px] font-bold text-[#1C1B1B] truncate">
                      {note.author}
                    </div>
                    <div className="text-[11px] font-medium text-[#494848] truncate">
                      {note.role}
                    </div>
                  </div>
                  <span className="flex items-center gap-1 font-mono-tech text-xs font-bold text-[#1C1B1B] shrink-0">
                    <Star className="w-3.5 h-3.5 fill-[#FF9808] text-[#1C1B1B]" />
                    {note.rating}
                  </span>
                </div>

                <p className="text-[11.5px] leading-relaxed text-[#494848]">
                  {note.quote}
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

function buildSmoothSparklinePath(
  values: number[],
  width: number,
  height: number
): string {
  if (values.length === 0) return '';
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = Math.max(1, max - min);
  const stepX = width / Math.max(1, values.length - 1);

  const pts = values.map((v, idx) => {
    const x = 2 + idx * stepX;
    const y = height - ((v - min) / range) * (height - 10) - 3;
    return { x, y };
  });

  return pts.reduce((acc, pt, idx) => {
    if (idx === 0) return `M ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`;
    const prev = pts[idx - 1];
    const cx = ((prev.x + pt.x) / 2).toFixed(1);
    return `${acc} C ${cx} ${prev.y.toFixed(1)}, ${cx} ${pt.y.toFixed(1)}, ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`;
  }, '');
}
