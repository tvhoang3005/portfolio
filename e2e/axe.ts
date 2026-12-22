import { AxeBuilder } from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";

/** Fails on any violation, and on any text whose contrast axe can't work out. */
export async function expectAccessible(
  page: Page,
  { rules, message }: { rules?: string[]; message?: string } = {},
) {
  // axe skips the contrast of text over a gradient, and these two are decoration.
  // It also skips text that overlaps other text, as off-screen sections do before they slide up.
  await page.addStyleTag({
    content: `
      .link-underline { background-image: none !important; }
      .spotlight::before { content: none !important; }
      [class*="reveal"] { animation: none !important; }
    `,
  });
  const axe = new AxeBuilder({ page });
  const { violations, incomplete } = await (
    rules ? axe.withRules(rules) : axe
  ).analyze();

  expect(violations, message).toEqual([]);
  expect(
    incomplete.filter(({ id }) => id === "color-contrast"),
    message,
  ).toEqual([]);
}
