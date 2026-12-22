import { act, render, screen } from "@testing-library/react";
import { beforeEach, expect, test } from "vitest";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { stubSystemTheme } from "@/lib/test-utils";

beforeEach(() => {
  localStorage.clear();
  delete document.documentElement.dataset.theme;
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
