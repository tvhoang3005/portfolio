import { expect, test, type Page } from "@playwright/test";

test.use({ colorScheme: "light" });

const toggle = (page: Page) => page.getByRole("button", { name: "Dark theme" });

/** Pauses the circle on its first frame. Call it before the click, so it can't start too late. */
const pauseReveal = (page: Page) =>
  page.evaluate(async () => {
    const nextFrame = () => new Promise(requestAnimationFrame);
    for (let frame = 0; frame < 300; frame++) {
      const animations = document
        .getAnimations()
        .filter(({ effect }) =>
          (effect as KeyframeEffect).pseudoElement?.startsWith(
            "::view-transition",
          ),
        );
      if (animations.length > 0) {
        animations.forEach((animation) => animation.pause());
        return animations.map((animation) => {
          const effect = animation.effect as KeyframeEffect;
          return {
            target: effect.pseudoElement,
            duration: effect.getComputedTiming().duration,
            from: effect.getKeyframes()[0].clipPath,
          };
        });
      }
      await nextFrame();
    }
    return [];
  });

const finishReveal = (page: Page) =>
  page.evaluate(() =>
    document.getAnimations().forEach((animation) => animation.finish()),
  );

const settled = (page: Page) =>
  expect(page.locator("html")).not.toHaveAttribute("data-theme-switching");

for (const input of ["mouse", "keyboard"]) {
  test(`the new theme spreads from the toggle, by ${input}`, async ({
    page,
  }) => {
    await page.goto("/");
    const box = (await toggle(page).boundingBox())!;

    const reveal = pauseReveal(page);
    if (input === "mouse") {
      // Off centre, because the circle starts at the centre either way.
      await toggle(page).click({ position: { x: 5, y: 5 } });
    } else {
      await toggle(page).focus();
      await page.keyboard.press("Enter");
    }

    const animations = await reveal;
    expect(animations).toHaveLength(1);
    expect(animations[0]).toMatchObject({
      target: "::view-transition-new(root)",
      duration: 400,
    });
    const [x, y] = animations[0]
      .from!.toString()
      .match(/at ([\d.]+)px ([\d.]+)px/)!
      .slice(1)
      .map(Number);
    expect(x).toBeCloseTo(box.x + box.width / 2, 0);
    expect(y).toBeCloseTo(box.y + box.height / 2, 0);

    await finishReveal(page);
    await settled(page);
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    await expect(toggle(page)).toHaveAttribute("aria-pressed", "true");
  });
}

test("quick clicks each switch the theme", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", ({ message }) => errors.push(message));
  await page.goto("/");
  const { x, y, width, height } = (await toggle(page).boundingBox())!;
  const click = () => page.mouse.click(x + width / 2, y + height / 2);

  for (const pause of [30, 200]) {
    await click();
    await page.waitForTimeout(pause);
    await click();
    await settled(page);
    await expect(toggle(page)).toHaveAttribute("aria-pressed", "false");
  }

  await click();
  await page.waitForTimeout(50);
  await click();
  await page.waitForTimeout(50);
  await click();
  await settled(page);
  await expect(toggle(page)).toHaveAttribute("aria-pressed", "true");
  expect(errors).toEqual([]);
});

test("a press that outlasts the reveal still switches the theme", async ({
  page,
}) => {
  await page.goto("/");
  const reveal = pauseReveal(page);
  await toggle(page).click();
  await reveal;

  // The press starts a second reveal, which ends before the release.
  await page.mouse.down();
  await settled(page);
  await page.mouse.up();
  await expect(toggle(page)).toHaveAttribute("aria-pressed", "false");
  await settled(page);
});

test.describe("on a touch screen", () => {
  test.use({ hasTouch: true });

  for (const release of ["at once", "after the reveal"]) {
    test(`a tap during the reveal switches once, released ${release}`, async ({
      page,
    }) => {
      await page.goto("/");
      const { x, y, width, height } = (await toggle(page).boundingBox())!;
      const point = { x: x + width / 2, y: y + height / 2 };
      const touch = await page.context().newCDPSession(page);

      const reveal = pauseReveal(page);
      await page.touchscreen.tap(point.x, point.y);
      await reveal;

      await touch.send("Input.dispatchTouchEvent", {
        type: "touchStart",
        touchPoints: [point],
      });
      if (release === "after the reveal") await settled(page);
      await touch.send("Input.dispatchTouchEvent", {
        type: "touchEnd",
        touchPoints: [],
      });
      // Leaves time for a second, unwanted switch.
      await page.waitForTimeout(600);
      await settled(page);
      await expect(toggle(page)).toHaveAttribute("aria-pressed", "false");

      await page.touchscreen.tap(point.x, point.y);
      await settled(page);
      await expect(toggle(page)).toHaveAttribute("aria-pressed", "true");
    });
  }
});

test("a click elsewhere during the reveal doesn't switch the theme", async ({
  page,
}) => {
  await page.goto("/");
  const reveal = pauseReveal(page);
  await toggle(page).click();
  await reveal;
  await page.mouse.click(300, 400);
  await finishReveal(page);
  await settled(page);
  await expect(toggle(page)).toHaveAttribute("aria-pressed", "true");
});

for (const reducedMotion of ["no-preference", "reduce"] as const) {
  test(`the page changes colour together and stays in place, motion: ${reducedMotion}`, async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion });
    await page.goto("/case-studies");

    const result = await toggle(page).evaluate(async (button) => {
      const lateColours: string[] = [];
      document.addEventListener("transitionrun", ({ target, propertyName }) =>
        lateColours.push(`${(target as Element).tagName} ${propertyName}`),
      );
      let shift = 0;
      new PerformanceObserver((list) =>
        list.getEntries().forEach((entry) => {
          shift += (entry as PerformanceEntry & { value: number }).value;
        }),
      ).observe({ type: "layout-shift" });

      const background = () => getComputedStyle(document.body).backgroundColor;
      const before = background();
      (button as HTMLElement).click();
      const switchedAtOnce = background() !== before;
      await new Promise((resolve) => setTimeout(resolve, 900));
      return {
        lateColours,
        shift,
        switchedAtOnce,
        switched: background() !== before,
      };
    });

    expect(result).toEqual({
      lateColours: [],
      shift: 0,
      switchedAtOnce: reducedMotion === "reduce",
      switched: true,
    });
    await settled(page);
  });
}

test("other view transitions don't use the circle", async ({ page }) => {
  await page.goto("/");
  const reveal = pauseReveal(page);
  await page.evaluate(() => void document.startViewTransition(() => {}));
  const animations = await reveal;
  expect(animations.length).toBeGreaterThan(0);
  expect(animations.map(({ from }) => from).filter(Boolean)).toEqual([]);
});
