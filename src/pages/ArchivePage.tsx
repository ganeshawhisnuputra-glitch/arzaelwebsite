import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { ARCHIVE_ERA_GALLERIES, ArchiveEraGallery, ArchivePhoto } from '../data/archiveEras';
import { X, ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';

interface LightboxState {
  era: ArchiveEraGallery;
  photoIndex: number;
}

export const ArchivePage: React.FC = () => {
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  const openPhoto = (era: ArchiveEraGallery, photoIndex: number) => {
    setLightbox({ era, photoIndex });
  };

  const closeLightbox = useCallback(() => {
    setLightbox(null);
  }, []);

  const showPrev = useCallback(() => {
    setLightbox((prev) => {
      if (!prev) return null;
      const total = prev.era.photos.length;
      return {
        ...prev,
        photoIndex: (prev.photoIndex - 1 + total) % total,
      };
    });
  }, []);

  const showNext = useCallback(() => {
    setLightbox((prev) => {
      if (!prev) return null;
      const total = prev.era.photos.length;
      return {
        ...prev,
        photoIndex: (prev.photoIndex + 1) % total,
      };
    });
  }, []);

  // Keyboard navigation: Escape, ArrowLeft, ArrowRight
  useEffect(() => {
    if (!lightbox) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowLeft') showPrev();
      else if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightbox, closeLightbox, showPrev, showNext]);

  const activePhoto: ArchivePhoto | null = lightbox
    ? lightbox.era.photos[lightbox.photoIndex]
    : null;

  return (
    <div className="min-h-screen bg-[#041D1E] text-[#F3EFE6] font-sans selection:bg-[#C96A73] selection:text-[#050708] overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 md:pt-14 pb-[120px]">
        {/* Page Header */}
        <header className="mb-12 border-b border-[#0D4A56]/70 pb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="w-2 h-2 rounded-full bg-[#C96A73]" />
              <span className="font-mono text-[10px] tracking-[0.28em] uppercase text-[#C96A73]">
                CHRONOLOGY // VISUAL CONTACT SHEETS
              </span>
            </div>
            <h1 className="font-serif text-3xl sm:text-5xl text-[#F3EFE6] tracking-[0.08em] uppercase font-bold">
              ARCHIVE
            </h1>
          </div>

          {/* Quick Era Jump Anchors */}
          <div className="flex flex-wrap gap-3">
            {ARCHIVE_ERA_GALLERIES.map((era) => (
              <a
                key={era.id}
                href={`#${era.id}`}
                className="px-3.5 py-2 bg-[#050708]/80 border border-[#0D4A56] hover:border-[#C96A73] text-[10px] font-mono tracking-widest uppercase text-[#F3EFE6]/80 hover:text-[#C96A73] transition-colors rounded-xs"
              >
                {era.badge} ({era.photos.length})
              </a>
            ))}
          </div>
        </header>

        {/* Open, Browsable Multi-Image Era Galleries */}
        <div className="space-y-20">
          {ARCHIVE_ERA_GALLERIES.map((era) => (
            <section
              key={era.id}
              id={era.id}
              aria-labelledby={`${era.id}-heading`}
              className="scroll-mt-24"
            >
              {/* Era Header Banner */}
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 bg-[#050708]/60 border-l-4 border-[#C96A73] border-y border-r border-[#0D4A56]/60 p-5 sm:p-6 rounded-r-xs">
                <div>
                  <span className="inline-block font-mono text-[10px] tracking-[0.25em] uppercase text-[#C96A73] mb-1.5">
                    [{era.badge} // {era.photos.length} EXHIBITS]
                  </span>
                  <h2
                    id={`${era.id}-heading`}
                    className="font-serif text-xl sm:text-3xl text-[#F3EFE6] tracking-wide font-bold"
                  >
                    {era.title}
                  </h2>
                  <p className="font-serif italic text-xs sm:text-sm text-[#F3EFE6]/70 mt-1.5">
                    {era.subtitle}
                  </p>
                </div>

                {era.link && era.linkLabel && (
                  <Link
                    to={era.link}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-[#072C2E] border border-[#0D4A56] hover:border-[#C96A73] text-[10px] font-mono tracking-widest uppercase text-[#F3EFE6] hover:text-[#C96A73] transition-colors shrink-0 self-start sm:self-end"
                  >
                    <span>{era.linkLabel.replace('→', '').trim()}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                )}
              </div>

              {/* Responsive Masonry Gallery */}
              <div className="columns-2 sm:columns-3 lg:columns-4 gap-4 sm:gap-5 space-y-4 sm:space-y-5">
                {era.photos.map((photo, index) => (
                  <button
                    key={photo.id}
                    type="button"
                    onClick={() => openPhoto(era, index)}
                    className="group relative block w-full break-inside-avoid bg-[#050708] border border-[#0D4A56]/70 hover:border-[#C96A73] rounded-xs overflow-hidden shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#C96A73] text-left"
                    aria-label={`Inspect ${photo.caption || photo.alt}`}
                  >
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      loading="lazy"
                      className="w-full h-auto object-cover block transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="p-2.5 bg-[#050708]/90 border-t border-[#0D4A56]/50 flex items-center justify-between gap-2">
                      <span className="font-mono text-[9px] text-[#F3EFE6]/75 group-hover:text-[#C96A73] truncate tracking-wider uppercase transition-colors">
                        {photo.caption || `${era.badge} // FRAME ${String(index + 1).padStart(2, '0')}`}
                      </span>
                      <span className="font-mono text-[9px] text-[#C96A73]/80 shrink-0">↗</span>
                    </div>
                  </button>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>

      {/* ─── Dark Lightbox Modal ─── */}
      {lightbox && activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${lightbox.era.badge} Lightbox Viewer`}
          onClick={(e) => {
            if (e.target === e.currentTarget) closeLightbox();
          }}
          className="fixed inset-0 z-50 bg-[#050708]/95 backdrop-blur-md flex flex-col items-center justify-center p-4 sm:p-8 animate-fade-in"
        >
          {/* Top Bar: Era Badge + Counter + Close */}
          <div className="w-full max-w-5xl flex items-center justify-between mb-4 shrink-0">
            <div className="flex items-center gap-3">
              <span className="px-2.5 py-1 bg-[#072C2E] border border-[#0D4A56] text-[10px] font-mono tracking-widest text-[#C96A73] uppercase">
                {lightbox.era.badge}
              </span>
              <span className="font-mono text-xs text-[#F3EFE6]/60 tracking-widest">
                {lightbox.photoIndex + 1} / {lightbox.era.photos.length}
              </span>
            </div>

            <button
              onClick={closeLightbox}
              aria-label="Close lightbox"
              className="p-2 bg-[#072C2E]/80 border border-[#0D4A56] hover:border-[#C96A73] text-[#F3EFE6] hover:text-[#C96A73] transition-colors rounded-xs cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Image Stage with Prev/Next */}
          <div className="relative w-full max-w-5xl flex-1 flex items-center justify-center min-h-0">
            <button
              onClick={(e) => {
                e.stopPropagation();
                showPrev();
              }}
              aria-label="Previous image"
              className="absolute left-1 sm:left-3 z-20 p-2.5 sm:p-3 rounded-full bg-[#050708]/80 border border-[#0D4A56] hover:border-[#C96A73] text-[#F3EFE6] hover:text-[#C96A73] transition-all cursor-pointer shadow-xl"
            >
              <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>

            <img
              src={activePhoto.src}
              alt={activePhoto.alt}
              className="max-w-full max-h-[72vh] object-contain rounded-xs border border-[#0D4A56]/70 shadow-[0_25px_60px_rgba(0,0,0,0.9)]"
            />

            <button
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              aria-label="Next image"
              className="absolute right-1 sm:right-3 z-20 p-2.5 sm:p-3 rounded-full bg-[#050708]/80 border border-[#0D4A56] hover:border-[#C96A73] text-[#F3EFE6] hover:text-[#C96A73] transition-all cursor-pointer shadow-xl"
            >
              <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
          </div>

          {/* Caption Bar */}
          <div className="mt-4 text-center max-w-2xl shrink-0">
            <p className="font-mono text-xs text-[#F3EFE6]/90 tracking-widest uppercase">
              {activePhoto.caption || activePhoto.alt}
            </p>
            <p className="font-serif italic text-xs text-[#F3EFE6]/50 mt-1">
              {lightbox.era.title}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
