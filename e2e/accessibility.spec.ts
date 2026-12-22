import { AxeBuilder } from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { pages } from "./pages.mjs";

const viewports = {
  phone: { width: 360, height: 740 },
  desktop: { width: 1280, height: 800 },
};

for (const [device, viewport] of Object.entries(viewports)) {
  for (const colorScheme of ["light", "dark"] as const) {
    test.describe(`${device}, ${colorScheme}`, () => {
      test.use({ viewport, colorScheme });

      for (const path of [...pages, "/not-a-page"]) {
        test(`${path} has no accessibility violations`, async ({ page }) => {
          const response = await page.goto(path);
          expect(response?.status()).toBe(pages.includes(path) ? 200 : 404);

          const { violations } = await new AxeBuilder({ page }).analyze();
          expect(violations).toEqual([]);
        });
      }
    });
  }
}
