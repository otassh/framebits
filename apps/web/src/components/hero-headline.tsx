import { HERO_WORDS, heroWordTimings } from "../lib/hero-motions.js";
import type { HeroLetterSlot } from "../hooks/use-timeline.js";

interface HeroHeadlineProps {
  registerLetter: (index: number, slot: HeroLetterSlot, node: HTMLElement | null) => void;
}

/**
 * The headline is the live demo. The `h1` carries the full sentence for
 * assistive tech; the animated letter spans are hidden from it. Letters
 * render in their finished state — `useTimeline` takes over in an effect.
 */
export function HeroHeadline({ registerLetter }: HeroHeadlineProps): React.JSX.Element {
  const timings = heroWordTimings(HERO_WORDS);
  return (
    <h1 className="home-hero-title" aria-label="Motion that feels engineered.">
      {timings.map((timing) => (
        <span className="home-hero-word" aria-hidden="true" key={timing.word}>
          {Array.from(timing.word).map((char, offset) => {
            const index = timing.firstIndex + offset;
            return (
              <span className="home-hero-letter" key={`${timing.word}-${String(offset)}`}>
                <span
                  className="home-hero-ghost home-hero-ghost-violet"
                  ref={(node) => {
                    registerLetter(index, 0, node);
                  }}
                >
                  {char}
                </span>
                <span
                  className="home-hero-ghost home-hero-ghost-orange"
                  ref={(node) => {
                    registerLetter(index, 1, node);
                  }}
                >
                  {char}
                </span>
                <span
                  className="home-hero-glyph"
                  ref={(node) => {
                    registerLetter(index, 2, node);
                  }}
                >
                  {char}
                </span>
              </span>
            );
          })}
        </span>
      ))}
    </h1>
  );
}
