import React, { useState } from 'react';
import { ArrowLeft, Search, X } from 'lucide-react';
import { CREATOR_PROFILE, PORTFOLIO_PROJECTS, WORK_CREDITS } from '../data/anubisData';
import { CreditItem, PortfolioProject, PortfolioSection } from '../types/portfolio';
import { filterCredits, filterProjects } from '../utils/portfolioLogic';

interface WindowTopBarProps {
  canGoBack: boolean;
  onGoBack: () => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSelectProject: (project: PortfolioProject) => void;
  onSelectCredit: (credit: CreditItem) => void;
  onOpenSection: (section: PortfolioSection) => void;
}

export const WindowTopBar: React.FC<WindowTopBarProps> = ({
  canGoBack,
  onGoBack,
  searchQuery,
  onSearchChange,
  onSelectProject,
  onSelectCredit,
  onOpenSection,
}) => {
  const [focused, setFocused] = useState(false);

  const matchedProjects = searchQuery.trim()
    ? filterProjects(PORTFOLIO_PROJECTS, searchQuery).slice(0, 4)
    : [];
  const matchedCredits = searchQuery.trim()
    ? filterCredits(WORK_CREDITS, searchQuery).slice(0, 3)
    : [];

  const showDropdown = focused && searchQuery.trim().length > 0;

  return (
    <div className="px-5 sm:px-7 pt-5 pb-3 flex items-center justify-between gap-4 flex-wrap">
      {/* Back Navigation Button */}
      <button
        type="button"
        onClick={onGoBack}
        aria-label={canGoBack ? 'Go back to previous view' : 'Return to overview'}
        className="w-9 h-9 rounded-md bg-[#FFFBF4] border-2 border-[#1C1B1B] brutal-shadow-sm brutal-shadow-hover flex items-center justify-center text-[#1C1B1B] cursor-pointer shrink-0"
      >
        <ArrowLeft className="w-4 h-4" />
      </button>

      {/* Right-aligned Search + Profile Chip matching Portfolio Inspo */}
      <div className="flex items-center gap-3 flex-1 justify-end min-w-0">
        <div className="relative w-full max-w-[300px]">
          <label htmlFor="portfolio-search" className="sr-only">
            Search films, games, and music
          </label>
          <Search
            className="w-4 h-4 text-[#494848] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            id="portfolio-search"
            type="text"
            value={searchQuery}
            onFocus={() => setFocused(true)}
            onBlur={() => {
              window.setTimeout(() => setFocused(false), 160);
            }}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search films, games, tracks..."
            className="w-full h-9 pl-9 pr-8 rounded-md bg-[#FFFBF4] border-2 border-[#1C1B1B] text-xs sm:text-sm text-[#1C1B1B] placeholder:text-[#494848]/70 focus:outline-none focus:ring-2 focus:ring-[#FF9808]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 -translate-y-1/2 text-[#494848] hover:text-[#1C1B1B] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}

          {/* Live Search Results Dropdown */}
          {showDropdown && (
            <div className="absolute left-0 right-0 top-11 z-40 bg-[#FFFBF4] border-2 border-[#1C1B1B] rounded-lg brutal-shadow p-2 max-h-72 overflow-y-auto">
              {matchedProjects.length === 0 && matchedCredits.length === 0 ? (
                <p className="px-2 py-2 text-xs text-[#494848]">
                  No works matching &ldquo;{searchQuery}&rdquo;.
                </p>
              ) : (
                <div className="flex flex-col gap-1">
                  {matchedProjects.map((project) => (
                    <button
                      key={project.id}
                      type="button"
                      onMouseDown={() => {
                        onSelectProject(project);
                        onSearchChange('');
                      }}
                      className="w-full text-left px-2.5 py-2 rounded-md hover:bg-[#ECCEA8]/60 transition-colors cursor-pointer"
                    >
                      <div className="text-xs font-bold text-[#1C1B1B] truncate">
                        {project.title}
                      </div>
                      <div className="text-[11px] text-[#494848] truncate">
                        {project.accentLabel} · {project.year}
                      </div>
                    </button>
                  ))}
                  {matchedCredits.map((credit) => (
                    <button
                      key={credit.id}
                      type="button"
                      onMouseDown={() => {
                        onSelectCredit(credit);
                        onSearchChange('');
                      }}
                      className="w-full text-left px-2.5 py-2 rounded-md hover:bg-[#ECCEA8]/60 transition-colors cursor-pointer"
                    >
                      <div className="text-xs font-bold text-[#1C1B1B] truncate">
                        {credit.organization}
                      </div>
                      <div className="text-[11px] text-[#494848] truncate">
                        {credit.title} · {credit.period}
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Top-Right Profile Quick Button inside Window */}
        <button
          type="button"
          onClick={() => onOpenSection('about')}
          aria-label="Open Afwani profile details"
          className="flex items-center gap-2 px-2 py-1 rounded-md bg-[#FFFBF4] border-2 border-[#1C1B1B] brutal-shadow-sm brutal-shadow-hover cursor-pointer shrink-0"
        >
          <span className="w-6 h-6 rounded bg-[#FF9808] border border-[#1C1B1B] overflow-hidden shrink-0">
            <img
              src={CREATOR_PROFILE.portraitCutoutUrl}
              alt="Afwani avatar"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top"
            />
          </span>
          <span className="hidden sm:inline text-xs font-bold text-[#1C1B1B] whitespace-nowrap">
            {CREATOR_PROFILE.fullName}
          </span>
        </button>
      </div>
    </div>
  );
};
