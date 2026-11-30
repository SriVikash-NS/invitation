import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Expand } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { OrnamentalDivider } from './OrnamentalDivider';
import './GallerySection.css';

export default function GallerySection() {
  const { gallerySection, gallery } = weddingConfig;
  const [selectedIndex, setSelectedIndex] = useState(null);

  const closeLightbox = useCallback(() => {
    setSelectedIndex(null);
  }, []);

  const showPrev = useCallback(
    (e) => {
      e?.stopPropagation();
      setSelectedIndex((prev) => (prev === 0 ? gallery.length - 1 : prev - 1));
    },
    [gallery.length]
  );

  const showNext = useCallback(
    (e) => {
      e?.stopPropagation();
      setSelectedIndex((prev) => (prev === gallery.length - 1 ? 0 : prev + 1));
    },
    [gallery.length]
  );

  useEffect(() => {
    if (selectedIndex === null) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, closeLightbox, showPrev, showNext]);

  const activePhoto = selectedIndex !== null ? gallery[selectedIndex] : null;

  return (
    <section id="gallery" className="section section--cream gallery-section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <span className="section-eyebrow">{gallerySection.eyebrow}</span>
          <h2 className="section-title">{gallerySection.heading}</h2>
          <OrnamentalDivider />
          <p className="section-subtitle">{gallerySection.subtitle}</p>
        </motion.div>

        <div className="gallery-grid">
          {gallery.map((item, index) => (
            <motion.button
              key={item.id}
              type="button"
              className="gallery-item"
              onClick={() => setSelectedIndex(index)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: index * 0.08 }}
              aria-label={`View ${item.category} photo: ${item.caption}`}
            >
              <img
                src={item.src}
                alt={item.alt}
                className="gallery-item__img"
                loading="lazy"
              />
              <div className="gallery-item__overlay">
                <span className="gallery-item__badge">{item.category}</span>
                <div className="gallery-item__bottom">
                  <p className="gallery-item__caption">{item.caption}</p>
                  <span className="gallery-item__zoom" aria-hidden="true">
                    <Expand size={16} />
                  </span>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {activePhoto && (
          <motion.div
            className="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.caption}
          >
            <button
              type="button"
              className="lightbox__close"
              onClick={closeLightbox}
              aria-label="Close photo"
            >
              <X size={24} />
            </button>

            <button
              type="button"
              className="lightbox__nav lightbox__nav--prev"
              onClick={showPrev}
              aria-label="Previous photo"
            >
              <ChevronLeft size={26} />
            </button>

            <motion.div
              className="lightbox__content"
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                className="lightbox__img"
              />
              <div className="lightbox__meta">
                <span className="lightbox__category">{activePhoto.category}</span>
                <p className="lightbox__caption">{activePhoto.caption}</p>
              </div>
            </motion.div>

            <button
              type="button"
              className="lightbox__nav lightbox__nav--next"
              onClick={showNext}
              aria-label="Next photo"
            >
              <ChevronRight size={26} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
