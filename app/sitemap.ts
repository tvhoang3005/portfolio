import type { MetadataRoute } from "next";
import { getCaseStudies } from "@/lib/case-studies";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/projects"];
  const studies = getCaseStudies();
  if (studies.length > 0) {
    paths.push(
      "/case-studies",
      ...studies.map(({ slug }) => `/case-studies/${slug}`),
    );
  }

  return paths.map((path) => ({ url: `${siteUrl}${path}` }));
}
