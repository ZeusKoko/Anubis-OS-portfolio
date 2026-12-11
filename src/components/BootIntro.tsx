import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { audioEngine } from '../utils/audioEngine';

interface BootIntroProps {
  onComplete: () => void;
}

const BOOT_MESSAGES = [
  'Initializing Anubis OS kernel...',
  'Loading creative disciplines (Film, Gaming, Music)...',
  'Calibrating 35mm cinema color science & audio synthesis...',
  'Preparing workstation...',
  'Welcome, Afwani.',
];

export const BootIntro: React.FC<BootIntroProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [msgIndex, setMsgIndex] = useState(0);
  const [fadingOut, setFadingOut] = useState(false);

  useEffect(() => {
    try {
      audioEngine.playBootSound();
    } catch {
      // Ignore autoplay errors
    }
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        // Increment progress smoothly
        const next = prev + Math.floor(Math.random() * 12) + 8;
        return next > 100 ? 100 : next;
      });
    }, 180);

    const messageInterval = setInterval(() => {
      setMsgIndex((prev) => (prev < BOOT_MESSAGES.length - 1 ? prev + 1 : prev));
    }, 550);

    const completeTimer = setTimeout(() => {
      setFadingOut(true);
      setTimeout(onComplete, 350); // Match fade transition
    }, 2400);

    return () => {
      clearInterval(progressInterval);
      clearInterval(messageInterval);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: fadingOut ? 0 : 1 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 z-50 bg-[#1C1B1B] text-[#FBF5EB] flex flex-col items-center justify-center p-6 select-none"
    >
      {/* Background ambient lighting */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(255, 152, 8, 0.15) 0%, rgba(28, 27, 27, 0.95) 70%)',
        }}
      />

      <div className="relative z-10 flex flex-col items-center max-w-sm w-full text-center">
        {/* Anubis Logo with glowing aura */}
        <div className="relative w-24 h-24 mb-6 flex items-center justify-center">
          <div
            aria-hidden="true"
            className="anubis-aura-ring absolute inset-0 rounded-full bg-[#FF9808]/25 blur-xl"
          />
          <div className="relative z-10 w-20 h-20 rounded-2xl bg-[#FF9808] border-2 border-[#FBF5EB] brutal-shadow flex items-center justify-center">
            <svg
              width="38"
              height="38"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M7 2L10 9H14L17 2L19 13L15 21H9L5 13L7 2Z"
                fill="#1C1B1B"
              />
              <circle cx="12" cy="13" r="3.2" fill="#FBF5EB" />
            </svg>
          </div>
        </div>

        {/* Title */}
        <h1 className="font-display font-extrabold text-2xl tracking-tight text-[#FBF5EB]">
          Anubis OS
        </h1>
        <p className="font-mono-tech text-xs text-[#ECCEA8] mt-1 tracking-wider uppercase">
          Afwani Creative Workflows
        </p>

        {/* Progress bar container */}
        <div className="w-full mt-8 space-y-2">
          <div className="w-full h-2.5 bg-[#2B2A2A] rounded-full border border-[#ECCEA8]/30 overflow-hidden p-0.5">
            <div
              className="h-full bg-gradient-to-r from-[#FF9808] to-[#FFF5D6] rounded-full transition-all duration-200"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-[11px] font-mono-tech text-[#ECCEA8]/80 px-0.5">
            <span className="truncate">{BOOT_MESSAGES[msgIndex]}</span>
            <span>{Math.min(100, progress)}%</span>
          </div>
        </div>

        {/* Skip Button */}
        <button
          type="button"
          onClick={() => {
            setFadingOut(true);
            setTimeout(onComplete, 250);
          }}
          className="mt-10 px-4 py-1.5 rounded-full bg-transparent border border-[#ECCEA8]/30 hover:border-[#FF9808] text-[11px] font-mono-tech text-[#ECCEA8] hover:text-[#FF9808] transition-colors cursor-pointer"
        >
          Skip Boot
        </button>
      </div>
    </motion.div>
  );
};
