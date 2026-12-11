import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Header } from "./components/site-ui.js";
import type { IndexState } from "./lib/page-state.js";
import { DOC_NAV } from "./lib/docs.js";
import { HomePage } from "./pages/home-page.js";
import { CatalogPage } from "./pages/catalog-page.js";
import { DocsPage } from "./pages/docs-page.js";

const state: IndexState = {
  status: "ready",
  index: {
    schemaVersion: 1,
    generatedAt: "2026-10-08T10:00:00.000Z",
    items: [
      {
        slug: "framebits-logo-3d",
        type: "component",
        title: "FrameBits Logo 3D",
        category: "3d",
        tags: ["logo"],
        description: "Interactive 3D FrameBits emblem for React interfaces.",
        version: "1.0.0",
        hash: `sha256:${"0".repeat(64)}`,
        performance: "heavy",
        difficulty: "hard",
        addedAt: "2026-10-08",
      },
    ],
  },
};

describe("public pages", () => {
  it("keeps the hero and links a compact collection to its source pages", () => {
    const html = renderToStaticMarkup(createElement(HomePage, { state, retry: () => {} }));
    expect(html).toContain('href="/components"');
    expect(html).toContain('href="/docs"');
    expect(html).not.toContain('class="hero-ballpit"');
    expect(html).toContain('href="/components/framebits-logo-3d"');
    expect(html).not.toContain('class="destination-card"');
    expect(html).not.toContain('type="search"');
    // The timeline carries the finished headline and the real commands,
    // including add for the one shipped registry component.
    expect(html).toContain('aria-label="Motion that feels engineered."');
    expect(html).toContain('aria-label="Scrub the animation by frame"');
    expect(html).toContain('aria-pressed="true"');
    expect(html).toContain("npx @framebits/cli init");
    expect(html).toContain("npx @framebits/cli add framebits-logo-3d");
    expect(html).toContain("Star on GitHub");
    expect(html).toContain('class="home-pegs"');
    expect(html).toContain("More components are coming");
    expect(html).toContain("Suggest a component");
    expect(html).toContain("From a detail to your design.");
  });

  it("renders the searchable collection and links to individual detail pages", () => {
    const html = renderToStaticMarkup(createElement(CatalogPage, { state, retry: () => {} }));
    expect(html).toContain('type="search"');
    expect(html).toContain('aria-label="Filter by category"');
    expect(html).toContain('href="/components/framebits-logo-3d"');
    expect(html).not.toContain('class="hero"');
    expect(html).not.toContain('class="hero-ballpit"');
    expect(html).not.toContain("Initialize your project");
  });

  it("keeps homepage loading, retry and empty states usable", () => {
    const render = (nextState: IndexState): string =>
      renderToStaticMarkup(createElement(HomePage, { state: nextState, retry: () => {} }));
    expect(render({ status: "loading" })).toContain('aria-label="Loading components"');
    const error = render({ status: "error", message: "Registry unavailable" });
    expect(error).toContain("Registry unavailable");
    expect(error).toContain("Try again");
    expect(render({ ...state, index: { ...state.index, items: [] } })).toContain(
      "New components are on their way.",
    );
  });

  it("renders setup independently of the live registry", () => {
    const html = renderToStaticMarkup(createElement(DocsPage));
    expect(html).toContain("npx @framebits/cli init");
    expect(html).toContain("npx @framebits/cli add framebits-logo-3d");
    expect(html).toContain('id="cli-options"');
    expect(html).toContain('aria-label="Quick commands"');
    expect(html).toContain("The published CLI needs a registry compatibility update.");
    for (const item of DOC_NAV) {
      expect(html).toContain(`href="#${item.id}"`);
      expect(html).toContain(`id="${item.id}"`);
    }
    expect(html).not.toContain('class="component-card"');
    expect(html).not.toContain('class="hero-ballpit"');
  });

  it.each([
    [{ kind: "catalog" } as const, "/components"],
    [{ kind: "component", slug: "framebits-logo-3d" } as const, "/components"],
    [{ kind: "docs" } as const, "/docs"],
  ])("marks the current navigation destination for %j", (route, href) => {
    const html = renderToStaticMarkup(
      createElement(Header, { route, theme: "dark" as const, onToggleTheme: () => {} }),
    );
    expect(html).toContain(`href="${href}" aria-current="page"`);
    expect(html.match(/aria-current="page"/g)).toHaveLength(1);
    expect(html).toContain("Light mode");
  });

  it("marks no navigation destination on the homepage and offers dark mode in light theme", () => {
    const html = renderToStaticMarkup(
      createElement(Header, {
        route: { kind: "home" } as const,
        theme: "light" as const,
        onToggleTheme: () => {},
      }),
    );
    expect(html.match(/aria-current="page"/g)).toBeNull();
    expect(html).toContain("Dark mode");
    expect(html).toContain('aria-pressed="true"');
  });
});
