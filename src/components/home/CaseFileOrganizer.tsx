import React, { useState, KeyboardEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface ChapterCardData {
  id: string;
  label: string;
  microLabel: string;
  path: string;
  clue: React.ReactNode;
  rotation: string;
  zIndex: number;
}

const CHAPTER_CARDS: ChapterCardData[] = [
  {
    id: 'self-sabotage',
    label: 'SELF SABOTAGE',
    microLabel: '01 // THE RECORD',
    path: '/self-sabotage',
    rotation: '-rotate-2',
    zIndex: 14,
    clue: (
      <div className="absolute -top-3 right-2 w-9 h-12 bg-[#e8dfcb] border border-[#b5a98d] rotate-3 shadow-sm rounded-xs flex items-start justify-end p-1 pointer-events-none transition-transform duration-300 group-hover:-translate-y-3">
        <div className="w-3.5 h-3.5 border border-[#C96A73] rounded-full flex items-center justify-center">
          <div className="w-1.5 h-1.5 rounded-full bg-[#C96A73]/60" />
        </div>
      </div>
    ),
  },
  {
    id: 'watch',
    label: 'WATCH',
    microLabel: '02 // VISUAL REELS',
    path: '/watch',
    rotation: 'rotate-[1.5deg]',
    zIndex: 16,
    clue: (
      <div className="absolute -top-3.5 left-3 w-12 h-8 bg-[#050708] flex flex-col justify-between p-[2px] shadow-sm rotate-[-3deg] pointer-events-none transition-transform duration-300 group-hover:-translate-y-3 border border-[#0D4A56]/60">
        <div className="w-full flex justify-between px-1">
          <div className="w-1 h-1 bg-white/70 rounded-full" />
          <div className="w-1 h-1 bg-white/70 rounded-full" />
          <div className="w-1 h-1 bg-white/70 rounded-full" />
        </div>
        <div className="w-full h-2.5 bg-[#0D4A56]/50" />
        <div className="w-full flex justify-between px-1">
          <div className="w-1 h-1 bg-white/70 rounded-full" />
          <div className="w-1 h-1 bg-white/70 rounded-full" />
          <div className="w-1 h-1 bg-white/70 rounded-full" />
        </div>
      </div>
    ),
  },
  {
    id: 'archive',
    label: 'ARCHIVE',
    microLabel: '03 // ERA FILES',
    path: '/archive',
    rotation: '-rotate-1',
    zIndex: 15,
    clue: (
      <div className="absolute -top-3 right-4 w-10 h-10 bg-white/95 p-0.5 shadow-md rotate-[5deg] pointer-events-none transition-transform duration-300 group-hover:-translate-y-3 border border-[#d1c7b2]">
        <div className="w-full h-full bg-[#d4d4d4] border border-gray-400 flex items-end justify-end p-0.5">
          <span className="text-[7px] font-mono text-gray-800 font-bold">2026</span>
        </div>
      </div>
    ),
  },
  {
    id: 'letters',
    label: 'LETTERS',
    microLabel: '04 // UNSENT NOTES',
    path: '/letters',
    rotation: 'rotate-[2deg]',
    zIndex: 17,
    clue: (
      <div className="absolute -top-3 right-3 w-14 h-8 bg-[#f4ebd8] shadow-sm rotate-[-3deg] border border-[#c8ba98] flex items-center justify-center overflow-hidden pointer-events-none transition-transform duration-300 group-hover:-translate-y-3">
        <div className="w-full border-b border-dashed border-gray-400 opacity-50 absolute top-1/2" />
        <div className="absolute right-1.5 top-0.5 text-[7px] font-serif italic text-black/65">To:</div>
      </div>
    ),
  },
  {
    id: 'about',
    label: 'ABOUT',
    microLabel: '05 // PRESS & EPK',
    path: '/about',
    rotation: '-rotate-[1.5deg]',
    zIndex: 18,
    clue: (
      <div className="absolute -top-3.5 left-3 w-9 h-9 bg-gray-200/90 shadow-md rotate-[-5deg] border border-gray-400/70 overflow-hidden pointer-events-none transition-transform duration-300 group-hover:-translate-y-3">
        <div className="w-full h-full bg-gradient-to-tr from-[#0D4A56]/60 via-gray-300 to-white/80 rounded-full scale-125 blur-[0.5px]" />
      </div>
    ),
  },
];

interface CaseFileOrganizerProps {
  mode?: 'desktop' | 'mobile' | 'responsive';
}

export const CaseFileOrganizer: React.FC<CaseFileOrganizerProps> = ({ mode = 'responsive' }) => {
  const navigate = useNavigate();
  const prefersReducedMotion = useReducedMotion();
  const [animatingId, setAnimatingId] = useState<string | null>(null);

  const handleNavigate = (path: string, id: string) => {
    if (prefersReducedMotion) {
      navigate(path);
      return;
    }
    setAnimatingId(id);
    setTimeout(() => {
      navigate(path);
    }, 220);
  };

  const handleKeyDown = (e: KeyboardEvent, path: string, id: string) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleNavigate(path, id);
    }
  };

  const showDesktop = mode === 'desktop' || mode === 'responsive';
  const showMobile = mode === 'mobile' || mode === 'responsive';

  return (
    <nav role="navigation" aria-label="Archival chapter directory" className="w-full">
      {/* ─── Desktop: 5 evenly spaced archival chapter cards in shallow lower tray ─── */}
      {showDesktop && (
        <div className={`${mode === 'responsive' ? 'hidden md:block' : 'block'} relative w-full pb-2`}>
          {/* Subtle desk tray backdrop — shallow & translucent so doppelganger scene stays unobstructed */}
          <div className="relative max-w-5xl mx-auto px-6">
            <div className="absolute inset-x-4 bottom-0 h-[126px] lg:h-[138px] rounded-t-lg border-t border-white/[0.08] bg-gradient-to-t from-[#050708]/80 via-[#050708]/35 to-transparent pointer-events-none shadow-[0_-10px_28px_rgba(0,0,0,0.55)]" />
            <div className="absolute inset-x-4 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-[#F3EFE6]/20 to-transparent pointer-events-none" />

            <div className="relative z-10 grid grid-cols-5 gap-4 lg:gap-6 items-end pt-6 pb-3">
              {CHAPTER_CARDS.map((card) => {
                const isAnimating = animatingId === card.id;
                return (
                  <div
                    key={card.id}
                    tabIndex={0}
                    role="button"
                    aria-label={`${card.label} — ${card.microLabel}`}
                    onClick={() => handleNavigate(card.path, card.id)}
                    onKeyDown={(e) => handleKeyDown(e, card.path, card.id)}
                    className={`group relative h-[142px] lg:h-[158px] bg-[#F3EFE6] text-[#050708] cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[#C96A73] transition-all
                      ${!prefersReducedMotion ? 'duration-300 ease-out hover:-translate-y-4 hover:shadow-[0_18px_34px_rgba(0,0,0,0.75)] hover:rotate-0' : ''}
                      ${isAnimating && !prefersReducedMotion ? 'scale-105 -translate-y-6 opacity-0 duration-200 !z-50' : ''}
                      shadow-[0_6px_18px_rgba(0,0,0,0.55)]
                      border border-[#d2c7b1] rounded-sm rounded-tr-xl
                      flex flex-col justify-between p-2.5 lg:p-3
                      ${card.rotation}
                    `}
                    style={{
                      zIndex: isAnimating ? 50 : card.zIndex,
                      transformOrigin: 'bottom center',
                    }}
                  >
                    {card.clue}

                    {/* Paper line texture */}
                    <div
                      className="absolute inset-0 opacity-[0.045] pointer-events-none rounded-sm rounded-tr-xl"
                      style={{
                        backgroundImage:
                          'repeating-linear-gradient(transparent, transparent 2px, #000 2px, #000 3.5px)',
                        backgroundSize: '100% 3.5px',
                      }}
                    />

                    {/* Chapter Micro-Label styled cleanly inside each archival card */}
                    <div className="relative z-10 pt-1">
                      <span className="inline-block font-mono text-[9px] lg:text-[10px] tracking-[0.14em] text-[#0D4A56] font-bold uppercase border-b border-[#0D4A56]/25 pb-0.5">
                        {card.microLabel}
                      </span>
                    </div>

                    {/* Interactive Chapter Footer */}
                    <div className="relative z-10 space-y-1.5">
                      <div className="w-full bg-[#050708] text-[#F3EFE6] py-1.5 px-1.5 rounded-xs font-serif text-center uppercase tracking-widest text-[10px] lg:text-[11px] font-semibold shadow-sm transition-colors duration-200 group-hover:bg-[#0D4A56]">
                        {card.label}
                      </div>
                      <div className="text-center font-mono text-[8px] tracking-widest text-[#C96A73] uppercase opacity-80 group-hover:opacity-100">
                        OPEN CHAPTER →
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ─── Mobile (<768px): Horizontal scroll/snap carousel of 5 archival chapter cards ─── */}
      {showMobile && (
        <div className={`${mode === 'responsive' ? 'block md:hidden' : 'block'} w-full`}>
          <div
            className="flex overflow-x-auto snap-x snap-mandatory gap-4 px-5 pt-5 pb-3"
            style={{ WebkitOverflowScrolling: 'touch' }}
          >
            {CHAPTER_CARDS.map((card) => {
              const isAnimating = animatingId === card.id;
              return (
                <div
                  key={card.id}
                  tabIndex={0}
                  role="button"
                  aria-label={`${card.label} — ${card.microLabel}`}
                  onClick={() => handleNavigate(card.path, card.id)}
                  onKeyDown={(e) => handleKeyDown(e, card.path, card.id)}
                  className={`group relative snap-center shrink-0 w-[166px] min-h-[146px] bg-[#F3EFE6] text-[#050708] rounded-sm rounded-tr-xl border border-[#d2c7b1] shadow-[0_6px_16px_rgba(0,0,0,0.55)] p-3 flex flex-col justify-between cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#C96A73] transition-all
                    ${card.rotation}
                    ${!prefersReducedMotion ? 'duration-200 active:scale-[1.03] active:-translate-y-1.5' : ''}
                    ${isAnimating && !prefersReducedMotion ? '-translate-y-2 scale-[1.03] border-[#C96A73] z-30' : ''}
                  `}
                  style={{ transformOrigin: 'bottom center' }}
                >
                  {card.clue}

                  {/* Paper line texture */}
                  <div
                    className="absolute inset-0 opacity-[0.04] pointer-events-none rounded-sm rounded-tr-xl"
                    style={{
                      backgroundImage:
                        'repeating-linear-gradient(transparent, transparent 2px, #000 2px, #000 3.5px)',
                      backgroundSize: '100% 3.5px',
                    }}
                  />

                  {/* Micro-label */}
                  <div className="relative z-10 pt-1">
                    <span className="inline-block font-mono text-[9px] tracking-[0.12em] text-[#0D4A56] font-bold uppercase border-b border-[#0D4A56]/25 pb-0.5">
                      {card.microLabel}
                    </span>
                  </div>

                  {/* Chapter Title Pill */}
                  <div className="relative z-10 mt-3 space-y-1.5">
                    <div className="w-full bg-[#050708] text-[#F3EFE6] py-1.5 px-1.5 rounded-xs font-serif text-center uppercase tracking-widest text-[11px] font-bold shadow-xs">
                      {card.label}
                    </div>
                    <div className="text-center font-mono text-[8px] tracking-widest text-[#C96A73] uppercase">
                      OPEN CHAPTER →
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </nav>
  );
};
