import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CalendarHeart, Sparkles } from 'lucide-react';
import BloomingFlower from './BloomingFlower';
import { VALENTINE_CONFIG } from '../config/valentineConfig';

const BURST_STARS = [
  { x: -115, y: -60, delay: 0.2, size: 16 },
  { x: 118, y: -48, delay: 0.35, size: 14 },
  { x: -88, y: 42, delay: 0.45, size: 12 },
  { x: 96, y: 52, delay: 0.5, size: 16 },
  { x: 0, y: -102, delay: 0.3, size: 18 },
];

export default function SurpriseReveal({ onContinue }) {
  const { luckyDateBadge, heading, subtitle, promiseSupport, ctaLabel } =
    VALENTINE_CONFIG.reveal;

  return (
    <motion.section
      key="reveal"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, y: -24, filter: 'blur(6px)' }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-10 flex min-h-[100dvh] w-full flex-col items-center justify-center px-5 pt-20 pb-14 text-center"
    >
      {/* Blooming floral bouquet */}
      <div className="relative mb-2 flex items-end justify-center">
        {BURST_STARS.map((star, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0, x: 0, y: 0 }}
            animate={{
              opacity: [0, 1, 0.65, 1],
              scale: [0, 1.15, 0.9, 1],
              x: star.x,
              y: star.y,
            }}
            transition={{
              duration: 1.5,
              delay: star.delay,
              ease: 'easeOut',
            }}
            className="pointer-events-none absolute top-1/2 left-1/2 text-[#d4af37]"
          >
            <Sparkles style={{ width: star.size, height: star.size }} />
          </motion.div>
        ))}

        <div className="-mr-6 -rotate-12">
          <BloomingFlower size={74} delay={0.15} variant="cream" />
        </div>
        <div className="z-10">
          <BloomingFlower size={98} delay={0.05} variant="crimson" />
        </div>
        <div className="-ml-6 rotate-12">
          <BloomingFlower size={76} delay={0.25} variant="rose" />
        </div>
      </div>

      {/* Main glassmorphic reveal card */}
      <motion.div
        initial={{ opacity: 0, y: 26 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="glass-romantic w-full max-w-lg rounded-[2.2rem] px-6 py-9 sm:px-10 sm:py-11"
      >
        {/* Luckiest Date Badge: 5 Nov */}
        <motion.div
          initial={{ opacity: 0, scale: 0.75 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#ec4899]/35 bg-white/80 px-4 py-1.5 text-xs font-semibold tracking-wider text-[#be185d] shadow-xs"
        >
          <CalendarHeart className="h-3.5 w-3.5 text-[#ec4899]" />
          <span>{luckyDateBadge}</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.7 }}
          className="font-script mb-4 text-5xl leading-tight text-[#9d174d] sm:text-6xl"
        >
          {heading}
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.88 }}
          className="mb-7 space-y-3"
        >
          <p className="font-serif-editorial text-lg leading-relaxed text-[#4a1026] sm:text-xl">
            {subtitle}
          </p>
          <p className="font-serif-editorial rounded-2xl border border-[#f472b6]/25 bg-white/55 px-4 py-3.5 text-[1.05rem] leading-relaxed font-medium text-[#7b1e3b] sm:text-lg">
            {promiseSupport}
          </p>
        </motion.div>

        <motion.button
          type="button"
          onClick={onContinue}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.08 }}
          whileHover={{ scale: 1.03, y: -2 }}
          whileTap={{ scale: 0.97 }}
          className="group inline-flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#ec4899] to-[#db2777] px-7 py-4 text-base font-medium text-white shadow-[0_12px_28px_-6px_rgba(219,39,119,0.48)] transition-all duration-300 hover:shadow-[0_16px_34px_-6px_rgba(219,39,119,0.62)] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#f472b6]/50 sm:w-auto"
        >
          <span>{ctaLabel}</span>
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </motion.button>
      </motion.div>
    </motion.section>
  );
}
