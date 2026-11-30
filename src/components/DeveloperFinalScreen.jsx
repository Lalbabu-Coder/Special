import React from 'react';
import { motion } from 'framer-motion';
import { Heart, RotateCcw, Sparkles } from 'lucide-react';
import BloomingFlower from './BloomingFlower';
import { DEVELOPER_LOVE_CONFIG } from '../config/developerLoveConfig';

export default function DeveloperFinalScreen({ onReplay }) {
  const { line1, line2, replayLabel } = DEVELOPER_LOVE_CONFIG.finalScreen;

  return (
    <motion.section
      key="developer-final"
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-20 flex min-h-[100dvh] w-full flex-col items-center justify-center px-5 pt-16 pb-40 text-center sm:pb-44"
    >
      {/* Animated blooming flowers above card */}
      <div className="relative mb-[-1rem] flex items-end justify-center">
        <div className="-mr-5 -rotate-12">
          <BloomingFlower size={68} delay={0.2} variant="cream" />
        </div>
        <div className="z-10">
          <BloomingFlower size={92} delay={0.05} variant="crimson" />
        </div>
        <div className="-ml-5 rotate-12">
          <BloomingFlower size={70} delay={0.3} variant="rose" />
        </div>
      </div>

      {/* Emotional Finale Glass Card */}
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, delay: 0.25 }}
        className="glass-night relative w-full max-w-lg rounded-[2.25rem] px-7 py-9 sm:px-10 sm:py-11"
      >
        <motion.div
          animate={{ rotate: [0, 12, -10, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute top-6 right-7 text-[#fde047]"
        >
          <Sparkles className="h-5 w-5" />
        </motion.div>

        <motion.div
          animate={{ scale: [1, 1.16, 1] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-[#ff9ec7]/45 bg-[#ec4899]/25"
        >
          <Heart className="h-5 w-5 fill-[#ff6b9d] text-[#ff6b9d]" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="font-serif-editorial mb-4 text-xl leading-relaxed font-medium text-[#ffe4f2] sm:text-2xl"
        >
          {line1}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.75, ease: 'backOut' }}
          className="font-script text-glow-pink mb-7 text-6xl leading-tight text-[#fff5fa] sm:text-7xl"
        >
          {line2}
        </motion.h1>

        <motion.button
          type="button"
          onClick={onReplay}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 1.05 }}
          whileHover={{ scale: 1.04, y: -2 }}
          whileTap={{ scale: 0.97 }}
          className="group inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-[#fbcfe8]/45 bg-white/15 px-6 py-3 text-sm font-medium text-[#fff5fa] backdrop-blur-md transition-colors hover:bg-white/25 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#f472b6]/50"
        >
          <RotateCcw className="h-4 w-4 transition-transform duration-500 group-hover:-rotate-180" />
          <span>{replayLabel}</span>
        </motion.button>
      </motion.div>
    </motion.section>
  );
}
