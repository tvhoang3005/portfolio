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

          // Text that is still fading in has too little contrast.
          await page.evaluate(() =>
            Promise.all(
              document
                .getAnimations()
                // Scroll-driven animations only finish by scrolling.
                .filter(({ timeline }) => timeline instanceof DocumentTimeline)
                .map(({ finished }) => finished),
            ),
          );

          const { violations } = await new AxeBuilder({ page }).analyze();
          expect(violations).toEqual([]);
        });
      }
    });
  }
}
