import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Loader2, Sparkles } from 'lucide-react';
import BloomingFlower from './BloomingFlower';
import CelebrationBurst from './CelebrationBurst';
import { VALENTINE_CONFIG } from '../config/valentineConfig';

const DODGE_POSITIONS = [
  { x: 66, y: -30 },
  { x: -66, y: 24 },
  { x: 54, y: 36 },
  { x: -56, y: -32 },
  { x: 70, y: 10 },
  { x: -70, y: -10 },
];

export default function ValentineQuestion({ onAnswered, onStartMusic }) {
  const {
    eyebrow,
    question,
    subQuestion,
    teaseWaitMessage,
    yesArrivedNote,
    yesPrimary,
    yesSecondary,
    noLabel,
    sadReactions,
    celebrationMessages,
  } = VALENTINE_CONFIG.valentineQuestion;

  // 'onlyNo' (0-10s) -> 'teasing' (10-20s) -> 'yesReady' (20s+)
  const [revealPhase, setRevealPhase] = useState('onlyNo');
  const [selectedChoice, setSelectedChoice] = useState(null);
  const [noAttempts, setNoAttempts] = useState(0);
  const [dodgeOffset, setDodgeOffset] = useState({ x: 0, y: 0 });

  // Staged prank timers: 10s teasing message, then 10s later reveal Yes buttons
  useEffect(() => {
    if (selectedChoice) return;

    const teaseTimer = window.setTimeout(() => {
      setRevealPhase('teasing');
    }, 10000);

    const yesTimer = window.setTimeout(() => {
      setRevealPhase('yesReady');
    }, 20000);

    return () => {
      clearTimeout(teaseTimer);
      clearTimeout(yesTimer);
    };
  }, [selectedChoice]);

  useEffect(() => {
    if (!selectedChoice) return;
    const timer = window.setTimeout(() => {
      onAnswered();
    }, 2300);
    return () => clearTimeout(timer);
  }, [selectedChoice, onAnswered]);

  const handleYesClick = (choice) => {
    if (selectedChoice) return;
    onStartMusic?.();
    setSelectedChoice(choice);
  };

  const handleDodgeNo = (e) => {
    if (e) e.preventDefault();
    const nextIdx =
      (noAttempts + Math.floor(Math.random() * 3) + 1) % DODGE_POSITIONS.length;
    setDodgeOffset(DODGE_POSITIONS[nextIdx]);
    setNoAttempts((prev) => prev + 1);
  };

  const activeSadReaction =
    noAttempts > 0
      ? sadReactions[(noAttempts - 1) % sadReactions.length]
      : null;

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
          className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#ffe0ec] to-[#f9a8d4] shadow-[0_8px_24px_rgba(236,72,153,0.28)]"
        >
          <Heart className="h-6 w-6 fill-[#ec4899] text-[#be185d]" />
        </motion.div>

        <p className="mb-2 text-xs font-semibold tracking-[0.2em] text-[#9d174d]/80 uppercase">
          {eyebrow}
        </p>

        <h2 className="font-script mb-1.5 text-5xl leading-tight text-[#9d174d] sm:text-6xl">
          {question}
        </h2>

        <p className="font-serif-editorial mb-6 text-lg text-[#6d283b] italic sm:text-xl">
          {subQuestion}
        </p>

        <AnimatePresence mode="wait">
          {!selectedChoice ? (
            <motion.div
              key="buttons-area"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.45 }}
              className="space-y-4"
            >
              {/* Cute Sad Emoji Banner when she tries to tap/hover No */}
              <div className="min-h-[2.5rem]">
                <AnimatePresence mode="wait">
                  {activeSadReaction && (
                    <motion.div
                      key={`sad-${noAttempts}`}
                      initial={{ opacity: 0, y: 6, scale: 0.9 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.25 }}
                      className="inline-flex items-center gap-2 rounded-full border border-[#ec4899]/30 bg-white/85 px-4 py-1.5 text-sm font-medium text-[#9d174d] shadow-xs"
                    >
                      <motion.span
                        animate={{ rotate: [0, -12, 12, 0] }}
                        transition={{ duration: 0.45 }}
                        className="text-lg"
                      >
                        {activeSadReaction.emoji}
                      </motion.span>
                      <span>{activeSadReaction.text}</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Phase 2 (10s): Teasing message; Phase 3 (20s): Reveal Yes Buttons */}
              <AnimatePresence mode="wait">
                {revealPhase === 'teasing' && (
                  <motion.div
                    key="teasing-msg"
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.96 }}
                    transition={{ duration: 0.45 }}
                    className="rounded-2xl border border-[#ec4899]/30 bg-white/75 px-4 py-3.5 text-[#9d174d] shadow-inner"
                  >
                    <p className="font-serif-editorial text-lg font-medium sm:text-xl">
                      {teaseWaitMessage}
                    </p>
                    <div className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-[#be185d]/75">
                      <Loader2 className="h-3.5 w-3.5 animate-spin text-[#ec4899]" />
                      <span>Sending Yes button...</span>
                    </div>
                  </motion.div>
                )}

                {revealPhase === 'yesReady' && (
                  <motion.div
                    key="yes-buttons-revealed"
                    initial={{ opacity: 0, y: 14, scale: 0.94 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.55, ease: 'backOut' }}
                    className="space-y-3"
                  >
                    <p className="font-serif-editorial text-base font-medium text-[#be185d] italic">
                      {yesArrivedNote}
                    </p>
                    <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
                      <motion.button
                        type="button"
                        onClick={() => handleYesClick('primary')}
                        whileHover={{ scale: 1.04, y: -2 }}
                        whileTap={{ scale: 0.96 }}
                        className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#ec4899] to-[#db2777] px-6 py-4 text-base font-medium text-white shadow-[0_12px_28px_-6px_rgba(219,39,119,0.5)] transition-shadow hover:shadow-[0_16px_34px_-6px_rgba(219,39,119,0.65)] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#f472b6]/50"
                      >
                        <span>{yesPrimary}</span>
                      </motion.button>

                      <motion.button
                        type="button"
                        onClick={() => handleYesClick('secondary')}
                        whileHover={{ scale: 1.04, y: -2 }}
                        whileTap={{ scale: 0.96 }}
                        className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full border border-[#ec4899]/35 bg-white/85 px-6 py-4 text-base font-medium text-[#9d174d] shadow-[0_10px_24px_-8px_rgba(219,39,119,0.22)] transition-all hover:bg-white focus:outline-none focus-visible:ring-4 focus-visible:ring-[#f472b6]/50"
                      >
                        <span>{yesSecondary}</span>
                      </motion.button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Playful Dodging "No" Button (only button visible for first 10s!) */}
              <div className="relative flex min-h-[4.5rem] items-center justify-center pt-2">
                <motion.button
                  type="button"
                  onMouseEnter={handleDodgeNo}
                  onTouchStart={handleDodgeNo}
                  onClick={handleDodgeNo}
                  animate={{
                    x: dodgeOffset.x,
                    y: dodgeOffset.y,
                  }}
                  transition={{
                    type: 'spring',
                    stiffness: 420,
                    damping: 22,
                  }}
                  aria-label="No button (playfully dodges)"
                  className="cursor-pointer rounded-full border border-[#ec4899]/30 bg-white/80 px-6 py-2.5 text-sm font-medium text-[#7b1e3b] shadow-sm transition-colors hover:bg-white focus:outline-none"
                >
                  {noLabel}
                </motion.button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="celebration"
              initial={{ opacity: 0, scale: 0.9, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.55, ease: 'backOut' }}
              className="rounded-2xl border border-[#f472b6]/35 bg-white/80 px-5 py-6 shadow-inner"
            >
              <div className="mb-2 flex justify-center text-[#d4af37]">
                <Sparkles className="h-6 w-6 animate-pulse" />
              </div>
              <p className="font-serif-editorial text-xl font-medium text-[#9d174d] sm:text-2xl">
                {celebrationMessages[selectedChoice]}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.section>
  );
}
