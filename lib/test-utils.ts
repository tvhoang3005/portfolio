import { vi } from "vitest";
import type { Theme } from "@/lib/theme";

/** jsdom has no matchMedia, so tests provide the system theme. */
export function stubSystemTheme(initial: Theme) {
  let theme = initial;
  const target = new EventTarget();
  const query = {
    get matches() {
      return theme === "dark";
    },
    addEventListener: target.addEventListener.bind(target),
    removeEventListener: target.removeEventListener.bind(target),
  };
  vi.stubGlobal("matchMedia", () => query);

  return {
    change(next: Theme) {
      theme = next;
      target.dispatchEvent(new Event("change"));
    },
  };
}
