import React, { createContext, useContext, useState, useRef, useEffect, useCallback } from 'react';
import { Track, AudioPlayerState } from '../types/music';
import { SELF_SABOTAGE_TRACKS } from '../data/selfSabotageEra';

interface AudioContextType {
  state: AudioPlayerState;
  playTrack: (track: Track) => void;
  togglePlay: () => void;
  pause: () => void;
  seek: (progressPercent: number) => void;
  setVolume: (vol: number) => void;
  toggleMute: () => void;
  nextTrack: () => void;
  prevTrack: () => void;
  isSpotifyPowered: boolean;
  spotifyArtistUrl: string;
}

const AudioContext = createContext<AudioContextType | undefined>(undefined);

export const SPOTIFY_ARTIST_URL =
  'https://open.spotify.com/artist/5Z1BQaKqJf7FhvaEWC2vOR?si=vdqtGkXvTye5ehe0bHMN7w';

export const AudioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AudioPlayerState>({
    currentTrack: SELF_SABOTAGE_TRACKS[0] || null,
    isPlaying: false,
    progress: 0,
    currentTime: 0,
    duration: 0,
    volume: 0.85,
    isMuted: false,
    isLoading: false,
    error: null,
  });

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const loadedSrcRef = useRef<string>('');

  // Initialize persistent HTMLAudioElement once
  useEffect(() => {
    const audio = new Audio();
    audio.preload = 'metadata';
    audio.volume = 0.85;
    audioRef.current = audio;

    if (SELF_SABOTAGE_TRACKS[0]?.audioUrl) {
      audio.src = SELF_SABOTAGE_TRACKS[0].audioUrl;
      loadedSrcRef.current = SELF_SABOTAGE_TRACKS[0].audioUrl;
    }

    const onLoadedMetadata = () => {
      const dur = Number.isFinite(audio.duration) ? audio.duration : 0;
      setState((prev) => ({
        ...prev,
        duration: dur,
        isLoading: false,
      }));
    };

    const onCanPlay = () => {
      setState((prev) => ({ ...prev, isLoading: false }));
    };

    const onTimeUpdate = () => {
      const dur = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : 0;
      const cur = audio.currentTime || 0;
      const pct = dur > 0 ? (cur / dur) * 100 : 0;
      setState((prev) => ({
        ...prev,
        currentTime: cur,
        duration: dur || prev.duration,
        progress: pct,
      }));
    };

    const onEnded = () => {
      setState((prev) => ({
        ...prev,
        isPlaying: false,
        currentTime: 0,
        progress: 0,
      }));
    };

    const onError = () => {
      setState((prev) => ({
        ...prev,
        isLoading: false,
        isPlaying: false,
        error: 'Unable to play audio source.',
      }));
    };

    audio.addEventListener('loadedmetadata', onLoadedMetadata);
    audio.addEventListener('canplay', onCanPlay);
    audio.addEventListener('timeupdate', onTimeUpdate);
    audio.addEventListener('ended', onEnded);
    audio.addEventListener('error', onError);

    return () => {
      audio.pause();
      audio.removeEventListener('loadedmetadata', onLoadedMetadata);
      audio.removeEventListener('canplay', onCanPlay);
      audio.removeEventListener('timeupdate', onTimeUpdate);
      audio.removeEventListener('ended', onEnded);
      audio.removeEventListener('error', onError);
      audioRef.current = null;
    };
  }, []);

  // Listen to global pause event (e.g. when YouTube video starts)
  useEffect(() => {
    const handlePauseAudio = () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      setState((prev) => ({ ...prev, isPlaying: false }));
    };
    window.addEventListener('arzael:pause-site-audio', handlePauseAudio);
    return () => {
      window.removeEventListener('arzael:pause-site-audio', handlePauseAudio);
    };
  }, []);

  // Sync volume & mute to audio element
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = state.volume;
      audioRef.current.muted = state.isMuted;
    }
  }, [state.volume, state.isMuted]);

  const playTrack = useCallback((track: Track) => {
    window.dispatchEvent(new CustomEvent('arzael:pause-youtube-video'));

    const audio = audioRef.current;
    if (!audio || !track.audioUrl) {
      setState((prev) => ({
        ...prev,
        currentTrack: track,
        isPlaying: false,
        error: track.audioUrl ? null : 'Audio source unavailable.',
      }));
      return;
    }

    const isSameSource = loadedSrcRef.current === track.audioUrl;
    if (!isSameSource) {
      audio.pause();
      audio.src = track.audioUrl;
      loadedSrcRef.current = track.audioUrl;
      audio.load();
    } else {
      audio.currentTime = 0;
    }

    setState((prev) => ({
      ...prev,
      currentTrack: track,
      isPlaying: true,
      isLoading: !isSameSource,
      currentTime: 0,
      progress: 0,
      error: null,
    }));

    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setState((prev) => ({ ...prev, isPlaying: true, isLoading: false }));
        })
        .catch(() => {
          setState((prev) => ({ ...prev, isPlaying: false, isLoading: false }));
        });
    }
  }, []);

  const togglePlay = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    setState((prev) => {
      if (prev.isPlaying) {
        audio.pause();
        return { ...prev, isPlaying: false };
      }

      window.dispatchEvent(new CustomEvent('arzael:pause-youtube-video'));

      const targetSrc = prev.currentTrack?.audioUrl;
      if (targetSrc && loadedSrcRef.current !== targetSrc) {
        audio.src = targetSrc;
        loadedSrcRef.current = targetSrc;
        audio.load();
      }

      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          setState((inner) => ({ ...inner, isPlaying: false, isLoading: false }));
        });
      }

      return { ...prev, isPlaying: true, error: null };
    });
  }, []);

  const pause = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
    }
    setState((prev) => ({ ...prev, isPlaying: false }));
  }, []);

  const seek = useCallback((progressPercent: number) => {
    const clamped = Math.max(0, Math.min(100, progressPercent));
    const audio = audioRef.current;
    if (audio && Number.isFinite(audio.duration) && audio.duration > 0) {
      const targetTime = (clamped / 100) * audio.duration;
      audio.currentTime = targetTime;
      setState((prev) => ({
        ...prev,
        progress: clamped,
        currentTime: targetTime,
      }));
    }
  }, []);

  const setVolume = useCallback((vol: number) => {
    setState((prev) => ({ ...prev, volume: Math.max(0, Math.min(1, vol)) }));
  }, []);

  const toggleMute = useCallback(() => {
    setState((prev) => ({ ...prev, isMuted: !prev.isMuted }));
  }, []);

  const nextTrack = useCallback(() => {
    if (!state.currentTrack) return;
    const currentIndex = SELF_SABOTAGE_TRACKS.findIndex((t) => t.id === state.currentTrack?.id);
    const nextIndex = (currentIndex + 1) % SELF_SABOTAGE_TRACKS.length;
    playTrack(SELF_SABOTAGE_TRACKS[nextIndex]);
  }, [state.currentTrack, playTrack]);

  const prevTrack = useCallback(() => {
    if (!state.currentTrack) return;
    const currentIndex = SELF_SABOTAGE_TRACKS.findIndex((t) => t.id === state.currentTrack?.id);
    const prevIndex = (currentIndex - 1 + SELF_SABOTAGE_TRACKS.length) % SELF_SABOTAGE_TRACKS.length;
    playTrack(SELF_SABOTAGE_TRACKS[prevIndex]);
  }, [state.currentTrack, playTrack]);

  return (
    <AudioContext.Provider
      value={{
        state,
        playTrack,
        togglePlay,
        pause,
        seek,
        setVolume,
        toggleMute,
        nextTrack,
        prevTrack,
        isSpotifyPowered: true,
        spotifyArtistUrl: SPOTIFY_ARTIST_URL,
      }}
    >
      {children}
    </AudioContext.Provider>
  );
};

export const useAudio = (): AudioContextType => {
  const context = useContext(AudioContext);
  if (!context) {
    throw new Error('useAudio must be used within an AudioProvider');
  }
  return context;
};
