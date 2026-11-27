import React, { useState, useRef, useCallback, useEffect } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { Copy, Check, ExternalLink } from 'lucide-react';

const OFFICIAL_RADIO_BIO =
  'ARZAEL is a 20-year-old Indonesian independent Dark Electro-Pop artist, songwriter, producer, and creative director. Following his debut album University101, ARZAEL enters a darker, high-concept chapter with SELF SABOTAGE—a psychological thriller universe exploring internal conflict, ego, and self-destruction through intimate vocals, cold electronic textures, and cinematic sub-bass.';

const EPK_DRIVE_URL =
  'https://drive.google.com/drive/folders/1ab17jKThcWgRuGBYD00lMOlHKram3vUk?usp=sharing';

export const AboutPage: React.FC = () => {
  const reducedMotion = useReducedMotion();
  const [cracked, setCracked] = useState(false);
  const [crackPos, setCrackPos] = useState({ x: 50, y: 50 });
  const [copiedBio, setCopiedBio] = useState(false);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const containerRef = useRef<HTMLDivElement>(null);
  const statementRef = useRef<HTMLDivElement>(null);
  const requestRef = useRef<number>(0);
  const targetParallax = useRef({ x: 0, y: 0 });
  const currentParallax = useRef({ x: 0, y: 0 });

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (reducedMotion || !containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      targetParallax.current = { x: x * 10, y: y * 10 };
    },
    [reducedMotion]
  );

  const updateParallax = useCallback(() => {
    currentParallax.current.x += (targetParallax.current.x - currentParallax.current.x) * 0.1;
    currentParallax.current.y += (targetParallax.current.y - currentParallax.current.y) * 0.1;
    setParallax({ x: currentParallax.current.x, y: currentParallax.current.y });
    requestRef.current = requestAnimationFrame(updateParallax);
  }, []);

  useEffect(() => {
    if (!reducedMotion) {
      requestRef.current = requestAnimationFrame(updateParallax);
    }
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [reducedMotion, updateParallax]);

  const handleMirrorClick = (e: React.MouseEvent | React.KeyboardEvent) => {
    if (cracked) return;
    if ('clientX' in e) {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      setCrackPos({ x, y });
    } else {
      setCrackPos({ x: 50, y: 50 });
    }
    setCracked(true);
  };

  const handleScrollToStatement = () => {
    statementRef.current?.scrollIntoView({
      behavior: reducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  const handleCopyBio = async () => {
    try {
      await navigator.clipboard.writeText(OFFICIAL_RADIO_BIO);
      setCopiedBio(true);
      setTimeout(() => setCopiedBio(false), 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = OFFICIAL_RADIO_BIO;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopiedBio(true);
      setTimeout(() => setCopiedBio(false), 2000);
    }
  };

  return (
    <div
      className="min-h-screen bg-[#041D1E] text-[#F3EFE6] font-sans selection:bg-[#C96A73] selection:text-[#050708] overflow-x-hidden flex flex-col items-center pb-[120px]"
      ref={containerRef}
      onMouseMove={handleMouseMove}
    >
      {/* ─── Compact Mirror Reflection & Open Statement Trigger (Zero excess vertical gap) ─── */}
      <div className="relative w-full max-w-4xl flex flex-col items-center justify-center px-4 pt-8 pb-8">
        <div
          className="relative w-full max-w-[240px] sm:max-w-[300px] aspect-[3/4] cursor-pointer overflow-hidden shadow-2xl transition-transform duration-700 ease-out border-4 border-[#0D4A56]/50 bg-[#050708]/60 rounded-t-[45%] rounded-b-xl"
          onClick={handleMirrorClick}
          role="button"
          tabIndex={0}
          aria-label={cracked ? 'Cracked mirror' : 'Click to interact with the mirror'}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handleMirrorClick(e);
            }
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[#0D4A56]/40 via-transparent to-[#041D1E]/80 mix-blend-overlay pointer-events-none z-10" />
          <div className="absolute top-0 left-0 w-full h-[200%] bg-gradient-to-b from-white/10 via-transparent to-transparent -rotate-45 pointer-events-none z-10 transform -translate-y-1/4" />

          <div
            className="absolute inset-0 opacity-45 transition-opacity duration-1000 saturate-50 contrast-125 mix-blend-luminosity"
            style={{
              transform: `translate(${parallax.x}px, ${parallax.y}px) scale(1.05)`,
            }}
          >
            <img
              src="/assets/brand/arzael-portrait.png"
              alt="Arzael Reflection"
              className="w-full h-full object-cover pointer-events-none"
            />
          </div>

          {cracked && (
            <div
              className={`absolute inset-0 z-20 pointer-events-none ${reducedMotion ? '' : 'animate-crack-appear'}`}
              style={{
                background: `radial-gradient(circle at ${crackPos.x}% ${crackPos.y}%, rgba(4,29,30,0.8) 0%, transparent 60%)`,
              }}
            >
              <svg className="absolute top-0 left-0 w-full h-full text-white/50 drop-shadow-md overflow-visible" preserveAspectRatio="none">
                <g stroke="currentColor" strokeWidth="1.5" fill="none" transform={`translate(${crackPos.x * 3} ${crackPos.y * 4}) scale(2)`}>
                  <path d="M0,0 L30,-70 L25,-150 M0,0 L60,-30 L120,-15 M0,0 L-45,60 L-75,120 M0,0 L-15,-90 L-60,-135 M0,0 L75,75 L135,180" className={reducedMotion ? '' : 'animate-draw-crack'} />
                  <path d="M0,0 L-75,-30 L-150,-15 M0,0 L15,90 L30,150 M0,0 L-120,60 M0,0 L120,-90" strokeWidth="0.75" className={reducedMotion ? '' : 'animate-draw-crack'} />
                  <path d="M30,-70 L50,-50 M-45,60 L-30,80 M75,75 L50,100" strokeWidth="0.5" className={reducedMotion ? '' : 'animate-draw-crack'} />
                </g>
              </svg>
            </div>
          )}

          <div
            className={`absolute inset-0 flex items-center justify-center p-6 z-30 transition-all duration-1000 delay-200 ${
              cracked ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
            }`}
          >
            <p className="font-serif text-[#C96A73] text-base sm:text-lg text-center leading-relaxed tracking-wider drop-shadow-2xl font-bold bg-[#050708]/75 p-3 rounded-xs backdrop-blur-sm">
              "I stopped trying to make myself easier to understand."
            </p>
          </div>
        </div>

        <div className="mt-6 flex justify-center z-30">
          <button
            onClick={handleScrollToStatement}
            className="px-7 py-2.5 bg-transparent border border-[#C96A73] text-[#C96A73] font-serif tracking-widest text-xs sm:text-sm hover:bg-[#C96A73] hover:text-[#050708] transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-[#C96A73] cursor-pointer"
          >
            OPEN THE STATEMENT ↓
          </button>
        </div>
      </div>

      {/* ─── Editorial Two-Column Statement + Official Press & Radio EPK ─── */}
      <div
        ref={statementRef}
        id="statement-section"
        className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 border-t border-[#0D4A56]/60 scroll-mt-20"
      >
        <div className="mb-8">
          <span className="font-mono text-[10px] tracking-[0.28em] text-[#C96A73] uppercase block mb-2">
            PATIENT DOSSIER // STATEMENT & PRESS KIT
          </span>
          <h1 className="font-serif text-3xl md:text-5xl text-[#C96A73] tracking-wider uppercase font-bold">
            SO, WHO IS ARZAEL?
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Artist Manifesto */}
          <div className="lg:col-span-6 space-y-6 font-sans text-base sm:text-lg text-[#F3EFE6]/90 leading-relaxed">
            <p className="text-2xl font-serif text-[#F3EFE6] font-semibold">
              Hi. I'm ARZAEL.
            </p>

            <p>
              I make pop music about things we're usually too embarrassed to admit.
            </p>

            <ul className="list-disc list-inside space-y-2.5 text-[#C96A73] pl-2 font-serif text-lg tracking-wide">
              <li><span className="text-[#F3EFE6]/85 font-sans text-base">Self-sabotage</span></li>
              <li><span className="text-[#F3EFE6]/85 font-sans text-base">Insecurity</span></li>
              <li><span className="text-[#F3EFE6]/85 font-sans text-base">Ego</span></li>
              <li><span className="text-[#F3EFE6]/85 font-sans text-base">Shame</span></li>
              <li><span className="text-[#F3EFE6]/85 font-sans text-base">Power</span></li>
              <li><span className="text-[#F3EFE6]/85 font-sans text-base">Being an outsider</span></li>
              <li><span className="text-[#F3EFE6]/85 font-sans text-base">Wanting to belong and hating that you want to belong</span></li>
            </ul>

            <p className="italic text-[#F3EFE6]/70 font-serif">
              Basically, all the fun stuff.
            </p>

            <p>
              I spent a lot of my life feeling like I didn't quite fit into the world around me.
              Eventually I stopped trying to make myself easier to understand.
            </p>

            <p className="text-2xl sm:text-3xl font-serif text-[#C96A73] pt-2 leading-tight">
              I started making a world of my own instead.
            </p>
          </div>

          {/* Right Column: Official Clinical Press & Radio EPK Dossier */}
          <aside className="lg:col-span-6 bg-[#050708]/90 border border-[#0D4A56] rounded-xs p-6 sm:p-8 shadow-2xl relative overflow-hidden">
            {/* Rose accent bar */}
            <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#0D4A56] via-[#C96A73] to-[#0D4A56]" />

            <div className="flex items-center justify-between border-b border-[#0D4A56]/60 pb-3 mb-5">
              <span className="font-mono text-[10px] tracking-[0.22em] text-[#C96A73] uppercase font-bold">
                OFFICIAL PRESS & RADIO EPK
              </span>
              <span className="font-mono text-[9px] tracking-widest text-[#F3EFE6]/45 uppercase">
                BROADCAST DOSSIER
              </span>
            </div>

            {/* Third-Person Bio */}
            <p className="font-sans text-sm sm:text-base text-[#F3EFE6]/90 leading-relaxed mb-6">
              {OFFICIAL_RADIO_BIO}
            </p>

            {/* Metadata Tags */}
            <div className="bg-[#041D1E]/90 border border-[#0D4A56]/60 p-4 rounded-xs space-y-2 mb-6 font-mono text-[11px] tracking-wider">
              <div className="flex flex-wrap gap-x-3 gap-y-1 text-[#F3EFE6]/85">
                <span><strong className="text-[#C96A73]">GENRE:</strong> Dark Electro-Pop / Alt-Pop</span>
                <span className="text-[#0D4A56]">|</span>
                <span><strong className="text-[#C96A73]">ORIGIN:</strong> Indonesia</span>
              </div>
              <div className="text-[#F3EFE6]/85">
                <strong className="text-[#C96A73]">FFO:</strong> Billie Eilish, The Weeknd, Lorde, Sevdaliza
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              {/* Action 1: Copy Bio */}
              <button
                type="button"
                onClick={handleCopyBio}
                className="w-full py-3 px-4 bg-[#072C2E] hover:bg-[#0D4A56] border border-[#0D4A56] hover:border-[#C96A73] text-xs font-mono tracking-[0.2em] uppercase text-[#F3EFE6] transition-all flex items-center justify-center gap-2 cursor-pointer rounded-xs"
              >
                {copiedBio ? (
                  <>
                    <Check className="w-4 h-4 text-[#C96A73]" />
                    <span className="text-[#C96A73] font-bold">COPIED TO CLIPBOARD ✓</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[#C96A73]" />
                    <span>COPY OFFICIAL RADIO BIO</span>
                  </>
                )}
              </button>

              {/* Action 2: Full EPK Google Drive Link */}
              <a
                href={EPK_DRIVE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-4 bg-[#C96A73] hover:bg-[#E8A5A9] text-[#050708] text-[11px] font-mono font-bold tracking-[0.15em] uppercase transition-all flex items-center justify-center gap-2 text-center rounded-xs shadow-lg"
              >
                <span>DOWNLOAD FULL EPK & BROADCAST ASSETS (WAV / MP3 / PRESS PHOTOS) ↗</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              </a>
            </div>
          </aside>
        </div>
      </div>

      <style
        dangerouslySetInnerHTML={{
          __html: `
            @keyframes draw-crack {
              from { stroke-dasharray: 0 1000; stroke-dashoffset: 0; opacity: 0; }
              to { stroke-dasharray: 1000 1000; stroke-dashoffset: 0; opacity: 1; }
            }
            @keyframes crack-appear {
              from { opacity: 0; }
              to { opacity: 1; }
            }
            .animate-draw-crack {
              animation: draw-crack 500ms ease-out forwards;
            }
            .animate-crack-appear {
              animation: crack-appear 400ms ease-out forwards;
            }
          `,
        }}
      />
    </div>
  );
};
