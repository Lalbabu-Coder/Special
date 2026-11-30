import React, {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Music, Volume2, VolumeX } from 'lucide-react';
import { VALENTINE_CONFIG } from '../config/valentineConfig';

let ytApiPromise = null;

function loadYouTubeIframeAPI() {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('No window'));
  }
  if (window.YT && window.YT.Player) {
    return Promise.resolve(window.YT);
  }
  if (ytApiPromise) return ytApiPromise;

  ytApiPromise = new Promise((resolve, reject) => {
    const existingScript = document.querySelector(
      'script[src="https://www.youtube.com/iframe_api"]'
    );
    if (!existingScript) {
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      tag.async = true;
      tag.onerror = () => reject(new Error('Failed to load YouTube IFrame API'));
      document.head.appendChild(tag);
    }

    const prevCallback = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (typeof prevCallback === 'function') prevCallback();
      resolve(window.YT);
    };

    window.setTimeout(() => {
      if (!window.YT || !window.YT.Player) {
        reject(new Error('YouTube IFrame API timed out'));
      }
    }, 9000);
  });

  return ytApiPromise;
}

/**
 * Dual-phase YouTube IFrame background music controller.
 * - Pre-Yes phases (Intro -> Question): plays introVideoId (NiMkzSEooTE) after first click.
 * - Post-Yes phases (Developer's Love -> Final): switches cleanly to yesVideoId (GLe1J4ZsVZA).
 * - Never autoplays before user interaction and never simulates fake playback on error.
 */
const MusicPlayer = forwardRef(function MusicPlayer({ darkTheme = false }, ref) {
  const { introVideoId, introYoutubeUrl, yesVideoId, yesYoutubeUrl } =
    VALENTINE_CONFIG.music;

  const mountRef = useRef(null);
  const playerRef = useRef(null);
  const playbackCheckTimerRef = useRef(null);
  const pendingTrackRef = useRef(null);
  const currentVideoIdRef = useRef(introVideoId);
  const userMutedRef = useRef(false);

  // 'idle' | 'starting' | 'playing' | 'muted' | 'blocked' | 'unavailable'
  const [status, setStatus] = useState('idle');
  const [isReady, setIsReady] = useState(false);
  const [activePhase, setActivePhase] = useState('intro'); // 'intro' | 'yes'

  const clearPlaybackTimer = () => {
    if (playbackCheckTimerRef.current) {
      clearTimeout(playbackCheckTimerRef.current);
      playbackCheckTimerRef.current = null;
    }
  };

  const applyTrackToPlayer = useCallback(
    (player, videoId, shouldAutoPlay = true) => {
      const isSameVideo = currentVideoIdRef.current === videoId;
      currentVideoIdRef.current = videoId;

      if (userMutedRef.current) {
        player.mute();
      } else {
        player.unMute();
        player.setVolume(45);
      }

      if (!isSameVideo) {
        if (shouldAutoPlay) {
          player.loadVideoById({ videoId, startSeconds: 0 });
        } else {
          player.cueVideoById({ videoId, startSeconds: 0 });
        }
      } else if (shouldAutoPlay) {
        player.playVideo();
      }
    },
    []
  );

  useEffect(() => {
    let active = true;

    loadYouTubeIframeAPI()
      .then((YT) => {
        if (!active || !mountRef.current) return;

        playerRef.current = new YT.Player(mountRef.current, {
          videoId: introVideoId,
          width: '1',
          height: '1',
          playerVars: {
            autoplay: 0,
            controls: 0,
            disablekb: 1,
            fs: 0,
            modestbranding: 1,
            playsinline: 1,
            rel: 0,
          },
          events: {
            onReady: (event) => {
              if (!active) return;
              setIsReady(true);
              event.target.setVolume(45);

              if (pendingTrackRef.current) {
                const targetVideoId =
                  pendingTrackRef.current === 'yes' ? yesVideoId : introVideoId;
                pendingTrackRef.current = null;
                try {
                  applyTrackToPlayer(event.target, targetVideoId, true);
                } catch {
                  setStatus('blocked');
                }
              }
            },
            onStateChange: (event) => {
              if (!active) return;
              const YTState = window.YT?.PlayerState;
              if (!YTState) return;

              if (event.data === YTState.PLAYING) {
                clearPlaybackTimer();
                setStatus(event.target.isMuted() ? 'muted' : 'playing');
              } else if (event.data === YTState.ENDED) {
                // Loop current track seamlessly
                try {
                  event.target.seekTo(0, true);
                  event.target.playVideo();
                } catch {
                  // Ignore loop error
                }
              } else if (event.data === YTState.PAUSED) {
                clearPlaybackTimer();
                setStatus((prev) =>
                  prev === 'unavailable' ? 'unavailable' : 'idle'
                );
              }
            },
            onError: () => {
              if (!active) return;
              clearPlaybackTimer();
              setStatus('unavailable');
            },
          },
        });
      })
      .catch(() => {
        if (active) setStatus('unavailable');
      });

    return () => {
      active = false;
      clearPlaybackTimer();
      try {
        playerRef.current?.destroy();
      } catch {
        // Ignore cleanup errors
      }
      playerRef.current = null;
    };
  }, [introVideoId, yesVideoId, applyTrackToPlayer]);

  const playPhase = useCallback(
    (phase = 'intro') => {
      const targetVideoId = phase === 'yes' ? yesVideoId : introVideoId;
      setActivePhase(phase);

      if (status === 'unavailable') return;

      // Avoid restarting if already playing this exact track
      if (
        (status === 'playing' || status === 'muted') &&
        currentVideoIdRef.current === targetVideoId
      ) {
        return;
      }

      setStatus(userMutedRef.current ? 'muted' : 'starting');

      if (!isReady || !playerRef.current) {
        pendingTrackRef.current = phase;
        return;
      }

      try {
        applyTrackToPlayer(playerRef.current, targetVideoId, true);

        clearPlaybackTimer();
        playbackCheckTimerRef.current = window.setTimeout(() => {
          setStatus((prev) => (prev === 'starting' ? 'blocked' : prev));
        }, 2500);
      } catch {
        setStatus('blocked');
      }
    },
    [introVideoId, yesVideoId, isReady, status, applyTrackToPlayer]
  );

  const reset = useCallback(() => {
    clearPlaybackTimer();
    pendingTrackRef.current = null;
    userMutedRef.current = false;
    setActivePhase('intro');

    try {
      if (playerRef.current && isReady) {
        playerRef.current.pauseVideo();
        currentVideoIdRef.current = introVideoId;
        playerRef.current.cueVideoById({ videoId: introVideoId, startSeconds: 0 });
      }
    } catch {
      // Ignore reset errors
    }
    setStatus((prev) => (prev === 'unavailable' ? 'unavailable' : 'idle'));
  }, [introVideoId, isReady]);

  useImperativeHandle(
    ref,
    () => ({
      playTrack: playPhase,
      reset,
    }),
    [playPhase, reset]
  );

  const handleToggle = () => {
    if (status === 'unavailable') return;

    if (
      status === 'idle' ||
      status === 'blocked' ||
      status === 'starting'
    ) {
      userMutedRef.current = false;
      playPhase(activePhase);
      return;
    }

    if (!playerRef.current) return;

    if (status === 'playing') {
      userMutedRef.current = true;
      playerRef.current.mute();
      setStatus('muted');
    } else if (status === 'muted') {
      userMutedRef.current = false;
      playerRef.current.unMute();
      playerRef.current.setVolume(45);
      setStatus('playing');
    }
  };

  const pillTheme = darkTheme
    ? 'border-white/25 bg-[#1a1038]/65 text-[#fff5fa] hover:bg-[#ec4899]/35'
    : 'border-[#e05777]/30 bg-white/80 text-[#7b1e3b] hover:bg-white shadow-sm';

  const currentYoutubeUrl =
    activePhase === 'yes' ? yesYoutubeUrl : introYoutubeUrl;

  return (
    <>
      {/* Real 1x1 YouTube iframe container kept mounted cleanly */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed right-0 bottom-0 h-px w-px overflow-hidden opacity-[0.01]"
      >
        <div ref={mountRef} />
      </div>

      <div className="flex items-center gap-1.5">
        <motion.button
          type="button"
          onClick={handleToggle}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          disabled={status === 'unavailable'}
          aria-label={
            status === 'playing'
              ? 'Mute background song'
              : status === 'muted'
              ? 'Unmute background song'
              : 'Play background song'
          }
          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium backdrop-blur-md transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f472b6] disabled:cursor-not-allowed disabled:opacity-75 ${pillTheme}`}
        >
          {status === 'playing' ? (
            <>
              <Volume2 className="h-3.5 w-3.5 text-[#ec4899]" />
              <span>Playing ♪</span>
            </>
          ) : status === 'muted' ? (
            <>
              <VolumeX className="h-3.5 w-3.5 opacity-75" />
              <span>Muted</span>
            </>
          ) : status === 'starting' ? (
            <>
              <Music className="h-3.5 w-3.5 animate-pulse text-[#ec4899]" />
              <span>Starting...</span>
            </>
          ) : status === 'blocked' ? (
            <>
              <Music className="h-3.5 w-3.5 text-[#ec4899]" />
              <span>Tap for Music</span>
            </>
          ) : status === 'unavailable' ? (
            <>
              <VolumeX className="h-3.5 w-3.5 opacity-70" />
              <span>Audio Blocked</span>
            </>
          ) : (
            <>
              <Music className="h-3.5 w-3.5 text-[#ec4899]" />
              <span>Play Music</span>
            </>
          )}
        </motion.button>

        {(status === 'unavailable' || status === 'blocked') && (
          <a
            href={currentYoutubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open song on YouTube"
            title="Listen on YouTube"
            className={`inline-flex items-center justify-center rounded-full border p-1.5 backdrop-blur-md transition-colors ${pillTheme}`}
          >
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        )}
      </div>
    </>
  );
});

export default MusicPlayer;
