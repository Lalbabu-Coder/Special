import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

/**
 * Dreamy ambient background with soft rose-pink aurora glows and twinkling particles.
 */
export default function SparklesBackground({ variant = 'blush' }) {
  const sparkles = useMemo(() => {
    return Array.from({ length: 26 }, (_, idx) => {
      const seedA = (idx * 53 + 17) % 100;
      const seedB = (idx * 79 + 29) % 100;
      return {
        id: idx,
        top: `${seedA * 0.9 + 5}%`,
        left: `${seedB * 0.88 + 6}%`,
        size: idx % 4 === 0 ? 10 : idx % 2 === 0 ? 6 : 4,
        duration: `${2.6 + (idx % 5) * 0.75}s`,
        delay: `${(idx * 0.35).toFixed(2)}s`,
        isStarShape: idx % 5 === 0,
      };
    });
  }, []);

  const isStarry = variant === 'twilight';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden transition-colors duration-1000"
    >
      {/* Lush pink base ambient gradient wash */}
      <div
        className={`absolute inset-0 transition-opacity duration-1000 ${
          isStarry
            ? 'bg-[radial-gradient(ellipse_at_top,#fbcfe8_0%,#f9a8d4_35%,#ffe4f0_100%)] opacity-95'
            : 'bg-[radial-gradient(ellipse_at_top,#ffeaf2_0%,#ffd0e2_46%,#ffc0d7_100%)] opacity-100'
        }`}
      />

      {/* Soft moving pink aurora bokeh blobs */}
      <motion.div
        animate={{
          x: [0, 22, -12, 0],
          y: [0, -16, 12, 0],
          scale: [1, 1.08, 0.96, 1],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-24 -left-20 h-80 w-80 rounded-full bg-[#ff85b3]/35 blur-3xl sm:h-[28rem] sm:w-[28rem]"
      />

      <motion.div
        animate={{
          x: [0, -24, 14, 0],
          y: [0, 20, -14, 0],
          scale: [1, 0.94, 1.08, 1],
        }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/3 -right-24 h-80 w-80 rounded-full bg-[#f472b6]/28 blur-3xl sm:h-[30rem] sm:w-[30rem]"
      />

      <motion.div
        animate={{
          x: [0, 16, -18, 0],
          y: [0, -12, 16, 0],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -bottom-24 left-1/4 h-72 w-72 rounded-full bg-[#fb7185]/26 blur-3xl sm:h-96 sm:w-96"
      />

      {/* Twinkling stardust */}
      {sparkles.map((sparkle) => (
        <div
          key={sparkle.id}
          className="animate-twinkle absolute"
          style={{
            top: sparkle.top,
            left: sparkle.left,
            animationDelay: sparkle.delay,
            '--twinkle-duration': sparkle.duration,
          }}
        >
          {sparkle.isStarShape ? (
            <svg
              width={sparkle.size + 4}
              height={sparkle.size + 4}
              viewBox="0 0 24 24"
              fill="#fff5f8"
              className="drop-shadow-[0_0_8px_rgba(244,114,182,0.75)]"
            >
              <path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z" />
            </svg>
          ) : (
            <span
              className="block rounded-full bg-white shadow-[0_0_10px_2px_rgba(255,182,213,0.9)]"
              style={{ width: sparkle.size, height: sparkle.size }}
            />
          )}
        </div>
      ))}
    </div>
  );
}
