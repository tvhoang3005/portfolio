"use client";

import { useSyncExternalStore } from "react";
import {
  currentTheme,
  nextTheme,
  setTheme,
  subscribe,
  type Theme,
} from "@/lib/theme";

const labels: Record<Theme, string> = {
  light: "Light",
  reader: "Reader",
  dark: "Dark",
};

function goToNextTheme() {
  setTheme(nextTheme(currentTheme()));
}

let latestTransition: ViewTransition | undefined;
/** The latest press already switched the theme, so its click must not switch it back. */
let pressHandled = false;

/** Spreads the new theme out from the button, or switches at once where that isn't possible. */
function switchTheme(button: HTMLElement) {
  const root = document.documentElement;
  // Turns off colour transitions, so the whole page changes together.
  root.dataset.themeSwitching = "";

  if (
    !document.startViewTransition ||
    matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    goToNextTheme();
    // Applies the new colours before transitions are back on.
    void root.offsetHeight;
    delete root.dataset.themeSwitching;
    return;
  }

  const { left, right, top, bottom } = button.getBoundingClientRect();
  root.style.setProperty("--reveal-x", `${(left + right) / 2}px`);
  root.style.setProperty("--reveal-y", `${(top + bottom) / 2}px`);

  const transition = document.startViewTransition(goToNextTheme);
  latestTransition = transition;

  // Until it ends, the browser sends every press to <html> instead of the button. This
  // doesn't wait for the click, because the transition can end before the release.
  const onPress = (event: PointerEvent) => {
    const { target, button: pressed, clientX: x, clientY: y } = event;
    const onButton = x >= left && x <= right && y >= top && y <= bottom;
    if (target !== root || pressed !== 0 || !onButton) return;
    pressHandled = true;
    switchTheme(button);
  };
  root.addEventListener("pointerdown", onPress);

  // Rejects when another click ends this transition early, which is fine.
  transition.ready.catch(() => {});
  void transition.finished.finally(() => {
    root.removeEventListener("pointerdown", onPress);
    // Another click ends this transition early, and the next one still needs the attribute.
    if (latestTransition === transition) delete root.dataset.themeSwitching;
  });
}

export function ThemeToggle() {
  const theme = useSyncExternalStore<Theme>(
    subscribe,
    currentTheme,
    () => "light",
  );

  return (
    <button
      type="button"
      aria-label={`Theme: ${labels[theme]}`}
      title={`Switch to ${labels[nextTheme(theme)]}`}
      onPointerDown={() => {
        pressHandled = false;
      }}
      onClick={(event) => {
        // A click from the keyboard has no press, and its detail is 0.
        const alreadySwitched = pressHandled && event.detail > 0;
        pressHandled = false;
        if (alreadySwitched) return;
        switchTheme(event.currentTarget);
      }}
      className="inline-flex size-11 items-center justify-center rounded-control text-foreground transition hover:bg-surface active:scale-98"
    >
      {/* CSS picks the icon, so the right one shows before the page hydrates. */}
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-6"
      >
        <g className="dark:hidden reader:hidden">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M6.3 17.7l-1.4 1.4M19.1 4.9l-1.4 1.4" />
        </g>
        <path
          d="M12 7v14M12 7a4 4 0 0 0-4-4H2v15h7a3 3 0 0 1 3 3 3 3 0 0 1 3-3h7V3h-6a4 4 0 0 0-4 4Z"
          className="hidden reader:block"
        />
        <path
          d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"
          className="hidden dark:block"
        />
      </svg>
    </button>
  );
}
