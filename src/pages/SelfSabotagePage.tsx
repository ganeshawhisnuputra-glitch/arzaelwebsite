import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { useAudio } from '../context/AudioContext';
import { SELF_SABOTAGE_TRACKS, SELF_SABOTAGE_COVER_ART } from '../data/selfSabotageEra';
import { Track } from '../types/music';
import { Play, Pause, ExternalLink } from 'lucide-react';

export const SelfSabotagePage: React.FC = () => {
  const [selectedTrack, setSelectedTrack] = useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const { playTrack, state, togglePlay } = useAudio();
  const currentTrackId = state.currentTrack?.id;
  const isPlaying = state.isPlaying;

  const handlePlayButtonClick = (e: React.MouseEvent, track: Track) => {
    e.stopPropagation();
    setSelectedTrack(track.id);
    if (currentTrackId === track.id) {
      togglePlay();
    } else {
      playTrack(track);
    }
  };

  const handleCardClick = (track: Track) => {
    setSelectedTrack(track.id);
    if (currentTrackId === track.id) {
      togglePlay();
    } else {
      playTrack(track);
    }
  };

  return (
    <div className="min-h-screen bg-[#041D1E] text-[#F3EFE6] relative overflow-x-hidden font-sans selection:bg-[#C96A73] selection:text-[#050708]">
      {/* Ambient Abyssal Glow */}
      <div
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-700"
        style={{
          background:
            selectedTrack === 'track-the-car-hit'
              ? 'radial-gradient(circle at 50% 18%, rgba(13, 74, 86, 0.55) 0%, rgba(5, 7, 8, 0.96) 75%)'
              : 'radial-gradient(circle at 50% -5%, rgba(201, 106, 115, 0.18) 0%, transparent 60%)',
        }}
      />

      {/* Film-grain texture overlay */}
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-15"
        style={{
          backgroundImage:
            'url("data:image/svg+xml,%3Csvg width=\'100\' height=\'100\' viewBox=\'0 0 100 100\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.8\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100\' height=\'100\' filter=\'url(%23noise)\' opacity=\'0.5\'/%3E%3C/svg%3E")',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 md:pt-12 pb-[120px] flex flex-col items-center">
        {/* ─── Top Hero Artifact Showcase: New Album Artwork + Observation Statement ─── */}
        <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-center mb-14 bg-[#050708]/75 border border-[#0D4A56]/70 p-6 sm:p-8 rounded-xs shadow-[0_24px_60px_rgba(0,0,0,0.65)] backdrop-blur-sm">
          {/* Square Album Artwork */}
          <div className="md:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[300px] sm:max-w-[320px] aspect-square rounded-xs overflow-hidden border border-[#0D4A56] shadow-[0_12px_36px_rgba(0,0,0,0.8)] group">
              <img
                src={SELF_SABOTAGE_COVER_ART}
                alt="ARZAEL — SELF SABOTAGE Official Album Artwork"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_24px_rgba(0,0,0,0.5)]" />
            </div>
          </div>

          {/* Archival Header & Statement Block */}
          <div className="md:col-span-7 flex flex-col items-start text-left space-y-5">
            <div className="inline-flex items-center gap-2 border-b border-[#C96A73]/40 pb-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C96A73]" />
              <span className="text-[10px] tracking-[0.25em] font-mono uppercase text-[#C96A73]">
                OBSERVATION FILE // SS-2026
              </span>
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl text-[#F3EFE6] tracking-[0.12em] font-bold uppercase leading-none">
              SELF SABOTAGE
            </h1>

            <blockquote className="font-serif italic text-sm sm:text-base text-[#F3EFE6]/85 border-l-2 border-[#C96A73] pl-4 py-1 leading-relaxed mb-4">
              "I thought my biggest problems were the things happening to me. Then I started noticing the things I was doing to myself. This record came from there."
            </blockquote>

            <div className="pt-2 flex flex-wrap items-center gap-3 text-[10px] font-mono tracking-widest text-[#F3EFE6]/55 uppercase">
              <span>ARZAEL // 2026</span>
              <span className="text-[#0D4A56]">•</span>
              <span>DARK ELECTRO-POP</span>
              <span className="text-[#0D4A56]">•</span>
              <span className="text-[#C96A73]">04 CORE SINGLES</span>
            </div>
          </div>
        </div>

        {/* ─── Focused 2x2 Core Singles Grid ─── */}
        <section aria-label="Core Singles" className="w-full max-w-5xl mb-16">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-8 px-1 border-b border-[#0D4A56]/60 pb-3">
            <div className="flex items-center gap-2.5 flex-wrap">
              <span className="font-mono text-xs sm:text-sm tracking-[0.2em] text-[#F3EFE6] uppercase font-semibold">
                THE MAIN CHARACTERS FOR SELF SABOTAGE
              </span>
              <span className="font-mono text-[11px] text-[#C96A73] uppercase tracking-widest">
                [04 CORE SINGLES]
              </span>
            </div>
            <span className="font-mono text-[10px] text-[#F3EFE6]/50 tracking-wider uppercase">
              TAP PLAY TO STREAM MASTER AUDIO
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {SELF_SABOTAGE_TRACKS.map((track, i) => {
              const isSelected = currentTrackId === track.id || selectedTrack === track.id;
              const isCurrentPlaying = currentTrackId === track.id && isPlaying;
              const rotations = ['-rotate-[0.8deg]', 'rotate-[0.8deg]', 'rotate-[0.6deg]', '-rotate-[0.8deg]'];
              const baseRotation = rotations[i % rotations.length];
              const isLiar = track.id === 'track-liar';
              const isPromiseBreaker = track.id === 'track-promise-breaker';
              const isCarHit = track.id === 'track-the-car-hit';

              return (
                <div
                  key={track.id}
                  onClick={() => handleCardClick(track)}
                  tabIndex={0}
                  role="button"
                  aria-pressed={isCurrentPlaying}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleCardClick(track);
                    }
                  }}
                  className={`
                    relative bg-[#F3EFE6] text-[#050708] p-6 sm:p-7 shadow-2xl cursor-pointer select-none outline-none
                    border border-[#d5ccb8] rounded-xs flex flex-col justify-between min-h-[210px]
                    ${!prefersReducedMotion ? 'transition-all duration-300 ease-out' : ''}
                    ${
                      isSelected
                        ? 'z-20 -translate-y-1 rotate-0 shadow-[0_24px_48px_-10px_rgba(0,0,0,0.85)] ring-2 ring-[#C96A73]'
                        : `${baseRotation} z-10 hover:z-20 hover:-translate-y-1.5 hover:rotate-0 focus-visible:ring-2 focus-visible:ring-[#C96A73]`
                    }
                  `}
                >
                  {/* Subtle archival paper line texture */}
                  <div
                    className="absolute inset-0 opacity-[0.04] pointer-events-none"
                    style={{
                      backgroundImage:
                        'repeating-linear-gradient(transparent, transparent 2px, #000 2px, #000 3.5px)',
                      backgroundSize: '100% 3.5px',
                    }}
                  />

                  {/* Track-specific subtle physical detail */}
                  {isPromiseBreaker && (
                    <div
                      className="absolute inset-x-0 bottom-0 h-2 border-b-2 border-dashed border-[#C96A73]/70 pointer-events-none"
                      style={{
                        backgroundImage:
                          'repeating-linear-gradient(45deg, transparent, transparent 4px, rgba(201,106,115,0.2) 4px, rgba(201,106,115,0.2) 8px)',
                      }}
                    />
                  )}
                  {isCarHit && (
                    <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-xs opacity-15 bg-gradient-to-tr from-[#0D4A56]/40 to-transparent" />
                  )}

                  {/* Top metadata row */}
                  <div className="relative z-10">
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <div className="space-y-1">
                        <span className="font-mono text-[10px] text-[#0D4A56] uppercase tracking-[0.2em] font-bold block">
                          {track.itemNumber}
                        </span>
                        <span className="font-mono text-[10px] text-[#C96A73] uppercase tracking-widest font-semibold block">
                          {track.tag}
                        </span>
                      </div>

                      {/* Play/Pause trigger button */}
                      <button
                        type="button"
                        aria-label={isCurrentPlaying ? `Pause ${track.title}` : `Play ${track.title}`}
                        onClick={(e) => handlePlayButtonClick(e, track)}
                        className={`w-11 h-11 rounded-full flex items-center justify-center transition-all shrink-0 cursor-pointer shadow-md ${
                          isCurrentPlaying
                            ? 'bg-[#C96A73] text-[#050708] scale-105'
                            : 'bg-[#050708] text-[#F3EFE6] hover:bg-[#0D4A56]'
                        }`}
                      >
                        {isCurrentPlaying ? (
                          <Pause className="w-4 h-4 fill-current" />
                        ) : (
                          <Play className="w-4 h-4 fill-current ml-0.5" />
                        )}
                      </button>
                    </div>

                    {/* Track Title */}
                    {isLiar ? (
                      <div className="relative mb-2 select-none">
                        <span
                          aria-hidden="true"
                          className="font-serif font-bold text-xl sm:text-2xl tracking-wider text-[#050708]/25 absolute -top-0.5 -left-0.5 pointer-events-none transform -skew-x-3"
                        >
                          {track.title}
                        </span>
                        <h3 className="font-serif font-bold text-xl sm:text-2xl tracking-wider text-[#050708] relative z-10">
                          {track.title}
                        </h3>
                      </div>
                    ) : (
                      <h3 className="font-serif font-bold text-xl sm:text-2xl tracking-wider text-[#050708] mb-2">
                        {track.title}
                      </h3>
                    )}

                    {track.statement && (
                      <p className="font-serif italic text-xs sm:text-sm text-[#050708]/70 leading-relaxed">
                        "{track.statement}"
                      </p>
                    )}
                  </div>

                  {/* Card Footer: Playback status + Direct Spotify link */}
                  <div className="relative z-10 mt-6 pt-3 border-t border-[#050708]/15 flex items-center justify-between gap-2">
                    <span className="font-mono text-[9px] uppercase tracking-widest text-[#0D4A56] font-bold">
                      {isCurrentPlaying ? '● NOW PLAYING IN PLAYER' : 'MASTER WAV // READY'}
                    </span>

                    <a
                      href={track.spotifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-wider uppercase text-[#050708] hover:text-[#1DB954] font-bold transition-colors py-1 px-2 bg-[#050708]/5 hover:bg-[#050708] hover:text-[#F3EFE6] rounded-xs"
                    >
                      <span>FULL TRACK ON SPOTIFY ↗</span>
                      <ExternalLink className="w-2.5 h-2.5 hidden sm:inline" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ─── Workshop Proofs & Generators ─── */}
        <div className="w-full max-w-4xl border-t border-[#0D4A56]/60 pt-10">
          <div className="text-center mb-6">
            <span className="font-mono text-xs text-[#C96A73] tracking-widest uppercase">
              // WORKSHOP PROOFS & GENERATORS
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Link
              to="/self-sabotage/life-stevia"
              className="group relative bg-[#F3EFE6] text-[#050708] p-6 shadow-xl border border-[#d5ccb8] rotate-[-1deg] hover:rotate-0 hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 flex flex-col justify-between"
            >
              <div className="absolute top-2 right-2 px-2 py-0.5 bg-[#C96A73] text-[#050708] font-mono text-[9px] uppercase tracking-wider font-bold">
                FOLDED PROOF
              </div>
              <div>
                <span className="font-mono text-[10px] text-[#0D4A56] block uppercase tracking-widest mb-1">EXHIBIT A</span>
                <h4 className="font-serif font-bold text-xl tracking-wider mb-2">LIFE STEVIA POSTER GENERATOR</h4>
                <p className="font-serif italic text-xs text-[#050708]/75 leading-relaxed">
                  Generate your custom lyric & clinical aesthetic poster print.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-[#050708]/10 flex items-center justify-between text-xs font-mono font-bold tracking-wider text-[#0D4A56] group-hover:text-[#C96A73]">
                <span>UNFOLD PROOF</span>
                <span>→</span>
              </div>
            </Link>

            <Link
              to="/self-sabotage/profile-picture"
              className="group relative bg-[#072C2E] text-[#F3EFE6] p-6 shadow-xl border border-[#0D4A56] rotate-[1.5deg] hover:rotate-0 hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 flex flex-col justify-between"
            >
              <div className="absolute top-2 right-2 px-2 py-0.5 bg-[#0D4A56] text-[#F3EFE6] font-mono text-[9px] uppercase tracking-wider">
                OUROBOROS FRAME
              </div>
              <div>
                <span className="font-mono text-[10px] text-[#C96A73] block uppercase tracking-widest mb-1">EXHIBIT B</span>
                <h4 className="font-serif font-bold text-xl tracking-wider mb-2 text-[#F3EFE6]">PFP / AVATAR GENERATOR</h4>
                <p className="font-serif italic text-xs text-[#F3EFE6]/70 leading-relaxed">
                  Frame yourself inside the cyclical ouroboros mark.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-[#0D4A56] flex items-center justify-between text-xs font-mono font-bold tracking-wider text-[#C96A73] group-hover:text-[#F3EFE6]">
                <span>ENTER PHOTO BOOTH</span>
                <span>→</span>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
