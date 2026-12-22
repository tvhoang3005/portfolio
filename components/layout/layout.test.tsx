import { render, screen, within } from "@testing-library/react";
import { beforeEach, expect, test, vi } from "vitest";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { SkipLink } from "@/components/layout/skip-link";
import { stubSystemTheme } from "@/lib/test-utils";

const pathname = vi.hoisted(() => ({ value: "/" }));
const getCaseStudies = vi.hoisted(() => vi.fn((): unknown[] => []));
vi.mock("@/lib/case-studies", () => ({ getCaseStudies }));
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

test("header navigation links to projects", () => {
  pathname.value = "/projects";
  render(<SiteHeader />);

  const link = screen.getByRole("link", { name: "Projects" });
  expect(link).toHaveAttribute("href", "/projects");
  expect(link).toHaveAttribute("aria-current", "page");
});

test("header navigation lists case studies only when there are some", () => {
  getCaseStudies.mockReturnValue([]);
  const { unmount } = render(<SiteHeader />);
  expect(screen.queryByRole("link", { name: "Case studies" })).toBeNull();
  unmount();

  getCaseStudies.mockReturnValue([{}]);
  pathname.value = "/case-studies/a-study";
  render(<SiteHeader />);
  const link = screen.getByRole("link", { name: "Case studies" });
  expect(link).toHaveAttribute("href", "/case-studies");
  expect(link).toHaveAttribute("aria-current", "true");
  expect(homeNavLink()).not.toHaveAttribute("aria-current");
});

test("footer links to GitHub, LinkedIn and email", () => {
  render(<SiteFooter />);

  const footer = screen.getByRole("contentinfo");
  const links = within(footer)
    .getAllByRole("link")
    .map((link) => [link.textContent, link.getAttribute("href")]);

  expect(links).toEqual([
    ["GitHub", "https://github.com/tvhoang3005"],
    ["LinkedIn", "https://linkedin.com/in/hoang-truong-349128204"],
    ["Email", "mailto:tvhoang3005@gmail.com"],
  ]);
});

test("skip link targets the main content", () => {
  render(<SkipLink />);

  expect(screen.getByRole("link", { name: "Skip to content" })).toHaveAttribute(
    "href",
    "#main",
  );
});
