import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { weddingConfig } from '../config/weddingConfig';
import { OrnamentalDivider } from './OrnamentalDivider';
import './CountdownSection.css';

function calculateTimeLeft(targetIso) {
  const targetMs = new Date(targetIso).getTime();
  const difference = targetMs - Date.now();

  if (Number.isNaN(targetMs) || difference <= 0) {
    return {
      isComplete: true,
      days: '00',
      hours: '00',
      minutes: '00',
      seconds: '00',
    };
  }

  const days = Math.floor(difference / (1000 * 60 * 60 * 24));
  const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((difference / 1000 / 60) % 60);
  const seconds = Math.floor((difference / 1000) % 60);

  return {
    isComplete: false,
    days: String(days).padStart(2, '0'),
    hours: String(hours).padStart(2, '0'),
    minutes: String(minutes).padStart(2, '0'),
    seconds: String(seconds).padStart(2, '0'),
  };
}

export default function CountdownSection() {
  const [timeLeft, setTimeLeft] = useState(() =>
    calculateTimeLeft(weddingConfig.weddingDate.iso)
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft(weddingConfig.weddingDate.iso));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const units = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Minutes', value: timeLeft.minutes },
    { label: 'Seconds', value: timeLeft.seconds },
  ];

  return (
    <section className="section section--maroon countdown-section" aria-label="Wedding Countdown">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <span className="section-eyebrow">{weddingConfig.countdown.eyebrow}</span>
          <h2 className="section-title">{weddingConfig.countdown.heading}</h2>
          <OrnamentalDivider light />
          <p className="section-subtitle">{weddingConfig.weddingDate.displayDate}</p>
        </motion.div>

        {timeLeft.isComplete ? (
          <p className="countdown-complete">{weddingConfig.countdown.completedMessage}</p>
        ) : (
          <div className="countdown-grid">
            {units.map((unit, index) => (
              <motion.div
                key={unit.label}
                className="countdown-box"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
              >
                <span className="countdown-value">{unit.value}</span>
                <span className="countdown-label">{unit.label}</span>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
