import { AppLink } from "../components/site-ui.js";
import { GitHubStars } from "../components/github-stars.js";
import { HeroHeadline } from "../components/hero-headline.js";
import { HomeHeader } from "../components/home-header.js";
import { HomeCollection } from "../components/home-collection.js";
import { HomeTimeline } from "../components/home-timeline.js";
import { useTimeline } from "../hooks/use-timeline.js";
import type { IndexState } from "../lib/page-state.js";

export function HomePage({
  state,
  retry,
}: {
  state: IndexState;
  retry: () => void;
}): React.JSX.Element {
  const timeline = useTimeline();
  return (
    <>
      <div className="home-page">
        <HomeHeader />
        <main id="main-content" tabIndex={-1} className="home-hero">
          <HeroHeadline registerLetter={timeline.registerLetter} />
          <div className="home-hero-lead">
            <p>
              Animated React components. Explore the collection, copy the source, and make it yours.
            </p>
            <div className="home-hero-actions">
              <AppLink href="/components" className="home-hero-cta">
                Explore components
              </AppLink>
              <GitHubStars variant="hero" />
            </div>
          </div>
          <div className="home-pegs" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
        </main>
        <HomeTimeline
          motion={timeline.motion}
          selectMotion={timeline.selectMotion}
          replay={timeline.replay}
          scrubToFrame={timeline.scrubToFrame}
          registerPlayhead={timeline.registerPlayhead}
          scrubRef={timeline.scrubRef}
          frameRef={timeline.frameRef}
        />
      </div>
      <HomeCollection state={state} retry={retry} />
    </>
  );
}
