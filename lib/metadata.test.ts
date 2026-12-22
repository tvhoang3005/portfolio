import { expect, test } from "vitest";
import { pageMetadata } from "@/lib/metadata";

test("builds matching search, canonical and sharing metadata", () => {
  expect(
    pageMetadata({
      title: "Projects",
      description: "What I built",
      path: "/projects",
    }),
  ).toEqual({
    title: "Projects",
    description: "What I built",
    alternates: { canonical: "/projects" },
    openGraph: {
      type: "website",
      siteName: "Hoang Truong",
      locale: "en_US",
      title: "Projects",
      description: "What I built",
      url: "/projects",
    },
    twitter: {
      card: "summary_large_image",
      title: "Projects",
      description: "What I built",
    },
  });
});
