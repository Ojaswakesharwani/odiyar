import { useEffect, useState, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { JOURNAL_FRAMES } from '../data/mediaManifest';
import EditorialImage from './EditorialImage';

const CATEGORIES = ['All', 'Architecture', 'Interiors', 'Birding & Trails', 'Slow Mornings'];

export default function PhotoJournal() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filteredFrames =
    activeCategory === 'All'
      ? JOURNAL_FRAMES
      : JOURNAL_FRAMES.filter((frame) => frame.category === activeCategory);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + filteredFrames.length) % filteredFrames.length
    );
  }, [filteredFrames.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % filteredFrames.length));
  }, [filteredFrames.length]);

  useEffect(() => {
    if (lightboxIndex === null) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const activeFrame = lightboxIndex !== null ? filteredFrames[lightboxIndex] : null;

  return (
    <section id="photo-journal" className="bg-[#F6F2EA] py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-tech-mono text-[#8C4A32]">Life at 1,980m</p>
            <h2 className="font-editorial-serif mt-3 text-4xl leading-tight font-normal text-[#1E241E] md:text-5xl">
              Frames from @odiyarhouse.
            </h2>
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setActiveCategory(category);
                  setLightboxIndex(null);
                }}
                className={`rounded-full px-4 py-1.5 text-xs font-medium tracking-wider uppercase transition-colors ${
                  activeCategory === category
                    ? 'bg-[#3B5B78] text-[#F6F2EA]'
                    : 'border border-[#1E241E]/15 text-[#5A6158] hover:border-[#1E241E]/40 hover:text-[#1E241E]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* 9-Photo Masonry Grid */}
        <div className="mt-12 columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3">
          {filteredFrames.map((frame, index) => (
            <button
              key={frame.id}
              type="button"
              onClick={() => setLightboxIndex(index)}
              className="group block w-full break-inside-avoid text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B5B78]"
              aria-label={`Open photo: ${frame.caption}`}
            >
              <EditorialImage
                media={frame}
                className="rounded-sm"
                imgClassName="group-hover:scale-[1.03]"
              />
              <div className="mt-2 flex items-center justify-between">
                <span className="font-tech-mono text-[#5A6158]">{frame.caption}</span>
                <span className="font-tech-mono text-[#3B5B78]">{frame.category}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Keyboard-Navigable Lightbox Modal */}
      {activeFrame && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeFrame.caption}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A211B]/95 p-4 backdrop-blur-sm"
          onClick={closeLightbox}
        >
          <button
            type="button"
            onClick={closeLightbox}
            aria-label="Close lightbox"
            className="absolute top-5 right-5 rounded-full border border-[#F6F2EA]/25 p-2.5 text-[#F6F2EA] hover:bg-[#F6F2EA]/10"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              showPrev();
            }}
            aria-label="Previous photo"
            className="absolute left-4 rounded-full border border-[#F6F2EA]/25 p-2.5 text-[#F6F2EA] hover:bg-[#F6F2EA]/10 md:left-8"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div
            className="max-h-[85vh] w-full max-w-4xl"
            onClick={(e) => e.stopPropagation()}
          >
            <EditorialImage
              media={activeFrame}
              aspectRatio="4/3"
              className="max-h-[75vh] w-full rounded-sm"
              imgClassName="object-contain bg-[#1A211B]"
            />
            <div className="mt-4 flex items-center justify-between text-[#EBE4D6]">
              <p className="font-editorial-serif text-xl">{activeFrame.caption}</p>
              <p className="font-tech-mono text-[#EBE4D6]/70">
                {lightboxIndex + 1} / {filteredFrames.length}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              showNext();
            }}
            aria-label="Next photo"
            className="absolute right-4 rounded-full border border-[#F6F2EA]/25 p-2.5 text-[#F6F2EA] hover:bg-[#F6F2EA]/10 md:right-8"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      )}
    </section>
  );
}
