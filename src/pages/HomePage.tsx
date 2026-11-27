import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { DoppelgangerScene, DoppelgangerSceneHandle } from '../components/home/DoppelgangerScene';
import { CaseFileOrganizer } from '../components/home/CaseFileOrganizer';
import { OuroborosTransition } from '../components/common/OuroborosTransition';
import { SpotifySavePrompt } from '../components/home/SpotifySavePrompt';
import { useEntry } from '../context/EntryContext';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { socialLinks } from '../data/socialLinks';
import { Mail, Menu, X } from 'lucide-react';

export const HomePage: React.FC = () => {
  const { hasEntered, enterWorld } = useEntry();
  const navigate = useNavigate();
  const prefersReducedMotion = useReducedMotion();
  const [showIntro, setShowIntro] = useState(!hasEntered);
  const [menuOpen, setMenuOpen] = useState(false);

  // Playback refs for unified header audio/motion toggle button (no overlap!)
  const desktopSceneRef = useRef<DoppelgangerSceneHandle>(null);
  const mobileSceneRef = useRef<DoppelgangerSceneHandle>(null);
  const [isScenePlaying, setIsScenePlaying] = useState(false);

  const handlePlaybackChange = useCallback((playing: boolean) => {
    setIsScenePlaying(playing);
  }, []);

  // Sync when entry state changes externally
  useEffect(() => {
    if (hasEntered) setShowIntro(false);
  }, [hasEntered]);

  const handleIntroComplete = useCallback(() => {
    enterWorld();
    setShowIntro(false);
  }, [enterWorld]);

  const handleWriteToMe = () => {
    setMenuOpen(false);
    navigate('/letters?open=1', { state: { openLetter: true } });
  };

  // Snake intro gate
  if (showIntro) {
    return <OuroborosTransition onComplete={handleIntroComplete} />;
  }

  return (
    <div className="relative w-full h-[100dvh] overflow-hidden bg-[#050708]">
      {/* ─── DESKTOP COMPOSITION (md and up) ─── */}
      <div className="hidden md:flex flex-col w-full h-full relative overflow-hidden">
        {/* Fullscreen doppelganger background scene */}
        <DoppelgangerScene
          ref={desktopSceneRef}
          mode="desktop"
          showInlineControl={false}
          onPlaybackChange={handlePlaybackChange}
        />

        {/* Top desktop header: unified flex container with gap-[12px] preventing MENU / toggle collision */}
        <header className="absolute top-0 inset-x-0 z-30 px-6 lg:px-8 py-4 flex items-center justify-between gap-4 pointer-events-none">
          <Link
            to="/"
            className="pointer-events-auto flex items-center gap-2.5 group focus:outline-none focus:ring-1 focus:ring-[#C96A73] rounded-sm p-1 shrink-0 whitespace-nowrap"
          >
            <span className="font-serif text-lg tracking-[0.25em] font-semibold text-[#F3EFE6]/95 group-hover:text-[#C96A73] transition-colors drop-shadow-[0_1px_3px_rgba(0,0,0,0.8)]">
              ARZAEL
            </span>
            <span className="text-[9px] font-sans text-[#C96A73]/85 tracking-[0.2em] uppercase border-l border-[#F3EFE6]/25 pl-2.5 drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
              SELF SABOTAGE
            </span>
          </Link>

          {/* Single flex container: socials + MENU + circular motion/audio toggle with exact 12px gap */}
          <div className="pointer-events-auto flex items-center gap-[12px] shrink-0">
            {/* Desktop socials */}
            <div className="flex items-center gap-[12px]">
              <a
                href={socialLinks.tiktok.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="ARZAEL on TikTok"
                className="w-8 h-8 flex items-center justify-center text-[#F3EFE6]/50 hover:text-[#C96A73] transition-colors"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.31 0 .61.05.88.15V9.01a6.34 6.34 0 0 0-.88-.06A6.33 6.33 0 0 0 3 15.28a6.33 6.33 0 0 0 6.34 6.34 6.33 6.33 0 0 0 6.33-6.34V8.41a8.31 8.31 0 0 0 4.92 1.6V6.69z" />
                </svg>
              </a>
              <a
                href={socialLinks.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="ARZAEL on Instagram"
                className="w-8 h-8 flex items-center justify-center text-[#F3EFE6]/50 hover:text-[#C96A73] transition-colors"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href={socialLinks.spotify.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="ARZAEL on Spotify"
                className="w-8 h-8 flex items-center justify-center text-[#F3EFE6]/50 hover:text-[#C96A73] transition-colors"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm4.586 14.424a.623.623 0 0 1-.858.208c-2.35-1.436-5.308-1.76-8.792-.963a.625.625 0 1 1-.277-1.219c3.81-.87 7.078-.497 9.719 1.116.31.189.41.59.208.858zm1.224-2.724a.782.782 0 0 1-1.077.257c-2.69-1.654-6.79-2.132-9.971-1.166a.782.782 0 1 1-.456-1.496c3.633-1.103 8.148-.568 11.247 1.328.373.228.492.716.257 1.077zm.105-2.836C14.692 8.92 8.397 8.71 4.75 9.818a.938.938 0 1 1-.544-1.794c4.19-1.272 11.143-1.031 15.118 1.33a.938.938 0 0 1-.41 1.762.92.92 0 0 1-.999-.252z" />
                </svg>
              </a>
            </div>

            <button
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              className="px-3.5 py-1.5 text-[10px] font-sans tracking-[0.2em] uppercase text-[#F3EFE6]/85 hover:text-[#F3EFE6] border border-[#F3EFE6]/20 hover:border-[#C96A73]/60 bg-[#050708]/60 backdrop-blur-sm rounded-sm transition-all cursor-pointer flex items-center gap-1.5 whitespace-nowrap"
            >
              <Menu className="w-3.5 h-3.5" />
              <span>MENU</span>
            </button>

            {!prefersReducedMotion && (
              <button
                onClick={() => desktopSceneRef.current?.toggleMotion()}
                aria-label={isScenePlaying ? 'Pause background video' : 'Play background video'}
                className="w-9 h-9 flex items-center justify-center rounded-full bg-[#050708]/70 backdrop-blur-sm border border-[#0D4A56]/70 text-[#F3EFE6]/75 hover:text-[#F3EFE6] hover:border-[#C96A73] transition-all cursor-pointer shrink-0"
              >
                {isScenePlaying ? (
                  <svg width="11" height="11" viewBox="0 0 12 12" fill="currentColor">
                    <rect x="1" y="1" width="3.5" height="10" rx="0.5" />
                    <rect x="7.5" y="1" width="3.5" height="10" rx="0.5" />
                  </svg>
                ) : (
                  <svg width="11" height="11" viewBox="0 0 12 12" fill="currentColor">
                    <polygon points="2,0 12,6 2,12" />
                  </svg>
                )}
              </button>
            )}
          </div>
        </header>

        {/* Desktop case-file organizer — 5 evenly spaced archival cards above sticky player */}
        <div className="absolute bottom-[74px] inset-x-0 z-20 animate-fade-in">
          <CaseFileOrganizer mode="desktop" />
        </div>
      </div>

      {/* ─── MOBILE COMPOSITION (under md) ─── */}
      <div className="flex md:hidden flex-col w-full h-[100dvh] overflow-y-auto bg-[#050708]">
        {/* Mobile Header: unified flex bar with 12px gap on right controls */}
        <header className="sticky top-0 z-30 px-4 py-3 flex items-center justify-between gap-3 bg-[#050708]/95 backdrop-blur-md border-b border-[#0D4A56]/40 shrink-0">
          <Link
            to="/"
            className="flex items-center gap-2 group focus:outline-none focus:ring-1 focus:ring-[#C96A73] rounded-sm shrink-0 whitespace-nowrap"
          >
            <span className="font-serif text-base tracking-[0.25em] font-semibold text-[#F3EFE6]/95 group-hover:text-[#C96A73] transition-colors">
              ARZAEL
            </span>
            <span className="text-[8px] font-sans text-[#C96A73]/85 tracking-[0.2em] uppercase border-l border-[#F3EFE6]/20 pl-2">
              SELF SABOTAGE
            </span>
          </Link>

          <div className="flex items-center gap-[12px] shrink-0">
            <button
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              className="px-3 py-1.5 text-[10px] font-sans tracking-[0.2em] uppercase text-[#F3EFE6]/85 border border-[#F3EFE6]/20 bg-[#0D4A56]/30 rounded-xs flex items-center gap-1.5 cursor-pointer active:scale-95 transition-transform"
            >
              <Menu className="w-3 h-3 text-[#C96A73]" />
              <span>MENU</span>
            </button>

            {!prefersReducedMotion && (
              <button
                onClick={() => mobileSceneRef.current?.toggleMotion()}
                aria-label={isScenePlaying ? 'Pause scene video' : 'Play scene video'}
                className="w-8 h-8 flex items-center justify-center rounded-full bg-[#050708]/80 border border-[#0D4A56]/70 text-[#F3EFE6]/80 hover:text-[#F3EFE6] transition-all cursor-pointer shrink-0"
              >
                {isScenePlaying ? (
                  <svg width="10" height="10" viewBox="0 0 12 12" fill="currentColor">
                    <rect x="1.5" y="1" width="3" height="10" rx="0.5" />
                    <rect x="7.5" y="1" width="3" height="10" rx="0.5" />
                  </svg>
                ) : (
                  <svg width="10" height="10" viewBox="0 0 12 12" fill="currentColor">
                    <polygon points="2,0 12,6 2,12" />
                  </svg>
                )}
              </button>
            )}
          </div>
        </header>

        {/* Upper 16:9 dedicated scene viewport: object-contain, never covered by cards */}
        <div className="w-full shrink-0 border-b border-[#0D4A56]/35 bg-[#050708]">
          <DoppelgangerScene
            ref={mobileSceneRef}
            mode="mobile"
            showInlineControl={false}
            onPlaybackChange={handlePlaybackChange}
          />
        </div>

        {/* Horizontal scroll/snap carousel of 5 archival chapter cards beneath scene, with 120px bottom clearance */}
        <div className="w-full pt-5 pb-[120px] flex flex-col">
          <div className="flex items-center justify-between px-5 mb-1">
            <span className="text-[9px] font-mono tracking-[0.25em] text-[#C96A73] uppercase flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C96A73] inline-block animate-pulse" />
              ARCHIVAL CHAPTERS
            </span>
            <span className="text-[8px] font-mono text-[#F3EFE6]/45 uppercase tracking-widest">
              SWIPE [05 FILES] ↔
            </span>
          </div>
          <CaseFileOrganizer mode="mobile" />
        </div>
      </div>

      {/* ─── Spotify Save Prompt (shows after intro completes) ─── */}
      <SpotifySavePrompt show={!showIntro} />

      {/* ─── Overlay Menu Drawer (No SHOP) ─── */}
      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Navigation Menu"
          className="fixed inset-0 z-50 bg-[#050708]/95 backdrop-blur-md flex flex-col animate-fade-in overflow-y-auto pb-20"
        >
          <div className="flex items-center justify-between px-6 py-5 border-b border-[#0D4A56]/40">
            <span className="font-serif text-lg tracking-[0.25em] text-[#F3EFE6]">ARZAEL</span>
            <button
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
              className="p-2 text-[#F3EFE6]/70 hover:text-[#F3EFE6] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="flex-1 flex flex-col justify-center px-8 space-y-6 py-6">
            {[
              { label: 'SELF SABOTAGE', path: '/self-sabotage', desc: '01 // The record' },
              { label: 'WATCH', path: '/watch', desc: '02 // Visual reels' },
              { label: 'ARCHIVE', path: '/archive', desc: '03 // Era files' },
              { label: 'LETTERS', path: '/letters', desc: '04 // Unsent notes' },
              { label: 'ABOUT', path: '/about', desc: '05 // Press & EPK' },
            ].map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMenuOpen(false)}
                className="group flex items-center justify-between py-2 border-b border-[#0D4A56]/30 hover:border-[#C96A73]/50 transition-colors"
              >
                <span className="font-serif text-2xl sm:text-3xl text-[#F3EFE6] group-hover:text-[#C96A73] transition-colors tracking-wide">
                  {item.label}
                </span>
                <span className="text-[10px] font-mono text-[#F3EFE6]/40 tracking-widest uppercase">
                  {item.desc}
                </span>
              </Link>
            ))}
          </nav>

          <div className="px-8 py-6 border-t border-[#0D4A56]/40 space-y-4">
            <button
              onClick={handleWriteToMe}
              className="w-full py-3 border border-[#C96A73]/70 text-xs font-sans tracking-[0.2em] uppercase text-[#C96A73] hover:bg-[#C96A73] hover:text-[#050708] transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>WRITE TO ME</span>
            </button>

            <div className="flex items-center justify-center gap-4 text-[10px] font-sans text-[#F3EFE6]/45 tracking-widest uppercase">
              <a href={socialLinks.tiktok.url} target="_blank" rel="noopener noreferrer" className="hover:text-[#C96A73] transition-colors">
                TIKTOK
              </a>
              <span className="text-[#0D4A56]">·</span>
              <a href={socialLinks.instagram.url} target="_blank" rel="noopener noreferrer" className="hover:text-[#C96A73] transition-colors">
                INSTAGRAM
              </a>
              <span className="text-[#0D4A56]">·</span>
              <a href={socialLinks.spotify.url} target="_blank" rel="noopener noreferrer" className="hover:text-[#C96A73] transition-colors">
                SPOTIFY
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
