import { expect, test } from "@playwright/test";
import { pages } from "./pages.mjs";

for (const path of pages) {
  test(`${path} loads its fonts from this site`, async ({ page, baseURL }) => {
    const fontOrigins: string[] = [];
    page.on("request", (request) => {
      if (request.resourceType() === "font") {
        fontOrigins.push(new URL(request.url()).origin);
      }
    });

    await page.goto(path);
    await page.evaluate(() => document.fonts.ready);

    expect(new Set(fontOrigins)).toEqual(new Set([baseURL]));
    await expect(page.locator("body")).toHaveCSS(
      "font-family",
      /^"?Red Hat Text"?,/,
    );
    await expect(page.getByRole("heading", { level: 1 })).toHaveCSS(
      "font-family",
      /^"?Red Hat Display"?,/,
    );
  });
}
