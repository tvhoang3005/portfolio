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

function navLinks() {
  const nav = screen.getByRole("navigation", { name: "Main" });
  return within(nav)
    .getAllByRole("link")
    .map((link) => [link.textContent, link.getAttribute("href")]);
}

test("the home page's header links to its sections", () => {
  getCaseStudies.mockReturnValue([{}]);
  render(<SiteHeader />);

  expect(screen.getByRole("banner")).toBeInTheDocument();
  expect(navLinks()).toEqual([
    ["Experience", "#experience"],
    ["Skills", "#skills"],
    ["Case studies", "/case-studies"],
  ]);
});

test("other pages' header links home by name", () => {
  getCaseStudies.mockReturnValue([{}]);
  pathname.value = "/elsewhere";
  render(<SiteHeader />);

  expect(navLinks()).toEqual([
    ["Hoang Truong", "/"],
    ["Case studies", "/case-studies"],
  ]);
  for (const link of screen.getAllByRole("link")) {
    expect(link).not.toHaveAttribute("aria-current");
  }
});

test.each([
  ["/case-studies", "page"],
  ["/case-studies/a-study", "true"],
])("on %s, Case studies is marked as current: %s", (path, current) => {
  getCaseStudies.mockReturnValue([{}]);
  pathname.value = path;
  render(<SiteHeader />);

  expect(screen.getByRole("link", { name: "Case studies" })).toHaveAttribute(
    "aria-current",
    current,
  );
  expect(
    screen.getByRole("link", { name: "Hoang Truong" }),
  ).not.toHaveAttribute("aria-current");
});

test("header navigation lists case studies only when there are some", () => {
  getCaseStudies.mockReturnValue([]);
  render(<SiteHeader />);

  expect(screen.queryByRole("link", { name: "Case studies" })).toBeNull();
});

test("footer links to email, GitHub, LinkedIn and the CV", () => {
  render(<SiteFooter />);

  const footer = screen.getByRole("contentinfo");
  const links = within(footer)
    .getAllByRole("link")
    .map((link) => [link.textContent, link.getAttribute("href")]);

  expect(links).toEqual([
    ["Send an email", "mailto:tvhoang3005@gmail.com"],
    ["GitHub", "https://github.com/tvhoang3005"],
    ["LinkedIn", "https://linkedin.com/in/hoang-truong-349128204"],
    ["Download CV (PDF)", "/Hoang_Truong_Van_Senior_Frontend_Engineer_CV.pdf"],
  ]);
});

test("skip link targets the main content", () => {
  render(<SkipLink />);

  expect(screen.getByRole("link", { name: "Skip to content" })).toHaveAttribute(
    "href",
    "#main",
  );
});
