import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

/**
 * Dreamy twilight-to-sunset backdrop blending deep night blue, soft purple,
 * and warm glowing rose-pink with twinkling stars, drifting clouds, and bokeh.
 */
export default function DreamyNightBackground({ romanticMode = false }) {
  const stars = useMemo(() => {
    return Array.from({ length: 40 }, (_, idx) => {
      const seedA = (idx * 47 + 19) % 100;
      const seedB = (idx * 83 + 11) % 100;
      return {
        id: idx,
        top: `${(seedA * 0.62 + 3).toFixed(1)}%`,
        left: `${(seedB * 0.92 + 4).toFixed(1)}%`,
        size: idx % 6 === 0 ? 11 : idx % 3 === 0 ? 3.5 : 2,
        delay: `${(idx * 0.28).toFixed(2)}s`,
        duration: `${2.2 + (idx % 5) * 0.65}s`,
        isSparkle: idx % 7 === 0,
      };
    });
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Base dreamy night-purple to sunset-pink sky */}
      <div
        className="absolute inset-0 transition-opacity duration-1000"
        style={{
          background:
            'linear-gradient(180deg, #100c29 0%, #26164a 32%, #59225e 64%, #b84276 88%, #ef7b9c 100%)',
        }}
      />

      {/* Extra warm romantic glow overlay when "Yes" is clicked */}
      <motion.div
        initial={false}
        animate={{ opacity: romanticMode ? 0.9 : 0 }}
        transition={{ duration: 1.4, ease: 'easeInOut' }}
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, #2b124c 0%, #661d61 36%, #b53471 72%, #ff7ea8 100%)',
        }}
      />

      {/* Glowing moon / sunset aura */}
      <motion.div
        animate={{
          scale: [1, 1.07, 1],
          opacity: romanticMode ? [0.55, 0.75, 0.55] : [0.35, 0.5, 0.35],
        }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-10 right-[10%] h-24 w-24 rounded-full bg-gradient-to-br from-[#ffe9f3] via-[#ffc2de] to-[#f472b6]/40 blur-md sm:h-32 sm:w-32"
      />
      <div className="absolute top-12 right-[11.5%] h-14 w-14 rounded-full bg-gradient-to-br from-[#fff8fb] to-[#ffd4e8] shadow-[0_0_45px_rgba(255,194,224,0.75)] sm:h-20 sm:w-20" />

      {/* Warm horizon glow behind walking path */}
      <div className="absolute inset-x-0 bottom-0 h-56 bg-[radial-gradient(ellipse_at_bottom,rgba(255,133,179,0.48)_0%,rgba(192,68,132,0.2)_55%,transparent_80%)]" />

      {/* Ambient moving bokeh light orbs */}
      <motion.div
        animate={{ x: [0, 30, -14, 0], y: [0, -18, 12, 0] }}
        transition={{ duration: 19, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/4 -left-20 h-72 w-72 rounded-full bg-[#a855f7]/22 blur-3xl sm:h-96 sm:w-96"
      />
      <motion.div
        animate={{ x: [0, -28, 16, 0], y: [0, 20, -14, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/3 -right-20 h-72 w-72 rounded-full bg-[#ec4899]/24 blur-3xl sm:h-96 sm:w-96"
      />

      {/* Drifting dreamy twilight clouds */}
      <motion.div
        animate={{ x: ['-12%', '112%'] }}
        transition={{ duration: 54, repeat: Infinity, ease: 'linear' }}
        className="absolute top-[18%] -left-48 h-16 w-64 rounded-full bg-gradient-to-r from-transparent via-[#f9a8d4]/18 to-transparent blur-xl sm:w-80"
      />
      <motion.div
        animate={{ x: ['110%', '-15%'] }}
        transition={{ duration: 66, repeat: Infinity, ease: 'linear' }}
        className="absolute top-[34%] -right-48 h-20 w-72 rounded-full bg-gradient-to-r from-transparent via-[#c084fc]/16 to-transparent blur-xl sm:w-96"
      />
      <motion.div
        animate={{ x: ['-10%', '108%'] }}
        transition={{ duration: 48, repeat: Infinity, ease: 'linear', delay: 8 }}
        className="absolute top-[52%] -left-44 h-14 w-60 rounded-full bg-gradient-to-r from-transparent via-[#fda4af]/16 to-transparent blur-xl"
      />

      {/* Twinkling stars & sparkle crosses */}
      {stars.map((star) => (
        <div
          key={star.id}
          className="animate-twinkle absolute"
          style={{
            top: star.top,
            left: star.left,
            animationDelay: star.delay,
            '--twinkle-duration': star.duration,
          }}
        >
          {star.isSparkle ? (
            <svg
              width={star.size}
              height={star.size}
              viewBox="0 0 24 24"
              fill="#ffe4f2"
              className="drop-shadow-[0_0_8px_rgba(255,194,224,0.85)]"
            >
              <path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z" />
            </svg>
          ) : (
            <span
              className="block rounded-full bg-[#fff5fa] shadow-[0_0_6px_rgba(255,214,235,0.85)]"
              style={{ width: star.size, height: star.size }}
            />
          )}
        </div>
      ))}
    </div>
  );
}
