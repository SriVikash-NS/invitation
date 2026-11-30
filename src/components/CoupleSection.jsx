import React from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { OrnamentalDivider } from './OrnamentalDivider';
import './CoupleSection.css';

function PersonCard({ person, delay = 0 }) {
  return (
    <motion.article
      className="couple-card"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="couple-card__arch">
        <img
          src={person.image}
          alt={person.alt}
          className="couple-card__image"
          loading="lazy"
        />
      </div>

      <div className="couple-card__body">
        <span className="couple-card__role">{person.role}</span>
        <h3 className="couple-card__name">{person.name}</h3>
        <p className="couple-card__parents">{person.parents}</p>
        <p className="couple-card__bio">{person.bio}</p>
      </div>
    </motion.article>
  );
}

export default function CoupleSection() {
  const { couple } = weddingConfig;

  return (
    <section id="couple" className="section couple-section silk-texture">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <span className="section-eyebrow">{couple.sectionEyebrow}</span>
          <h2 className="section-title">{couple.sectionHeading}</h2>
          <OrnamentalDivider />
          <p className="section-subtitle">{couple.sectionSubtitle}</p>
        </motion.div>

        <div className="couple-grid">
          <PersonCard person={couple.bride} delay={0.05} />

          <motion.div
            className="couple-crest"
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.65, delay: 0.15 }}
            aria-hidden="true"
          >
            <div className="couple-crest__ring">
              <Heart size={20} className="couple-crest__heart" />
              <span className="couple-crest__amp">{couple.separator}</span>
            </div>
          </motion.div>

          <PersonCard person={couple.groom} delay={0.2} />
        </div>
      </div>
    </section>
  );
}
