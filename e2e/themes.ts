import type { Page } from "@playwright/test";

export const themes = ["light", "reader", "dark"] as const;

/** Call it before opening a page. Light and dark come from the system, and reader is a saved choice. */
export async function openWithTheme(
  page: Page,
  theme: (typeof themes)[number],
) {
  // Reader has to look the same on a dark system, so test it on one.
  await page.emulateMedia({
    colorScheme: theme === "light" ? "light" : "dark",
  });
  if (theme !== "reader") return;
  await page.addInitScript(() => localStorage.setItem("theme", "reader"));
}
