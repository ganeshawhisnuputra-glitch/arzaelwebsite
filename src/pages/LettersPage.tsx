import React, { useState, useEffect } from 'react';
import { useLocation, useSearchParams } from 'react-router-dom';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { X, Mail, Check } from 'lucide-react';

export const LettersPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const [envelopeOpen, setEnvelopeOpen] = useState<boolean>(() => {
    const state = location.state as { openLetter?: boolean } | null;
    return searchParams.get('open') === '1' || Boolean(state?.openLetter);
  });
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const reducedMotion = useReducedMotion();

  // Auto-open when user navigates via "WRITE TO ME" from navbar or drawer
  useEffect(() => {
    const state = location.state as { openLetter?: boolean } | null;
    if (searchParams.get('open') === '1' || state?.openLetter) {
      setEnvelopeOpen(true);
    }
  }, [searchParams, location.state]);

  // Allow Escape to close opened letter cleanly
  useEffect(() => {
    if (!envelopeOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setEnvelopeOpen(false);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [envelopeOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) return;
    setSubmitted(true);
  };

  return (
    <div className="relative min-h-screen bg-[#041D1E] text-[#F3EFE6] overflow-x-hidden flex flex-col items-center pt-10 md:pt-14 pb-[120px] px-4 selection:bg-[#C96A73] selection:text-[#050708]">
      {/* Ambient lamp glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full pointer-events-none mix-blend-screen opacity-25 blur-[100px]"
        style={{
          background: 'radial-gradient(circle, #C4956A 0%, transparent 70%)',
          animation: reducedMotion ? 'none' : 'flicker 4s infinite alternate ease-in-out',
        }}
      />

      {/* Desk gradient */}
      <div className="absolute bottom-0 left-0 w-full h-[55vh] bg-gradient-to-t from-[#050708] via-[#0D4A56]/40 to-transparent pointer-events-none" />

      {/* Main Layout Container */}
      <div className="relative z-10 w-full max-w-5xl flex flex-col items-center">
        {/* Heading */}
        <div className="mb-10 text-center">
          <span className="inline-block font-mono text-[10px] tracking-[0.28em] text-[#C96A73] uppercase mb-2">
            DISPATCH // PRIVATE CORRESPONDENCE
          </span>
          <h1 className="font-serif text-3xl md:text-5xl text-[#F3EFE6] tracking-wider mb-2 drop-shadow-md">
            THE DESK
          </h1>
          <p className="font-sans text-sm md:text-base text-[#F3EFE6]/70">
            Leave a forwarding address. No algorithm between us.
          </p>
        </div>

        {/* Desktop & Mobile Grid: Envelope Center Stage + Cleanly Separated Surrounding Cards */}
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Community Object (ARZAEL MEME PACK) */}
          <div className="order-2 lg:order-1 lg:col-span-3 flex justify-center">
            <a
              href="https://whatsapp.com/channel/0029VbDDRbVAYlUJFTdpbt0e"
              target="_blank"
              rel="noopener noreferrer"
              className={`block w-60 bg-[#F3EFE6] text-[#050708] p-3.5 rotate-[-3deg] ${
                reducedMotion
                  ? ''
                  : 'transition-transform duration-300 hover:rotate-0 hover:-translate-y-2 hover:shadow-2xl'
              } shadow-xl border border-[#C4956A]/30 focus:outline-none focus:ring-2 focus:ring-[#C96A73]`}
              aria-label="ARZAEL MEME PACK"
            >
              <div className="flex gap-2 mb-2.5">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="w-full h-11 bg-[#0D4A56]/20 border border-[#0D4A56]/30 rounded-xs" />
                ))}
              </div>
              <div className="font-mono text-[10px] font-bold text-[#0D4A56] border-b border-[#050708]/15 pb-1 mb-1 tracking-widest">
                ARZAEL MEME PACK
              </div>
              <div className="font-serif text-sm font-bold text-[#050708]">
                TAKE THE MEMES &rarr;
              </div>
            </a>
          </div>

          {/* Center State-Machine Sealed Envelope (State 1: Closed Only — NO hidden required forms in DOM!) */}
          <div className="order-1 lg:order-2 lg:col-span-6 flex flex-col items-center justify-center">
            <button
              type="button"
              onClick={() => setEnvelopeOpen(true)}
              className="group relative w-full max-w-[380px] h-[230px] bg-[#E6DBC4] rounded-sm border border-[#c9ba98] shadow-[0_18px_40px_rgba(0,0,0,0.65)] overflow-hidden focus:outline-none focus:ring-2 focus:ring-[#C96A73] cursor-pointer transition-transform duration-300 hover:-translate-y-1.5"
              aria-expanded={envelopeOpen}
              aria-label="Click to unseal letter"
            >
              {/* Sealed triangular top flap cleanly above label */}
              <svg
                viewBox="0 0 400 130"
                preserveAspectRatio="none"
                className="w-full h-[115px] drop-shadow-md transition-transform duration-300 origin-top group-hover:scale-y-95"
              >
                <polygon points="0,0 400,0 200,125" fill="#D5C6A3" />
                <polyline points="0,0 200,125 400,0" fill="none" stroke="#B7A680" strokeWidth="2" />
              </svg>

              {/* Wax Seal / Stamp Mark cleanly at flap vertex */}
              <div className="absolute top-[88px] left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-[#C96A73] border-2 border-[#8F3D46] shadow-md flex items-center justify-center pointer-events-none group-hover:scale-110 transition-transform">
                <Mail className="w-4 h-4 text-[#050708]" />
              </div>

              {/* Crisp Label BELOW flap — flap never cuts across text */}
              <div className="absolute bottom-5 inset-x-0 flex flex-col items-center justify-center px-4 text-center pointer-events-none">
                <span className="font-mono text-[11px] font-bold tracking-[0.22em] text-[#050708] uppercase bg-[#F3EFE6]/90 px-3 py-1 border border-[#0D4A56]/30 shadow-xs">
                  CLICK TO UNSEAL LETTER
                </span>
                <span className="font-serif italic text-[11px] text-[#050708]/60 mt-1.5">
                  A Note to the Unsent
                </span>
              </div>
            </button>
          </div>

          {/* Right Community Objects (HOUSE OF ZAELION + FIND THE OTHERS) */}
          <div className="order-3 lg:col-span-3 flex flex-col sm:flex-row lg:flex-col gap-6 items-center justify-center">
            <a
              href="https://whatsapp.com/channel/0029VbD8NKK96H4Qk6zjml2n"
              target="_blank"
              rel="noopener noreferrer"
              className={`group block w-52 bg-[#F9F4E8] text-[#050708] p-4 shadow-xl border border-[#d6ccb4] rotate-[2.5deg] ${
                reducedMotion
                  ? ''
                  : 'transition-transform duration-300 hover:rotate-0 hover:-translate-y-2'
              } focus:outline-none focus:ring-2 focus:ring-[#C96A73] relative`}
              aria-label="WHATSAPP — HOUSE OF ZAELION"
            >
              <div className="font-serif text-sm font-bold border-b border-[#050708]/20 pb-1.5 mb-2">
                WHATSAPP
              </div>
              <div className="font-mono text-[10px] font-bold text-[#0D4A56] tracking-wider">
                HOUSE OF ZAELION
              </div>
              <div className="font-serif text-xs mt-3 text-[#C96A73] font-bold group-hover:text-[#050708] transition-colors">
                ENTER THE HOUSE &rarr;
              </div>
            </a>

            <a
              href="https://www.instagram.com/channel/AbZgkI631L4FVv90/"
              target="_blank"
              rel="noopener noreferrer"
              className={`block w-44 bg-[#F3EFE6] text-[#050708] p-2.5 pb-4 shadow-xl border border-[#d6ccb4] rotate-[-4deg] ${
                reducedMotion
                  ? ''
                  : 'transition-transform duration-300 hover:rotate-0 hover:-translate-y-2'
              } focus:outline-none focus:ring-2 focus:ring-[#C96A73]`}
              aria-label="FIND THE OTHERS Instagram"
            >
              <div className="w-full h-20 bg-[#050708] mb-2 relative overflow-hidden flex items-center justify-center border border-[#0D4A56]/60">
                <div className="w-7 h-7 rounded-full border-2 border-[#C96A73]/70 flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-[#C96A73]" />
                </div>
              </div>
              <div className="font-serif text-xs text-center font-bold tracking-wider">
                FIND THE OTHERS
              </div>
            </a>
          </div>
        </div>
      </div>

      {/* ─── State 2: Opened Letter Elevated Sheet (z-index: 50, cleanly above all background elements) ─── */}
      {envelopeOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="letter-sheet-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setEnvelopeOpen(false);
          }}
          className="fixed inset-0 z-50 bg-[#050708]/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-fade-in"
        >
          <div className="relative w-full max-w-lg bg-[#F3EFE6] text-[#050708] p-6 sm:p-10 shadow-[0_30px_70px_rgba(0,0,0,0.9)] border-2 border-[#d1c5a5] rounded-xs">
            {/* Clear CLOSE LETTER [×] button */}
            <button
              type="button"
              onClick={() => setEnvelopeOpen(false)}
              aria-label="Close letter"
              className="absolute top-4 right-4 px-2.5 py-1 bg-[#050708] text-[#F3EFE6] hover:bg-[#C96A73] hover:text-[#050708] font-mono text-[10px] tracking-widest uppercase transition-colors flex items-center gap-1 cursor-pointer rounded-xs"
            >
              <span>CLOSE LETTER</span>
              <X className="w-3.5 h-3.5" />
            </button>

            <span className="font-mono text-[10px] text-[#0D4A56] tracking-[0.25em] uppercase block mb-2 font-bold">
              // UNSEALED CORRESPONDENCE
            </span>
            <h2
              id="letter-sheet-title"
              className="font-serif text-2xl sm:text-3xl text-[#050708] mb-4 font-bold tracking-wide"
            >
              A Note to the Unsent
            </h2>

            {submitted ? (
              <div className="py-6 space-y-4 animate-fade-in border-t border-[#050708]/15">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#0D4A56] text-[#F3EFE6] font-mono text-[10px] tracking-widest uppercase">
                  <Check className="w-3.5 h-3.5 text-[#C96A73]" />
                  <span>FORWARDING ADDRESS RECORDED</span>
                </div>
                <p className="font-serif text-lg text-[#050708]">
                  You’re in. I’ll write when something real happens.
                </p>
                <p className="font-mono text-xs text-[#050708]/60">
                  Address: {email}
                </p>
              </div>
            ) : (
              <>
                <p className="font-serif italic text-sm text-[#050708]/80 leading-relaxed mb-6 border-l-2 border-[#C96A73] pl-3">
                  Social media feels like screaming in a crowded room. Leave your address if you want letters about the songs, unfinished thoughts, and things I won't post publicly.
                </p>

                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <div>
                    <label
                      htmlFor="letter-address-email"
                      className="font-mono text-[10px] uppercase tracking-widest text-[#0D4A56] font-bold block mb-2"
                    >
                      Email address:
                    </label>
                    <input
                      id="letter-address-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="where should I send it?"
                      required
                      autoFocus
                      className="w-full bg-white/60 border border-[#050708]/25 px-3.5 py-3 text-[#050708] font-serif placeholder:text-[#050708]/40 focus:outline-none focus:border-[#0D4A56] focus:ring-1 focus:ring-[#0D4A56] transition-colors"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 font-mono text-xs font-bold tracking-[0.22em] uppercase text-[#F3EFE6] bg-[#050708] hover:bg-[#0D4A56] transition-colors focus:outline-none focus:ring-2 focus:ring-[#C96A73] cursor-pointer"
                  >
                    WRITE TO ME →
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}

      <style
        dangerouslySetInnerHTML={{
          __html: `
            @keyframes flicker {
              0%, 100% { opacity: 0.2; }
              30% { opacity: 0.3; }
              70% { opacity: 0.16; }
              80% { opacity: 0.32; }
            }
          `,
        }}
      />
    </div>
  );
};
