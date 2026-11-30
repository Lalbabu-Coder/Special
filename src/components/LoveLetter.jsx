import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Heart, MailOpen, Sparkles } from 'lucide-react';
import { VALENTINE_CONFIG } from '../config/valentineConfig';

export default function LoveLetter({ isOpened, onOpenEnvelope, onContinue }) {
  const {
    eyebrow,
    title,
    envelopePrompt,
    salutation,
    paragraphs,
    highlightLine,
    closing,
    signature,
    continueLabel,
  } = VALENTINE_CONFIG.loveNote;

  const fullBodyText = useMemo(() => paragraphs.join('\n\n'), [paragraphs]);
  const [typedCount, setTypedCount] = useState(0);

  // Typing / letter-by-letter reveal once the envelope opens
  useEffect(() => {
    if (!isOpened) {
      setTypedCount(0);
      return;
    }

    if (typedCount >= fullBodyText.length) return;

    const timer = setTimeout(() => {
      setTypedCount((prev) => Math.min(prev + 3, fullBodyText.length));
    }, 18);

    return () => clearTimeout(timer);
  }, [isOpened, typedCount, fullBodyText.length]);

  const isTypingComplete = isOpened && typedCount >= fullBodyText.length;
  const visibleText = fullBodyText.slice(0, typedCount);

  return (
    <motion.section
      key="love-letter"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -24, filter: 'blur(6px)' }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-10 flex min-h-[100dvh] w-full flex-col items-center justify-center px-4 pt-20 pb-14 sm:px-6"
    >
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-6 text-center"
      >
        <p className="mb-1.5 text-xs font-semibold tracking-[0.22em] text-[#9b1d42]/80 uppercase">
          {eyebrow || 'Written for You ❤️'}
        </p>
        <h2 className="font-script text-4xl text-[#9b1d42] sm:text-5xl">
          {title}
        </h2>
      </motion.div>

      <AnimatePresence mode="wait">
        {!isOpened ? (
          /* Closed Interactive Envelope */
          <motion.div
            key="closed-envelope"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.06, y: -20 }}
            transition={{ duration: 0.55 }}
            className="flex flex-col items-center"
          >
            <motion.button
              type="button"
              onClick={onOpenEnvelope}
              whileHover={{ scale: 1.03, y: -4 }}
              whileTap={{ scale: 0.98 }}
              aria-label="Open love letter envelope"
              className="group relative flex h-56 w-[min(86vw,22rem)] cursor-pointer flex-col items-center justify-end overflow-hidden rounded-2xl border border-[#f472b6]/45 bg-gradient-to-b from-[#fff0f6] to-[#ffd2e4] p-6 shadow-[0_24px_50px_-14px_rgba(219,39,119,0.3)] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#f472b6]/50 sm:h-64 sm:w-[25rem]"
            >
              {/* Subtle inner letter edge peeking out */}
              <div className="absolute inset-x-5 top-4 h-16 rounded-t-xl border border-[#ec4899]/20 bg-[#fff8fb] shadow-sm transition-transform duration-500 group-hover:-translate-y-2" />

              {/* Top envelope triangular flap */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-32 origin-top transition-transform duration-500 group-hover:scale-y-95"
              >
                <svg
                  viewBox="0 0 400 140"
                  preserveAspectRatio="none"
                  className="h-full w-full drop-shadow-[0_6px_12px_rgba(190,24,93,0.1)]"
                >
                  <path
                    d="M0,0 L400,0 L200,126 Z"
                    fill="#ffe5ef"
                    stroke="#f472b6"
                    strokeOpacity="0.4"
                    strokeWidth="1.5"
                  />
                </svg>
              </div>

              {/* Left & right lower folds */}
              <svg
                aria-hidden="true"
                viewBox="0 0 400 220"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 h-full w-full"
              >
                <path
                  d="M0,220 L0,70 L190,155 Z"
                  fill="#ffd6e6"
                  fillOpacity="0.72"
                />
                <path
                  d="M400,220 L400,70 L210,155 Z"
                  fill="#ffcce0"
                  fillOpacity="0.76"
                />
                <path
                  d="M0,220 L200,115 L400,220 Z"
                  fill="#ffeef4"
                  stroke="#f472b6"
                  strokeOpacity="0.3"
                  strokeWidth="1.2"
                />
              </svg>

              {/* Wax Seal */}
              <motion.div
                animate={{ scale: [1, 1.07, 1] }}
                transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                className="relative z-10 mb-14 flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#fbcfe8]/70 bg-gradient-to-br from-[#ec4899] via-[#e05777] to-[#be185d] shadow-[0_8px_20px_rgba(190,24,93,0.42)] transition-transform duration-300 group-hover:scale-110"
              >
                <Heart className="h-6 w-6 fill-[#fff0f3] text-[#fff0f3]" />
              </motion.div>

              <span className="relative z-10 flex items-center gap-1.5 text-xs font-medium tracking-wider text-[#9b1d42]/80 uppercase">
                <MailOpen className="h-3.5 w-3.5" />
                {envelopePrompt}
              </span>
            </motion.button>
          </motion.div>
        ) : (
          /* Opened Love Letter Card */
          <motion.div
            key="opened-letter"
            initial={{ opacity: 0, y: 48, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-xl"
          >
            <div className="letter-paper relative rounded-[1.85rem] px-5 py-7 sm:px-10 sm:py-10">
              {/* Decorative top-right floral emblem */}
              <div className="mb-5 flex items-center justify-between border-b border-[#e05777]/15 pb-4">
                <span className="font-serif-editorial text-xl font-semibold italic text-[#9b1d42]">
                  {salutation}
                </span>
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#ffe4ea] text-[#c4365a]">
                  <Heart className="h-4 w-4 fill-[#e05777]" />
                </div>
              </div>

              {/* Typed romantic body */}
              <div className="font-serif-editorial min-h-[13.5rem] whitespace-pre-line text-[1.05rem] leading-[1.72] text-[#4a1423] sm:text-[1.18rem]">
                {visibleText}
                {!isTypingComplete && (
                  <span
                    aria-hidden="true"
                    className="ml-0.5 inline-block h-5 w-0.5 animate-pulse bg-[#d6456b] align-middle"
                  />
                )}
              </div>

              {/* Skip typing link while typing */}
              {!isTypingComplete && (
                <div className="mt-4 flex justify-end">
                  <button
                    type="button"
                    onClick={() => setTypedCount(fullBodyText.length)}
                    className="cursor-pointer text-xs font-medium tracking-wide text-[#c4365a]/75 underline-offset-4 transition-colors hover:text-[#9b1d42] hover:underline"
                  >
                    Reveal full letter
                  </button>
                </div>
              )}

              {/* Signature & Continue Action once typing completes */}
              <AnimatePresence>
                {isTypingComplete && (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.65 }}
                    className="mt-6 border-t border-[#e05777]/15 pt-5"
                  >
                    {highlightLine && (
                      <p className="font-serif-editorial mb-5 text-lg font-bold text-[#9b1d42] sm:text-xl">
                        {highlightLine}
                      </p>
                    )}
                    <p className="font-serif-editorial text-base italic text-[#6d283b]">
                      {closing}
                    </p>
                    <p className="font-script mt-1 text-3xl text-[#9b1d42]">
                      {signature}
                    </p>

                    <motion.button
                      type="button"
                      onClick={onContinue}
                      whileHover={{ scale: 1.03, y: -1 }}
                      whileTap={{ scale: 0.97 }}
                      className="group mt-7 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#ec4899] to-[#db2777] px-7 py-3.5 text-sm font-medium text-white shadow-[0_10px_24px_-6px_rgba(219,39,119,0.48)] transition-all hover:shadow-[0_14px_30px_-6px_rgba(219,39,119,0.62)] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#f472b6]/50 sm:text-base"
                    >
                      <Sparkles className="h-4 w-4" />
                      <span>{continueLabel}</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </motion.button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}
