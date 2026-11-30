import React, { useCallback, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import FloatingHearts from './components/FloatingHearts';
import SparklesBackground from './components/SparklesBackground';
import MusicPlayer from './components/MusicPlayer';
import IntroScreen from './components/IntroScreen';
import SurpriseReveal from './components/SurpriseReveal';
import LoveLetter from './components/LoveLetter';
import HiddenStarsGame from './components/HiddenStarsGame';
import ValentineQuestion from './components/ValentineQuestion';
import DeveloperLoveScene from './components/DeveloperLoveScene';
import FinalScreen from './components/FinalScreen';

const STAGES = [
  'intro',
  'reveal',
  'letter',
  'stars',
  'question',
  'developer',
  'final',
];

export default function App() {
  const [stageIndex, setStageIndex] = useState(0);
  const [isLetterOpened, setIsLetterOpened] = useState(false);
  const [collectedStars, setCollectedStars] = useState([]);
  const musicRef = useRef(null);

  const currentStage = STAGES[stageIndex];

  const goToStage = useCallback((stageName) => {
    const idx = STAGES.indexOf(stageName);
    if (idx !== -1) {
      setStageIndex(idx);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  // Start Track 1 (NiMkzSEooTE) when opening the surprise, until reaching the Yes phase
  const handleOpenSurprise = useCallback(() => {
    musicRef.current?.playTrack('intro');
    goToStage('reveal');
  }, [goToStage]);

  // Switch cleanly to Track 2 (GLe1J4ZsVZA) right when she clicks Yes
  const handleStartMusicOnYes = useCallback(() => {
    musicRef.current?.playTrack('yes');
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
    musicRef.current?.reset();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const isDeveloperScene = currentStage === 'developer';
  const heartIntensity =
    currentStage === 'final'
      ? 'romantic'
      : currentStage === 'stars'
      ? 'subtle'
      : 'normal';

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-[100dvh] w-full overflow-x-hidden">
        {/* Shared blush-pink sparkles background (hidden during DeveloperLoveScene's custom twilight sky) */}
        {!isDeveloperScene && (
          <SparklesBackground
            variant={currentStage === 'stars' ? 'twilight' : 'blush'}
          />
        )}

        {/* Ambient Floating Hearts across every stage */}
        <FloatingHearts intensity={heartIntensity} />

        {/* Persistent Top Header: Progress Indicator + Accessible Music Controls */}
        <header className="pointer-events-none fixed top-3.5 right-3.5 left-3.5 z-50 flex items-center justify-between gap-2">
          {/* Subtle progress indicator after opening screen */}
          <div className="pointer-events-auto">
            {stageIndex > 0 && (
              <nav
                aria-label="Story progress"
                className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 backdrop-blur-md transition-colors duration-500 ${
                  isDeveloperScene
                    ? 'border-white/20 bg-[#1a1038]/60'
                    : 'border-white/70 bg-white/65 shadow-xs'
                }`}
              >
                {STAGES.slice(1).map((stage, idx) => {
                  const active = idx + 1 === stageIndex;
                  const completed = idx + 1 < stageIndex;
                  return (
                    <span
                      key={stage}
                      className={`block rounded-full transition-all duration-500 ${
                        active
                          ? 'h-2 w-5 bg-[#ec4899]'
                          : completed
                          ? 'h-2 w-2 bg-[#f472b6]'
                          : isDeveloperScene
                          ? 'h-1.5 w-1.5 bg-white/30'
                          : 'h-1.5 w-1.5 bg-[#ec4899]/25'
                      }`}
                    />
                  );
                })}
              </nav>
            )}
          </div>

          <div className="pointer-events-auto ml-auto">
            <MusicPlayer ref={musicRef} darkTheme={isDeveloperScene} />
          </div>
        </header>

        {/* 7-Stage Connected Romantic Story */}
        <main className="relative z-10">
          <AnimatePresence mode="wait">
            {currentStage === 'intro' && (
              <IntroScreen onOpen={handleOpenSurprise} />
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
              <ValentineQuestion
                onAnswered={() => goToStage('developer')}
                onStartMusic={handleStartMusicOnYes}
              />
            )}

            {currentStage === 'developer' && (
              <DeveloperLoveScene onComplete={() => goToStage('final')} />
            )}

            {currentStage === 'final' && <FinalScreen onReplay={handleReplay} />}
          </AnimatePresence>
        </main>
      </div>
    </MotionConfig>
  );
}
