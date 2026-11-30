import React from 'react';
import { motion } from 'framer-motion';
import { Heart, LockKeyhole, RotateCcw, Sparkles } from 'lucide-react';
import BloomingFlower from './BloomingFlower';
import { VALENTINE_CONFIG } from '../config/valentineConfig';

export default function FinalScreen({ onReplay }) {
  const { specialNumber } = VALENTINE_CONFIG;
  const { line1, line2, subtext, replayLabel } = VALENTINE_CONFIG.finalScreen;

  return (
    <motion.section
      key="final-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-10 flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden px-5 pt-20 pb-14 text-center"
    >
      {/* Romantic warm pink & lavender halo behind the card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle,rgba(244,114,182,0.44)_0%,rgba(216,180,254,0.22)_48%,transparent_75%)] blur-2xl"
      />

      {/* Blooming floral bouquet crown */}
      <div className="relative z-10 mb-1 flex items-end justify-center">
        <div className="-mr-5 -rotate-12">
          <BloomingFlower size={74} delay={0.25} variant="cream" />
        </div>
        <div className="z-10">
          <BloomingFlower size={102} delay={0.1} variant="crimson" />
        </div>
        <div className="-ml-5 rotate-12">
          <BloomingFlower size={74} delay={0.35} variant="rose" />
        </div>
      </div>

      {/* Emotional finale glass card */}
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="glass-romantic relative w-full max-w-lg rounded-[2.4rem] px-7 py-10 sm:px-11 sm:py-12"
      >
        {/* Twinkling corner sparkles */}
        <motion.div
          animate={{ rotate: [0, 12, -8, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute top-6 right-7 text-[#d4af37]"
        >
          <Sparkles className="h-5 w-5" />
        </motion.div>

        <motion.div
          animate={{ rotate: [0, -12, 8, 0], scale: [1, 1.15, 1] }}
          transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
          className="pointer-events-none absolute top-7 left-7 text-[#ec4899]/70"
        >
          <Sparkles className="h-4 w-4" />
        </motion.div>

        <motion.div
          animate={{ scale: [1, 1.14, 1] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#ffe0ec] to-[#fbcfe8] text-[#be185d] shadow-sm"
        >
          <LockKeyhole className="h-5 w-5" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="font-serif-editorial mb-4 text-xl leading-relaxed font-semibold text-[#7b1e3b] sm:text-2xl"
        >
          {line1}
        </motion.p>

        {/* Prominent glowing "I love you ❤️" */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.9, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 0.68, ease: 'backOut' }}
          className="font-script mb-4 text-6xl leading-tight text-[#9d174d] drop-shadow-[0_4px_20px_rgba(236,72,153,0.34)] sm:text-7xl"
        >
          {line2}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.88 }}
          className="font-serif-editorial mx-auto mb-7 max-w-sm text-base leading-relaxed text-[#5c2131]/90 sm:text-lg"
        >
          {subtext}
        </motion.p>

        {/* Subtle decorative meaningful number ("12") */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 1.0 }}
          className="mb-7 flex items-center justify-center gap-3 text-[#9d174d]/60"
        >
          <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#ec4899]/35" />
          <span
            title="A special number"
            className="font-serif-editorial inline-flex items-center gap-1.5 rounded-full border border-[#ec4899]/25 bg-white/70 px-3.5 py-0.5 text-sm font-medium tracking-[0.22em] text-[#9d174d]/85 shadow-xs"
          >
            <Heart className="h-3 w-3 fill-[#ec4899] text-[#ec4899]" />
            {specialNumber}
            <Heart className="h-3 w-3 fill-[#ec4899] text-[#ec4899]" />
          </span>
          <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#ec4899]/35" />
        </motion.div>

        {/* Replay entire experience button */}
        <motion.button
          type="button"
          onClick={onReplay}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.12 }}
          whileHover={{ scale: 1.04, y: -2 }}
          whileTap={{ scale: 0.97 }}
          className="group inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-[#ec4899]/35 bg-white/85 px-6 py-3.5 text-sm font-medium text-[#9d174d] shadow-[0_8px_20px_-6px_rgba(219,39,119,0.24)] transition-all hover:bg-white hover:shadow-[0_12px_26px_-6px_rgba(219,39,119,0.34)] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#f472b6]/50"
        >
          <RotateCcw className="h-4 w-4 transition-transform duration-500 group-hover:-rotate-180" />
          <span>{replayLabel}</span>
        </motion.button>
      </motion.div>
    </motion.section>
  );
}
