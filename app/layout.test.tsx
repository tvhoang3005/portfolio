import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, expect, test, vi } from "vitest";
import RootLayout from "@/app/layout";

// Next.js replaces this import at build time, so it does not work in Vitest.
vi.mock("next/font/google", () => ({ Geist: () => ({ variable: "geist" }) }));
vi.mock("next/navigation", () => ({ usePathname: () => "/" }));

vi.mock("@vercel/analytics/next", () => ({
  Analytics: () => <div data-testid="analytics" />,
}));

afterEach(() => vi.unstubAllEnvs());

test("wraps the page in one focusable main with a maximum width", () => {
  const html = renderToStaticMarkup(
    <RootLayout>
      <p>Page content</p>
    </RootLayout>,
  );
  const page = document.createElement("div");
  page.innerHTML = html;
  const mains = page.querySelectorAll("main");

  expect(mains).toHaveLength(1);
  expect(mains[0]).toHaveAttribute("id", "main");
  expect(mains[0]).toHaveAttribute("tabindex", "-1");
  expect(mains[0]).toHaveClass("max-w-page");
  expect(mains[0]).toHaveTextContent("Page content");
});

test("counts visits only on Vercel, where the analytics script exists", () => {
  const html = () => renderToStaticMarkup(<RootLayout>Page</RootLayout>);

  vi.stubEnv("VERCEL", undefined);
  expect(html()).not.toContain("analytics");

  vi.stubEnv("VERCEL", "1");
  expect(html()).toContain("analytics");
});
