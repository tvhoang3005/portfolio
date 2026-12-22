import type { Metadata } from "next";
import { profile } from "@/content/profile";
import { footerLinks, siteName, siteUrl } from "@/lib/site";

type PageMetadata = {
  title: string;
  description: string;
  path: `/${string}`;
  type?: "website" | "article";
};

export function pageMetadata({
  title,
  description,
  path,
  type = "website",
}: PageMetadata): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      siteName,
      locale: "en_US",
      title,
      description,
      url: path,
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  url: siteUrl,
  sameAs: footerLinks
    .map(({ href }) => href)
    .filter((href) => href.startsWith("https://")),
};
