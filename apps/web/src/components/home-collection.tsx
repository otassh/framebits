import type { RegistryIndexItem } from "@framebits/shared";
import { componentItems } from "../lib/catalog.js";
import { GITHUB_REPO_URL } from "../lib/github-stars.js";
import type { IndexState } from "../lib/page-state.js";
import { AppLink, ErrorPanel } from "./site-ui.js";

const STEPS = [
  { title: "1. Try the interaction", text: "Open a component and explore its live preview." },
  { title: "2. Take the source", text: "Switch to Code. Select a file and copy its source." },
  {
    title: "3. Make it your own",
    text: "Check the dependencies, then adapt the styles and timing.",
  },
] as const;

function ComponentCel({
  item,
  frame,
}: {
  item: RegistryIndexItem;
  frame: number;
}): React.JSX.Element {
  return (
    <AppLink href={`/components/${item.slug}`} className="home-cel">
      <span className="home-cel-label">Frame {frame}</span>
      <span className="home-tile" aria-hidden="true" />
      <span className="home-cel-title">{item.title}</span>
    </AppLink>
  );
}

function PlaceholderCel({ frame, note }: { frame: number; note: string }): React.JSX.Element {
  return (
    <div className="home-cel home-cel-placeholder home-cel-coming">
      <span>Frame {frame}</span>
      <span className="home-cel-note">{note}</span>
    </div>
  );
}

/**
 * The collection as a filmstrip: real components render as animation cels,
 * and dashed placeholder frames fill the row until it holds three frames.
 */
function Filmstrip({ state }: { state: IndexState }): React.JSX.Element {
  const items = state.status === "ready" ? componentItems(state.index.items) : [];
  const loading = state.status === "loading";

  return (
    <div className="home-filmstrip" {...(loading ? { "aria-label": "Loading components" } : {})}>
      <div className="home-holes" aria-hidden="true" />
      <div className="home-filmstrip-row">
        {loading ? (
          <>
            <span className="sr-only" role="status">
              Loading components…
            </span>
            {[0, 1, 2].map((index) => (
              <div className="home-cel home-cel-loading" key={index} aria-hidden="true">
                <span className="skeleton home-cel-skeleton" />
              </div>
            ))}
          </>
        ) : (
          <>
            {items.map((item, index) => (
              <ComponentCel item={item} frame={index + 1} key={item.slug} />
            ))}
            {items.length < 3 ? (
              <PlaceholderCel
                frame={items.length + 1}
                note={
                  items.length === 0
                    ? "New components are on their way."
                    : "More components are coming"
                }
              />
            ) : null}
            {items.length < 2 ? (
              <a
                className="home-cel home-cel-placeholder home-cel-suggest"
                href={`${GITHUB_REPO_URL}/issues`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>Frame {items.length + 2}</span>
                <span className="home-cel-note">
                  Suggest a component
                  <span className="sr-only"> (opens in a new tab)</span>
                </span>
              </a>
            ) : null}
          </>
        )}
      </div>
      <div className="home-holes" aria-hidden="true" />
    </div>
  );
}

export function HomeCollection({
  state,
  retry,
}: {
  state: IndexState;
  retry: () => void;
}): React.JSX.Element {
  return (
    <>
      <section className="home-collection-section" aria-labelledby="collection-title">
        <div className="home-collection-intro">
          <h2 id="collection-title" className="home-section-title">
            Small details. Lasting impressions.
          </h2>
          <p>
            Find the interaction your interface is missing. Hover to try it. Open it to take the
            source.
          </p>
          <AppLink href="/components" className="home-text-link">
            Explore all components
          </AppLink>
        </div>
        <Filmstrip state={state} />
        {state.status === "error" ? <ErrorPanel message={state.message} retry={retry} /> : null}
      </section>
      <section className="home-steps-section" aria-labelledby="workflow-title">
        <div className="home-steps-head">
          <h2 id="workflow-title" className="home-section-title">
            From a detail to your design.
          </h2>
          <AppLink href="/docs" className="home-text-link">
            Read the guide
          </AppLink>
        </div>
        <ol className="home-steps">
          {STEPS.map((step) => (
            <li key={step.title}>
              <div className="home-step-rail" aria-hidden="true">
                <span className="home-step-diamond" />
                <span className="home-step-line" />
              </div>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
