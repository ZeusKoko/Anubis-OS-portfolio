import React, { useState } from 'react';
import { CheckCircle2, Clapperboard, Mail, Play, X } from 'lucide-react';
import { CREATOR_PROFILE } from '../data/anubisData';
import { CreditItem, PortfolioProject } from '../types/portfolio';

interface ProjectLightboxProps {
  project: PortfolioProject | null;
  credit: CreditItem | null;
  showreelOpen: boolean;
  onClose: () => void;
  onBookNow: () => void;
}

export const ProjectLightbox: React.FC<ProjectLightboxProps> = ({
  project,
  credit,
  showreelOpen,
  onClose,
  onBookNow,
}) => {
  if (!project && !credit && !showreelOpen) {
    return null;
  }

  const title = showreelOpen
    ? 'Afwani (Anubis) — 2025 Director & Editor Showreel'
    : project
    ? project.title
    : `${credit!.title} — ${credit!.organization}`;

  const subtitle = showreelOpen
    ? 'Film & Production · Gaming Worlds · Original Score'
    : project
    ? `${project.role} · ${project.year} · ${project.durationOrFormat}`
    : `${credit!.role} · ${credit!.period}`;

  const body = showreelOpen
    ? 'A curated sequence of narrative cuts, high-energy unit direction on MTV Shuga Mashariki, moody editorial framing from Sura Ya Pili, and original analog scoring.'
    : project
    ? project.summary
    : credit!.summary;

  const bullets = showreelOpen
    ? [
        '00:00 – 00:42 · Narrative Direction & On-Set Steadicam Cuts',
        '00:42 – 01:18 · Gaming Worldbuilding & Kinetic Montages',
        '01:18 – 01:55 · Musika Analog Soundscapes & Closing Credits',
      ]
    : project
    ? project.highlights
    : credit!.deliverables;

  const image = showreelOpen
    ? '/src/assets/images/work_film_production_1796945352572.jpg'
    : project?.image ||
      credit?.image ||
      '/src/assets/images/work_film_production_1796945352572.jpg';

  return (
    <div
      className="fixed inset-0 z-50 bg-[#1C1B1B]/65 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div className="w-full max-w-2xl bg-[#FBF5EB] border-2 border-[#1C1B1B] rounded-xl brutal-shadow overflow-hidden">
        <div className="px-4 py-3 bg-[#ECCEA8] border-b-2 border-[#1C1B1B] flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 font-mono-tech text-xs font-bold text-[#1C1B1B] truncate">
            <Clapperboard className="w-4 h-4 shrink-0" />
            <span className="truncate">{subtitle}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close detail preview"
            className="w-7 h-7 rounded bg-[#FFFBF4] border-2 border-[#1C1B1B] flex items-center justify-center text-[#1C1B1B] hover:bg-[#FF9808] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="relative h-56 sm:h-64 bg-[#1C1B1B] border-b-2 border-[#1C1B1B] overflow-hidden">
          <img
            src={image}
            alt={title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          {showreelOpen && (
            <div className="absolute inset-0 bg-gradient-to-t from-[#1C1B1B]/80 via-[#1C1B1B]/20 to-transparent flex items-end p-4">
              <div className="flex items-center gap-2.5 text-[#FBF5EB] text-xs font-mono-tech">
                <span className="w-8 h-8 rounded-full bg-[#FF9808] border-2 border-[#1C1B1B] text-[#1C1B1B] flex items-center justify-center">
                  <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                </span>
                <span>REEL TIMECODE · 01:55 · 24FPS ANAMORPHIC</span>
              </div>
            </div>
          )}
        </div>

        <div className="p-5 space-y-3">
          <h3 className="font-display font-extrabold text-xl sm:text-2xl text-[#1C1B1B]">
            {title}
          </h3>
          <p className="text-sm text-[#494848] leading-relaxed">{body}</p>
          <ul className="space-y-1.5 pt-1">
            {bullets.map((b) => (
              <li
                key={b}
                className="text-xs sm:text-sm font-medium text-[#1C1B1B] flex items-start gap-2"
              >
                <span aria-hidden="true" className="font-mono-tech font-bold">
                  —
                </span>
                <span>{b}</span>
              </li>
            ))}
          </ul>

          <div className="pt-3 flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded bg-[#FFFBF4] border-2 border-[#1C1B1B] text-xs font-bold text-[#1C1B1B] hover:bg-[#ECCEA8] cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onBookNow();
              }}
              className="px-4 py-2 rounded bg-[#FF9808] border-2 border-[#1C1B1B] text-xs font-bold text-[#1C1B1B] hover:bg-[#ffaa2e] cursor-pointer"
            >
              Collaborate with Afwani
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ open, onClose }) => {
  const [name, setName] = useState('');
  const [discipline, setDiscipline] = useState('Film & Production');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      setError('Please enter your name and project brief before sending.');
      return;
    }
    setError('');
    setSent(true);
  };

  const resetAndClose = () => {
    setSent(false);
    setError('');
    setName('');
    setMessage('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#1C1B1B]/65 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Contact Afwani"
    >
      <div className="w-full max-w-md bg-[#FBF5EB] border-2 border-[#1C1B1B] rounded-xl brutal-shadow overflow-hidden">
        <div className="px-4 py-3 bg-[#FF9808] border-b-2 border-[#1C1B1B] flex items-center justify-between">
          <div className="flex items-center gap-2 font-display font-bold text-base text-[#1C1B1B]">
            <Mail className="w-4 h-4" />
            <span>Book / Message {CREATOR_PROFILE.fullName}</span>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close contact dialog"
            className="w-7 h-7 rounded bg-[#FFFBF4] border-2 border-[#1C1B1B] flex items-center justify-center text-[#1C1B1B] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {sent ? (
          <div className="p-6 text-center space-y-3">
            <CheckCircle2 className="w-10 h-10 text-[#1C1B1B] mx-auto" />
            <h3 className="font-display font-bold text-lg text-[#1C1B1B]">
              Brief Logged for Anubis
            </h3>
            <p className="text-xs sm:text-sm text-[#494848]">
              Thanks {name}. Your {discipline.toLowerCase()} note is ready for Afwani ({CREATOR_PROFILE.handle}).
            </p>
            <button
              type="button"
              onClick={resetAndClose}
              className="mt-2 px-5 py-2 rounded bg-[#1C1B1B] text-[#FBF5EB] text-xs font-bold cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-5 space-y-3.5">
            {error && (
              <div
                role="alert"
                className="p-2.5 rounded bg-[#ECCEA8] border-2 border-[#1C1B1B] text-xs font-semibold text-[#1C1B1B]"
              >
                {error}
              </div>
            )}

            <div>
              <label
                htmlFor="contact-name"
                className="block text-xs font-bold text-[#1C1B1B] mb-1"
              >
                Your Name
              </label>
              <input
                id="contact-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Jordan / Studio Producer"
                className="w-full h-9 px-3 rounded bg-[#FFFBF4] border-2 border-[#1C1B1B] text-sm text-[#1C1B1B] focus:outline-none focus:ring-2 focus:ring-[#FF9808]"
              />
            </div>

            <div>
              <label
                htmlFor="contact-discipline"
                className="block text-xs font-bold text-[#1C1B1B] mb-1"
              >
                Creative Track
              </label>
              <select
                id="contact-discipline"
                value={discipline}
                onChange={(e) => setDiscipline(e.target.value)}
                className="w-full h-9 px-3 rounded bg-[#FFFBF4] border-2 border-[#1C1B1B] text-sm text-[#1C1B1B] focus:outline-none focus:ring-2 focus:ring-[#FF9808]"
              >
                <option value="Film & Production">Film &amp; Production</option>
                <option value="Gaming & Worldbuilding">Gaming &amp; Worldbuilding</option>
                <option value="Music & Sound Scoring">Music &amp; Sound Scoring</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="contact-brief"
                className="block text-xs font-bold text-[#1C1B1B] mb-1"
              >
                Project Brief
              </label>
              <textarea
                id="contact-brief"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell Afwani about your shoot, game world, or track..."
                className="w-full p-3 rounded bg-[#FFFBF4] border-2 border-[#1C1B1B] text-sm text-[#1C1B1B] focus:outline-none focus:ring-2 focus:ring-[#FF9808]"
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={resetAndClose}
                className="px-4 py-2 rounded bg-[#FFFBF4] border-2 border-[#1C1B1B] text-xs font-bold text-[#1C1B1B] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded bg-[#1C1B1B] text-[#FBF5EB] border-2 border-[#1C1B1B] text-xs font-bold hover:bg-[#333131] cursor-pointer"
              >
                Send Inquiry
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
