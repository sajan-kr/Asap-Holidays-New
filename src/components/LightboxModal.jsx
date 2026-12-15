import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useScrollLock } from '../hooks/useScrollLock';
import SmartImage from './SmartImage';
import './LightboxModal.css';

export default function LightboxModal({ images, activeIndex, onClose, onChangeIndex, title }) {
  const isOpen = activeIndex !== null && activeIndex >= 0 && images?.length > 0;
  useScrollLock(isOpen);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChangeIndex((activeIndex + 1) % images.length);
      if (e.key === 'ArrowLeft') onChangeIndex((activeIndex - 1 + images.length) % images.length);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, activeIndex, images, onClose, onChangeIndex]);

  if (!isOpen) return null;

  return (
    <div
      className="lightbox-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`${title} image gallery`}
      onClick={onClose}
    >
      <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="lightbox-close"
          onClick={onClose}
          aria-label="Close gallery"
        >
          <X size={20} />
        </button>

        <div className="lightbox-stage">
          <SmartImage
            src={images[activeIndex]}
            alt={`${title} photo ${activeIndex + 1}`}
            priority
          />
        </div>

        {images.length > 1 && (
          <div className="lightbox-controls">
            <button
              type="button"
              onClick={() => onChangeIndex((activeIndex - 1 + images.length) % images.length)}
              aria-label="Previous photo"
            >
              <ChevronLeft size={18} />
              Prev
            </button>
            <span className="tabular-nums">
              {activeIndex + 1} / {images.length}
            </span>
            <button
              type="button"
              onClick={() => onChangeIndex((activeIndex + 1) % images.length)}
              aria-label="Next photo"
            >
              Next
              <ChevronRight size={18} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
