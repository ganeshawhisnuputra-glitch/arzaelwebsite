import React, { useState, useEffect, useRef } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { Play, ExternalLink, ChevronLeft, ChevronRight } from 'lucide-react';

interface VideoItem {
  id: string;
  title: string;
  subtitle: string;
  youtubeId: string;
  officialUrl: string;
}

const VIDEOS: VideoItem[] = [
  {
    id: 'the-car-hit-mv',
    title: 'THE CAR HIT (BE A DICK)',
    subtitle: 'Official Music Video',
    youtubeId: 'ksygs9Pwruc',
    officialUrl: 'https://youtu.be/ksygs9Pwruc?si=U9DU9fduhnagJ4Oa',
  },
  {
    id: 'promise-breaker-mv',
    title: 'PROMISE BREAKER',
    subtitle: 'Official Visual',
    youtubeId: '3bDUd9q_85U',
    officialUrl: 'https://youtu.be/3bDUd9q_85U?si=Cp6Hi0TtOVO9h_Bp',
  },
  {
    id: 'leaked-cctv',
    title: 'LEAKED CCTV',
    subtitle: 'Me Destroying My Own Life',
    youtubeId: 'mQpzK48OwFM',
    officialUrl: 'https://youtu.be/mQpzK48OwFM?si=llGucW0ojrKvDtGi',
  },
  {
    id: 'seniority-mv',
    title: 'SENIORITY',
    subtitle: 'Official Music Video',
    youtubeId: 'pVi__x5bDTo',
    officialUrl: 'https://www.youtube.com/watch?v=pVi__x5bDTo',
  },
  {
    id: 'top-one-mv',
    title: 'TOP ONE',
    subtitle: 'Official Music Video',
    youtubeId: 'pvZCg6_PBxY',
    officialUrl: 'https://www.youtube.com/watch?v=pvZCg6_PBxY',
  },
];

/** Smart YouTube thumbnail handler: prevents 120px gray placeholder */
function getSmartThumbnailHandlers(videoId: string) {
  const fallbackSrc = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
  return {
    src: `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`,
    onLoad: (e: React.SyntheticEvent<HTMLImageElement>) => {
      const img = e.currentTarget;
      if (img.naturalWidth <= 120 && !img.src.includes('hqdefault.jpg')) {
        img.src = fallbackSrc;
      }
    },
    onError: (e: React.SyntheticEvent<HTMLImageElement>) => {
      const img = e.currentTarget;
      if (!img.src.includes('hqdefault.jpg')) {
        img.src = fallbackSrc;
      }
    },
  };
}

export const WatchPage: React.FC = () => {
  const [activeVideo, setActiveVideo] = useState<VideoItem>(VIDEOS[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [hasLoadError, setHasLoadError] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const transitionTimeoutRef = useRef<number | null>(null);
  const filmstripRef = useRef<HTMLDivElement>(null);

  const handleSelectVideo = (video: VideoItem) => {
    setHasLoadError(false);
    window.dispatchEvent(new CustomEvent('arzael:pause-site-audio'));

    if (activeVideo.id === video.id) {
      setIsPlaying(true);
      return;
    }

    if (prefersReducedMotion) {
      setActiveVideo(video);
      setIsPlaying(true);
      return;
    }

    setIsTransitioning(true);
    if (transitionTimeoutRef.current) clearTimeout(transitionTimeoutRef.current);
    transitionTimeoutRef.current = window.setTimeout(() => {
      setActiveVideo(video);
      setIsPlaying(true);
      setIsTransitioning(false);
    }, 260);
  };

  useEffect(() => {
    const handlePauseYouTube = () => {
      setIsPlaying(false);
    };
    window.addEventListener('arzael:pause-youtube-video', handlePauseYouTube);
    return () => {
      window.removeEventListener('arzael:pause-youtube-video', handlePauseYouTube);
      if (transitionTimeoutRef.current) clearTimeout(transitionTimeoutRef.current);
    };
  }, []);

  const handleStartPlayback = () => {
    window.dispatchEvent(new CustomEvent('arzael:pause-site-audio'));
    setIsPlaying(true);
  };

  const scrollFilmstrip = (direction: 'left' | 'right') => {
    if (!filmstripRef.current) return;
    const distance = direction === 'left' ? -320 : 320;
    filmstripRef.current.scrollBy({ left: distance, behavior: 'smooth' });
  };

  const heroThumbProps = getSmartThumbnailHandlers(activeVideo.youtubeId);

  return (
    <div className="min-h-screen bg-[#041D1E] flex flex-col items-center pt-6 md:pt-8 pb-[120px] overflow-x-hidden font-sans text-[#F3EFE6]">
      <style>{`
        @keyframes flicker {
          0%, 100% { opacity: 0.12; }
          25% { opacity: 0.18; }
          50% { opacity: 0.08; }
          75% { opacity: 0.15; }
        }
        .projector-cone {
          background: linear-gradient(to bottom, rgba(243, 239, 230, 0.15) 0%, rgba(243, 239, 230, 0) 100%);
          clip-path: polygon(45% 0, 55% 0, 100% 100%, 0 100%);
          animation: ${prefersReducedMotion ? 'none' : 'flicker 0.15s infinite'};
        }
        .film-sprockets-top, .film-sprockets-bottom {
          height: 14px;
          background-color: #050708;
          background-image: radial-gradient(circle at center, #041D1E 3.5px, transparent 4px);
          background-size: 18px 14px;
          background-repeat: repeat-x;
        }
        .custom-scrollbar::-webkit-scrollbar {
          height: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #041D1E;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #0D4A56;
          border-radius: 4px;
        }
      `}</style>

      {/* Screen Area */}
      <div className="relative w-full max-w-3xl px-4 mb-6 flex flex-col items-center z-10">
        {/* Projector Light Cone */}
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[140%] max-w-[600px] h-[300px] projector-cone pointer-events-none -z-10" />

        {/* Screen Frame */}
        <div
          className={`w-full aspect-video bg-[#050708] rounded-xs border-[6px] md:border-[10px] border-[#0D4A56] shadow-[0_0_50px_rgba(201,106,115,0.16)] relative overflow-hidden flex flex-col items-center justify-center ring-1 ring-[#041D1E] transition-all duration-300 ${
            isTransitioning ? 'opacity-40 scale-[0.98]' : 'opacity-100 scale-100'
          }`}
        >
          {isPlaying ? (
            <div className="w-full h-full bg-[#050708] relative">
              <iframe
                key={activeVideo.youtubeId}
                src={`https://www.youtube.com/embed/${activeVideo.youtubeId}?autoplay=1`}
                title={`${activeVideo.title} — ${activeVideo.subtitle}`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                onError={() => setHasLoadError(true)}
                className="w-full h-full border-0"
              />
            </div>
          ) : (
            <div className="relative w-full h-full group">
              <img
                key={activeVideo.youtubeId}
                {...heroThumbProps}
                alt={`${activeVideo.title} thumbnail`}
                className="w-full h-full object-cover opacity-85 group-hover:opacity-100 transition-opacity duration-500"
              />

              <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 group-hover:bg-black/20 transition-all duration-300">
                <button
                  onClick={handleStartPlayback}
                  className="w-16 h-16 bg-[#C96A73] rounded-full flex items-center justify-center text-[#050708] hover:scale-110 hover:shadow-[0_0_30px_rgba(201,106,115,0.6)] transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-[#F3EFE6] cursor-pointer"
                  aria-label={`Play ${activeVideo.title}`}
                >
                  <Play size={30} className="ml-1 text-[#050708]" fill="currentColor" />
                </button>
                <span className="text-[10px] font-mono tracking-widest text-[#F3EFE6] uppercase mt-3 bg-black/70 px-2.5 py-0.5 rounded-xs border border-[#0D4A56]/60">
                  LOAD PROJECTOR GATE
                </span>
              </div>
            </div>
          )}

          {hasLoadError && (
            <div className="absolute inset-0 bg-[#041D1E]/95 flex flex-col items-center justify-center p-6 text-center z-20">
              <p className="font-serif text-base text-[#C96A73] mb-2">
                {activeVideo.title} — {activeVideo.subtitle}
              </p>
              <p className="font-sans text-xs text-[#F3EFE6]/70 mb-4">
                Playback could not be loaded directly in the gate.
              </p>
              <a
                href={activeVideo.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 border border-[#C96A73] text-[#C96A73] font-mono text-xs uppercase tracking-wider hover:bg-[#C96A73] hover:text-[#050708] transition-colors flex items-center gap-1.5"
              >
                <span>WATCH ON YOUTUBE</span>
                <ExternalLink size={12} />
              </a>
            </div>
          )}

          <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_50px_rgba(243,239,230,0.05)]" />
        </div>

        {/* Video Info under Screen */}
        <div className="mt-4 text-center max-w-xl">
          <h1 className="font-display text-2xl md:text-3xl text-[#F3EFE6] tracking-wider mb-1 drop-shadow-md">
            {activeVideo.title}
          </h1>
          <div className="flex items-center justify-center gap-3">
            <p className="font-serif text-[#C96A73] tracking-[0.2em] uppercase text-xs md:text-sm">
              {activeVideo.subtitle}
            </p>
            <a
              href={activeVideo.officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[10px] font-mono text-[#F3EFE6]/55 hover:text-[#C96A73] inline-flex items-center gap-1 uppercase tracking-wider"
            >
              <span>YOUTUBE</span>
              <ExternalLink size={10} />
            </a>
          </div>
        </div>
      </div>

      {/* Film Strip Area with Left/Right Scroll Arrows */}
      <div className="w-full px-0 md:px-8 mt-2 max-w-[1060px]">
        <div className="flex items-center justify-between mb-2 px-4">
          <h3 className="font-serif text-xs tracking-[0.2em] text-[#F3EFE6]/70 uppercase">
            Select a Reel [{VIDEOS.length} VISUALS]
          </h3>
          <a
            href="https://www.youtube.com/@arzaelworld"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-[11px] font-mono text-[#C96A73] hover:text-[#F3EFE6] transition-colors uppercase tracking-wider"
          >
            <span>VIEW ALL ON YOUTUBE</span>
            <ExternalLink size={12} />
          </a>
        </div>

        <div className="bg-[#050708] py-2.5 md:py-3 border-y-2 border-[#0D4A56]/50 shadow-2xl relative group/strip">
          {/* Top sprockets */}
          <div className="film-sprockets-top w-full absolute top-0 left-0 z-10 pointer-events-none" />

          {/* Left Scroll Arrow */}
          <button
            type="button"
            onClick={() => scrollFilmstrip('left')}
            aria-label="Scroll filmstrip left"
            className="absolute left-2 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-[#050708]/90 border border-[#0D4A56] hover:border-[#C96A73] text-[#F3EFE6] hover:text-[#C96A73] flex items-center justify-center shadow-lg transition-all cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Horizontal Smooth Filmstrip Container */}
          <div
            ref={filmstripRef}
            className="flex overflow-x-auto custom-scrollbar snap-x snap-mandatory gap-4 py-5 px-12 relative z-0 items-center scroll-smooth"
          >
            {VIDEOS.map((video) => {
              const isActive = activeVideo.id === video.id;
              const thumbProps = getSmartThumbnailHandlers(video.youtubeId);

              return (
                <button
                  key={video.id}
                  onClick={() => handleSelectVideo(video)}
                  className={`
                    flex-shrink-0 w-52 sm:w-64 aspect-video snap-center
                    relative overflow-hidden group focus:outline-none focus:ring-2 focus:ring-[#C96A73]
                    transition-all duration-300 ease-out cursor-pointer rounded-xs
                    ${
                      isActive
                        ? 'scale-100 ring-2 ring-[#C96A73] opacity-100 shadow-[0_0_20px_rgba(201,106,115,0.45)]'
                        : 'scale-95 opacity-65 hover:opacity-95 hover:scale-[0.98]'
                    }
                  `}
                  aria-label={`Play film frame for ${video.title} - ${video.subtitle}`}
                  aria-current={isActive ? 'true' : 'false'}
                >
                  <div className="w-full h-full bg-[#072C2E] relative">
                    <img
                      {...thumbProps}
                      alt={`${video.title} — ${video.subtitle}`}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/95 via-black/60 to-transparent p-2.5 text-left">
                      <p className="font-display text-sm text-[#F3EFE6] truncate">{video.title}</p>
                      <p className="font-sans text-[10px] text-[#C96A73] truncate uppercase tracking-wider">
                        {video.subtitle}
                      </p>
                    </div>
                  </div>

                  {!isActive && (
                    <div className="absolute inset-0 bg-black/35 group-hover:bg-black/10 transition-colors duration-300" />
                  )}

                  {isActive && (
                    <div className="absolute top-0 right-0 w-full h-full border-[2.5px] border-[#C96A73] pointer-events-none" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Right Scroll Arrow */}
          <button
            type="button"
            onClick={() => scrollFilmstrip('right')}
            aria-label="Scroll filmstrip right"
            className="absolute right-2 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-[#050708]/90 border border-[#0D4A56] hover:border-[#C96A73] text-[#F3EFE6] hover:text-[#C96A73] flex items-center justify-center shadow-lg transition-all cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Bottom sprockets */}
          <div className="film-sprockets-bottom w-full absolute bottom-0 left-0 z-10 pointer-events-none" />
        </div>
      </div>
    </div>
  );
};
