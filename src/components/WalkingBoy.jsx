import React from 'react';
import { motion } from 'framer-motion';

const BOY_HEARTS = [
  { x: -24, delay: 0, size: 11, color: '#ff7eb6' },
  { x: 22, delay: 0.9, size: 9, color: '#fbcfe8' },
  { x: 4, delay: 1.7, size: 12, color: '#f43f84' },
];

/**
 * Cute animated cartoon developer boy walking slowly along a glowing stardust path.
 * Switches smoothly to a stationary happy celebration pose when `isCelebrated` is true.
 */
export default function WalkingBoy({ isWalking = true, isCelebrated = false }) {
  const walkCycleDuration = 0.85;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-10 h-36 overflow-hidden sm:h-44"
    >
      {/* Glowing path beneath the boy */}
      <div className="absolute inset-x-0 bottom-4 sm:bottom-6">
        {/* Soft horizon ground wash */}
        <div className="mx-auto h-10 w-full bg-[radial-gradient(ellipse_at_center,rgba(255,158,200,0.38)_0%,rgba(168,85,247,0.16)_50%,transparent_80%)] blur-md" />
        {/* Crisp luminous path ribbon */}
        <div className="relative mx-auto h-[3px] w-[92%] max-w-4xl rounded-full bg-gradient-to-r from-transparent via-[#ff9ec7] to-transparent shadow-[0_0_18px_3px_rgba(244,114,182,0.65)]" />
      </div>

      {/* Horizontal path traversal container */}
      <motion.div
        key={isCelebrated ? 'celebrate-pos' : 'walk-pos'}
        initial={
          isCelebrated
            ? { left: '50%', x: '-50%', opacity: 0.9, scale: 0.95 }
            : { left: '-12%', x: '0%', opacity: 1 }
        }
        animate={
          isCelebrated
            ? { left: '50%', x: '-50%', opacity: 1, scale: 1.06 }
            : isWalking
            ? { left: ['-10%', '105%'], opacity: [0, 1, 1, 1, 0] }
            : { left: '50%', x: '-50%', opacity: 1 }
        }
        transition={
          isCelebrated
            ? { duration: 0.9, ease: [0.22, 1, 0.36, 1] }
            : isWalking
            ? {
                duration: 18,
                repeat: Infinity,
                ease: 'linear',
                times: [0, 0.08, 0.5, 0.92, 1],
              }
            : { duration: 0.6 }
        }
        className="absolute bottom-4 flex flex-col items-center sm:bottom-6"
      >
        {/* Floating heart particles around the boy */}
        <div className="relative h-0 w-24">
          {BOY_HEARTS.map((h, i) => (
            <motion.div
              key={i}
              animate={{
                y: [-8, -46],
                x: [h.x, h.x + (i % 2 === 0 ? 8 : -8)],
                opacity: [0, 0.9, 0],
                scale: [0.5, 1, 0.7],
              }}
              transition={{
                duration: isCelebrated ? 1.8 : 2.6,
                delay: h.delay,
                repeat: Infinity,
                ease: 'easeOut',
              }}
              className="absolute -top-20 left-1/2 -translate-x-1/2"
            >
              <svg
                width={h.size}
                height={h.size}
                viewBox="0 0 24 24"
                fill={h.color}
                className="drop-shadow-[0_0_6px_rgba(244,114,182,0.7)]"
              >
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            </motion.div>
          ))}

          {/* Celebratory glowing heart held up when "Yes" is clicked */}
          {isCelebrated && (
            <motion.div
              initial={{ scale: 0, y: -14, opacity: 0 }}
              animate={{
                scale: [1, 1.18, 1],
                y: [-26, -32, -26],
                opacity: 1,
              }}
              transition={{
                scale: { duration: 1.3, repeat: Infinity, ease: 'easeInOut' },
                y: { duration: 2, repeat: Infinity, ease: 'easeInOut' },
                opacity: { duration: 0.5 },
              }}
              className="absolute -top-24 left-1/2 -translate-x-1/2"
            >
              <svg
                width="26"
                height="26"
                viewBox="0 0 24 24"
                fill="#ff4d8d"
                className="drop-shadow-[0_0_14px_rgba(255,77,141,0.95)]"
              >
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            </motion.div>
          )}
        </div>

        {/* Soft glowing shadow under shoes */}
        <motion.div
          animate={
            isWalking && !isCelebrated ? { scaleX: [1, 0.84, 1] } : { scaleX: 1 }
          }
          transition={{
            duration: walkCycleDuration / 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute bottom-0 h-2.5 w-14 rounded-full bg-[#3b0764]/45 blur-[3px]"
        />

        {/* Animated Boy SVG */}
        <motion.svg
          viewBox="0 0 120 148"
          className="h-24 w-20 drop-shadow-[0_6px_14px_rgba(16,12,41,0.5)] sm:h-28 sm:w-24"
          animate={
            isWalking && !isCelebrated
              ? { y: [0, -4, 0, -4, 0] }
              : isCelebrated
              ? { y: [0, -3, 0] }
              : { y: 0 }
          }
          transition={
            isWalking && !isCelebrated
              ? { duration: walkCycleDuration, repeat: Infinity, ease: 'easeInOut' }
              : isCelebrated
              ? { duration: 1.8, repeat: Infinity, ease: 'easeInOut' }
              : {}
          }
        >
          {/* Back Arm */}
          <motion.g
            style={{ originX: '56px', originY: '74px' }}
            animate={
              isCelebrated
                ? { rotate: -38 }
                : isWalking
                ? { rotate: [-18, 20, -18] }
                : { rotate: 0 }
            }
            transition={
              isCelebrated
                ? { duration: 0.5, ease: 'backOut' }
                : { duration: walkCycleDuration, repeat: Infinity, ease: 'easeInOut' }
            }
          >
            <path
              d="M54 74 C44 86, 40 97, 42 104"
              stroke="#6d28d9"
              strokeWidth="10"
              strokeLinecap="round"
            />
            <circle cx="42" cy="105" r="5" fill="#ffd1b8" />
          </motion.g>

          {/* Back Leg */}
          <motion.g
            style={{ originX: '56px', originY: '104px' }}
            animate={
              isWalking && !isCelebrated
                ? { rotate: [20, -22, 20] }
                : { rotate: 0 }
            }
            transition={{
              duration: walkCycleDuration,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <path
              d="M55 104 L53 132"
              stroke="#312e81"
              strokeWidth="11"
              strokeLinecap="round"
            />
            {/* Sneaker */}
            <rect x="46" y="129" width="18" height="8" rx="4" fill="#f472b6" />
            <rect x="46" y="134" width="18" height="3" rx="1.5" fill="#fff5fa" />
          </motion.g>

          {/* Front Leg */}
          <motion.g
            style={{ originX: '64px', originY: '104px' }}
            animate={
              isWalking && !isCelebrated
                ? { rotate: [-22, 20, -22] }
                : { rotate: 0 }
            }
            transition={{
              duration: walkCycleDuration,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <path
              d="M65 104 L67 132"
              stroke="#4338ca"
              strokeWidth="11"
              strokeLinecap="round"
            />
            {/* Sneaker */}
            <rect x="60" y="129" width="18" height="8" rx="4" fill="#fb7185" />
            <rect x="60" y="134" width="18" height="3" rx="1.5" fill="#ffffff" />
          </motion.g>

          {/* Torso / Cozy Developer Hoodie */}
          <rect
            x="43"
            y="66"
            width="34"
            height="42"
            rx="14"
            fill="url(#hoodieGrad)"
          />
          {/* Hoodie pocket */}
          <path
            d="M49 92 Q60 95 71 92 L73 103 Q60 105 47 103 Z"
            fill="#9d174d"
            opacity="0.35"
          />
          {/* Cute tiny code heart icon on chest */}
          <path
            d="M60 84.5 l-1.1-1 C55.4 80.3 53 78.2 53 75.7 c0-2 1.6-3.6 3.6-3.6 1.1 0 2.2.5 2.9 1.4 .7-.9 1.8-1.4 2.9-1.4 2 0 3.6 1.6 3.6 3.6 0 2.5-2.4 4.6-5.9 7.8 l-1.1 1z"
            fill="#fbcfe8"
          />

          {/* Front Arm */}
          <motion.g
            style={{ originX: '64px', originY: '74px' }}
            animate={
              isCelebrated
                ? { rotate: -48 }
                : isWalking
                ? { rotate: [20, -18, 20] }
                : { rotate: 0 }
            }
            transition={
              isCelebrated
                ? { duration: 0.5, ease: 'backOut' }
                : { duration: walkCycleDuration, repeat: Infinity, ease: 'easeInOut' }
            }
          >
            <path
              d="M66 74 C76 86, 80 96, 77 104"
              stroke="#a855f7"
              strokeWidth="10"
              strokeLinecap="round"
            />
            <circle cx="77" cy="105" r="5" fill="#ffe0ce" />
          </motion.g>

          {/* Head */}
          <motion.g
            style={{ originX: '60px', originY: '62px' }}
            animate={
              isWalking && !isCelebrated
                ? { rotate: [-2, 2, -2] }
                : { rotate: [0, 3, -3, 0] }
            }
            transition={{
              duration: isCelebrated ? 2.4 : walkCycleDuration,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            {/* Neck */}
            <rect x="55" y="57" width="10" height="10" rx="4" fill="#ffd1b8" />

            {/* Face */}
            <circle cx="60" cy="40" r="23" fill="#ffe0ce" />

            {/* Soft rosy blush */}
            <ellipse cx="47" cy="46" rx="4.2" ry="2.4" fill="#ff85b3" opacity="0.6" />
            <ellipse cx="73" cy="46" rx="4.2" ry="2.4" fill="#ff85b3" opacity="0.6" />

            {/* Eyes */}
            {isCelebrated ? (
              <g stroke="#2e1065" strokeWidth="2.4" strokeLinecap="round" fill="none">
                <path d="M48 40 Q51.5 36 55 40" />
                <path d="M65 40 Q68.5 36 72 40" />
              </g>
            ) : (
              <g>
                {/* Cute round glasses */}
                <circle
                  cx="51.5"
                  cy="39.5"
                  r="6"
                  fill="rgba(255,255,255,0.22)"
                  stroke="#3b0764"
                  strokeWidth="1.6"
                />
                <circle
                  cx="68.5"
                  cy="39.5"
                  r="6"
                  fill="rgba(255,255,255,0.22)"
                  stroke="#3b0764"
                  strokeWidth="1.6"
                />
                <line x1="57.5" y1="39.5" x2="62.5" y2="39.5" stroke="#3b0764" strokeWidth="1.5" />
                <circle cx="52" cy="39.5" r="2.2" fill="#1e1b4b" />
                <circle cx="69" cy="39.5" r="2.2" fill="#1e1b4b" />
                <circle cx="52.8" cy="38.6" r="0.8" fill="#ffffff" />
                <circle cx="69.8" cy="38.6" r="0.8" fill="#ffffff" />
              </g>
            )}

            {/* Sweet Smile */}
            <path
              d={isCelebrated ? 'M54 49 Q60 55 66 49' : 'M55.5 49 Q60 53 64.5 49'}
              fill="none"
              stroke="#9d174d"
              strokeWidth="2.1"
              strokeLinecap="round"
            />

            {/* Fluffy Dark Hair */}
            <path
              d="M36 39 C36 21, 49 14, 61 15 C75 15, 84 23, 84 38 C81 30, 74 26, 66 27 C60 22, 50 24, 44 29 C40 32, 38 35, 36 39 Z"
              fill="#1e1b4b"
            />
            <path
              d="M52 16 C55 11, 63 11, 65 16"
              fill="#1e1b4b"
            />
          </motion.g>

          <defs>
            <linearGradient id="hoodieGrad" x1="43" y1="66" x2="77" y2="108" gradientUnits="userSpaceOnUse">
              <stop stopColor="#8b5cf6" />
              <stop offset="1" stopColor="#ec4899" />
            </linearGradient>
          </defs>
        </motion.svg>
      </motion.div>
    </div>
  );
}
