import { expect, test } from "vitest";
import { pageMetadata } from "@/lib/metadata";

test("builds matching search, canonical and sharing metadata", () => {
  expect(
    pageMetadata({
      title: "Case studies",
      description: "What I learned",
      path: "/case-studies",
    }),
  ).toEqual({
    title: "Case studies",
    description: "What I learned",
    alternates: { canonical: "/case-studies" },
    openGraph: {
      type: "website",
      siteName: "Hoang Truong",
      locale: "en_US",
      title: "Case studies",
      description: "What I learned",
      url: "/case-studies",
    },
    twitter: {
      card: "summary_large_image",
      title: "Case studies",
      description: "What I learned",
    },
  });
});
