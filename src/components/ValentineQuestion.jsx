import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';
import BloomingFlower from './BloomingFlower';
import CelebrationBurst from './CelebrationBurst';
import { VALENTINE_CONFIG } from '../config/valentineConfig';

export default function ValentineQuestion({ onAnswered }) {
  const { eyebrow, question, yesPrimary, yesSecondary, celebrationMessages } =
    VALENTINE_CONFIG.valentineQuestion;

  const [selectedChoice, setSelectedChoice] = useState(null);

  useEffect(() => {
    if (!selectedChoice) return;
    const timer = setTimeout(() => {
      onAnswered();
    }, 2400);
    return () => clearTimeout(timer);
  }, [selectedChoice, onAnswered]);

  return (
    <motion.section
      key="valentine-question"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, y: -24, filter: 'blur(6px)' }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-10 flex min-h-[100dvh] w-full flex-col items-center justify-center px-5 pt-20 pb-14 text-center"
    >
      <CelebrationBurst active={Boolean(selectedChoice)} />

      {/* Subtle framing flowers */}
      <div className="pointer-events-none mb-[-1.25rem] flex items-end justify-center gap-6">
        <BloomingFlower size={64} delay={0.15} variant="cream" showStem={false} />
        <BloomingFlower size={74} delay={0.05} variant="rose" showStem={false} />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="glass-romantic relative w-full max-w-lg rounded-[2.25rem] px-6 py-10 sm:px-10 sm:py-12"
      >
        <motion.div
          animate={{ scale: [1, 1.12, 1] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#ffe0e7] to-[#f7a3b8] shadow-[0_8px_24px_rgba(224,87,119,0.28)]"
        >
          <Heart className="h-6 w-6 fill-[#d6456b] text-[#c4365a]" />
        </motion.div>

        <p className="mb-2 text-xs font-medium tracking-[0.22em] text-[#9b1d42]/75 uppercase">
          {eyebrow}
        </p>

        <h2 className="font-script mb-8 text-5xl leading-tight text-[#9b1d42] sm:text-6xl">
          {question}
        </h2>

        <AnimatePresence mode="wait">
          {!selectedChoice ? (
            <motion.div
              key="buttons"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.45 }}
              className="flex flex-col gap-3.5 sm:flex-row sm:justify-center"
            >
              <motion.button
                type="button"
                onClick={() => setSelectedChoice('primary')}
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.96 }}
                className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#ec4899] to-[#db2777] px-6 py-4 text-base font-medium text-white shadow-[0_12px_28px_-6px_rgba(219,39,119,0.5)] transition-shadow hover:shadow-[0_16px_34px_-6px_rgba(219,39,119,0.65)] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#f472b6]/50"
              >
                <span>{yesPrimary}</span>
              </motion.button>

              <motion.button
                type="button"
                onClick={() => setSelectedChoice('secondary')}
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.96 }}
                className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full border border-[#e05777]/35 bg-white/85 px-6 py-4 text-base font-medium text-[#9b1d42] shadow-[0_10px_24px_-8px_rgba(196,54,90,0.22)] transition-all hover:bg-white focus:outline-none focus-visible:ring-4 focus-visible:ring-[#f2849e]/50"
              >
                <span>{yesSecondary}</span>
              </motion.button>
            </motion.div>
          ) : (
            <motion.div
              key="celebration"
              initial={{ opacity: 0, scale: 0.9, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.55, ease: 'backOut' }}
              className="rounded-2xl border border-[#f2849e]/35 bg-white/75 px-5 py-6 shadow-inner"
            >
              <div className="mb-2 flex justify-center text-[#d4af37]">
                <Sparkles className="h-6 w-6 animate-pulse" />
              </div>
              <p className="font-serif-editorial text-xl font-medium text-[#8f1d3a] sm:text-2xl">
                {celebrationMessages[selectedChoice]}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.section>
  );
}
