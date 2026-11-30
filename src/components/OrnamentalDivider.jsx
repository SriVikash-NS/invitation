import React from 'react';

export function OrnamentalDivider({ light = false, className = '' }) {
  const stroke = light ? '#e4c77b' : '#c9a14a';
  const fill = light ? '#fdfaf3' : '#5e0b1a';

  return (
    <div
      className={`ornamental-divider ${className}`}
      aria-hidden="true"
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '0.85rem',
        margin: '1.25rem auto',
        maxWidth: '280px',
      }}
    >
      <span
        style={{
          flex: 1,
          height: '1px',
          background: `linear-gradient(90deg, transparent, ${stroke})`,
        }}
      />
      <svg
        width="44"
        height="24"
        viewBox="0 0 44 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Stylized Indian Lotus Motif */}
        <path
          d="M22 3C24.4 7.8 26.2 12.2 22 19C17.8 12.2 19.6 7.8 22 3Z"
          stroke={stroke}
          strokeWidth="1.3"
          fill={fill}
          fillOpacity="0.14"
        />
        <path
          d="M22 18.5C16.5 17 13.5 12.5 13 8C16.8 9.2 19.5 12.5 22 18.5Z"
          stroke={stroke}
          strokeWidth="1.2"
          fill="none"
        />
        <path
          d="M22 18.5C27.5 17 30.5 12.5 31 8C27.2 9.2 24.5 12.5 22 18.5Z"
          stroke={stroke}
          strokeWidth="1.2"
          fill="none"
        />
        <path
          d="M11 19C8.5 17.5 6.8 14.5 6.5 11.5C9 12.2 11 14.8 12.5 18.2"
          stroke={stroke}
          strokeWidth="1"
          strokeLinecap="round"
        />
        <path
          d="M33 19C35.5 17.5 37.2 14.5 37.5 11.5C35 12.2 33 14.8 31.5 18.2"
          stroke={stroke}
          strokeWidth="1"
          strokeLinecap="round"
        />
        <circle cx="22" cy="21" r="1.4" fill={stroke} />
      </svg>
      <span
        style={{
          flex: 1,
          height: '1px',
          background: `linear-gradient(270deg, transparent, ${stroke})`,
        }}
      />
    </div>
  );
}

export function MandalaBackdrop({ className = '', opacity = 0.08 }) {
  return (
    <svg
      className={className}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      style={{ opacity, pointerEvents: 'none' }}
    >
      <circle cx="100" cy="100" r="92" stroke="#C9A14A" strokeWidth="0.8" strokeDasharray="3 4" />
      <circle cx="100" cy="100" r="76" stroke="#C9A14A" strokeWidth="1" />
      <circle cx="100" cy="100" r="56" stroke="#C9A14A" strokeWidth="0.8" strokeDasharray="2 3" />
      <circle cx="100" cy="100" r="34" stroke="#C9A14A" strokeWidth="1" />
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = i * 30;
        return (
          <g key={i} transform={`rotate(${angle} 100 100)`}>
            <path
              d="M100 18 C108 38, 108 54, 100 66 C92 54, 92 38, 100 18 Z"
              stroke="#C9A14A"
              strokeWidth="0.9"
              fill="none"
            />
            <circle cx="100" cy="12" r="2" fill="#C9A14A" />
          </g>
        );
      })}
      {Array.from({ length: 8 }).map((_, i) => {
        const angle = i * 45 + 22.5;
        return (
          <g key={`inner-${i}`} transform={`rotate(${angle} 100 100)`}>
            <path
              d="M100 66 C105 76, 105 86, 100 94 C95 86, 95 76, 100 66 Z"
              stroke="#C9A14A"
              strokeWidth="0.8"
              fill="none"
            />
          </g>
        );
      })}
    </svg>
  );
}

export function FloralCorner({ position = 'top-left', light = false }) {
  const color = light ? '#e4c77b' : '#c9a14a';
  const accent = light ? '#fdfaf3' : '#7a1328';

  const transforms = {
    'top-left': 'rotate(0deg)',
    'top-right': 'scaleX(-1)',
    'bottom-left': 'scaleY(-1)',
    'bottom-right': 'scale(-1, -1)',
  };

  const posStyles = {
    'top-left': { top: '12px', left: '12px' },
    'top-right': { top: '12px', right: '12px' },
    'bottom-left': { bottom: '12px', left: '12px' },
    'bottom-right': { bottom: '12px', right: '12px' },
  };

  return (
    <svg
      width="74"
      height="74"
      viewBox="0 0 80 80"
      fill="none"
      aria-hidden="true"
      style={{
        position: 'absolute',
        pointerEvents: 'none',
        opacity: 0.72,
        transform: transforms[position],
        ...posStyles[position],
      }}
    >
      <path
        d="M6 68 V18 C6 11.4 11.4 6 18 6 H68"
        stroke={color}
        strokeWidth="1.2"
      />
      <path
        d="M12 52 V20 C12 15.6 15.6 12 20 12 H52"
        stroke={color}
        strokeWidth="0.8"
        strokeDasharray="2 3"
      />
      <path
        d="M16 16 C22 14, 27 17, 29 22 C24 24, 18 22, 16 16 Z"
        stroke={color}
        strokeWidth="1"
        fill={accent}
        fillOpacity="0.12"
      />
      <path
        d="M28 11 C33 9, 37 11, 38 15 C34 16, 30 15, 28 11 Z"
        stroke={color}
        strokeWidth="0.9"
      />
      <path
        d="M11 28 C9 33, 11 37, 15 38 C16 34, 15 30, 11 28 Z"
        stroke={color}
        strokeWidth="0.9"
      />
      <circle cx="14" cy="14" r="2.2" fill={color} />
    </svg>
  );
}
