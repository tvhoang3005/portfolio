import { vi } from "vitest";
import type { Theme } from "@/lib/theme";

/** jsdom has no matchMedia, so tests provide the system theme and motion setting. */
export function stubSystemTheme(
  initial: Theme,
  { reducedMotion = false } = {},
) {
  let theme = initial;
  const target = new EventTarget();
  const themeQuery = {
    get matches() {
      return theme === "dark";
    },
    addEventListener: target.addEventListener.bind(target),
    removeEventListener: target.removeEventListener.bind(target),
  };
  vi.stubGlobal("matchMedia", (query: string) =>
    query.includes("prefers-reduced-motion")
      ? { matches: reducedMotion }
      : themeQuery,
  );

  return {
    change(next: Theme) {
      theme = next;
      target.dispatchEvent(new Event("change"));
    },
  };
}
