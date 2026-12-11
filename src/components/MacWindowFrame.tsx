import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { WindowMode } from '../types/portfolio';
import { clampWindowPosition } from '../utils/portfolioLogic';

interface MacWindowFrameProps {
  windowMode: WindowMode;
  title: string;
  onClose: () => void;
  onMinimize: () => void;
  onToggleMaximize: () => void;
  sidebar: React.ReactNode;
  children: React.ReactNode;
}

export const MacWindowFrame: React.FC<MacWindowFrameProps> = ({
  windowMode,
  title,
  onClose,
  onMinimize,
  onToggleMaximize,
  sidebar,
  children,
}) => {
  const [position, setPosition] = useState<{ x: number | null; y: number | null }>({
    x: null,
    y: null,
  });

  const windowRef = useRef<HTMLElement>(null);

  const dragRef = useRef<{
    active: boolean;
    startX: number;
    startY: number;
    originX: number;
    originY: number;
  }>({ active: false, startX: 0, startY: 0, originX: 0, originY: 0 });

  useEffect(() => {
    const onResize = () => {
      if (position.x !== null && position.y !== null) {
        setPosition((prev) => {
          if (prev.x === null || prev.y === null) return prev;
          const winW = Math.min(1140, window.innerWidth - 32);
          return clampWindowPosition(
            prev.x,
            prev.y,
            window.innerWidth,
            window.innerHeight,
            winW
          );
        });
      }
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [position.x, position.y]);

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      if (!dragRef.current.active) return;
      const dx = e.clientX - dragRef.current.startX;
      const dy = e.clientY - dragRef.current.startY;
      const winW = Math.min(1140, window.innerWidth - 32);
      setPosition(
        clampWindowPosition(
          dragRef.current.originX + dx,
          dragRef.current.originY + dy,
          window.innerWidth,
          window.innerHeight,
          winW
        )
      );
    };

    const onPointerUp = () => {
      dragRef.current.active = false;
    };

    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
    };
  }, []);

  if (windowMode === 'closed' || windowMode === 'minimized') {
    return null;
  }

  const isMaximized = windowMode === 'maximized';

  const handleDragStart = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isMaximized || window.innerWidth < 768) return;
    if ((e.target as HTMLElement).closest('button')) return;

    let startX = position.x;
    let startY = position.y;

    if ((startX === null || startY === null) && windowRef.current) {
      const rect = windowRef.current.getBoundingClientRect();
      startX = rect.left;
      startY = rect.top;
      setPosition({ x: startX, y: startY });
    }

    dragRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      originX: startX!,
      originY: startY!,
    };
  };

  const isPositioned = position.x !== null && position.y !== null;

  return (
    <motion.section
      ref={windowRef}
      role="dialog"
      aria-label={title}
      data-testid="portfolio-mac-window"
      initial={{ opacity: 0, scale: 0.94, y: 18 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
      style={
        isMaximized
          ? undefined
          : isPositioned
          ? ({
              left: `${position.x}px`,
              top: `${position.y}px`,
            } as React.CSSProperties)
          : undefined
      }
      className={
        isMaximized
          ? 'fixed inset-x-3 top-11 bottom-20 z-20 flex flex-col bg-[#FBF5EB] border-2 border-[#1C1B1B] rounded-2xl brutal-shadow overflow-hidden'
          : isPositioned
          ? 'fixed w-[min(1140px,calc(100vw-32px))] h-[min(720px,calc(100vh-112px))] z-20 flex flex-col bg-[#FBF5EB] border-2 border-[#1C1B1B] rounded-2xl brutal-shadow overflow-hidden'
          : 'fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(1140px,calc(100vw-32px))] h-[min(720px,calc(100vh-112px))] z-20 flex flex-col bg-[#FBF5EB] border-2 border-[#1C1B1B] rounded-2xl brutal-shadow overflow-hidden'
      }
    >
      {/* Top Mac Window Title Bar */}
      <div
        onPointerDown={handleDragStart}
        onDoubleClick={onToggleMaximize}
        className="h-10 px-4 bg-[#ECCEA8] border-b-2 border-[#1C1B1B] flex items-center justify-between shrink-0 cursor-grab active:cursor-grabbing"
      >
        {/* Left Mac Traffic Light Controls */}
        <div className="flex items-center gap-2" role="group" aria-label="Window controls">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Portfolio window"
            className="group w-3.5 h-3.5 rounded-full bg-[#FF5F56] border border-[#1C1B1B] flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1C1B1B]"
          >
            <span className="opacity-0 group-hover:opacity-100 text-[9px] leading-none font-bold text-[#1C1B1B]">
              ×
            </span>
          </button>
          <button
            type="button"
            onClick={onMinimize}
            aria-label="Minimize Portfolio window"
            className="group w-3.5 h-3.5 rounded-full bg-[#FFBD2E] border border-[#1C1B1B] flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1C1B1B]"
          >
            <span className="opacity-0 group-hover:opacity-100 text-[9px] leading-none font-bold text-[#1C1B1B]">
              −
            </span>
          </button>
          <button
            type="button"
            onClick={onToggleMaximize}
            aria-label={
              isMaximized ? 'Restore Portfolio window size' : 'Maximize Portfolio window'
            }
            className="group w-3.5 h-3.5 rounded-full bg-[#27C93F] border border-[#1C1B1B] flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1C1B1B]"
          >
            <span className="opacity-0 group-hover:opacity-100 text-[9px] leading-none font-bold text-[#1C1B1B]">
              +
            </span>
          </button>
        </div>

        {/* Center Window Title */}
        <div className="font-mono-tech text-xs font-semibold text-[#1C1B1B] tracking-tight truncate px-3">
          {title}
        </div>

        {/* Right Balance Spacer */}
        <div className="w-14 text-right font-mono-tech text-[11px] text-[#494848] hidden sm:block">
          macOS
        </div>
      </div>

      {/* Window Interior: Left Navigation Sidebar + Main Content */}
      <div className="flex-1 min-h-0 flex flex-col md:flex-row">
        {sidebar}
        <main className="flex-1 min-w-0 min-h-0 overflow-y-auto mac-scroll bg-[#FBF5EB]">
          {children}
        </main>
      </div>
    </motion.section>
  );
};
