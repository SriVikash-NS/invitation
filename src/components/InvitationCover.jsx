import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { FloralCorner, MandalaBackdrop, OrnamentalDivider } from './OrnamentalDivider';
import FloatingPetals from './FloatingPetals';
import './InvitationCover.css';

export default function InvitationCover({ isOpen, onOpen }) {
  const [isOpening, setIsOpening] = useState(false);

  const handleOpenClick = () => {
    if (isOpening) return;
    setIsOpening(true);
    setTimeout(() => {
      onOpen();
    }, 850);
  };

  return (
    <AnimatePresence>
      {!isOpen && (
        <motion.div
          className="cover-overlay"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.55, ease: 'easeOut' } }}
          role="dialog"
          aria-modal="true"
          aria-label="Wedding Invitation Cover"
        >
          {/* Left & Right Royal Palace Doors */}
          <motion.div
            className="cover-door cover-door--left"
            animate={isOpening ? { x: '-100%' } : { x: '0%' }}
            transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1] }}
          >
            <div className="cover-door__pattern" />
          </motion.div>

          <motion.div
            className="cover-door cover-door--right"
            animate={isOpening ? { x: '100%' } : { x: '0%' }}
            transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1] }}
          >
            <div className="cover-door__pattern" />
          </motion.div>

          <FloatingPetals />

          {/* Center Sealed Invitation Card */}
          <motion.div
            className="cover-card-wrapper"
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={
              isOpening
                ? { opacity: 0, scale: 1.06, y: -12 }
                : { opacity: 1, scale: 1, y: 0 }
            }
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="cover-card">
              <MandalaBackdrop className="cover-mandala" opacity={0.14} />
              <FloralCorner position="top-left" light />
              <FloralCorner position="top-right" light />
              <FloralCorner position="bottom-left" light />
              <FloralCorner position="bottom-right" light />

              <div className="cover-card__inner">
                <p className="cover-blessing">{weddingConfig.traditionalBlessing}</p>

                <div className="cover-seal" aria-hidden="true">
                  <span>{weddingConfig.meta.monogram}</span>
                </div>

                <p className="cover-tagline">{weddingConfig.hero.coverTagline}</p>

                <h1 className="cover-names">
                  <span>{weddingConfig.couple.bride.shortName}</span>
                  <span className="cover-amp">{weddingConfig.couple.separator}</span>
                  <span>{weddingConfig.couple.groom.shortName}</span>
                </h1>

                <OrnamentalDivider light />

                <p className="cover-date">{weddingConfig.weddingDate.displayDate}</p>
                <p className="cover-location">{weddingConfig.venue.name}</p>

                <button
                  type="button"
                  className="btn-gold cover-open-btn"
                  onClick={handleOpenClick}
                >
                  <Sparkles size={17} />
                  <span>{weddingConfig.hero.openButtonLabel}</span>
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
