import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  HERO_DURATION_MS,
  HERO_GHOST_LAGS,
  HERO_WORDS,
  ghostOpacity,
  letterProgress,
  motionPose,
  progressToFrame,
  type HeroMotionName,
} from "../lib/hero-motions.js";

/** Letter inline parts, in DOM order: violet ghost, orange ghost, glyph. */
export type HeroLetterSlot = 0 | 1 | 2;

const LETTER_COUNT = HERO_WORDS.reduce((total, word) => total + word.length, 0);

// Layout effects run before paint in the browser (so the autoplay starts at
// frame 0 with no flash of the finished headline) and degrade to plain
// effects where `window` does not exist (static rendering in tests).
const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

export interface TimelineController {
  motion: HeroMotionName;
  selectMotion: (motion: HeroMotionName) => void;
  replay: () => void;
  scrubToFrame: (frame: number) => void;
  registerLetter: (index: number, slot: HeroLetterSlot, node: HTMLElement | null) => void;
  registerPlayhead: (index: number, node: HTMLElement | null) => void;
  scrubRef: React.RefObject<HTMLInputElement | null>;
  frameRef: React.RefObject<HTMLSpanElement | null>;
}

/**
 * Drives the hero headline and timeline tracks from one global time `t`.
 *
 * React state is kept only for the selected motion; every frame writes
 * transform/opacity/playhead/readout directly through refs, so playback
 * never re-renders React. The JSX renders the finished headline, and the
 * first layout effect immediately replays Rise from frame 0.
 */
export function useTimeline(): TimelineController {
  const [motion, setMotion] = useState<HeroMotionName>("Rise");
  const motionRef = useRef<HeroMotionName>("Rise");
  const rafRef = useRef<number | null>(null);
  const lettersRef = useRef<Array<[HTMLElement | null, HTMLElement | null, HTMLElement | null]>>(
    [],
  );
  const playheadsRef = useRef<Array<HTMLElement | null>>([]);
  const scrubRef = useRef<HTMLInputElement | null>(null);
  const frameRef = useRef<HTMLSpanElement | null>(null);

  const cancelPlayback = useCallback((): void => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  const render = useCallback((t: number): void => {
    const current = motionRef.current;
    lettersRef.current.forEach((parts, i) => {
      const p = letterProgress(t, i);
      const pose = motionPose(current, p, i);
      const [ghostViolet, ghostOrange, glyph] = parts;
      if (glyph !== null) {
        glyph.style.transform = pose.transform;
        glyph.style.opacity = String(pose.opacity);
      }
      const ghosts: ReadonlyArray<readonly [HTMLElement | null, number]> = [
        [ghostViolet, HERO_GHOST_LAGS[0]],
        [ghostOrange, HERO_GHOST_LAGS[1]],
      ];
      for (const [ghost, lag] of ghosts) {
        if (ghost === null) continue;
        ghost.style.transform = motionPose(current, Math.max(0, p - lag), i).transform;
        ghost.style.opacity = String(ghostOpacity(p, lag));
      }
    });
    for (const playhead of playheadsRef.current) {
      if (playhead !== null) playhead.style.left = `${String(t * 100)}%`;
    }
    const frame = progressToFrame(t);
    if (scrubRef.current !== null) scrubRef.current.value = String(frame);
    if (frameRef.current !== null) frameRef.current.textContent = `${String(frame)}f`;
  }, []);

  const play = useCallback((): void => {
    cancelPlayback();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      render(1);
      return;
    }
    const start = performance.now();
    const tick = (now: number): void => {
      const t = Math.min(1, Math.max(0, (now - start) / HERO_DURATION_MS));
      render(t);
      if (t < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        rafRef.current = null;
      }
    };
    tick(start);
  }, [cancelPlayback, render]);

  const selectMotion = useCallback(
    (nextMotion: HeroMotionName): void => {
      motionRef.current = nextMotion;
      setMotion(nextMotion);
      play();
    },
    [play],
  );

  const replay = useCallback((): void => {
    play();
  }, [play]);

  const scrubToFrame = useCallback(
    (frame: number): void => {
      cancelPlayback();
      render(frame / 60);
    },
    [cancelPlayback, render],
  );

  const registerLetter = useCallback(
    (index: number, slot: HeroLetterSlot, node: HTMLElement | null): void => {
      const parts = lettersRef.current[index] ?? [null, null, null];
      parts[slot] = node;
      lettersRef.current[index] = parts;
    },
    [],
  );

  const registerPlayhead = useCallback((index: number, node: HTMLElement | null): void => {
    playheadsRef.current[index] = node;
  }, []);

  // On load, play Rise once. Cleanup cancels any pending frame on unmount
  // (route change) so no animation writes to detached nodes.
  useIsomorphicLayoutEffect(() => {
    play();
    return cancelPlayback;
  }, [cancelPlayback, play]);

  return {
    motion,
    selectMotion,
    replay,
    scrubToFrame,
    registerLetter,
    registerPlayhead,
    scrubRef,
    frameRef,
  };
}

// Kept for callers that need the flattened letter count without recomputing it.
export const HERO_LETTER_COUNT = LETTER_COUNT;
