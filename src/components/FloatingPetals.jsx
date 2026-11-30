import React from 'react';
import { motion } from 'framer-motion';

const PETALS = [
  { id: 1, left: '6%', size: 12, duration: 11, delay: 0, drift: 28, color: '#e4c77b' },
  { id: 2, left: '16%', size: 15, duration: 13, delay: 1.8, drift: -24, color: '#c94c5b' },
  { id: 3, left: '28%', size: 10, duration: 10, delay: 0.7, drift: 20, color: '#f3d285' },
  { id: 4, left: '42%', size: 14, duration: 14, delay: 2.5, drift: -30, color: '#d88242' },
  { id: 5, left: '56%', size: 11, duration: 12, delay: 1.1, drift: 26, color: '#e4c77b' },
  { id: 6, left: '68%', size: 15, duration: 15, delay: 3.2, drift: -22, color: '#c94c5b' },
  { id: 7, left: '80%', size: 12, duration: 11.5, delay: 0.4, drift: 18, color: '#f3d285' },
  { id: 8, left: '91%', size: 13, duration: 13.5, delay: 2.1, drift: -26, color: '#d88242' },
];

export default function FloatingPetals() {
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 1,
      }}
    >
      {PETALS.map((petal) => (
        <motion.div
          key={petal.id}
          initial={{ y: '-10%', x: 0, opacity: 0, rotate: 0 }}
          animate={{
            y: '110vh',
            x: [0, petal.drift, -petal.drift * 0.6, petal.drift * 0.4],
            opacity: [0, 0.75, 0.75, 0],
            rotate: [0, 140, 260, 360],
          }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
          style={{
            position: 'absolute',
            left: petal.left,
            top: '-24px',
            width: petal.size,
            height: petal.size * 1.35,
          }}
        >
          <svg viewBox="0 0 20 28" fill="none" width="100%" height="100%">
            <path
              d="M10 1C15.5 6.5 18.5 13 15.5 21C13.5 25.5 11.2 27 10 27C8.8 27 6.5 25.5 4.5 21C1.5 13 4.5 6.5 10 1Z"
              fill={petal.color}
              fillOpacity="0.62"
            />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}
