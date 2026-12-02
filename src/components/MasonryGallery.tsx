import { useState, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';

interface GalleryImage {
  src: string;
  caption: string;
  category: string;
}

// ImageKit can resize on the fly: request only the size we actually display.
function ik(src: string, transform: string) {
  if (!src.includes('ik.imagekit.io')) return src;
  return `${src}${src.includes('?') ? '&' : '?'}tr=${transform}`;
}

const GRID_WIDTHS = [400, 600, 900];
const gridSrcSet = (src: string) =>
  GRID_WIDTHS.map((w) => `${ik(src, `w-${w},q-80`)} ${w}w`).join(', ');
const lightboxSrc = (src: string) => ik(src, 'w-2000,q-85');

interface MasonryGalleryProps {
  images: GalleryImage[];
  categories: string[];
}

export default function MasonryGallery({ images, categories }: MasonryGalleryProps) {
  const [activeTab, setActiveTab] = useState(categories[0] || '');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const filteredImages = images.filter((img) => img.category === activeTab);
  const selectedImage = selectedIndex !== null ? filteredImages[selectedIndex] : null;

  const goToPrev = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null) return prev;
      return prev === 0 ? filteredImages.length - 1 : prev - 1;
    });
  }, [filteredImages.length]);

  const goToNext = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null) return prev;
      return prev === filteredImages.length - 1 ? 0 : prev + 1;
    });
  }, [filteredImages.length]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') goToPrev();
      if (e.key === 'ArrowRight') goToNext();
      if (e.key === 'Escape') setSelectedIndex(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, goToPrev, goToNext]);

  // Lock page scroll while the lightbox is open (keeps Safari's toolbars still)
  const isOpen = selectedIndex !== null;
  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isOpen]);

  // Preload the neighbouring images so arrow navigation feels instant
  useEffect(() => {
    if (selectedIndex === null || filteredImages.length < 2) return;
    const n = filteredImages.length;
    [selectedIndex - 1, selectedIndex + 1].forEach((i) => {
      const img = new Image();
      img.src = lightboxSrc(filteredImages[(i + n) % n].src);
    });
  }, [selectedIndex, filteredImages]);

  return (
    <div className="masonry-gallery">
      {categories.length > 1 && (
        <div className="masonry-gallery__tabs">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`masonry-gallery__tab${cat === activeTab ? ' masonry-gallery__tab--active' : ''}`}
              onClick={() => setActiveTab(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      <div className="masonry-gallery__grid">
        {filteredImages.map((img, i) => (
          <div
            key={img.src}
            className="masonry-gallery__item"
            onClick={() => setSelectedIndex(i)}
          >
            <img
              src={ik(img.src, 'w-600,q-80')}
              srcSet={gridSrcSet(img.src)}
              sizes="(max-width: 768px) 50vw, 300px"
              alt={img.caption}
              className="masonry-gallery__image"
              loading={i < 6 ? 'eager' : 'lazy'}
              decoding="async"
              onLoad={(e) => e.currentTarget.classList.add('is-loaded')}
            />
            <div className="masonry-gallery__overlay">
              <p className="masonry-gallery__item-caption">{img.caption}</p>
            </div>
          </div>
        ))}
      </div>

      {selectedImage && createPortal(
        <div
          className="masonry-gallery__lightbox"
          onClick={() => setSelectedIndex(null)}
        >
          <button
            className="masonry-gallery__lightbox-arrow masonry-gallery__lightbox-arrow--left"
            onClick={(e) => {
              e.stopPropagation();
              goToPrev();
            }}
            aria-label="Previous image"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6" /></svg>
          </button>

          <div
            className="masonry-gallery__lightbox-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="masonry-gallery__lightbox-close"
              onClick={() => setSelectedIndex(null)}
              aria-label="Close"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M18 6L6 18M6 6l12 12" /></svg>
            </button>
            <img
              key={selectedImage.src}
              src={lightboxSrc(selectedImage.src)}
              alt={selectedImage.caption}
              className="masonry-gallery__lightbox-image"
              decoding="async"
            />
            <p className="masonry-gallery__lightbox-caption">
              {selectedImage.caption}
            </p>
          </div>

          <button
            className="masonry-gallery__lightbox-arrow masonry-gallery__lightbox-arrow--right"
            onClick={(e) => {
              e.stopPropagation();
              goToNext();
            }}
            aria-label="Next image"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6" /></svg>
          </button>
        </div>,
        document.body
      )}
    </div>
  );
}