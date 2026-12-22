import { act, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { stubSystemTheme } from "@/lib/test-utils";

beforeEach(() => {
  localStorage.clear();
  delete document.documentElement.dataset.theme;
  delete document.documentElement.dataset.themeSwitching;
});

const root = document.documentElement;

afterEach(() => {
  Reflect.deleteProperty(document, "startViewTransition");
});

/** jsdom has no view transitions. The switch runs when the test calls `run`. */
function stubViewTransition() {
  let finish = () => {};
  let run = () => {};
  const start = vi.fn((update: () => void) => {
    run = update;
    return {
      ready: Promise.resolve(),
      finished: new Promise<void>((resolve) => (finish = resolve)),
    };
  });
  Object.assign(document, { startViewTransition: start });
  return { start, run: () => run(), finish: () => finish() };
}

test("switches inside a view transition when the browser has them", async () => {
  stubSystemTheme("light");
  const transition = stubViewTransition();
  render(<ThemeToggle />);
  const toggle = screen.getByRole("button", { name: "Dark theme" });

  act(() => toggle.click());
  expect(transition.start).toHaveBeenCalledOnce();
  expect(root.dataset.theme).toBeUndefined();
  expect(root).toHaveAttribute("data-theme-switching");

  act(() => transition.run());
  expect(root.dataset.theme).toBe("dark");
  expect(toggle).toHaveAttribute("aria-pressed", "true");

  transition.finish();
  await vi.waitFor(() =>
    expect(root).not.toHaveAttribute("data-theme-switching"),
  );
});

test("a transition cut short leaves the switch to the next one", async () => {
  stubSystemTheme("light");
  const first = stubViewTransition();
  render(<ThemeToggle />);
  const toggle = screen.getByRole("button", { name: "Dark theme" });
  act(() => toggle.click());

  const second = stubViewTransition();
  act(() => toggle.click());
  first.finish();
  await new Promise((resolve) => setTimeout(resolve));
  expect(root).toHaveAttribute("data-theme-switching");

  second.finish();
  await vi.waitFor(() =>
    expect(root).not.toHaveAttribute("data-theme-switching"),
  );
});

test("switches at once when the visitor prefers reduced motion", () => {
  stubSystemTheme("light", { reducedMotion: true });
  const transition = stubViewTransition();
  render(<ThemeToggle />);

  act(() => screen.getByRole("button", { name: "Dark theme" }).click());
  expect(transition.start).not.toHaveBeenCalled();
  expect(root.dataset.theme).toBe("dark");
  expect(root).not.toHaveAttribute("data-theme-switching");
});

test("shows whether dark theme is on and switches it", () => {
  const system = stubSystemTheme("light");
  render(<ThemeToggle />);
  const toggle = screen.getByRole("button", { name: "Dark theme" });
  expect(toggle).toHaveAttribute("aria-pressed", "false");

  act(() => toggle.click());
  expect(toggle).toHaveAttribute("aria-pressed", "true");
  expect(document.documentElement.dataset.theme).toBe("dark");

  act(() => toggle.click());
  expect(toggle).toHaveAttribute("aria-pressed", "false");

  act(() => system.change("dark"));
  expect(toggle).toHaveAttribute("aria-pressed", "true");
});
