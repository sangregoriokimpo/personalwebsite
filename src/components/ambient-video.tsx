"use client";

import { Pause, Play } from "lucide-react";
import React, { useEffect, useMemo, useRef, useState } from "react";

interface AmbientVideoProps {
  src: string;
  mobileSrc?: string;
  poster?: string;
}

const COLS = 12;
const ROWS = 8;
const TOTAL_TILES = COLS * ROWS;

export function AmbientVideo({ src, mobileSrc, poster }: AmbientVideoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [showGrid, setShowGrid] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [activeSrc, setActiveSrc] = useState<string>(src);
  const [isNarrow, setIsNarrow] = useState(false);
  const [panel, setPanel] = useState<"left" | "right">("left");

  // Deterministic pseudo-random stagger so tiles disassemble cleanly without hydration mismatch
  const tileDelays = useMemo(() => {
    return Array.from({ length: TOTAL_TILES }, (_, i) => {
      const col = i % COLS;
      const row = Math.floor(i / COLS);
      const cx = (COLS - 1) / 2;
      const cy = (ROWS - 1) / 2;
      const dist = Math.hypot(col - cx, row - cy) / Math.hypot(cx, cy);
      const hash = ((Math.sin(i * 12.9898 + 78.233) * 43758.5453) % 1 + 1) % 1;
      return Math.round((dist * 0.42 + hash * 0.48) * 1000) / 1000;
    });
  }, []);

  // Decide mobile vs desktop source & single-panel vs dual-panel layout
  useEffect(() => {
    const updateLayout = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      setIsNarrow(w / Math.max(1, h) < 1.1);
      if (mobileSrc && w < 768) {
        setActiveSrc(mobileSrc);
      } else {
        setActiveSrc(src);
      }
    };
    updateLayout();
    window.addEventListener("resize", updateLayout);
    return () => window.removeEventListener("resize", updateLayout);
  }, [src, mobileSrc]);

  const attemptPlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    video.muted = true;
    video
      .play()
      .then(() => setIsPaused(false))
      .catch(() => {});
  };

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      // Ensure iOS Safari & Android Chrome see muted/playsinline as real DOM attributes
      video.defaultMuted = true;
      video.muted = true;
      video.setAttribute("muted", "");
      video.setAttribute("playsinline", "");
      video.setAttribute("webkit-playsinline", "");
      // Disable Firefox / Chromium Picture-in-Picture miniplayer button
      video.disablePictureInPicture = true;
      video.setAttribute("disablepictureinpicture", "");
      if (video.readyState >= 2) {
        setIsReady(true);
      }
    }

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let startOnGesture: (() => void) | null = null;
    if (mediaQuery.matches) {
      setIsPaused(true);
      setIsReady(true);
      setShowGrid(false);
      video?.pause();
    } else if (video) {
      attemptPlay();
      startOnGesture = () => {
        if (video.paused) attemptPlay();
      };
      window.addEventListener("touchstart", startOnGesture, { once: true, passive: true });
      window.addEventListener("pointerdown", startOnGesture, { once: true, passive: true });
    }

    const onVisibility = () => {
      if (document.visibilityState === "visible" && video?.paused) {
        attemptPlay();
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    const fallback = window.setTimeout(() => {
      setIsReady(true);
    }, 2500);

    const handleChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setIsPaused(true);
        setShowGrid(false);
        video?.pause();
      }
    };

    mediaQuery.addEventListener("change", handleChange);
    return () => {
      window.clearTimeout(fallback);
      mediaQuery.removeEventListener("change", handleChange);
      document.removeEventListener("visibilitychange", onVisibility);
      if (startOnGesture) {
        window.removeEventListener("touchstart", startOnGesture);
        window.removeEventListener("pointerdown", startOnGesture);
      }
    };
  }, [activeSrc]);

  useEffect(() => {
    if (!isReady) return;
    const done = window.setTimeout(() => setShowGrid(false), 1400);
    return () => window.clearTimeout(done);
  }, [isReady]);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      video
        .play()
        .then(() => setIsPaused(false))
        .catch(() => setIsPaused(true));
    } else {
      video.pause();
      setIsPaused(true);
    }
  };

  // On wide screens show both panels centered; on narrow screens show Left (25%) or Right (75%)
  const objectPosition = isNarrow
    ? panel === "left"
      ? "25% 50%"
      : "75% 50%"
    : "50% 50%";

  return (
    <>
      <div
        aria-hidden="true"
        style={{ transform: "translate3d(0,0,0)" }}
        className="pointer-events-none fixed inset-x-0 -bottom-24 -top-24 -z-20 overflow-hidden bg-[#07080a] will-change-transform"
      >
        {!hasError && (
          <video
            key={activeSrc}
            ref={videoRef}
            src={activeSrc}
            autoPlay
            loop
            muted
            playsInline
            disablePictureInPicture
            controlsList="nodownload noplaybackrate noremoteplayback"
            preload="auto"
            poster={poster}
            style={{
              objectPosition,
              transition: "object-position 500ms cubic-bezier(0.22, 1, 0.36, 1), transform 1400ms cubic-bezier(0.16, 1, 0.3, 1)",
            }}
            onLoadedData={() => {
              setIsReady(true);
              attemptPlay();
            }}
            onCanPlay={() => {
              setIsReady(true);
              attemptPlay();
            }}
            onError={() => {
              // If mobileSrc isn't available yet, fall back cleanly to the main desktop src
              if (mobileSrc && activeSrc === mobileSrc) {
                setActiveSrc(src);
              } else {
                setHasError(true);
                setIsReady(true);
              }
            }}
            className={`h-full w-full object-cover will-change-transform ${
              isReady ? "scale-100" : "scale-[1.04]"
            }`}
          />
        )}

        {/* Square-tile assembly reveal overlay */}
        {showGrid && (
          <div
            className="pointer-events-none absolute inset-0 grid"
            style={{
              gridTemplateColumns: `repeat(${COLS}, minmax(0, 1fr))`,
              gridTemplateRows: `repeat(${ROWS}, minmax(0, 1fr))`,
            }}
          >
            {tileDelays.map((delay, idx) => (
              <div
                key={idx}
                className="border border-white/[0.03] bg-[#07080a] will-change-transform"
                style={{
                  opacity: isReady ? 0 : 1,
                  transform: isReady ? "scale(0.86)" : "scale(1)",
                  transitionProperty: "opacity, transform",
                  transitionDuration: "380ms",
                  transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
                  transitionDelay: isReady ? `${delay}s` : "0s",
                }}
              />
            ))}
          </div>
        )}

        {/* Quiet hairline loading bar (top edge) while buffering */}
        {!hasError && (
          <div
            className={`fixed inset-x-0 top-0 z-50 h-[2px] overflow-hidden bg-white/[0.06] transition-opacity duration-400 ${
              isReady ? "opacity-0" : "opacity-100"
            }`}
          >
            <div className="h-full w-1/3 animate-[videoLoadSweep_1.4s_ease-in-out_infinite] bg-gradient-to-r from-[#3db8f5] via-[#8b9cf8] to-[#f26cb4]" />
          </div>
        )}
      </div>

      {/* Narrow-screen L/R viewport panel toggle (only when screen can't fit both panels) */}
      {!hasError && isNarrow && (
        <div
          role="group"
          aria-label="Select background video panel"
          className="liquid-glass fixed right-3 top-3 z-40 inline-flex items-center rounded-[2px] font-mono text-[10px] uppercase tracking-[0.14em]"
        >
          <button
            type="button"
            onClick={() => setPanel("left")}
            aria-pressed={panel === "left"}
            className={`px-2.5 py-1.5 transition-opacity ${
              panel === "left"
                ? "ra-gradient-text font-semibold opacity-100"
                : "text-zinc-400 opacity-70 hover:text-zinc-200 hover:opacity-100"
            }`}
          >
            L
          </button>
          <span className="h-3 w-px bg-white/15" aria-hidden="true" />
          <button
            type="button"
            onClick={() => setPanel("right")}
            aria-pressed={panel === "right"}
            className={`px-2.5 py-1.5 transition-opacity ${
              panel === "right"
                ? "ra-gradient-text font-semibold opacity-100"
                : "text-zinc-400 opacity-70 hover:text-zinc-200 hover:opacity-100"
            }`}
          >
            R
          </button>
        </div>
      )}

      {!hasError && (
        <button
          type="button"
          onClick={togglePlayback}
          aria-label={isPaused ? "Play background video" : "Pause background video"}
          title={isPaused ? "Play background video" : "Pause background video"}
          className="liquid-glass fixed bottom-5 right-5 z-40 hidden items-center gap-2 rounded-[2px] px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-200 transition-colors hover:text-[#c084fc] sm:inline-flex"
        >
          {isPaused ? (
            <>
              <Play className="size-3" />
              <span>Reel</span>
            </>
          ) : (
            <>
              <Pause className="size-3" />
              <span>Reel</span>
            </>
          )}
        </button>
      )}
    </>
  );
}
