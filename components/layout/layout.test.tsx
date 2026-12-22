import { render, screen, within } from "@testing-library/react";
import { beforeEach, expect, test, vi } from "vitest";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { SkipLink } from "@/components/layout/skip-link";
import { stubSystemTheme } from "@/lib/test-utils";

const pathname = vi.hoisted(() => ({ value: "/" }));
vi.mock("next/navigation", () => ({ usePathname: () => pathname.value }));

beforeEach(() => {
  pathname.value = "/";
  stubSystemTheme("light");
});

function homeNavLink() {
  const nav = screen.getByRole("navigation", { name: "Main" });
  return within(nav).getByRole("link", { name: "Home" });
}

test("header navigation marks the current page", () => {
  render(<SiteHeader />);

  expect(screen.getByRole("banner")).toBeInTheDocument();
  expect(homeNavLink()).toHaveAttribute("aria-current", "page");
});

test("header navigation does not mark Home on other pages", () => {
  pathname.value = "/elsewhere";
  render(<SiteHeader />);

  expect(homeNavLink()).not.toHaveAttribute("aria-current");
});

test("footer links to GitHub", () => {
  render(<SiteFooter />);

  const footer = screen.getByRole("contentinfo");
  expect(within(footer).getByRole("link", { name: "GitHub" })).toHaveAttribute(
    "href",
    "https://github.com/tvhoang3005",
  );
});

test("skip link targets the main content", () => {
  render(<SkipLink />);

  expect(screen.getByRole("link", { name: "Skip to content" })).toHaveAttribute(
    "href",
    "#main",
  );
});
