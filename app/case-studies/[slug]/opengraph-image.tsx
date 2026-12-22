import { notFound } from "next/navigation";
import { getCaseStudies } from "@/lib/case-studies";
import { createOgImage, ogImageSize, ogImageType } from "@/lib/og-image";
import { siteName } from "@/lib/site";

export const size = ogImageSize;
export const contentType = ogImageType;
export const alt = `Case study by ${siteName}`;
export const dynamicParams = false;

export function generateStaticParams() {
  return getCaseStudies().map(({ slug }) => ({ slug }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getCaseStudies().find((item) => item.slug === slug);
  if (!study) notFound();

  return createOgImage({ label: "Case study", title: study.title });
}
