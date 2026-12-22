import type { Metadata } from "next";
import { Experience } from "@/components/home/experience";
import { FeaturedCaseStudies } from "@/components/home/featured-case-studies";
import { Hero } from "@/components/home/hero";
import { Skills } from "@/components/home/skills";
import { PageTransition } from "@/components/layout/page-transition";
import { profile } from "@/content/profile";
import { pageMetadata, personJsonLd } from "@/lib/metadata";
import { homeTitle } from "@/lib/site";

export const metadata: Metadata = {
  ...pageMetadata({
    title: homeTitle,
    description: profile.summary,
    path: "/",
  }),
  title: { absolute: homeTitle },
};

export default function HomePage() {
  return (
    <PageTransition>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personJsonLd).replaceAll("<", "\\u003c"),
        }}
      />
      <Hero />
      <Experience />
      <Skills />
      <FeaturedCaseStudies />
    </PageTransition>
  );
}
