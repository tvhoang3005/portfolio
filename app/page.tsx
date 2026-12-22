import type { Metadata } from "next";
import { Experience } from "@/components/home/experience";
import { FeaturedCaseStudies } from "@/components/home/featured-case-studies";
import { Hero } from "@/components/home/hero";
import { Section } from "@/components/home/section";
import { Skills } from "@/components/home/skills";
import { PageTransition } from "@/components/layout/page-transition";
import { about, profile } from "@/content/profile";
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
      <div className="flex flex-col gap-16 sm:gap-20">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personJsonLd).replaceAll("<", "\\u003c"),
          }}
        />
        <Hero />
        <Section title="About">
          <div className="flex max-w-text flex-col gap-4">
            {about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </Section>
        <Experience />
        <FeaturedCaseStudies />
        <Skills />
      </div>
    </PageTransition>
  );
}
