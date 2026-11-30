import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Calendar, Sparkles } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import FloatingPetals from './FloatingPetals';
import { FloralCorner, MandalaBackdrop, OrnamentalDivider } from './OrnamentalDivider';
import './HeroSection.css';

export default function HeroSection({ isVisible }) {
  const scrollToCouple = () => {
    const target = document.getElementById('couple');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="hero">
      <div className="hero__arch-frame" aria-hidden="true" />
      <MandalaBackdrop className="hero__mandala" opacity={0.13} />
      <FloatingPetals />

      <div className="container hero__container">
        <motion.div
          className="hero__card"
          initial={{ opacity: 0, y: 28 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <FloralCorner position="top-left" light />
          <FloralCorner position="top-right" light />
          <FloralCorner position="bottom-left" light />
          <FloralCorner position="bottom-right" light />

          <motion.p
            className="hero__blessing"
            initial={{ opacity: 0, y: 12 }}
            animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ delay: 0.15, duration: 0.7 }}
          >
            {weddingConfig.traditionalBlessing}
          </motion.p>

          <motion.p
            className="hero__family-intro"
            initial={{ opacity: 0, y: 12 }}
            animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ delay: 0.25, duration: 0.7 }}
          >
            {weddingConfig.hero.familyIntro}
          </motion.p>

          <motion.div
            className="hero__couple-names"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={isVisible ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.96 }}
            transition={{ delay: 0.35, duration: 0.85 }}
          >
            <h1 className="hero__name">{weddingConfig.couple.bride.shortName}</h1>
            <div className="hero__separator" aria-hidden="true">
              <span className="hero__separator-line" />
              <span className="hero__separator-symbol">{weddingConfig.couple.separator}</span>
              <span className="hero__separator-line" />
            </div>
            <h1 className="hero__name">{weddingConfig.couple.groom.shortName}</h1>
          </motion.div>

          <OrnamentalDivider light />

          <motion.div
            className="hero__date-pill"
            initial={{ opacity: 0, y: 12 }}
            animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ delay: 0.45, duration: 0.7 }}
          >
            <Calendar size={16} />
            <span>{weddingConfig.weddingDate.displayDate}</span>
          </motion.div>

          <p className="hero__subdate">{weddingConfig.weddingDate.calendarNote}</p>

          <motion.p
            className="hero__message"
            initial={{ opacity: 0 }}
            animate={isVisible ? { opacity: 1 } : { opacity: 0 }}
            transition={{ delay: 0.55, duration: 0.8 }}
          >
            {weddingConfig.hero.invitationMessage}
          </motion.p>

          <motion.div
            className="hero__actions"
            initial={{ opacity: 0, y: 14 }}
            animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{ delay: 0.65, duration: 0.7 }}
          >
            <button type="button" className="btn-gold" onClick={scrollToCouple}>
              <Sparkles size={16} />
              <span>{weddingConfig.hero.exploreButtonLabel}</span>
            </button>
          </motion.div>
        </motion.div>

        <a href="#couple" className="hero__scroll-hint" aria-label="Scroll to couple section">
          <span>Scroll</span>
          <ChevronDown size={18} />
        </a>
      </div>
    </section>
  );
}
