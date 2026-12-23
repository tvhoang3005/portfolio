import { expect, test, type Page } from "@playwright/test";

/** The first case study on the home page, whose row starts open. */
const slug = "braze-partner-offers";
const detail = `/case-studies/${slug}`;
const titleName = `case-study-${slug}`;

type Transition = {
  /** Names of the elements that move from the old page to the new one. */
  morphs: string[];
  /** Whether the pages themselves fade out and in. */
  fades: boolean;
};

/** Pauses the next page transition partway and describes it. Null if there is none. */
const pauseTransition = (page: Page) =>
  page.evaluate(async () => {
    const pseudoOf = ({ effect }: Animation) =>
      (effect as KeyframeEffect).pseudoElement ?? "";
    const deadline = performance.now() + 1500;

    while (performance.now() < deadline) {
      const animations = document.getAnimations().filter(
        (item) =>
          pseudoOf(item).startsWith("::view-transition") &&
          // React hides the parts that don't change with animations of 0 ms.
          Number(item.effect!.getComputedTiming().duration) > 0,
      );
      if (animations.length > 0) {
        animations.forEach((animation) => {
          animation.pause();
          animation.currentTime = 100;
        });
        const names = (part: string) =>
          animations
            .map(pseudoOf)
            .filter((pseudo) => pseudo.startsWith(`::view-transition-${part}(`))
            .map((pseudo) => pseudo.replace(/^.*\(|\)$/g, ""));
        const added = names("new");
        const removed = names("old");
        return {
          morphs: names("group"),
          fades:
            added.some((name) => !removed.includes(name)) &&
            removed.some((name) => !added.includes(name)),
        };
      }
      await new Promise(requestAnimationFrame);
    }
    return null;
  }) as Promise<Transition | null>;

/** Ends the transition and waits until it's gone, so the next one isn't mistaken for it. */
const finishTransition = (page: Page) =>
  page.evaluate(async () => {
    document.getAnimations().forEach((animation) => animation.finish());
    while (document.documentElement.matches(":active-view-transition")) {
      await new Promise(requestAnimationFrame);
    }
  });

/** Runs a navigation and returns its transition, paused partway. */
async function pausedDuring(page: Page, navigate: () => Promise<unknown>) {
  const [transition] = await Promise.all([pauseTransition(page), navigate()]);
  return transition;
}

// goBack() waits for a page load, which these navigations don't have.
const back = (page: Page) => page.evaluate(() => history.back());
const forward = (page: Page) => page.evaluate(() => history.forward());

const open = (page: Page, path: string) =>
  page.goto(path, { waitUntil: "networkidle" });
const card = (page: Page) => page.locator(`main a[href="${detail}"]`);
/** The title a visitor sees for the case study on the home page or the index. */
const listedTitle = async (page: Page) =>
  (await page
    .locator(`main :is(details, article):has(a[href="${detail}"])`)
    .getByRole("heading")
    .textContent())!;
const heading = (page: Page) => page.getByRole("heading", { level: 1 });
const scrollY = (page: Page) => page.evaluate(() => Math.round(window.scrollY));

for (const start of ["/", "/case-studies"]) {
  test(`the title morphs from ${start} to the case study, and on Back and Forward`, async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on("pageerror", ({ message }) => errors.push(message));
    await open(page, start);
    const title = await listedTitle(page);
    await card(page).scrollIntoViewIfNeeded();
    const cardScroll = await scrollY(page);

    const steps = [
      { navigate: () => card(page).click(), path: detail, scroll: 0 },
      { navigate: () => back(page), path: start, scroll: cardScroll },
      { navigate: () => forward(page), path: detail, scroll: 0 },
    ];
    for (const { navigate, path, scroll } of steps) {
      const transition = await pausedDuring(page, navigate);
      expect(transition).toEqual({ morphs: [titleName], fades: true });

      await finishTransition(page);
      await expect(page).toHaveURL(path);
      expect(await scrollY(page)).toBe(scroll);
      if (path === detail) await expect(heading(page)).toHaveText(title);
      else await expect(card(page)).toBeVisible();
    }
    expect(errors).toEqual([]);
  });
}

test("the header stays still while the page changes", async ({ page }) => {
  await open(page, "/case-studies");
  // Its links change colour and underline to show the current page.
  const clip = (await page
    .getByRole("banner")
    .getByRole("link")
    .first()
    .boundingBox())!;
  const look = () => page.screenshot({ clip, animations: "allow" });
  const before = await look();

  for (const navigate of [() => card(page).click(), () => back(page)]) {
    expect(await pausedDuring(page, navigate)).not.toBeNull();
    expect((await look()).equals(before)).toBe(true);
    await finishTransition(page);
  }
});

test("titles have no name outside a navigation", async ({ page }) => {
  await open(page, "/case-studies");
  const names = () =>
    page.evaluate(() =>
      [...document.querySelectorAll("*")]
        .map((element) => getComputedStyle(element).viewTransitionName)
        .filter((name) => name !== "none" && name !== "root"),
    );
  expect(await names()).toEqual([]);

  await pausedDuring(page, () => card(page).click());
  await finishTransition(page);
  await pausedDuring(page, () => back(page));
  await finishTransition(page);
  await expect.poll(names).toEqual([]);
});

test("a click during the animation still works", async ({ page }) => {
  await open(page, "/case-studies");
  expect(await pausedDuring(page, () => card(page).click())).not.toBeNull();

  const { x, y, width, height } = (await page
    .getByRole("link", { name: "Hoang Truong" })
    .boundingBox())!;
  await page.mouse.click(x + width / 2, y + height / 2);
  await finishTransition(page);
  await expect(page).toHaveURL("/");
});

test("quick Back and Forward end on the right page", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", ({ message }) => errors.push(message));
  await open(page, "/");
  await page.getByRole("link", { name: "See all case studies" }).click();
  await expect(page).toHaveURL("/case-studies");
  await card(page).click();
  await expect(page).toHaveURL(detail);

  for (const pause of [0, 20, 150]) {
    await back(page);
    await page.waitForTimeout(pause);
    await back(page);
    await expect(page).toHaveURL("/");
    await expect(heading(page)).not.toHaveText("Case studies");
    await expect(card(page)).toBeVisible();

    await forward(page);
    await page.waitForTimeout(pause);
    await back(page);
    await page.waitForTimeout(pause);
    await forward(page);
    await expect(page).toHaveURL("/case-studies");
    await expect(heading(page)).toHaveText("Case studies");

    await forward(page);
    await expect(page).toHaveURL(detail);
    await expect(heading(page)).not.toHaveText("Case studies");
  }
  expect(errors).toEqual([]);
});

test("Back to an entry from the skip link doesn't hang", async ({ page }) => {
  await open(page, "/case-studies");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL("/case-studies#main");
  await card(page).click();
  await expect(page).toHaveURL(detail);
  await page.waitForTimeout(600);

  await back(page);
  await expect(page).toHaveURL("/case-studies#main");
  await expect
    .poll(() => page.evaluate(() => window.navigation.transition))
    .toBeNull();
});

test("quick Back presses don't change the entry from the skip link", async ({
  page,
}) => {
  await open(page, "/case-studies");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL("/case-studies#main");
  await card(page).click();
  await expect(page).toHaveURL(detail);
  await page.getByRole("link", { name: "Hoang Truong" }).click();
  await expect(page).toHaveURL("/");
  await page.waitForTimeout(600);

  await page.evaluate(() => {
    addEventListener("popstate", () => setTimeout(() => history.back()), {
      once: true,
    });
    history.back();
  });
  await expect(page).toHaveURL("/case-studies#main");
  await page.waitForTimeout(600);
  expect(await page.evaluate(() => history.state)).toBeNull();
});

test("reduced motion turns the animation off", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await open(page, "/case-studies");

  expect(await pausedDuring(page, () => card(page).click())).toBeNull();
  await expect(page).toHaveURL(detail);
  expect(await pausedDuring(page, () => back(page))).toBeNull();
  await expect(card(page)).toBeVisible();
});

for (const missing of ["startViewTransition", "navigation"]) {
  test(`navigation works in a browser without ${missing}`, async ({ page }) => {
    await page.addInitScript((name) => {
      const owner =
        name === "navigation" ? window : (Document.prototype as object);
      Object.defineProperty(owner, name, { value: undefined });
      if (name === "startViewTransition") CSS.supports = () => false;
    }, missing);
    await open(page, "/");
    const title = await listedTitle(page);
    await card(page).scrollIntoViewIfNeeded();
    const cardScroll = await scrollY(page);
    expect(cardScroll).toBeGreaterThan(0);

    await card(page).click();
    await expect(heading(page)).toHaveText(title);
    const caseStudyEnd = await page.evaluate(
      () => document.documentElement.scrollHeight - window.innerHeight,
    );
    await back(page);
    await expect(card(page)).toBeVisible();
    // These browsers can restore the position while the case study still shows, so a slow
    // one may stop where that page ends.
    await expect
      .poll(async () =>
        [cardScroll, caseStudyEnd].includes(await scrollY(page)),
      )
      .toBe(true);
    await forward(page);
    await expect(heading(page)).toHaveText(title);
  });
}
