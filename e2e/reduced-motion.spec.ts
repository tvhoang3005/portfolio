import { expect, test, type Page } from "@playwright/test";
import { profile } from "@/content/profile";
import { pages } from "./pages.mjs";

const tokenDurations = ["0.15s", "0.25s", "0.4s"];
const safeProperties = ["transform", "opacity", "clip-path"];

// Real class names, so the samples get the same styles a component would.
const samples = `
  <div id="motion-samples" class="stagger">
    <p class="animate-fade-up">fade-up</p>
    <p class="animate-fade-in">fade-in</p>
    <p class="animate-scale-in">scale-in</p>
    <p class="transition-transform duration-fast ease-out">fast</p>
    <p class="transition-transform duration-base ease-in-out">base</p>
    <p class="transition-transform duration-slow ease-spring">slow</p>
    <p class="transition-transform">default</p>
    <p class="animate-fade-up">eighth</p>
    <p class="animate-fade-up">ninth</p>
  </div>
  <p class="before:animate-fade-up after:animate-scale-in">pseudo</p>
  <p class="transition-transform delay-150">delayed</p>
  <p class="reveal">scroll</p>
  <div class="transition-transform duration-slow">
    <p class="transition-transform">nested</p>
  </div>`;

const sampleAnimations = [
  "p.fade-up",
  "p.fade-in",
  "p.scale-in",
  "p.slide-up",
  "p::before.fade-up",
  "p::after.scale-in",
];

const addSamples = (page: Page) =>
  page.evaluate(
    (html) => document.body.insertAdjacentHTML("beforeend", html),
    samples,
  );

/** Timing of every element, ::before and ::after that animates or transitions. */
const readMotion = (page: Page) =>
  page.evaluate(() =>
    [...document.querySelectorAll("*")].flatMap((element) =>
      ["", "::before", "::after"].flatMap((pseudo) => {
        const style = getComputedStyle(element, pseudo || null);
        if (pseudo && style.content === "none") return [];

        const list = (value: string) => value.split(", ");
        const animated = style.animationName !== "none";
        const followsScroll =
          animated && style.getPropertyValue("animation-timeline") !== "auto";
        const durations = [
          ...(animated && !followsScroll ? list(style.animationDuration) : []),
          ...list(style.transitionDuration).filter((value) => value !== "0s"),
        ];
        const delays = [
          ...(animated ? list(style.animationDelay) : []),
          ...list(style.transitionDelay),
        ];
        const name = `${element.tagName.toLowerCase()}${pseudo}`;
        const animation = `${name}.${style.animationName}`;
        const className = element.getAttribute("class");
        return durations.length > 0 || followsScroll
          ? [{ animation, className, durations, delays, followsScroll }]
          : [];
      }),
    ),
  );

for (const path of [...pages, "/not-a-page"]) {
  test(`${path} uses only motion tokens and safe properties`, async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto(path);
    await addSamples(page);

    const motion = await readMotion(page);
    expect(motion.map(({ animation }) => animation)).toEqual(
      expect.arrayContaining(sampleAnimations),
    );
    expect(
      motion.filter(({ durations }) =>
        durations.some((value) => !tokenDurations.includes(value)),
      ),
    ).toEqual([]);

    const properties = await page.evaluate(() => {
      const read = (rules: CSSRuleList): string[] =>
        [...rules].flatMap((rule) => {
          if (rule instanceof CSSKeyframeRule) return [...rule.style];
          return "cssRules" in rule ? read(rule.cssRules as CSSRuleList) : [];
        });
      return [...document.styleSheets].flatMap((sheet) => read(sheet.cssRules));
    });
    expect(properties).toContain("transform");
    expect(properties).toContain("opacity");
    expect(properties.filter((key) => !safeProperties.includes(key))).toEqual(
      [],
    );
  });

  test(`${path} is still with prefers-reduced-motion: reduce`, async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(path);
    await addSamples(page);

    const motion = await readMotion(page);
    expect(motion.map(({ animation }) => animation)).toEqual(
      expect.arrayContaining(sampleAnimations),
    );
    expect(
      motion.filter(
        ({ durations, delays, followsScroll }) =>
          followsScroll ||
          durations.some((value) => value !== "1e-05s") ||
          delays.some((value) => value !== "0s"),
      ),
    ).toEqual([]);
  });
}

test("motion classes apply their tokens, and stagger delays each child", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  await addSamples(page);

  const styles = await page
    .locator("#motion-samples > *")
    .evaluateAll((elements) =>
      elements.map((element) => {
        const style = getComputedStyle(element);
        return {
          animation: style.animationName,
          duration:
            style.animationName === "none"
              ? style.transitionDuration
              : style.animationDuration,
          delay: Math.round(parseFloat(style.animationDelay) * 1000),
        };
      }),
    );

  expect(styles).toEqual([
    { animation: "fade-up", duration: "0.4s", delay: 0 },
    { animation: "fade-in", duration: "0.4s", delay: 70 },
    { animation: "scale-in", duration: "0.4s", delay: 140 },
    { animation: "none", duration: "0.15s", delay: 210 },
    { animation: "none", duration: "0.25s", delay: 280 },
    { animation: "none", duration: "0.4s", delay: 350 },
    { animation: "none", duration: "0.15s", delay: 420 },
    { animation: "fade-up", duration: "0.4s", delay: 490 },
    { animation: "fade-up", duration: "0.4s", delay: 490 },
  ]);

  const easing = (text: string) =>
    page
      .getByText(text, { exact: true })
      .evaluate(
        (element) => getComputedStyle(element).transitionTimingFunction,
      );
  expect(await easing("fast")).toBe("cubic-bezier(0.16, 1, 0.3, 1)");
  expect(await easing("base")).toBe("cubic-bezier(0.65, 0, 0.35, 1)");
  expect(await easing("slow")).toMatch(/^linear\(/);

  await expect(page.getByText("nested", { exact: true })).toHaveCSS(
    "transition-duration",
    "0.15s",
  );
});

test("a finished entrance leaves the element free for hover effects", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  await addSamples(page);

  const { before, after } = await page
    .locator("#motion-samples > .animate-fade-up")
    .first()
    .evaluate(async (element) => {
      const animations = element.getAnimations();
      await Promise.all(animations.map(({ finished }) => finished));
      return {
        before: animations.length,
        after: element.getAnimations().length,
      };
    });
  expect(before).toBe(1);
  expect(after).toBe(0);
});

test("reduced motion overrides smooth scrolling and endless animations", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");

  const styles = await page.locator("html").evaluate((element: HTMLElement) => {
    element.style.scrollBehavior = "smooth";
    element.style.animationIterationCount = "infinite";
    const { scrollBehavior, animationIterationCount } =
      getComputedStyle(element);
    return { scrollBehavior, animationIterationCount };
  });

  expect(styles).toEqual({
    scrollBehavior: "auto",
    animationIterationCount: "1",
  });
});

const heroLines = (page: Page) =>
  page.locator("main .stagger", { has: page.locator("h1") }).locator("> *");

test("hero lines fade up one after another", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");

  const lines = await heroLines(page).evaluateAll((elements) =>
    elements.map((element) => {
      const { animationName, animationDelay } = getComputedStyle(element);
      return {
        animation: animationName,
        delay: Math.round(parseFloat(animationDelay) * 1000),
      };
    }),
  );
  expect(lines).toEqual(
    [0, 70, 140, 210, 280].map((delay) => ({ animation: "fade-up", delay })),
  );
  await expect(heroLines(page)).toHaveText([
    profile.name,
    `also known as ${profile.alias}`,
    `${profile.role} in ${profile.location}`,
    profile.summary,
    "Download CV (PDF)",
  ]);
});

test("hero shows in its final state with prefers-reduced-motion: reduce", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");

  // The animations still run, for 0.01ms, so give them a frame to end.
  await page.evaluate(
    () =>
      new Promise((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(resolve)),
      ),
  );
  const lines = await heroLines(page).evaluateAll((elements) =>
    elements.map((element) => {
      const { opacity, transform } = getComputedStyle(element);
      return { opacity, transform };
    }),
  );
  expect(lines).toEqual(Array(4).fill({ opacity: "1", transform: "none" }));
});
