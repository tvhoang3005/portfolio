import { expect, test } from "vitest";
import { metadata as caseStudies } from "@/app/case-studies/page";
import { metadata as home } from "@/app/page";

test.each([
  ["/", home],
  ["/case-studies", caseStudies],
])("%s has its own canonical URL and sharing tags", (path, metadata) => {
  const { description } = metadata;

  expect(description).toBeTruthy();
  expect(metadata).toMatchObject({
    alternates: { canonical: path },
    openGraph: { url: path, description },
    twitter: { card: "summary_large_image", description },
  });
});

test("the home page title doesn't repeat the site name", () => {
  expect(home.title).toEqual({
    absolute: "Hoang Truong – Senior Frontend Engineer",
  });
});
