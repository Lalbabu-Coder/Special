import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Eye, Sparkles, Star } from 'lucide-react';
import { VALENTINE_CONFIG } from '../config/valentineConfig';

const HIDDEN_STARS = [
  {
    id: 'star-cloud',
    label: 'Hidden star near the misty cloud',
    positionClass: 'top-[16%] left-[13%] sm:left-[16%]',
    size: 20,
    rotate: -12,
  },
  {
    id: 'star-moon',
    label: 'Hidden star beside the crescent moon',
    positionClass: 'top-[42%] right-[13%] sm:right-[16%]',
    size: 22,
    rotate: 18,
  },
  {
    id: 'star-horizon',
    label: 'Hidden star resting by the rose horizon',
    positionClass: 'bottom-[15%] left-[36%] sm:left-[38%]',
    size: 19,
    rotate: 8,
  },
];

const DECOY_DOTS = [
  { top: '12%', left: '54%', size: 3 },
  { top: '28%', left: '72%', size: 4 },
  { top: '36%', left: '26%', size: 3 },
  { top: '58%', left: '66%', size: 3 },
  { top: '68%', left: '16%', size: 4 },
  { top: '76%', left: '80%', size: 3 },
  { top: '22%', left: '86%', size: 3 },
  { top: '62%', left: '46%', size: 2.5 },
];

export default function HiddenStarsGame({
  collectedStars,
  onCollectStar,
  onAllStarsFound,
}) {
  const { title, instructions, foundMessages } = VALENTINE_CONFIG.starsGame;
  const [recentBurstId, setRecentBurstId] = useState(null);
  const [showHint, setShowHint] = useState(false);

  const count = collectedStars.length;
  const allFound = count === HIDDEN_STARS.length;

  useEffect(() => {
    if (!allFound) return;
    const timer = setTimeout(() => {
      onAllStarsFound();
    }, 1500);
    return () => clearTimeout(timer);
  }, [allFound, onAllStarsFound]);

  const handleStarClick = (starId) => {
    if (collectedStars.includes(starId)) return;
    setRecentBurstId(starId);
    onCollectStar(starId);
    setTimeout(() => {
      setRecentBurstId((prev) => (prev === starId ? null : prev));
    }, 900);
  };

  return (
    <motion.section
      key="hidden-stars"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96, filter: 'blur(6px)' }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-10 flex min-h-[100dvh] w-full flex-col items-center justify-center px-5 py-16"
    >
      <div className="w-full max-w-lg text-center">
        <p className="mb-1.5 text-xs font-medium tracking-[0.22em] text-[#9b1d42]/75 uppercase">
          {title}
        </p>

        <h2 className="font-serif-editorial mb-4 text-2xl leading-snug font-semibold text-[#4a1423] sm:text-3xl">
          {instructions}
        </h2>

        {/* Progress Counter Pill */}
        <div className="mb-5 inline-flex items-center gap-3 rounded-full border border-[#e05777]/25 bg-white/80 px-5 py-2 shadow-sm backdrop-blur-md">
          <div className="flex items-center gap-1.5">
            {HIDDEN_STARS.map((star, idx) => {
              const isCollected = idx < count;
              return (
                <motion.div
                  key={star.id}
                  animate={
                    isCollected ? { scale: [1, 1.35, 1], rotate: [0, 15, 0] } : {}
                  }
                  transition={{ duration: 0.45 }}
                >
                  <Star
                    className={`h-4 w-4 transition-colors duration-300 ${
                      isCollected
                        ? 'fill-[#eab308] text-[#ca8a04] drop-shadow-[0_0_6px_rgba(234,179,8,0.6)]'
                        : 'text-[#d6456b]/35'
                    }`}
                  />
                </motion.div>
              );
            })}
          </div>
          <span className="text-sm font-medium text-[#7b1e3b]">
            {count}/3 stars found
          </span>
        </div>

        {/* Interactive Rose-Pink Twilight Universe Canvas */}
        <div className="relative h-[22rem] w-full overflow-hidden rounded-[2rem] border border-white/65 bg-[radial-gradient(circle_at_75%_22%,#c93b76_0%,#8f1f52_48%,#591234_100%)] shadow-[0_24px_60px_-14px_rgba(157,23,77,0.45)] sm:h-[25rem]">
          {/* Soft glowing moon */}
          <motion.div
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            aria-hidden="true"
            className="pointer-events-none absolute top-9 right-10 h-14 w-14 rounded-full bg-gradient-to-br from-[#fff5f9] via-[#ffd1e3] to-[#f9a8d4] opacity-95 shadow-[0_0_36px_rgba(255,182,213,0.55)]"
          >
            <div className="absolute -top-1 -left-1.5 h-12 w-12 rounded-full bg-[#a82b60]" />
          </motion.div>

          {/* Misty rose clouds */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-12 left-4 h-14 w-40 rounded-full bg-[#ff85b3]/25 blur-xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-6 bottom-12 h-16 w-44 rounded-full bg-[#fbcfe8]/22 blur-xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-10 inset-x-0 h-28 rounded-t-[100%] bg-gradient-to-t from-[#db2777]/45 to-transparent blur-md"
          />

          {/* Faint decorative constellation lines */}
          <svg
            aria-hidden="true"
            viewBox="0 0 400 320"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-20"
          >
            <path
              d="M65 65 L195 100 L310 140 L150 250 Z"
              fill="none"
              stroke="#ffdbe6"
              strokeWidth="1"
              strokeDasharray="4 6"
            />
          </svg>

          {/* Non-clickable background stardust */}
          {DECOY_DOTS.map((dot, idx) => (
            <span
              key={idx}
              aria-hidden="true"
              className="animate-twinkle pointer-events-none absolute rounded-full bg-[#fff3f6]/65"
              style={{
                top: dot.top,
                left: dot.left,
                width: dot.size,
                height: dot.size,
                animationDelay: `${idx * 0.45}s`,
              }}
            />
          ))}

          {/* The 3 Hidden Interactive Stars */}
          {HIDDEN_STARS.map((star) => {
            const isFound = collectedStars.includes(star.id);
            const isBursting = recentBurstId === star.id;

            return (
              <div
                key={star.id}
                className={`absolute ${star.positionClass} z-20 -translate-x-1/2 -translate-y-1/2`}
              >
                <motion.button
                  type="button"
                  onClick={() => handleStarClick(star.id)}
                  aria-label={star.label}
                  disabled={isFound}
                  whileHover={!isFound ? { scale: 1.25 } : {}}
                  whileTap={!isFound ? { scale: 0.9 } : {}}
                  className={`relative flex h-12 w-12 items-center justify-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f9e3ad] ${
                    isFound ? 'cursor-default' : 'cursor-pointer'
                  }`}
                >
                  {/* Optional gentle hint halo */}
                  {!isFound && showHint && (
                    <motion.span
                      animate={{ scale: [0.8, 1.5, 0.8], opacity: [0.15, 0.65, 0.15] }}
                      transition={{ duration: 1.8, repeat: Infinity }}
                      className="pointer-events-none absolute inset-1 rounded-full border border-[#f9e3ad]/75"
                    />
                  )}

                  {/* Sparkle burst when clicked */}
                  <AnimatePresence>
                    {isBursting && (
                      <motion.span
                        initial={{ scale: 0.3, opacity: 1 }}
                        animate={{ scale: 2.3, opacity: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.75, ease: 'easeOut' }}
                        className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(249,227,173,0.9)_0%,rgba(242,132,158,0.45)_50%,transparent_75%)]"
                      />
                    )}
                  </AnimatePresence>

                  {/* Star icon: subtle translucent shimmer when hidden, radiant gold when found */}
                  <motion.div
                    animate={
                      isFound
                        ? {
                            scale: [1, 1.35, 1.05],
                            rotate: [0, 20, 0],
                          }
                        : {
                            opacity: [0.42, 0.78, 0.42],
                            scale: [0.95, 1.08, 0.95],
                          }
                    }
                    transition={
                      isFound
                        ? { duration: 0.55 }
                        : { duration: 3.1, repeat: Infinity, ease: 'easeInOut' }
                    }
                    style={{ rotate: star.rotate }}
                  >
                    <Star
                      style={{ width: star.size, height: star.size }}
                      className={
                        isFound
                          ? 'fill-[#fde047] text-[#fef08a] drop-shadow-[0_0_14px_rgba(253,224,71,0.95)]'
                          : 'fill-[#ffe4ea]/45 text-[#fff0f3]/75 drop-shadow-[0_0_6px_rgba(255,224,231,0.5)]'
                      }
                    />
                  </motion.div>
                </motion.button>
              </div>
            );
          })}

          {/* Feedback banner inside universe */}
          <div className="pointer-events-none absolute inset-x-4 bottom-4 flex justify-center">
            <AnimatePresence mode="wait">
              {count > 0 ? (
                <motion.div
                  key={`msg-${count}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35 }}
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/35 px-4 py-1.5 text-xs font-medium text-[#fff5f7] backdrop-blur-md sm:text-sm"
                >
                  <Sparkles className="h-3.5 w-3.5 text-[#fde047]" />
                  <span>{foundMessages[count - 1]}</span>
                </motion.div>
              ) : (
                <motion.p
                  key="prompt"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.85 }}
                  exit={{ opacity: 0 }}
                  className="text-xs tracking-wide text-[#ffdbe6]/80"
                >
                  Tap the hidden stars among the twilight sky
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Gentle optional hint toggle */}
        {!allFound && (
          <div className="mt-4 flex justify-center">
            <button
              type="button"
              onClick={() => setShowHint((prev) => !prev)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium text-[#9b1d42]/75 transition-colors hover:bg-white/60 hover:text-[#9b1d42]"
            >
              <Eye className="h-3.5 w-3.5" />
              <span>{showHint ? 'Hide soft glow hints' : 'Need a tiny hint?'}</span>
            </button>
          </div>
        )}
      </div>
    </motion.section>
  );
}
