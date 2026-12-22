import { expect, test } from "@playwright/test";

const moving = {
  transitionDelay: "1s",
  transitionDuration: "2s",
  animationDelay: "1s",
  animationDuration: "2s",
  animationIterationCount: "infinite",
  scrollBehavior: "smooth",
};

const still = {
  transitionDelay: "0s",
  transitionDuration: "1e-05s",
  animationDelay: "0s",
  animationDuration: "1e-05s",
  animationIterationCount: "1",
  scrollBehavior: "auto",
};

for (const { reducedMotion, expected } of [
  { reducedMotion: "no-preference", expected: moving },
  { reducedMotion: "reduce", expected: still },
] as const) {
  for (const selector of ["html", "h1"]) {
    test(`${selector} motion with prefers-reduced-motion: ${reducedMotion}`, async ({
      page,
    }) => {
      await page.emulateMedia({ reducedMotion });
      await page.goto("/");

      const styles = await page
        .locator(selector)
        .evaluate((element: HTMLElement, style) => {
          Object.assign(element.style, style);
          const computed = getComputedStyle(element);
          return {
            transitionDelay: computed.transitionDelay,
            transitionDuration: computed.transitionDuration,
            animationDelay: computed.animationDelay,
            animationDuration: computed.animationDuration,
            animationIterationCount: computed.animationIterationCount,
            scrollBehavior: computed.scrollBehavior,
          };
        }, moving);

      expect(styles).toEqual(expected);
    });
  }
}
