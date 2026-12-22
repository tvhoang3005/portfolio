import { expect, test, vi } from "vitest";
import Image, {
  generateStaticParams,
} from "@/app/case-studies/[slug]/opengraph-image";

const createOgImage = vi.hoisted(() => vi.fn());
vi.mock("@/lib/og-image", () => ({
  createOgImage,
  ogImageSize: {},
  ogImageType: "",
}));
vi.mock("@/lib/case-studies", () => ({
  getCaseStudies: () => [
    { slug: "one", title: "Title one", summary: "Summary one" },
    { slug: "two", title: "Title two", summary: "Summary two" },
  ],
}));

test("each case study gets an image with its own title", async () => {
  expect(generateStaticParams()).toEqual([{ slug: "one" }, { slug: "two" }]);

  await Image({ params: Promise.resolve({ slug: "two" }) });

  expect(createOgImage).toHaveBeenCalledExactlyOnceWith({
    label: "Case study",
    title: "Title two",
  });
});
