import { Era } from '../types/era';
import { Track } from '../types/music';

export const SELF_SABOTAGE_COVER_ART = '/assets/self-sabotage/self-sabotage-artwork.png';

export const SELF_SABOTAGE_ERA: Era = {
  slug: 'self-sabotage',
  title: 'SELF SABOTAGE',
  subtitle: 'The Current Era',
  years: '2026',
  statement:
    'I thought my biggest problems were the things happening to me. Then I started noticing the things I was doing to myself. This record came from there.',
  description:
    'Every song catches me doing it differently. Maybe you’ll catch yourself somewhere in here too.',
  isCurrent: true,
  artworkPlaceholderId: 'PLACEHOLDER_ALBUM_ART',
  themeColor: {
    primary: '#0D4A56',
    accent: '#C96A73',
  },
  trackIds: [
    'track-the-car-hit',
    'track-liar',
    'track-promise-breaker',
    'track-anesthesia',
  ],
};

export const SELF_SABOTAGE_TRACKS: Track[] = [
  {
    id: 'track-the-car-hit',
    itemNumber: 'ITEM 01',
    tag: '[SINGLE 01 // COLLISION]',
    title: 'THE CAR HIT (BE A DICK)',
    artist: 'ARZAEL',
    era: 'SELF SABOTAGE',
    audioUrl: '/assets/audio/the-car-hit.wav',
    spotifyUrl: 'https://open.spotify.com/track/5zkc9mWdEknUc0gHhCWJz8?si=4204f115af314531',
    statement: 'Collision point. Turning inward destruction into forward velocity.',
    artworkPlaceholderId: 'PLACEHOLDER_ALBUM_ART',
    isAvailableForPlayback: true,
  },
  {
    id: 'track-liar',
    itemNumber: 'ITEM 02',
    tag: '[SINGLE 02 // DENIAL]',
    title: 'LIAR',
    artist: 'ARZAEL',
    era: 'SELF SABOTAGE',
    audioUrl: '/assets/audio/liar.wav',
    spotifyUrl: 'https://open.spotify.com/artist/5Z1BQaKqJf7FhvaEWC2vOR',
    statement: 'The version of the story you tell yourself before anyone else asks.',
    artworkPlaceholderId: 'PLACEHOLDER_ALBUM_ART',
    isAvailableForPlayback: true,
  },
  {
    id: 'track-promise-breaker',
    itemNumber: 'ITEM 03',
    tag: '[SINGLE 03 // BETRAYAL]',
    title: 'PROMISE BREAKER',
    artist: 'ARZAEL',
    era: 'SELF SABOTAGE',
    audioUrl: '/assets/audio/promise-breaker.wav',
    spotifyUrl: 'https://open.spotify.com/artist/5Z1BQaKqJf7FhvaEWC2vOR',
    statement: 'Sweet vows, fractured loyalty, and the seam left behind.',
    artworkPlaceholderId: 'PLACEHOLDER_ALBUM_ART',
    isAvailableForPlayback: true,
  },
  {
    id: 'track-anesthesia',
    itemNumber: 'ITEM 04',
    tag: '[SINGLE 04 // NUMBING]',
    title: 'ANESTHESIA',
    artist: 'ARZAEL',
    era: 'SELF SABOTAGE',
    audioUrl: '/assets/audio/anesthesia.wav',
    spotifyUrl: 'https://open.spotify.com/artist/5Z1BQaKqJf7FhvaEWC2vOR',
    statement: 'For when feeling nothing feels safer than feeling everything.',
    artworkPlaceholderId: 'PLACEHOLDER_TRACK_ANESTHESIA',
    isAvailableForPlayback: true,
  },
];
