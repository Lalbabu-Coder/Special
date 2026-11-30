import React, { useCallback, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import FloatingHearts from './components/FloatingHearts';
import SparklesBackground from './components/SparklesBackground';
import IntroScreen from './components/IntroScreen';
import SurpriseReveal from './components/SurpriseReveal';
import LoveLetter from './components/LoveLetter';
import HiddenStarsGame from './components/HiddenStarsGame';
import ValentineQuestion from './components/ValentineQuestion';
import FinalScreen from './components/FinalScreen';

const STAGES = ['intro', 'reveal', 'letter', 'stars', 'question', 'final'];

export default function App() {
  const [stageIndex, setStageIndex] = useState(0);
  const [isLetterOpened, setIsLetterOpened] = useState(false);
  const [collectedStars, setCollectedStars] = useState([]);

  const currentStage = STAGES[stageIndex];

  const goToStage = useCallback((stageName) => {
    const idx = STAGES.indexOf(stageName);
    if (idx !== -1) {
      setStageIndex(idx);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleCollectStar = useCallback((starId) => {
    setCollectedStars((prev) =>
      prev.includes(starId) ? prev : [...prev, starId]
    );
  }, []);

  const handleReplay = useCallback(() => {
    setIsLetterOpened(false);
    setCollectedStars([]);
    setStageIndex(0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const heartIntensity =
    currentStage === 'final'
      ? 'romantic'
      : currentStage === 'stars'
      ? 'subtle'
      : 'normal';

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-[100dvh] w-full overflow-x-hidden">
        <SparklesBackground
          variant={currentStage === 'stars' ? 'twilight' : 'blush'}
        />
        <FloatingHearts intensity={heartIntensity} />

        {/* Subtle chapter progress dots after opening screen */}
        {stageIndex > 0 && (
          <nav
            aria-label="Story progress"
            className="pointer-events-none fixed top-4 right-0 left-0 z-30 flex justify-center"
          >
            <div className="flex items-center gap-2 rounded-full border border-white/60 bg-white/55 px-3.5 py-1.5 backdrop-blur-md">
              {STAGES.slice(1).map((stage, idx) => {
                const active = idx + 1 === stageIndex;
                const completed = idx + 1 < stageIndex;
                return (
                  <span
                    key={stage}
                    className={`block rounded-full transition-all duration-500 ${
                      active
                        ? 'h-2 w-5 bg-[#d6456b]'
                        : completed
                        ? 'h-2 w-2 bg-[#f2849e]'
                        : 'h-1.5 w-1.5 bg-[#d6456b]/25'
                    }`}
                  />
                );
              })}
            </div>
          </nav>
        )}

        <main className="relative z-10">
          <AnimatePresence mode="wait">
            {currentStage === 'intro' && (
              <IntroScreen onOpen={() => goToStage('reveal')} />
            )}

            {currentStage === 'reveal' && (
              <SurpriseReveal onContinue={() => goToStage('letter')} />
            )}

            {currentStage === 'letter' && (
              <LoveLetter
                isOpened={isLetterOpened}
                onOpenEnvelope={() => setIsLetterOpened(true)}
                onContinue={() => goToStage('stars')}
              />
            )}

            {currentStage === 'stars' && (
              <HiddenStarsGame
                collectedStars={collectedStars}
                onCollectStar={handleCollectStar}
                onAllStarsFound={() => goToStage('question')}
              />
            )}

            {currentStage === 'question' && (
              <ValentineQuestion onAnswered={() => goToStage('final')} />
            )}

            {currentStage === 'final' && <FinalScreen onReplay={handleReplay} />}
          </AnimatePresence>
        </main>
      </div>
    </MotionConfig>
  );
}
