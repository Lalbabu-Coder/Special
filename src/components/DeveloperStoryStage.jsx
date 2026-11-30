import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Code2, Heart, Lock, Sparkles } from 'lucide-react';
import { DEVELOPER_LOVE_CONFIG } from '../config/developerLoveConfig';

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
  { top: '-12%', left: '10%', delay: 0 },
  { top: '-10%', right: '12%', delay: 0.25 },
  { top: '35%', left: '-6%', delay: 0.45 },
  { top: '42%', right: '-6%', delay: 0.6 },
  { bottom: '-8%', left: '22%', delay: 0.3 },
  { bottom: '-10%', right: '24%', delay: 0.5 },
];

export default function DeveloperStoryStage({
  started,
  stepIndex,
  onStart,
  onNextStep,
  onAccept,
}) {
  const {
    sceneTitle,
    sceneSubtitle,
    startButton,
    messages,
    finalQuestion,
  } = DEVELOPER_LOVE_CONFIG;

  const totalSteps = messages.length + 1; // 6 messages + 1 final question
  const isQuestionStep = started && stepIndex >= messages.length;
  const currentMessage =
    started && !isQuestionStep ? messages[stepIndex] : null;

  const [isPaused, setIsPaused] = useState(false);

  // Automatic sequential reveal timer for Messages 1..6
  useEffect(() => {
    if (!started || isQuestionStep || isPaused || !currentMessage) return;

    const timer = setTimeout(() => {
      onNextStep();
    }, currentMessage.durationMs);

    return () => clearTimeout(timer);
  }, [started, isQuestionStep, isPaused, currentMessage, onNextStep]);

  return (
    <div className="relative z-20 flex min-h-[100dvh] w-full flex-col items-center justify-center px-5 pt-16 pb-40 sm:pb-44">
      <AnimatePresence mode="wait">
        {!started ? (
          /* Opening Title Card */
          <motion.div
            key="scene-intro"
            initial={{ opacity: 0, y: 22, scale: 0.96, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -18, scale: 0.96, filter: 'blur(6px)' }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="glass-night w-full max-w-md rounded-[2rem] px-7 py-10 text-center sm:px-10 sm:py-12"
          >
            <div className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full border border-[#f472b6]/35 bg-[#f472b6]/15 px-3.5 py-1 text-xs font-medium tracking-wider text-[#fbcfe8]">
              <Code2 className="h-3.5 w-3.5 text-[#ff8fc0]" />
              <span>love.exe</span>
            </div>

            <h1 className="font-script text-glow-pink mb-3 text-5xl leading-tight text-[#fff2f8] sm:text-6xl">
              {sceneTitle}
            </h1>

            <p className="font-serif-editorial mb-8 text-lg text-[#f5d0fe]/85 italic sm:text-xl">
              {sceneSubtitle}
            </p>

            <motion.button
              type="button"
              onClick={onStart}
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="animate-pulse-glow group relative inline-flex w-full cursor-pointer items-center justify-center gap-2.5 overflow-hidden rounded-full bg-gradient-to-r from-[#ec4899] via-[#f43f84] to-[#a855f7] px-7 py-4 text-base font-medium text-white shadow-lg focus:outline-none focus-visible:ring-4 focus-visible:ring-[#f472b6]/50 sm:w-auto sm:px-9"
            >
              <span
                aria-hidden="true"
                className="animate-shimmer-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/30 to-transparent"
              />
              <Sparkles className="h-4 w-4 transition-transform duration-300 group-hover:rotate-12" />
              <span>{startButton}</span>
            </motion.button>
          </motion.div>
        ) : !isQuestionStep && currentMessage ? (
          /* Sequential Developer-Themed Message Reveal (1 to 6) */
          <motion.div
            key={`msg-${currentMessage.id}`}
            initial={{ opacity: 0, y: 20, scale: 0.96, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -18, scale: 0.97, filter: 'blur(6px)' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="glass-night relative w-full max-w-lg overflow-hidden rounded-[2rem] px-6 py-8 text-center sm:px-10 sm:py-10"
          >
            {/* Top status tag & step counter */}
            <div className="mb-6 flex items-center justify-between text-xs text-[#f9a8d4]/80">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 font-mono text-[11px] text-[#ffd6e7]">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#ff6b9d]" />
                {currentMessage.tag}
              </span>
              <span className="font-medium tracking-wider text-white/60">
                {stepIndex + 1} / {totalSteps}
              </span>
            </div>

            {/* Poetic developer message */}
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

            {/* Step dots + manual advance */}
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

            {/* Subtle auto-advance progress bar */}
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
          /* Final Question + Two Positive Valentine Buttons */
          <motion.div
            key="final-question"
            initial={{ opacity: 0, y: 24, scale: 0.94, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 0.95, filter: 'blur(6px)' }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="glass-night relative w-full max-w-lg rounded-[2.2rem] px-6 py-9 text-center sm:px-10 sm:py-11"
          >
            {/* Sparkles radiating around the final question */}
            {QUESTION_SPARKLES.map((sp, i) => (
              <motion.div
                key={i}
                aria-hidden="true"
                initial={{ opacity: 0, scale: 0 }}
                animate={{
                  opacity: [0.3, 1, 0.3],
                  scale: [0.8, 1.25, 0.8],
                  rotate: [0, 15, 0],
                }}
                transition={{
                  duration: 2.4,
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
                className="pointer-events-none absolute text-[#fde047] drop-shadow-[0_0_10px_rgba(253,224,71,0.8)]"
              >
                <Sparkles className="h-5 w-5" />
              </motion.div>
            ))}

            <motion.div
              animate={{ scale: [1, 1.12, 1] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-[#ff9ec7]/45 bg-gradient-to-br from-[#ec4899]/35 to-[#a855f7]/35 shadow-[0_0_24px_rgba(236,72,153,0.45)]"
            >
              <Lock className="h-6 w-6 text-[#ffd6e8]" />
            </motion.div>

            <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 font-mono text-[11px] text-[#ffd6e7]">
              <Heart className="h-3 w-3 fill-[#ff6b9d] text-[#ff6b9d]" />
              <span>{finalQuestion.tag}</span>
            </div>

            <h2 className="font-serif-editorial mb-8 text-2xl leading-[1.4] font-semibold text-white sm:text-3xl">
              <HighlightedText
                text={finalQuestion.text}
                highlight={finalQuestion.highlight}
              />
            </h2>

            {/* Two Positive Buttons (No "No" button) */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="flex flex-col gap-3.5 sm:flex-row"
            >
              <motion.button
                type="button"
                onClick={() => onAccept('yes')}
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.96 }}
                className="flex-1 cursor-pointer rounded-full bg-gradient-to-r from-[#ec4899] via-[#f43f84] to-[#db2777] px-6 py-4 text-base font-medium text-white shadow-[0_12px_30px_-6px_rgba(236,72,153,0.6)] transition-shadow hover:shadow-[0_16px_36px_-6px_rgba(236,72,153,0.8)] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#f472b6]/50"
              >
                {finalQuestion.yesPrimary}
              </motion.button>

              <motion.button
                type="button"
                onClick={() => onAccept('of_course')}
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.96 }}
                className="flex-1 cursor-pointer rounded-full border border-[#fbcfe8]/45 bg-white/15 px-6 py-4 text-base font-medium text-[#fff5fa] backdrop-blur-md transition-colors hover:bg-white/25 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#f472b6]/50"
              >
                {finalQuestion.yesSecondary}
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
