import React from 'react';
import { motion } from 'framer-motion';
import { Heart, RotateCcw, Sparkles } from 'lucide-react';
import BloomingFlower from './BloomingFlower';
import { VALENTINE_CONFIG } from '../config/valentineConfig';

export default function FinalScreen({ onReplay }) {
  const { specialNumber } = VALENTINE_CONFIG;
  const { heading, subtext, replayLabel } = VALENTINE_CONFIG.finalScreen;

  return (
    <motion.section
      key="final-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-10 flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden px-5 py-16 text-center"
    >
      {/* Romantic warm pink halo behind the card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-[26rem] w-[26rem] rounded-full bg-[radial-gradient(circle,rgba(244,114,182,0.42)_0%,rgba(255,194,218,0.18)_55%,transparent_75%)] blur-2xl"
      />

      {/* Blooming floral crown */}
      <div className="relative z-10 mb-1 flex items-end justify-center">
        <div className="-mr-5 -rotate-12">
          <BloomingFlower size={74} delay={0.25} variant="cream" />
        </div>
        <div className="z-10">
          <BloomingFlower size={100} delay={0.1} variant="crimson" />
        </div>
        <div className="-ml-5 rotate-12">
          <BloomingFlower size={74} delay={0.35} variant="rose" />
        </div>
      </div>

      {/* Main emotional card */}
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="glass-romantic relative w-full max-w-lg rounded-[2.4rem] px-7 py-11 sm:px-11 sm:py-13"
      >
        {/* Sparkling accents */}
        <motion.div
          animate={{ rotate: [0, 12, -8, 0], scale: [1, 1.15, 1] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute top-6 right-7 text-[#d4af37]/80"
        >
          <Sparkles className="h-5 w-5" />
        </motion.div>

        <motion.div
          animate={{ scale: [1, 1.14, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#ffe0e7] text-[#c4365a] shadow-sm"
        >
          <Heart className="h-5 w-5 fill-[#e05777]" />
        </motion.div>

        {/* Large elegant typography */}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 0.55 }}
          className="font-script mb-4 text-6xl leading-tight text-[#9b1d42] drop-shadow-[0_4px_18px_rgba(196,54,90,0.18)] sm:text-7xl"
        >
          {heading}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.75 }}
          className="font-serif-editorial mx-auto mb-8 max-w-sm text-lg leading-relaxed text-[#5c2131]/90 sm:text-xl"
        >
          {subtext}
        </motion.p>

        {/* Subtle aesthetic meaningful number ("12") */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.95 }}
          className="mb-8 flex items-center justify-center gap-3 text-[#9b1d42]/55"
        >
          <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#e05777]/35" />
          <span
            title="A special number"
            className="font-serif-editorial inline-flex items-center gap-1.5 rounded-full border border-[#e05777]/20 bg-white/60 px-3.5 py-0.5 text-sm font-medium tracking-[0.22em] text-[#9b1d42]/80"
          >
            <span className="text-[10px] text-[#d4af37]">✦</span>
            {specialNumber}
            <span className="text-[10px] text-[#d4af37]">✦</span>
          </span>
          <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#e05777]/35" />
        </motion.div>

        {/* Replay button */}
        <motion.button
          type="button"
          onClick={onReplay}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.05 }}
          whileHover={{ scale: 1.03, y: -2 }}
          whileTap={{ scale: 0.97 }}
          className="group inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-[#e05777]/35 bg-white/85 px-6 py-3.5 text-sm font-medium text-[#9b1d42] shadow-[0_8px_20px_-6px_rgba(196,54,90,0.2)] transition-all hover:bg-white hover:shadow-[0_12px_26px_-6px_rgba(196,54,90,0.3)] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#f2849e]/50"
        >
          <RotateCcw className="h-4 w-4 transition-transform duration-500 group-hover:-rotate-180" />
          <span>{replayLabel}</span>
        </motion.button>
      </motion.div>
    </motion.section>
  );
}
