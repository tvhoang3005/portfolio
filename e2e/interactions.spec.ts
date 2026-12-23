import { expect, test, type Locator, type Page } from "@playwright/test";
import { expectAccessible } from "./axe";
import { pages } from "./pages.mjs";
import { openWithTheme, themes } from "./themes";

// Keeps transitions short; look() waits for them to end.
test.use({ contextOptions: { reducedMotion: "reduce" } });

const look = (locator: Locator, pseudo?: string) =>
  locator.evaluate(async (element, name) => {
    await new Promise((resolve) =>
      requestAnimationFrame(() => requestAnimationFrame(resolve)),
    );
    await Promise.all(
      element
        .getAnimations({ subtree: true })
        .filter((animation) => animation instanceof CSSTransition)
        .map(({ finished }) => finished.catch(() => undefined)),
    );
    const style = getComputedStyle(element, name);
    return {
      color: style.color,
      background: style.backgroundColor,
      backgroundSize: style.backgroundSize,
      border: style.borderColor,
      decoration: style.textDecorationLine,
      opacity: style.opacity,
      scale: style.scale,
      translate: style.translate,
    };
  }, pseudo);

const card = (page: Page) => page.getByRole("article").first();
const cvButton = (page: Page) =>
  page.getByRole("main").getByRole("link", { name: "Download CV (PDF)" });

test("a card lifts and gets a stronger border on hover and on focus inside", async ({
  page,
}) => {
  await page.goto("/case-studies");
  const resting = await look(card(page));

  await card(page).hover();
  const hovered = await look(card(page));
  expect(hovered.translate).toBe("0px -4px");
  expect(hovered.border).not.toBe(resting.border);

  await page.mouse.move(0, 0);
  expect(await look(card(page))).toEqual(resting);

  await card(page).getByRole("link").focus();
  expect(await look(card(page))).toEqual(hovered);
});

test("a lifted card is still under a mouse on its bottom edge", async ({
  page,
}) => {
  await page.goto("/case-studies");
  await card(page).scrollIntoViewIfNeeded();
  const box = await card(page).boundingBox();
  if (!box) throw new Error("The card isn't visible");

  await card(page).hover();
  expect((await look(card(page))).translate).toBe("0px -4px");
  const isUnderMouse = await card(page).evaluate(
    (element, { x, y }) => element.contains(document.elementFromPoint(x, y)),
    { x: box.x + box.width / 2, y: box.y + box.height - 1 },
  );
  expect(isUnderMouse).toBe(true);
});

test("a card doesn't react to a mouse just below it", async ({ page }) => {
  await page.goto("/case-studies");
  const isUnderMouse = await card(page).evaluate((element) => {
    element.scrollIntoView({ block: "center" });
    const { left, bottom } = element.getBoundingClientRect();
    return element.contains(document.elementFromPoint(left + 50, bottom + 2));
  });
  expect(isUnderMouse).toBe(false);
});

test("the spotlight follows the mouse", async ({ page }) => {
  await page.goto("/case-studies");
  expect((await look(card(page), "::before")).opacity).toBe("0");

  const readPosition = () =>
    card(page).evaluate((element) => [
      element.style.getPropertyValue("--x"),
      element.style.getPropertyValue("--y"),
    ]);
  await card(page).hover({ position: { x: 40, y: 30 } });
  expect((await look(card(page), "::before")).opacity).toBe("1");
  const first = (await readPosition()).map(parseFloat);
  expect(first[0]).toBeCloseTo(40, -1);
  expect(first[1]).toBeCloseTo(30, -1);

  await card(page).hover({ position: { x: 200, y: 90 } });
  const second = (await readPosition()).map(parseFloat);
  expect(second[0] - first[0]).toBeCloseTo(160, -1);
  expect(second[1] - first[1]).toBeCloseTo(60, -1);
});

test.describe("on a touch screen", () => {
  test.use({ hasTouch: true, isMobile: true });

  test("a card has no spotlight", async ({ page }) => {
    await page.goto("/case-studies");
    await card(page).tap({ position: { x: 10, y: 10 } });
    expect((await look(card(page), "::before")).opacity).toBe("0");
  });
});

test("a button changes colour on hover and shrinks when pressed", async ({
  page,
}) => {
  await page.goto("/");
  const resting = await look(cvButton(page));

  await cvButton(page).hover();
  const hovered = await look(cvButton(page));
  expect(hovered.background).not.toBe(resting.background);
  expect(hovered.decoration).toBe("none");

  await page.mouse.down();
  expect((await look(cvButton(page))).scale).toBe("0.98");
});

test("a disabled button doesn't react", async ({ page }) => {
  await page.goto("/");
  // No page has a button component that can be disabled, so borrow its classes.
  await cvButton(page).evaluate((link) => {
    const button = document.createElement("button");
    button.className = link.className;
    button.textContent = "Disabled";
    button.disabled = true;
    link.after(button);
  });
  const button = page.getByRole("button", { name: "Disabled" });
  const resting = await look(button);

  await button.hover({ force: true });
  await page.mouse.down();
  expect(await look(button)).toEqual(resting);
});

test("a link's thick underline draws on hover and keyboard focus", async ({
  page,
}) => {
  await page.goto("/");
  const link = page.getByRole("link", { name: "See all case studies" });
  const resting = await look(link);
  expect(resting.backgroundSize).toBe("0% 2px");
  expect(resting.decoration).toBe("underline");

  await link.hover();
  const hovered = await look(link);
  expect(hovered.backgroundSize).toBe("100% 2px");
  expect(hovered.decoration).toBe("underline");

  await page.mouse.move(0, 0);
  await link.focus();
  expect((await look(link)).backgroundSize).toBe("100% 2px");
});

test("hover changes are animated", async ({ page }) => {
  await page.goto("/");
  const properties = (locator: Locator) =>
    locator.evaluate((element) =>
      getComputedStyle(element).transitionProperty.split(", "),
    );

  expect(await properties(cvButton(page))).toEqual(
    expect.arrayContaining(["background-color", "scale"]),
  );
  expect(
    await properties(page.getByRole("link", { name: "See all case studies" })),
  ).toContain("background-size");

  await page.goto("/case-studies");
  expect(await properties(card(page))).toEqual(
    expect.arrayContaining(["border-color", "translate"]),
  );
});

test("a link's thick underline continues across lines", async ({ page }) => {
  await page.goto("/");
  const link = page.getByRole("link", { name: "See all case studies" });
  const wrapped = await link.evaluate((element) => {
    element.parentElement!.style.width = "6rem";
    const { display, boxDecorationBreak } = getComputedStyle(element);
    return {
      display,
      boxDecorationBreak,
      lines: element.getClientRects().length,
    };
  });
  expect(wrapped).toMatchObject({
    display: "inline",
    boxDecorationBreak: "slice",
  });
  expect(wrapped.lines).toBeGreaterThan(1);
});

test("a link still reacts in high-contrast mode", async ({ page }) => {
  await page.emulateMedia({ forcedColors: "active", reducedMotion: "reduce" });
  await page.goto("/");
  const link = page.getByRole("link", { name: "See all case studies" });
  await expect(link).toHaveCSS("text-decoration-thickness", "1px");
  await link.hover();
  await expect(link).toHaveCSS("text-decoration-thickness", "2px");
});

test("opening a case study closes the one before it", async ({ page }) => {
  await page.goto("/");
  const rows = page.locator("details");
  const open = () =>
    rows.evaluateAll((elements) =>
      elements.map((element) => (element as HTMLDetailsElement).open),
    );
  expect(await open()).toEqual([true, false, false, false]);

  await rows.nth(2).locator("summary").click();
  expect(await open()).toEqual([false, false, true, false]);
  await expect(rows.nth(2).getByRole("link")).toBeVisible();

  await rows.nth(1).locator("summary").focus();
  await page.keyboard.press("Enter");
  expect(await open()).toEqual([false, true, false, false]);
});

test("the header links scroll to their sections", async ({ page }) => {
  await page.goto("/");
  for (const name of ["Experience", "Skills"]) {
    await page.getByRole("banner").getByRole("link", { name }).click();
    await expect(page.getByRole("region", { name })).toBeInViewport();
    await expect(page).toHaveURL(`/#${name.toLowerCase()}`);
  }
});

for (const width of [320, 360, 768, 1280]) {
  test(`nothing is wider than a ${width}px screen`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    for (const path of [...pages, "/not-a-page"]) {
      await page.goto(path);
      const overflow = await page.evaluate(
        () =>
          document.documentElement.scrollWidth -
          document.documentElement.clientWidth,
      );
      expect(overflow, path).toBe(0);
    }
  });
}

const caseStudy = pages.find((path) => path.startsWith("/case-studies/"));
if (!caseStudy) throw new Error("The sitemap lists no case study");

for (const path of ["/", "/case-studies", caseStudy, "/not-a-page"]) {
  for (const theme of themes) {
    test(`${path}: every link and button reacts and keeps its contrast, ${theme}`, async ({
      page,
    }) => {
      test.slow();
      await openWithTheme(page, theme);
      await page.goto(path);
      // A press must not navigate away.
      await page.evaluate(() =>
        document.addEventListener("click", (event) => event.preventDefault(), {
          capture: true,
        }),
      );

      const elements = await page.locator("a:visible, button:visible").all();
      expect(elements.length).toBeGreaterThan(5);

      for (const element of elements) {
        const name = await element.evaluate((node) => node.outerHTML);
        // It only shows while it has focus.
        if (name.includes("Skip to content")) await element.focus();
        else await element.scrollIntoViewIfNeeded();
        const resting = await look(element);

        await element.hover();
        const hovered = await look(element);
        expect(hovered, `hover: ${name}`).not.toEqual(resting);
        await expectAccessible(page, {
          rules: ["color-contrast"],
          message: `contrast: ${name}`,
        });

        await page.mouse.down();
        expect(await look(element), `press: ${name}`).not.toEqual(hovered);
        await page.mouse.move(0, 0);
        await page.mouse.up();

        await page.keyboard.press("Shift");
        await element.focus();
        await expect(element, `focus: ${name}`).toHaveCSS(
          "outline-style",
          "solid",
        );
        await element.blur();
      }
    });
  }
}

test("the footer copies the email address", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/");
  const footer = page.getByRole("contentinfo");
  await footer
    .getByRole("button", { name: "tvhoang3005@gmail.com Copy" })
    .click();

  await expect(footer.getByText("Copied!")).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    "tvhoang3005@gmail.com",
  );
  await expect(footer.getByText("Copied!")).toBeHidden();
});
