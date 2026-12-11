import { GITHUB_REPO_URL } from "../lib/github-stars.js";
import { AppLink } from "./site-ui.js";

/**
 * Homepage-only header (the shared boxed header still serves every other
 * page). No box around it: logo left, nav right, and the `init` command
 * lives in the timeline's command row instead of here.
 */
export function HomeHeader(): React.JSX.Element {
  return (
    <header className="home-header">
      <AppLink href="/" className="home-brand" ariaLabel="Framebits home">
        Framebits
      </AppLink>
      <nav className="home-nav" aria-label="Main">
        <AppLink href="/components">Components</AppLink>
        <AppLink href="/docs">Docs</AppLink>
        <a href={GITHUB_REPO_URL} target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
      </nav>
    </header>
  );
}
