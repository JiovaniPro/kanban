import { afterEach, describe, expect, it, vi } from "vitest";
import { withViewTransition } from "./view-transition";

function mockBrowser(reducedMotion: boolean) {
  const startViewTransition = vi.fn((update: () => void) => update());
  Object.assign(document, { startViewTransition });
  Object.assign(window, { matchMedia: () => ({ matches: reducedMotion }) });
  return startViewTransition;
}

afterEach(() => {
  Reflect.deleteProperty(document, "startViewTransition");
  Reflect.deleteProperty(window, "matchMedia");
});

describe("withViewTransition", () => {
  it("anime la mise à jour quand le navigateur le permet", () => {
    const start = mockBrowser(false);
    const update = vi.fn();
    withViewTransition(update);
    expect(start).toHaveBeenCalledOnce();
    expect(update).toHaveBeenCalledOnce();
  });

  it("n'anime pas si le système demande moins de mouvement", () => {
    const start = mockBrowser(true);
    const update = vi.fn();
    withViewTransition(update);
    expect(start).not.toHaveBeenCalled();
    expect(update).toHaveBeenCalledOnce();
  });

  it("met à jour directement sans prise en charge du navigateur", () => {
    const update = vi.fn();
    withViewTransition(update);
    expect(update).toHaveBeenCalledOnce();
  });
});
