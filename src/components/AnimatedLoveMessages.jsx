import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Code2, Heart, Lock, Sparkles } from 'lucide-react';
import { VALENTINE_CONFIG } from '../config/valentineConfig';

function HighlightedText({ text, highlight }) {
  if (!highlight || !text.includes(highlight)) {
    return <span>{text}</span>;
  }

  const idx = text.indexOf(highlight);
  const before = text.slice(0, idx);
  const after = text.slice(idx + highlight.length);

  return (
    <span>
      {before}
      <span className="text-glow-pink bg-gradient-to-r from-[#ffd6e7] via-[#ff8fc0] to-[#ffc2e2] bg-clip-text font-semibold text-transparent">
        {highlight}
      </span>
      {after}
    </span>
  );
}

const QUESTION_SPARKLES = [
  { top: '-10%', left: '10%', delay: 0 },
  { top: '-8%', right: '12%', delay: 0.25 },
  { top: '38%', left: '-5%', delay: 0.45 },
  { top: '42%', right: '-5%', delay: 0.6 },
  { bottom: '-8%', left: '22%', delay: 0.3 },
  { bottom: '-9%', right: '22%', delay: 0.5 },
];

/**
 * Sequential cinematic reveal of the 6 developer-themed romantic messages
 * followed by the final password confession & two positive Yes buttons.
 */
export default function AnimatedLoveMessages({
  stepIndex,
  onNextStep,
  onAccept,
  isAccepted,
}) {
  const { sceneTitle, messages, finalQuestion } = VALENTINE_CONFIG.developerLove;
  const totalSteps = messages.length + 1;
  const isQuestionStep = stepIndex >= messages.length;
  const currentMessage = !isQuestionStep ? messages[stepIndex] : null;

  const [isPaused, setIsPaused] = useState(false);

  // Auto-advance sequentially across Messages 1..6
  useEffect(() => {
    if (isQuestionStep || isPaused || isAccepted || !currentMessage) return;

    const timer = window.setTimeout(() => {
      onNextStep();
    }, currentMessage.durationMs);

    return () => clearTimeout(timer);
  }, [isQuestionStep, isPaused, isAccepted, currentMessage, onNextStep]);

  return (
    <div className="relative z-20 flex min-h-[100dvh] w-full flex-col items-center justify-center px-5 pt-20 pb-40 sm:pb-44">
      {/* Scene Title Header */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="mb-5 text-center"
      >
        <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-[#f472b6]/35 bg-[#1a1038]/55 px-3.5 py-1 font-mono text-[11px] text-[#fbcfe8] backdrop-blur-md">
          <Code2 className="h-3.5 w-3.5 text-[#ff8fc0]" />
          <span>a_developers_love.jsx</span>
        </div>
        <h2 className="font-script text-glow-pink text-4xl text-[#fff5fa] sm:text-5xl">
          {sceneTitle}
        </h2>
      </motion.div>

      <AnimatePresence mode="wait">
        {!isQuestionStep && currentMessage ? (
          /* Sequential Message 1..6 */
          <motion.div
            key={`dev-msg-${currentMessage.id}`}
            initial={{ opacity: 0, y: 20, scale: 0.96, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -18, scale: 0.97, filter: 'blur(6px)' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="glass-night relative w-full max-w-lg overflow-hidden rounded-[2rem] px-6 py-8 text-center sm:px-10 sm:py-10"
          >
            <div className="mb-5 flex items-center justify-between text-xs text-[#f9a8d4]/85">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 font-mono text-[11px] text-[#ffd6e7]">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#ff6b9d]" />
                {currentMessage.tag}
              </span>
              <span className="font-medium tracking-wider text-white/60">
                {stepIndex + 1} / {totalSteps}
              </span>
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.12 }}
              className="font-serif-editorial mb-7 min-h-[5.5rem] text-2xl leading-[1.45] font-medium text-[#fff5fa] sm:min-h-[6rem] sm:text-3xl"
            >
              <HighlightedText
                text={currentMessage.text}
                highlight={currentMessage.highlight}
              />
            </motion.p>

            <div className="flex items-center justify-between pt-2">
              <div className="flex items-center gap-1.5">
                {Array.from({ length: totalSteps }).map((_, idx) => (
                  <span
                    key={idx}
                    className={`block rounded-full transition-all duration-300 ${
                      idx === stepIndex
                        ? 'h-1.5 w-5 bg-[#ff7eb6]'
                        : idx < stepIndex
                        ? 'h-1.5 w-1.5 bg-[#f472b6]/70'
                        : 'h-1.5 w-1.5 bg-white/25'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={onNextStep}
                className="group inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-medium text-[#ffe4f2] transition-colors hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f472b6]"
              >
                <span>Next</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>

            {!isPaused && (
              <motion.div
                key={`bar-${currentMessage.id}`}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  duration: currentMessage.durationMs / 1000,
                  ease: 'linear',
                }}
                style={{ originX: 0 }}
                className="absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-r from-[#a855f7] via-[#ec4899] to-[#ff8fc0]"
              />
            )}
          </motion.div>
        ) : (
          /* Final Question of Developer's Love Scene */
          <motion.div
            key="dev-final-question"
            initial={{ opacity: 0, y: 24, scale: 0.94, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 0.95, filter: 'blur(6px)' }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="glass-night relative w-full max-w-lg rounded-[2.2rem] px-6 py-8 text-center sm:px-10 sm:py-10"
          >
            {QUESTION_SPARKLES.map((sp, i) => (
              <motion.div
                key={i}
                aria-hidden="true"
                initial={{ opacity: 0, scale: 0 }}
                animate={{
                  opacity: [0.35, 1, 0.35],
                  scale: [0.85, 1.25, 0.85],
                  rotate: [0, 15, 0],
                }}
                transition={{
                  duration: 2.3,
                  delay: sp.delay,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                style={{
                  top: sp.top,
                  left: sp.left,
                  right: sp.right,
                  bottom: sp.bottom,
                }}
                className="pointer-events-none absolute text-[#fde047] drop-shadow-[0_0_10px_rgba(253,224,71,0.85)]"
              >
                <Sparkles className="h-5 w-5" />
              </motion.div>
            ))}

            <motion.div
              animate={{ scale: [1, 1.12, 1] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="mx-auto mb-4 flex h-13 w-13 items-center justify-center rounded-full border border-[#ff9ec7]/45 bg-gradient-to-br from-[#ec4899]/35 to-[#a855f7]/35 shadow-[0_0_24px_rgba(236,72,153,0.45)]"
            >
              <Lock className="h-5 w-5 text-[#ffd6e8]" />
            </motion.div>

            <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 font-mono text-[11px] text-[#ffd6e7]">
              <Heart className="h-3 w-3 fill-[#ff6b9d] text-[#ff6b9d]" />
              <span>{finalQuestion.tag}</span>
            </div>

            <h3 className="font-serif-editorial mb-7 text-2xl leading-[1.4] font-semibold text-white sm:text-3xl">
              <HighlightedText
                text={finalQuestion.text}
                highlight={finalQuestion.highlight}
              />
            </h3>

            {!isAccepted ? (
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="flex flex-col gap-3.5 sm:flex-row"
              >
                <motion.button
                  type="button"
                  onClick={onAccept}
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  className="flex-1 cursor-pointer rounded-full bg-gradient-to-r from-[#ec4899] via-[#f43f84] to-[#db2777] px-6 py-4 text-base font-medium text-white shadow-[0_12px_30px_-6px_rgba(236,72,153,0.6)] transition-shadow hover:shadow-[0_16px_36px_-6px_rgba(236,72,153,0.8)] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#f472b6]/50"
                >
                  {finalQuestion.yesPrimary}
                </motion.button>

                <motion.button
                  type="button"
                  onClick={onAccept}
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  className="flex-1 cursor-pointer rounded-full border border-[#fbcfe8]/45 bg-white/15 px-6 py-4 text-base font-medium text-[#fff5fa] backdrop-blur-md transition-colors hover:bg-white/25 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#f472b6]/50"
                >
                  {finalQuestion.yesSecondary}
                </motion.button>
              </motion.div>
            ) : (
              <motion.p
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="font-serif-editorial text-xl font-medium text-[#ffd6e7] italic"
              >
                Unlocking forever... ❤️
              </motion.p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
