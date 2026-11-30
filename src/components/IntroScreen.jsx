import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';
import { VALENTINE_CONFIG } from '../config/valentineConfig';

export default function IntroScreen({ onOpen }) {
  const { eyebrow, headline, personalNote, promiseLine, buttonLabel } =
    VALENTINE_CONFIG.intro;

  return (
    <motion.section
      key="intro"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.96, filter: 'blur(6px)' }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-10 flex min-h-[100dvh] w-full flex-col items-center justify-center px-5 pt-20 pb-12 text-center"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        className="glass-romantic relative w-full max-w-lg rounded-[2rem] px-6 py-9 sm:px-10 sm:py-12"
      >
        {/* Soft glowing heart emblem */}
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
          className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#ffe0ec] to-[#ffc2d8] shadow-[0_8px_24px_rgba(236,72,153,0.28)]"
        >
          <Heart className="h-6 w-6 fill-[#ec4899] text-[#be185d]" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.28 }}
          className="mb-2.5 text-xs font-semibold tracking-[0.22em] text-[#9d174d]/80 uppercase"
        >
          {eyebrow}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-serif-editorial mb-5 text-3xl leading-[1.25] font-semibold text-[#4a1026] sm:text-4xl"
        >
          {headline}
        </motion.h1>

        {/* Heartfelt opening confession */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.58 }}
          className="mb-7 space-y-3 rounded-2xl border border-[#f472b6]/25 bg-white/55 px-4 py-4 text-left shadow-inner sm:px-5 sm:py-5"
        >
          <p className="font-serif-editorial text-[1.08rem] leading-relaxed text-[#5c1632] sm:text-lg">
            {personalNote}
          </p>
          <p className="font-serif-editorial text-[1.05rem] leading-relaxed font-semibold text-[#9d174d] italic sm:text-lg">
            {promiseLine}
          </p>
        </motion.div>

        {/* Glowing CTA button */}
        <motion.button
          type="button"
          onClick={onOpen}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.78 }}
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
