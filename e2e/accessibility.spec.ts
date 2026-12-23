import { expect, test } from "@playwright/test";
import { expectAccessible } from "./axe";
import { pages } from "./pages.mjs";
import { openWithTheme, themes } from "./themes";

const viewports = {
  phone: { width: 360, height: 740 },
  desktop: { width: 1280, height: 800 },
};

for (const [device, viewport] of Object.entries(viewports)) {
  for (const theme of themes) {
    test.describe(`${device}, ${theme}`, () => {
      test.use({ viewport });

      for (const path of [...pages, "/not-a-page"]) {
        test(`${path} has no accessibility violations`, async ({ page }) => {
          await openWithTheme(page, theme);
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

          await expectAccessible(page);
        });
      }
    });
  }
}
