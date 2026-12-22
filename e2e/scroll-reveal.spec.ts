import { expect, test, type Locator, type Page } from "@playwright/test";

test.use({ viewport: { width: 1280, height: 800 } });

const jobs = (page: Page) =>
  page.getByRole("region", { name: "Experience" }).locator("ol > li");

/** Scrolls until the element's layout box starts `offset` pixels above the bottom edge. */
const scrollToEdge = (locator: Locator, offset: number) =>
  locator.evaluate(async (element: HTMLElement, distance) => {
    let top = 0;
    for (
      let box: HTMLElement | null = element;
      box;
      box = box.offsetParent as HTMLElement | null
    ) {
      top += box.offsetTop;
    }
    window.scrollTo({ top: top - innerHeight + distance, behavior: "instant" });
    await new Promise((resolve) =>
      requestAnimationFrame(() => requestAnimationFrame(resolve)),
    );
  }, offset);

const readTransform = (locator: Locator) =>
  locator.evaluate((element) => {
    const { transform, opacity } = getComputedStyle(element);
    return { y: Math.round(new DOMMatrix(transform).f), opacity };
  });

const sectionContent = (page: Page) =>
  page.getByRole("region", { name: "Skills" }).locator("> div > div");

for (const [name, target] of [
  ["a section", sectionContent],
  ["a job", (page: Page) => jobs(page).nth(1)],
] as const) {
  test(`${name} slides up into place without fading`, async ({ page }) => {
    await page.goto("/");
    const element = target(page);

    await scrollToEdge(element, 0);
    expect(await readTransform(element)).toMatchObject({ y: 32, opacity: "1" });

    await scrollToEdge(element, 64);
    expect(await readTransform(element)).toMatchObject({ y: 16, opacity: "1" });

    await scrollToEdge(element, 128);
    expect(await readTransform(element)).toMatchObject({ y: 0, opacity: "1" });
  });
}

test("the first job moves only with its section", async ({ page }) => {
  await page.goto("/");
  await scrollToEdge(jobs(page).first(), 0);
  expect((await readTransform(jobs(page).first())).y).toBe(0);
});

test("everything is in place with prefers-reduced-motion: reduce", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const still = { y: 0, opacity: "1" };

  for (const element of [sectionContent(page), jobs(page).nth(1)]) {
    await scrollToEdge(element, 0);
    expect(await readTransform(element)).toEqual(still);
  }
});

test("scroll-driven styles apply only in browsers that support them", async ({
  page,
}) => {
  await page.goto("/");
  const guarded = await page.evaluate(() => {
    const read = (rules: CSSRuleList, supported: boolean): boolean[] =>
      [...rules].flatMap((rule) => {
        const timeline =
          rule instanceof CSSStyleRule
            ? rule.style.getPropertyValue("animation-timeline")
            : "";
        const inside = supported || rule instanceof CSSSupportsRule;
        return [
          ...(timeline.startsWith("view") ? [inside] : []),
          ...("cssRules" in rule
            ? read(rule.cssRules as CSSRuleList, inside)
            : []),
        ];
      });
    return [...document.styleSheets].flatMap((sheet) =>
      read(sheet.cssRules, false),
    );
  });

  expect(guarded.length).toBeGreaterThanOrEqual(1);
  expect(guarded).not.toContain(false);
});
