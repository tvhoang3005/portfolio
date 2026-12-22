"use client";

import { useSyncExternalStore } from "react";
import { currentTheme, setTheme, subscribe } from "@/lib/theme";

function flipTheme() {
  setTheme(currentTheme() === "dark" ? "light" : "dark");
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
    flipTheme();
    // Applies the new colours before transitions are back on.
    void root.offsetHeight;
    delete root.dataset.themeSwitching;
    return;
  }

  const { left, right, top, bottom } = button.getBoundingClientRect();
  root.style.setProperty("--reveal-x", `${(left + right) / 2}px`);
  root.style.setProperty("--reveal-y", `${(top + bottom) / 2}px`);

  const transition = document.startViewTransition(flipTheme);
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
  const theme = useSyncExternalStore(subscribe, currentTheme, () => "light");
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      aria-label="Dark theme"
      aria-pressed={isDark}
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
      <svg
        aria-hidden="true"
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className="size-5"
      >
        <circle cx="10" cy="10" r="7.25" />
        <path d="M10 2.75a7.25 7.25 0 0 1 0 14.5Z" fill="currentColor" />
      </svg>
    </button>
  );
}
