import { beforeEach, expect, test, vi } from "vitest";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";

const getCaseStudies = vi.hoisted(() => vi.fn<() => { slug: string }[]>());
vi.mock("@/lib/case-studies", () => ({ getCaseStudies }));

const site = "https://jordantruong.vercel.app";

beforeEach(() => {
  getCaseStudies.mockReturnValue([{ slug: "one" }, { slug: "two" }]);
});

test("the sitemap lists every published page", () => {
  expect(sitemap().map(({ url }) => url)).toEqual([
    `${site}/`,
    `${site}/projects`,
    `${site}/case-studies`,
    `${site}/case-studies/one`,
    `${site}/case-studies/two`,
  ]);
});

test("the sitemap leaves out an empty case study index", () => {
  getCaseStudies.mockReturnValue([]);

  expect(sitemap().map(({ url }) => url)).toEqual([
    `${site}/`,
    `${site}/projects`,
  ]);
});

test("robots.txt allows crawling and links to the sitemap", () => {
  expect(robots()).toEqual({
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${site}/sitemap.xml`,
  });
});
