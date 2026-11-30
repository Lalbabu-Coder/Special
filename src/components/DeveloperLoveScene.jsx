import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import DreamyNightBackground from './DreamyNightBackground';
import WalkingBoy from './WalkingBoy';
import AnimatedLoveMessages from './AnimatedLoveMessages';
import CelebrationBurst from './CelebrationBurst';

/**
 * Stage 6: "A Developer's Love ❤️" cinematic interactive story scene.
 * Appears after the user clicks Yes on the Valentine Question stage.
 */
export default function DeveloperLoveScene({ onComplete }) {
  const [stepIndex, setStepIndex] = useState(0);
  const [isAccepted, setIsAccepted] = useState(false);
  const completeTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (completeTimerRef.current) {
        clearTimeout(completeTimerRef.current);
      }
    };
  }, []);

  const handleNextStep = useCallback(() => {
    setStepIndex((prev) => prev + 1);
  }, []);

  const handleAccept = useCallback(() => {
    if (isAccepted) return;
    setIsAccepted(true);

    // Let the heart explosion, warmer sky shift, and boy celebration play before FinalScreen
    completeTimerRef.current = window.setTimeout(() => {
      onComplete();
    }, 1750);
  }, [isAccepted, onComplete]);

  return (
    <motion.section
      key="developer-love-scene"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, filter: 'blur(6px)' }}
      transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
      className="relative min-h-[100dvh] w-full overflow-hidden"
    >
      <DreamyNightBackground romanticMode={isAccepted} />
      <CelebrationBurst active={isAccepted} />

      <AnimatedLoveMessages
        stepIndex={stepIndex}
        onNextStep={handleNextStep}
        onAccept={handleAccept}
        isAccepted={isAccepted}
      />

      <WalkingBoy isWalking={!isAccepted} isCelebrated={isAccepted} />
    </motion.section>
  );
}
