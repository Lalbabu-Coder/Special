import React from 'react';
import { motion } from 'framer-motion';

/**
 * Animated SVG botanical blossom that organically blooms when mounted.
 */
export default function BloomingFlower({
  size = 96,
  delay = 0,
  variant = 'rose',
  className = '',
  showStem = true,
}) {
  const palette =
    variant === 'cream'
      ? {
          outer: '#ffe8ed',
          mid: '#ffd1dc',
          inner: '#f7a3b8',
          core: '#f3d999',
        }
      : variant === 'crimson'
      ? {
          outer: '#f2849e',
          mid: '#e05777',
          inner: '#c4365a',
          core: '#f9e3ad',
        }
      : {
          outer: '#ffc2d1',
          mid: '#f79ab1',
          inner: '#e46988',
          core: '#f6dc9c',
        };

  const outerAngles = [0, 60, 120, 180, 240, 300];
  const innerAngles = [30, 90, 150, 210, 270, 330];

  return (
    <motion.svg
      width={size}
      height={showStem ? size * 1.25 : size}
      viewBox={showStem ? '0 0 120 150' : '0 0 120 120'}
      fill="none"
      className={className}
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Delicate stem and leaves */}
      {showStem && (
        <g>
          <motion.path
            d="M60 72 C59 95, 62 118, 60 144"
            stroke="#7aa382"
            strokeWidth="3.2"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.9, delay: delay + 0.1, ease: 'easeOut' }}
          />
          <motion.path
            d="M60 110 C42 104, 32 95, 34 86 C45 87, 55 96, 60 107 Z"
            fill="#8fb896"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.9 }}
            style={{ originX: '60px', originY: '110px' }}
            transition={{ duration: 0.7, delay: delay + 0.35, ease: 'backOut' }}
          />
          <motion.path
            d="M61 122 C79 116, 89 107, 87 98 C76 99, 66 108, 61 119 Z"
            fill="#7aa382"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.85 }}
            style={{ originX: '61px', originY: '122px' }}
            transition={{ duration: 0.7, delay: delay + 0.45, ease: 'backOut' }}
          />
        </g>
      )}

      {/* Flower head centered at (60, 60) */}
      <g transform="translate(60, 60)">
        {/* Outer petals */}
        {outerAngles.map((angle, i) => (
          <motion.g
            key={`outer-${angle}`}
            initial={{ scale: 0.15, rotate: angle - 18, opacity: 0 }}
            animate={{ scale: 1, rotate: angle, opacity: 0.95 }}
            transition={{
              duration: 0.95,
              delay: delay + 0.25 + i * 0.05,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            <path
              d="M0 0 C-14 -16, -18 -38, 0 -46 C18 -38, 14 -16, 0 0 Z"
              fill={palette.outer}
              stroke="rgba(255,255,255,0.65)"
              strokeWidth="0.9"
            />
          </motion.g>
        ))}

        {/* Mid/Inner petals */}
        {innerAngles.map((angle, i) => (
          <motion.g
            key={`inner-${angle}`}
            initial={{ scale: 0.1, rotate: angle + 15, opacity: 0 }}
            animate={{ scale: 1, rotate: angle, opacity: 0.96 }}
            transition={{
              duration: 0.9,
              delay: delay + 0.45 + i * 0.05,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            <path
              d="M0 0 C-11 -12, -13 -28, 0 -33 C13 -28, 11 -12, 0 0 Z"
              fill={palette.mid}
              stroke="rgba(255,255,255,0.55)"
              strokeWidth="0.8"
            />
          </motion.g>
        ))}

        {/* Inner rosebud swirl */}
        <motion.circle
          r="12"
          fill={palette.inner}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.6, delay: delay + 0.65, ease: 'backOut' }}
        />

        {/* Radiant golden core */}
        <motion.circle
          r="5.5"
          fill={palette.core}
          initial={{ scale: 0 }}
          animate={{ scale: [0, 1.25, 1] }}
          transition={{ duration: 0.6, delay: delay + 0.78 }}
        />
      </g>
    </motion.svg>
  );
}
