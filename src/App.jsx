import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import DreamyNightBackground from './components/DreamyNightBackground';
import FloatingHearts from './components/FloatingHearts';
import WalkingBoy from './components/WalkingBoy';
import CelebrationBurst from './components/CelebrationBurst';
import DeveloperStoryStage from './components/DeveloperStoryStage';
import DeveloperFinalScreen from './components/DeveloperFinalScreen';
import { romanticMusic } from './utils/romanticMusic';

export default function App() {
  const [started, setStarted] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);
  const [celebrating, setCelebrating] = useState(false);
  const [showFinal, setShowFinal] = useState(false);
  const [musicOn, setMusicOn] = useState(false);

  // Stop Web Audio cleanly if component unmounts
  useEffect(() => {
    return () => {
      romanticMusic.stop();
    };
  }, []);

  const handleToggleMusic = useCallback(() => {
    const isNowPlaying = romanticMusic.toggle();
    setMusicOn(isNowPlaying);
  }, []);

  const handleStart = useCallback(() => {
    setStarted(true);
    setStepIndex(0);
  }, []);

  const handleNextStep = useCallback(() => {
    setStepIndex((prev) => prev + 1);
  }, []);

  const handleAccept = useCallback(() => {
    setCelebrating(true);
    // Let the heart explosion play and boy transition before showing final card
    window.setTimeout(() => {
      setShowFinal(true);
    }, 1100);
  }, []);

  const handleReplay = useCallback(() => {
    setCelebrating(false);
    setShowFinal(false);
    setStepIndex(0);
    setStarted(false);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-[100dvh] w-full overflow-x-hidden">
        {/* Dreamy Night-to-Sunset Backdrop */}
        <DreamyNightBackground romanticMode={celebrating || showFinal} />

        {/* Ambient Floating Hearts */}
        <FloatingHearts
          intensity={showFinal || celebrating ? 'romantic' : 'normal'}
        />

        {/* Heart Explosion & Confetti Overlay */}
        <CelebrationBurst active={celebrating} />

        {/* Top Bar: Scene Name Badge & Optional Music Mute/Unmute Toggle */}
        <header className="fixed top-4 right-4 left-4 z-40 flex items-center justify-between">
          <div className="rounded-full border border-white/20 bg-[#1a1038]/55 px-3.5 py-1.5 text-xs font-medium tracking-wide text-[#ffd6e8] backdrop-blur-md">
            A Developer&apos;s Love ❤️
          </div>

          <motion.button
            type="button"
            onClick={handleToggleMusic}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            aria-label={musicOn ? 'Mute background music' : 'Play background music'}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/25 bg-[#1a1038]/60 px-3.5 py-1.5 text-xs font-medium text-[#fff5fa] backdrop-blur-md transition-colors hover:bg-[#ec4899]/35 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f472b6]"
          >
            {musicOn ? (
              <>
                <Volume2 className="h-3.5 w-3.5 text-[#ff8fc0]" />
                <span>Music On</span>
              </>
            ) : (
              <>
                <VolumeX className="h-3.5 w-3.5 text-white/70" />
                <span>Music Off</span>
              </>
            )}
          </motion.button>
        </header>

        {/* Main Story Content */}
        <main className="relative z-20">
          <AnimatePresence mode="wait">
            {!showFinal ? (
              <DeveloperStoryStage
                key="story-stage"
                started={started}
                stepIndex={stepIndex}
                onStart={handleStart}
                onNextStep={handleNextStep}
                onAccept={handleAccept}
              />
            ) : (
              <DeveloperFinalScreen key="final-stage" onReplay={handleReplay} />
            )}
          </AnimatePresence>
        </main>

        {/* Animated Walking Boy along the glowing path */}
        <WalkingBoy
          isWalking={!celebrating && !showFinal}
          isCelebrated={celebrating || showFinal}
        />
      </div>
    </MotionConfig>
  );
}
