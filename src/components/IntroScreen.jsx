import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';
import { VALENTINE_CONFIG } from '../config/valentineConfig';

export default function IntroScreen({ onOpen }) {
  const { eyebrow, headline, buttonLabel } = VALENTINE_CONFIG.intro;

  return (
    <motion.section
      key="intro"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.96, filter: 'blur(6px)' }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-10 flex min-h-[100dvh] w-full flex-col items-center justify-center px-6 py-12 text-center"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className="glass-romantic relative w-full max-w-md rounded-[2rem] px-7 py-12 sm:px-10 sm:py-14"
      >
        {/* Soft glowing emblem */}
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
          className="mx-auto mb-7 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#ffe0e7] to-[#ffc2d1] shadow-[0_8px_24px_rgba(224,87,119,0.28)]"
        >
          <Heart className="h-7 w-7 fill-[#e05777] text-[#c4365a]" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="mb-3 text-xs font-medium tracking-[0.24em] text-[#9b1d42]/75 uppercase"
        >
          {eyebrow}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.5 }}
          className="font-serif-editorial mb-9 text-3xl leading-[1.28] font-medium text-[#4a1423] sm:text-4xl"
        >
          {headline}
        </motion.h1>

        {/* Glowing interactive CTA button */}
        <motion.button
          type="button"
          onClick={onOpen}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.75 }}
          whileHover={{ scale: 1.04, y: -2 }}
          whileTap={{ scale: 0.97 }}
          className="animate-pulse-glow group relative inline-flex w-full cursor-pointer items-center justify-center gap-2.5 overflow-hidden rounded-full bg-gradient-to-r from-[#f43f84] via-[#ec4899] to-[#db2777] px-7 py-4 text-base font-medium tracking-wide text-white shadow-lg transition-all duration-300 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#f472b6]/50 sm:w-auto sm:px-9"
        >
          <span
            aria-hidden="true"
            className="animate-shimmer-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent"
          />
          <Sparkles className="h-4 w-4 transition-transform duration-300 group-hover:rotate-12" />
          <span>{buttonLabel}</span>
        </motion.button>
      </motion.div>
    </motion.section>
  );
}
