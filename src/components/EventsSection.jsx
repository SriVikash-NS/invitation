import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin, Sparkles, Music, Heart, Crown } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { FloralCorner, OrnamentalDivider } from './OrnamentalDivider';
import './EventsSection.css';

const ICONS = {
  sparkles: Sparkles,
  music: Music,
  heart: Heart,
  crown: Crown,
  calendar: Calendar,
};

export default function EventsSection() {
  const { eventsSection, events } = weddingConfig;

  return (
    <section id="events" className="section section--cream events-section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <span className="section-eyebrow">{eventsSection.eyebrow}</span>
          <h2 className="section-title">{eventsSection.heading}</h2>
          <OrnamentalDivider />
          <p className="section-subtitle">{eventsSection.subtitle}</p>
        </motion.div>

        <div className="events-grid">
          {events.map((event, index) => {
            const IconComponent = ICONS[event.icon] || Sparkles;

            return (
              <motion.article
                key={event.id}
                className={`event-card ${event.featured ? 'event-card--featured' : ''}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: index * 0.08 }}
              >
                <FloralCorner position="top-right" />
                <div className="event-card__icon">
                  <IconComponent size={22} />
                </div>

                <h3 className="event-card__title">{event.title}</h3>
                <p className="event-card__subtitle">{event.subtitle}</p>

                <ul className="event-card__details">
                  <li>
                    <Calendar size={16} />
                    <span>{event.date}</span>
                  </li>
                  <li>
                    <Clock size={16} />
                    <span>{event.time}</span>
                  </li>
                  <li>
                    <MapPin size={16} />
                    <span>
                      <strong>{event.venue}</strong>
                      <br />
                      {event.address}
                    </span>
                  </li>
                </ul>

                {event.attire && (
                  <p className="event-card__attire">
                    <span>Attire:</span> {event.attire}
                  </p>
                )}
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
