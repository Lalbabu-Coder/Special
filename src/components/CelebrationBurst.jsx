import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

const CONFETTI_COLORS = [
  '#e05777',
  '#f2849e',
  '#ffc2d1',
  '#f3d999',
  '#c4365a',
  '#fff0f3',
];

/**
 * Celebratory burst of floating hearts and rose-gold confetti particles.
 */
export default function CelebrationBurst({ active }) {
  const particles = useMemo(() => {
    return Array.from({ length: 42 }, (_, idx) => {
      const angle = (idx / 42) * Math.PI * 2 + (idx % 3) * 0.14;
      const velocity = 110 + ((idx * 37) % 190);
      return {
        id: idx,
        x: Math.cos(angle) * velocity,
        y: Math.sin(angle) * velocity - 60,
        rotate: (idx % 2 === 0 ? 1 : -1) * (120 + ((idx * 29) % 240)),
        scale: 0.7 + (idx % 4) * 0.22,
        color: CONFETTI_COLORS[idx % CONFETTI_COLORS.length],
        isHeart: idx % 2 === 0,
        delay: (idx % 6) * 0.035,
      };
    });
  }, []);

  if (!active) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center overflow-hidden"
    >
      {particles.map((p) => (
        <motion.div
          key={p.id}
          initial={{ x: 0, y: 20, opacity: 1, scale: 0.2, rotate: 0 }}
          animate={{
            x: p.x,
            y: [20, p.y, p.y + 180],
            opacity: [1, 1, 0],
            scale: [0.3, p.scale, p.scale * 0.85],
            rotate: p.rotate,
          }}
          transition={{
            duration: 2.2,
            delay: p.delay,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="absolute"
        >
          {p.isHeart ? (
            <svg width="18" height="18" viewBox="0 0 24 24" fill={p.color}>
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          ) : (
            <span
              className="block h-3 w-2 rounded-sm"
              style={{ backgroundColor: p.color }}
            />
          )}
        </motion.div>
      ))}
    </div>
  );
}
