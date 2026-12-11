import type { TimelineController } from "../hooks/use-timeline.js";
import { HERO_FRAME_COUNT, HERO_MOTION_NAMES, heroWordTimings } from "../lib/hero-motions.js";
import { CommandRow } from "./command-row.js";

type HomeTimelineProps = Pick<
  TimelineController,
  | "motion"
  | "selectMotion"
  | "replay"
  | "scrubToFrame"
  | "registerPlayhead"
  | "scrubRef"
  | "frameRef"
>;

/**
 * The timeline panel: pick a motion, replay/scrub it frame by frame, watch
 * each word's real clip on its track, then copy the install commands.
 */
export function HomeTimeline({
  motion,
  selectMotion,
  replay,
  scrubToFrame,
  registerPlayhead,
  scrubRef,
  frameRef,
}: HomeTimelineProps): React.JSX.Element {
  const timings = heroWordTimings();
  return (
    <section className="home-timeline" aria-label="Timeline">
      <div
        className="home-timeline-row home-timeline-motions"
        role="group"
        aria-label="Pick a motion"
      >
        <span>Pick a motion</span>
        {HERO_MOTION_NAMES.map((name) => (
          <button
            key={name}
            type="button"
            className="home-timeline-motion"
            aria-pressed={motion === name}
            onClick={() => {
              selectMotion(name);
            }}
          >
            {name}
          </button>
        ))}
      </div>
      <div className="home-timeline-row">
        <button type="button" className="home-timeline-replay" onClick={replay}>
          Replay
        </button>
        <input
          ref={scrubRef}
          className="home-timeline-scrub"
          type="range"
          min={0}
          max={HERO_FRAME_COUNT}
          step={1}
          defaultValue={HERO_FRAME_COUNT}
          aria-label="Scrub the animation by frame"
          onInput={(event) => {
            scrubToFrame(Number(event.currentTarget.value));
          }}
        />
        <span className="home-timeline-end" ref={frameRef}>
          {HERO_FRAME_COUNT}f
        </span>
      </div>
      {timings.map((timing, trackIndex) => (
        <div className="home-timeline-row" key={timing.word}>
          <span className="home-timeline-side">{timing.word}</span>
          <div className="home-timeline-lane">
            <div
              className="home-timeline-clip"
              style={{
                left: `${String(timing.from * 100)}%`,
                width: `${String((timing.to - timing.from) * 100)}%`,
              }}
            />
            <div
              className="home-timeline-playhead"
              style={{ left: "100%" }}
              ref={(node) => {
                registerPlayhead(trackIndex, node);
              }}
            />
          </div>
          <span className="home-timeline-end" aria-hidden="true" />
        </div>
      ))}
      <CommandRow />
    </section>
  );
}
