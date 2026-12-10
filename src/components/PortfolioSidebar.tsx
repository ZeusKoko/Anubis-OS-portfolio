import React from 'react';
import {
  Clapperboard,
  Gamepad2,
  Home,
  LogOut,
  Music2,
  SlidersHorizontal,
  User,
} from 'lucide-react';
import { CREATOR_PROFILE } from '../data/anubisData';
import { PortfolioSection } from '../types/portfolio';

interface PortfolioSidebarProps {
  activeSection: PortfolioSection;
  onSelectSection: (section: PortfolioSection) => void;
  onCloseWindow: () => void;
}

const PRIMARY_NAV: Array<{
  id: PortfolioSection;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: 'overview', label: 'Overview', icon: Home },
  { id: 'film', label: 'Film & Production', icon: Clapperboard },
  { id: 'gaming', label: 'Gaming', icon: Gamepad2 },
  { id: 'music', label: 'Music', icon: Music2 },
  { id: 'about', label: 'About', icon: User },
];

export const PortfolioSidebar: React.FC<PortfolioSidebarProps> = ({
  activeSection,
  onSelectSection,
  onCloseWindow,
}) => {
  return (
    <aside
      aria-label="Portfolio Sidebar Navigation"
      className="w-full md:w-[216px] shrink-0 bg-[#C5A7A7] border-b-2 md:border-b-0 md:border-r-2 border-[#1C1B1B] flex flex-col justify-between"
    >
      <div>
        {/* Brand Block matching Portfolio Inspo top-left */}
        <div className="px-4 py-4 md:py-5 flex items-center justify-between md:justify-start gap-2.5">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-md bg-[#FBF5EB] border-2 border-[#1C1B1B] flex items-center justify-center shrink-0">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M7 2L10 9H14L17 2L19 13L15 21H9L5 13L7 2Z"
                  fill="#1C1B1B"
                />
                <circle cx="12" cy="13" r="2.2" fill="#FF9808" />
              </svg>
            </span>
            <div className="leading-none">
              <div className="font-display font-extrabold text-base tracking-tight text-[#1C1B1B]">
                ANUBIS
              </div>
              <div className="text-[11px] font-medium text-[#1C1B1B]/75 mt-0.5">
                {CREATOR_PROFILE.fullName}
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Links (horizontal scroll on mobile, vertical rail on desktop) */}
        <nav className="px-2.5 pb-3 md:pb-0 flex md:flex-col gap-1 overflow-x-auto">
          {PRIMARY_NAV.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectSection(item.id)}
                className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 text-left ${
                  isActive
                    ? 'bg-[#1C1B1B] text-[#FBF5EB]'
                    : 'text-[#1C1B1B] hover:bg-[#1C1B1B]/10'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Utility Links matching Portfolio Inspo bottom-left */}
      <div className="hidden md:flex flex-col gap-1 px-2.5 pb-4 pt-4 border-t border-[#1C1B1B]/15">
        <button
          type="button"
          onClick={() => onSelectSection('preferences')}
          className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap text-left ${
            activeSection === 'preferences'
              ? 'bg-[#1C1B1B] text-[#FBF5EB]'
              : 'text-[#1C1B1B] hover:bg-[#1C1B1B]/10'
          }`}
        >
          <SlidersHorizontal className="w-4 h-4 shrink-0" />
          <span>Preferences</span>
        </button>
        <button
          type="button"
          onClick={onCloseWindow}
          className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-semibold text-[#1C1B1B] hover:bg-[#1C1B1B]/10 transition-colors cursor-pointer whitespace-nowrap text-left"
        >
          <LogOut className="w-4 h-4 shrink-0" />
          <span>Close Window</span>
        </button>
      </div>
    </aside>
  );
};
