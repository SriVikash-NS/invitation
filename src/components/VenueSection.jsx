import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Navigation, Sparkles } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { OrnamentalDivider } from './OrnamentalDivider';
import './VenueSection.css';

export default function VenueSection() {
  const { venue } = weddingConfig;

  return (
    <section id="venue" className="section venue-section silk-texture">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <span className="section-eyebrow">{venue.eyebrow}</span>
          <h2 className="section-title">{venue.heading}</h2>
          <OrnamentalDivider />
        </motion.div>

        <div className="venue-grid">
          <motion.div
            className="venue-card"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
          >
            <div className="venue-card__image-wrap">
              <img
                src={venue.image}
                alt={venue.imageAlt}
                className="venue-card__image"
                loading="lazy"
              />
            </div>

            <div className="venue-card__content">
              <h3 className="venue-card__name">{venue.name}</h3>
              <p className="venue-card__address">
                <MapPin size={18} />
                <span>
                  {venue.addressLine1}
                  <br />
                  {venue.addressLine2}
                </span>
              </p>

              <p className="venue-card__note">
                <Sparkles size={15} />
                <span>{venue.landmarkNote}</span>
              </p>

              <a
                href={venue.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold venue-card__btn"
              >
                <Navigation size={16} />
                <span>{venue.directionsLabel}</span>
              </a>
            </div>
          </motion.div>

          <motion.div
            className="venue-map"
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <iframe
              title={`Map to ${venue.name}`}
              src={venue.googleMapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
