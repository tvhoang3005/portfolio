import { expect, test } from "@playwright/test";

const moving = {
  transitionDuration: "2s",
  animationDuration: "2s",
  animationIterationCount: "infinite",
  scrollBehavior: "smooth",
};

for (const { reducedMotion, expected } of [
  { reducedMotion: "no-preference", expected: moving },
  {
    reducedMotion: "reduce",
    expected: {
      transitionDuration: "1e-05s",
      animationDuration: "1e-05s",
      animationIterationCount: "1",
      scrollBehavior: "auto",
    },
  },
] as const) {
  test(`motion with prefers-reduced-motion: ${reducedMotion}`, async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion });
    await page.goto("/");

    const styles = await page.locator("h1").evaluate((element, style) => {
      Object.assign(element.style, style);
      const computed = getComputedStyle(element);
      return {
        transitionDuration: computed.transitionDuration,
        animationDuration: computed.animationDuration,
        animationIterationCount: computed.animationIterationCount,
        scrollBehavior: computed.scrollBehavior,
      };
    }, moving);

    expect(styles).toEqual(expected);
  });
}
