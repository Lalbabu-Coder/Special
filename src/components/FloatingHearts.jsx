import React, { useMemo } from 'react';

const HEART_COLORS = [
  '#ff6b9d',
  '#f43f84',
  '#ff9ec0',
  '#ec4899',
  '#ff85b3',
];

/**
 * Ambient floating hearts rising cleanly from bottom to top, kept safely inside
 * horizontal bounds so hearts never clip or emerge from the left/right edges.
 */
export default function FloatingHearts({ intensity = 'normal' }) {
  const count = intensity === 'subtle' ? 10 : intensity === 'romantic' ? 20 : 14;

  const hearts = useMemo(() => {
    return Array.from({ length: count }, (_, idx) => {
      const seed = (idx * 37 + 13) % 100;
      // Evenly spread horizontally between 10% and 86% to keep well clear of side edges
      const baseLeft = 10 + (idx / Math.max(count - 1, 1)) * 76;
      const jitter = ((seed % 5) - 2) * 1.1;
      const safeLeft = Math.min(86, Math.max(10, baseLeft + jitter));

      return {
        id: idx,
        left: `${safeLeft.toFixed(1)}%`,
        size: 13 + (seed % 15),
        duration: `${11 + (idx % 6) * 1.9}s`,
        delay: `-${((idx * 2.4) % 13).toFixed(1)}s`,
        opacity: intensity === 'subtle' ? 0.28 : 0.42 + (seed % 3) * 0.1,
        swayX: `${(idx % 2 === 0 ? 1 : -1) * (6 + (seed % 7))}px`,
        rotMid: `${(idx % 2 === 0 ? 1 : -1) * (5 + (seed % 7))}deg`,
        rotEnd: `${(idx % 2 === 0 ? -1 : 1) * (6 + (seed % 9))}deg`,
        color: HEART_COLORS[idx % HEART_COLORS.length],
        filled: idx % 4 !== 0,
      };
    });
  }, [count, intensity]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="animate-float-heart absolute -bottom-10"
          style={{
            left: heart.left,
            width: heart.size,
            height: heart.size,
            animationDelay: heart.delay,
            '--duration': heart.duration,
            '--heart-opacity': heart.opacity,
            '--sway-x': heart.swayX,
            '--rot-mid': heart.rotMid,
            '--rot-end': heart.rotEnd,
          }}
        >
          <svg
            viewBox="0 0 24 24"
            className="h-full w-full drop-shadow-[0_2px_6px_rgba(236,72,153,0.28)]"
            fill={heart.filled ? heart.color : 'none'}
            stroke={heart.color}
            strokeWidth={heart.filled ? 0 : 1.7}
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </div>
      ))}
    </div>
  );
}
