import React, { useState } from 'react';
import { useAudio } from '../../context/AudioContext';
import { useEntry } from '../../context/EntryContext';
import { useLocation } from 'react-router-dom';
import { Play, Pause, Volume2, VolumeX, ExternalLink } from 'lucide-react';

function formatTime(secs: number): string {
  if (!Number.isFinite(secs) || secs <= 0) return '0:00';
  const m = Math.floor(secs / 60);
  const s = Math.floor(secs % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

export const MusicPlayer: React.FC = () => {
  const { state, togglePlay, toggleMute, seek, spotifyArtistUrl } = useAudio();
  const { hasEntered } = useEntry();
  const location = useLocation();
  const [showEmbed, setShowEmbed] = useState(false);

  // If on homepage and visitor has not entered, do NOT display the player
  const isVisible = hasEntered || location.pathname !== '/';
  if (!isVisible) {
    return null;
  }

  const currentTrack = state.currentTrack;
  const spotifyLink = currentTrack?.spotifyUrl || spotifyArtistUrl;

  return (
    <>
      {/* Optional Spotify Compact Embed Drawer */}
      {showEmbed && (
        <div className="fixed bottom-[76px] left-4 z-40 w-[300px] sm:w-[352px] bg-[#050708]/95 border border-[#0D4A56] rounded-lg shadow-2xl p-2 animate-fade-in backdrop-blur-md">
          <div className="flex items-center justify-between px-2 py-1 mb-1">
            <span className="text-[10px] font-mono text-[#C96A73] uppercase tracking-wider flex items-center gap-1.5">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="#1DB954"><path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm4.586 14.424a.623.623 0 0 1-.858.208c-2.35-1.436-5.308-1.76-8.792-.963a.625.625 0 1 1-.277-1.219c3.81-.87 7.078-.497 9.719 1.116.31.189.41.59.208.858zm1.224-2.724a.782.782 0 0 1-1.077.257c-2.69-1.654-6.79-2.132-9.971-1.166a.782.782 0 1 1-.456-1.496c3.633-1.103 8.148-.568 11.247 1.328.373.228.492.716.257 1.077zm.105-2.836C14.692 8.92 8.397 8.71 4.75 9.818a.938.938 0 1 1-.544-1.794c4.19-1.272 11.143-1.031 15.118 1.33a.938.938 0 0 1-.41 1.762.92.92 0 0 1-.999-.252z"/></svg>
              SPOTIFY PLAYER
            </span>
            <button
              onClick={() => setShowEmbed(false)}
              className="text-beige-100/50 hover:text-beige-100 text-xs px-1 cursor-pointer"
              aria-label="Close Spotify Embed"
            >
              ✕
            </button>
          </div>
          <iframe
            src="https://open.spotify.com/embed/artist/5Z1BQaKqJf7FhvaEWC2vOR?utm_source=generator&theme=0"
            width="100%"
            height="152"
            frameBorder="0"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
            title="ARZAEL on Spotify"
            className="rounded-md"
          />
        </div>
      )}

      <aside
        aria-label="Persistent Audio Player"
        className="fixed bottom-0 left-0 right-0 z-40 bg-[#050708]/95 backdrop-blur-md border-t border-[#0D4A56]/70 transition-all duration-300"
      >
        {/* Interactive thin scrub progress bar at top edge of player */}
        <div
          role="slider"
          aria-label="Track progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(state.progress)}
          tabIndex={0}
          onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const pct = ((e.clientX - rect.left) / rect.width) * 100;
            seek(pct);
          }}
          className="w-full h-1.5 bg-[#041D1E] cursor-pointer group relative"
        >
          <div
            className="h-full bg-gradient-to-r from-[#0D4A56] to-[#C96A73] transition-[width] duration-150"
            style={{ width: `${state.progress}%` }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 flex items-center justify-between gap-3 sm:gap-4">
          {/* Track identity & Play/Pause */}
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={togglePlay}
              aria-label={state.isPlaying ? 'Pause' : `Play ${currentTrack?.title || 'THE CAR HIT (BE A DICK)'}`}
              className="w-9 h-9 rounded-full bg-[#072C2E] border border-[#0D4A56] text-[#F3EFE6] flex items-center justify-center hover:bg-[#0D4A56] hover:border-[#C96A73] transition-all focus:outline-none focus:ring-1 focus:ring-[#C96A73] shrink-0 cursor-pointer"
            >
              {state.isPlaying ? (
                <Pause className="w-3.5 h-3.5 text-[#C96A73] fill-current" />
              ) : (
                <Play className="w-3.5 h-3.5 text-[#F3EFE6] fill-current ml-0.5" />
              )}
            </button>

            <div className="min-w-0 truncate">
              <div className="flex items-baseline gap-2">
                <p className="font-serif text-xs sm:text-sm text-[#F3EFE6] truncate font-medium tracking-wide">
                  {currentTrack ? currentTrack.title : 'THE CAR HIT (BE A DICK)'}
                </p>
                <span className="text-[10px] font-mono text-[#F3EFE6]/50 shrink-0 hidden sm:inline">
                  {formatTime(state.currentTime)} / {formatTime(state.duration)}
                </span>
              </div>
              <p className="text-[10px] font-mono text-[#C96A73]/80 truncate tracking-wider uppercase">
                {state.isLoading
                  ? 'LOADING MASTER...'
                  : state.isPlaying
                  ? 'PLAYING // ARZAEL'
                  : currentTrack?.tag || 'ARZAEL // SELF SABOTAGE'}
              </p>
            </div>
          </div>

          {/* Spotify Links & Controls */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            {/* Full Track on Spotify external link */}
            <a
              href={spotifyLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Full track on Spotify"
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xs bg-[#1DB954]/10 border border-[#1DB954]/35 hover:bg-[#1DB954]/20 hover:border-[#1DB954]/70 text-[#F3EFE6] transition-all group whitespace-nowrap"
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="#1DB954" className="shrink-0">
                <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm4.586 14.424a.623.623 0 0 1-.858.208c-2.35-1.436-5.308-1.76-8.792-.963a.625.625 0 1 1-.277-1.219c3.81-.87 7.078-.497 9.719 1.116.31.189.41.59.208.858zm1.224-2.724a.782.782 0 0 1-1.077.257c-2.69-1.654-6.79-2.132-9.971-1.166a.782.782 0 1 1-.456-1.496c3.633-1.103 8.148-.568 11.247 1.328.373.228.492.716.257 1.077zm.105-2.836C14.692 8.92 8.397 8.71 4.75 9.818a.938.938 0 1 1-.544-1.794c4.19-1.272 11.143-1.031 15.118 1.33a.938.938 0 0 1-.41 1.762.92.92 0 0 1-.999-.252z"/>
              </svg>
              <span className="text-[9px] sm:text-[10px] font-mono tracking-wider text-[#F3EFE6]/90 group-hover:text-white uppercase">
                <span className="hidden sm:inline">FULL TRACK ON </span>SPOTIFY ↗
              </span>
            </a>

            {/* Toggle Mini Embed */}
            <button
              onClick={() => setShowEmbed(!showEmbed)}
              className="hidden md:flex items-center gap-1 text-[10px] font-mono text-[#F3EFE6]/60 hover:text-[#C96A73] transition-colors uppercase tracking-wider px-2 py-1 border border-[#0D4A56]/60 rounded-xs cursor-pointer"
              title="Toggle Embedded Spotify Player"
            >
              <span>EMBED</span>
              <ExternalLink className="w-2.5 h-2.5" />
            </button>

            <button
              onClick={toggleMute}
              aria-label={state.isMuted ? 'Unmute Audio' : 'Mute Audio'}
              className="text-[#F3EFE6]/60 hover:text-[#F3EFE6] p-1.5 transition-colors focus:outline-none cursor-pointer"
            >
              {state.isMuted ? (
                <VolumeX className="w-4 h-4 text-[#C96A73]" />
              ) : (
                <Volume2 className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};
