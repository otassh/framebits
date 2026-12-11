/**
 * Pure timing/math for the homepage animation-editor hero.
 *
 * Ported from the supplied `framebits-home.html` reference: a global time
 * `t` runs linearly 0 -> 1 over 1800 ms (60 frames), letters are staggered
 * across all words, and each motion maps letter progress `p` plus the
 * flattened letter index `i` to a transform/opacity pair.
 */

export const HERO_WORDS = ["Motion", "that", "feels", "engineered."] as const;
export const HERO_MOTION_NAMES = ["Rise", "Spring", "Flip", "Scatter"] as const;
export type HeroMotionName = (typeof HERO_MOTION_NAMES)[number];

export const HERO_STAGGER = 0.025;
export const HERO_LETTER_DURATION = 0.35;
export const HERO_DURATION_MS = 1800;
export const HERO_FRAME_COUNT = 60;
export const HERO_GHOST_LAGS = [0.18, 0.36] as const;

export interface HeroPose {
  transform: string;
  opacity: number;
}

export interface HeroWordTiming {
  word: string;
  firstIndex: number;
  lastIndex: number;
  /** Clip start/end on the global timeline, in `t` units (0..1). */
  from: number;
  to: number;
}

export function clamp01(value: number): number {
  return Math.max(0, Math.min(1, value));
}

/** Per-letter progress from global time. */
export function letterProgress(t: number, index: number): number {
  return clamp01((t - index * HERO_STAGGER) / HERO_LETTER_DURATION);
}

/** Word tracks: first letter's start to the last letter's end. */
export function heroWordTimings(words: readonly string[] = HERO_WORDS): HeroWordTiming[] {
  const timings: HeroWordTiming[] = [];
  let firstIndex = 0;
  for (const word of words) {
    const lastIndex = firstIndex + word.length - 1;
    timings.push({
      word,
      firstIndex,
      lastIndex,
      from: firstIndex * HERO_STAGGER,
      to: lastIndex * HERO_STAGGER + HERO_LETTER_DURATION,
    });
    firstIndex = lastIndex + 1;
  }
  return timings;
}

export function progressToFrame(t: number): number {
  return Math.round(t * HERO_FRAME_COUNT);
}

/** Exact transform/opacity formulas from the reference `MOTIONS` table. */
export function motionPose(motion: HeroMotionName, p: number, i: number): HeroPose {
  switch (motion) {
    case "Rise": {
      const e = 1 - (1 - p) ** 3;
      return { transform: `translateY(${String((1 - e) * 0.7)}em)`, opacity: e };
    }
    case "Spring": {
      const e = p >= 1 ? 1 : 1 - Math.exp(-6 * p) * Math.cos(11 * p);
      return { transform: `translateY(${String((e - 1) * 0.8)}em)`, opacity: Math.min(1, p * 3) };
    }
    case "Flip": {
      const e = 1 - (1 - p) ** 3;
      return {
        transform: `perspective(600px) rotateX(${String((e - 1) * 100)}deg)`,
        opacity: Math.min(1, p * 2),
      };
    }
    case "Scatter": {
      const r = (1 - p) ** 3;
      return {
        transform:
          `translate(${String(r * (((i * 37) % 11) - 5) * 0.35)}em, ${String(r * (((i * 53) % 9) - 4) * 0.35)}em) ` +
          `rotate(${String(r * (((i * 29) % 13) - 6) * 14)}deg)`,
        opacity: Math.min(1, 0.15 + p),
      };
    }
  }
}

/**
 * Onion skin: an earlier pose at `p - lag` is visible (0.6) only while the
 * letter is still moving and the lagged progress is above zero.
 */
export function ghostOpacity(p: number, lag: number): number {
  return p < 1 && p > lag ? 0.6 : 0;
}
