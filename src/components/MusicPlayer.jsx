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

    // Timeout guard in case YouTube API is unreachable/offline
    window.setTimeout(() => {
      if (!window.YT || !window.YT.Player) {
        reject(new Error('YouTube IFrame API timed out'));
      }
    }, 9000);
  });

  return ytApiPromise;
}

/**
 * Optional YouTube IFrame background music controller.
 * - Never autoplays before user interaction.
 * - Tracks real YT.Player events so audio status is never falsely simulated.
 */
const MusicPlayer = forwardRef(function MusicPlayer({ darkTheme = false }, ref) {
  const { youtubeVideoId, youtubeUrl } = VALENTINE_CONFIG.music;
  const mountRef = useRef(null);
  const playerRef = useRef(null);
  const playbackCheckTimerRef = useRef(null);
  const pendingPlayRef = useRef(false);

  // 'idle' | 'starting' | 'playing' | 'muted' | 'blocked' | 'unavailable'
  const [status, setStatus] = useState('idle');
  const [isReady, setIsReady] = useState(false);

  const clearPlaybackTimer = () => {
    if (playbackCheckTimerRef.current) {
      clearTimeout(playbackCheckTimerRef.current);
      playbackCheckTimerRef.current = null;
    }
  };

  useEffect(() => {
    let active = true;

    loadYouTubeIframeAPI()
      .then((YT) => {
        if (!active || !mountRef.current) return;

        playerRef.current = new YT.Player(mountRef.current, {
          videoId: youtubeVideoId,
          width: '1',
          height: '1',
          playerVars: {
            autoplay: 0,
            controls: 0,
            disablekb: 1,
            fs: 0,
            loop: 1,
            modestbranding: 1,
            playsinline: 1,
            playlist: youtubeVideoId,
            rel: 0,
          },
          events: {
            onReady: (event) => {
              if (!active) return;
              setIsReady(true);
              event.target.setVolume(45);
              if (pendingPlayRef.current) {
                pendingPlayRef.current = false;
                try {
                  event.target.unMute();
                  event.target.playVideo();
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
  }, [youtubeVideoId]);

  const startPlayback = useCallback(() => {
    if (status === 'unavailable') return;
    if (status === 'playing' || status === 'muted') return;

    setStatus('starting');
    if (!isReady || !playerRef.current) {
      pendingPlayRef.current = true;
      return;
    }

    try {
      playerRef.current.unMute();
      playerRef.current.setVolume(45);
      playerRef.current.playVideo();

      clearPlaybackTimer();
      playbackCheckTimerRef.current = window.setTimeout(() => {
        setStatus((prev) => (prev === 'starting' ? 'blocked' : prev));
      }, 2200);
    } catch {
      setStatus('blocked');
    }
  }, [isReady, status]);

  const reset = useCallback(() => {
    clearPlaybackTimer();
    pendingPlayRef.current = false;
    try {
      if (playerRef.current && isReady) {
        playerRef.current.pauseVideo();
        playerRef.current.seekTo(0, true);
      }
    } catch {
      // Ignore player reset error
    }
    setStatus((prev) => (prev === 'unavailable' ? 'unavailable' : 'idle'));
  }, [isReady]);

  useImperativeHandle(
    ref,
    () => ({
      startAfterInteraction: startPlayback,
      reset,
    }),
    [startPlayback, reset]
  );

  const handleToggle = () => {
    if (status === 'unavailable') return;

    if (
      status === 'idle' ||
      status === 'blocked' ||
      status === 'starting'
    ) {
      startPlayback();
      return;
    }

    if (!playerRef.current) return;

    if (status === 'playing') {
      playerRef.current.mute();
      setStatus('muted');
    } else if (status === 'muted') {
      playerRef.current.unMute();
      playerRef.current.setVolume(45);
      setStatus('playing');
    }
  };

  const pillTheme = darkTheme
    ? 'border-white/25 bg-[#1a1038]/65 text-[#fff5fa] hover:bg-[#ec4899]/35'
    : 'border-[#e05777]/30 bg-white/80 text-[#7b1e3b] hover:bg-white shadow-sm';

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

        {/* Honest fallback link if YouTube embedding is blocked/unavailable */}
        {(status === 'unavailable' || status === 'blocked') && (
          <a
            href={youtubeUrl}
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
