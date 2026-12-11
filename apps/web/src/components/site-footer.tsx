import { GITHUB_REPO_URL } from "../lib/github-stars.js";
import { AppLink } from "./site-ui.js";

const NPM_PACKAGE_URL = "https://www.npmjs.com/package/@framebits/cli";

export function Footer(): React.JSX.Element {
  const backToTop = (): void => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <footer className="site-footer">
      <div className="site-footer-main">
        <div className="site-footer-invite">
          <h2 className="footer-title">Make it move.</h2>
          <p>
            A little motion goes a long way.
            <br />
            Find your next interaction. Make it your own.
          </p>
          <AppLink href="/components" className="site-footer-cta">
            Explore components
          </AppLink>
        </div>
        <nav className="site-footer-nav" aria-label="Footer">
          <div className="site-footer-group">
            <strong>Explore</strong>
            <AppLink href="/">Home</AppLink>
            <AppLink href="/components">Components</AppLink>
            <AppLink href="/docs">Documentation</AppLink>
          </div>
          <div className="site-footer-group">
            <strong>Open source</strong>
            <a href={GITHUB_REPO_URL} target="_blank" rel="noopener noreferrer">
              GitHub<span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a href={NPM_PACKAGE_URL} target="_blank" rel="noopener noreferrer">
              npm package<span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a href={`${GITHUB_REPO_URL}/issues`} target="_blank" rel="noopener noreferrer">
              Feedback<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </nav>
      </div>
      <div className="site-footer-wordmark">
        <span className="site-footer-ghost site-footer-ghost-violet" aria-hidden="true">
          Framebits
        </span>
        <span className="site-footer-ghost site-footer-ghost-orange" aria-hidden="true">
          Framebits
        </span>
        <span className="site-footer-word">
          Frame<span>bits</span>
        </span>
      </div>
      <div className="site-footer-bottom">
        <span>© {new Date().getFullYear()} Framebits</span>
        <span>Built for React. Made for you.</span>
        <a href={`${GITHUB_REPO_URL}/blob/main/LICENSE`} target="_blank" rel="noopener noreferrer">
          MIT licensed<span className="sr-only"> (opens in a new tab)</span>
        </a>
        <button type="button" className="site-footer-top" onClick={backToTop}>
          Back to top
        </button>
      </div>
    </footer>
  );
}
