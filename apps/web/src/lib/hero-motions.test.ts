import { describe, expect, it } from "vitest";
import {
  HERO_GHOST_LAGS,
  ghostOpacity,
  heroWordTimings,
  letterProgress,
  motionPose,
  progressToFrame,
} from "./hero-motions.js";

describe("homepage hero timing", () => {
  it("staggers 26 letters across the four words", () => {
    const timings = heroWordTimings();
    expect(timings.map((timing) => timing.word)).toEqual([
      "Motion",
      "that",
      "feels",
      "engineered.",
    ]);
    expect(timings.map((timing) => [timing.firstIndex, timing.lastIndex])).toEqual([
      [0, 5],
      [6, 9],
      [10, 14],
      [15, 25],
    ]);
    // Clip = first letter start .. last letter end (lastIndex*0.025 + 0.35).
    expect(timings[0]).toMatchObject({ from: 0, to: 0.125 + 0.35 });
    const last = timings.at(-1);
    expect(last?.from).toBeCloseTo(15 * 0.025);
    expect(last?.to).toBeCloseTo(25 * 0.025 + 0.35);
  });

  it("clamps letter progress to 0..1 around its stagger window", () => {
    expect(letterProgress(0, 0)).toBe(0);
    expect(letterProgress(0.175, 0)).toBeCloseTo(0.5);
    expect(letterProgress(0.35, 0)).toBe(1);
    expect(letterProgress(1, 0)).toBe(1);
    expect(letterProgress(0, 10)).toBe(0);
    expect(letterProgress(0.25, 10)).toBe(0);
    expect(letterProgress(0.25 + 0.175, 10)).toBeCloseTo(0.5);
  });

  it("converts global time to the nearest of 60 frames", () => {
    expect(progressToFrame(0)).toBe(0);
    expect(progressToFrame(0.5)).toBe(30);
    expect(progressToFrame(1)).toBe(60);
    expect(progressToFrame(43 / 60)).toBe(43);
  });

  it("copies the reference motion formulas at their endpoints", () => {
    for (const motion of ["Rise", "Spring", "Flip", "Scatter"] as const) {
      const done = motionPose(motion, 1, 7);
      expect(done.opacity).toBe(1);
      // At p=1 every motion settles back to no net displacement.
      expect(done.transform).not.toContain("NaN");
    }
    expect(motionPose("Rise", 0, 0)).toEqual({ transform: "translateY(0.7em)", opacity: 0 });
    expect(motionPose("Rise", 1, 0)).toEqual({ transform: "translateY(0em)", opacity: 1 });
    expect(motionPose("Spring", 0, 0)).toEqual({ transform: "translateY(-0.8em)", opacity: 0 });
    expect(motionPose("Flip", 0, 0)).toEqual({
      transform: "perspective(600px) rotateX(-100deg)",
      opacity: 0,
    });
    expect(motionPose("Scatter", 0, 0).opacity).toBe(0.15);
  });

  it("shows onion-skin ghosts only while a letter is moving past the lag", () => {
    expect(HERO_GHOST_LAGS).toEqual([0.18, 0.36]);
    expect(ghostOpacity(0, 0.18)).toBe(0);
    expect(ghostOpacity(0.18, 0.18)).toBe(0);
    expect(ghostOpacity(0.5, 0.18)).toBe(0.6);
    expect(ghostOpacity(1, 0.18)).toBe(0);
    expect(ghostOpacity(0.3, 0.36)).toBe(0);
    expect(ghostOpacity(0.5, 0.36)).toBe(0.6);
  });
});
