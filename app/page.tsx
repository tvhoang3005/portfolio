import { Experience } from "@/components/home/experience";
import { FeaturedCaseStudies } from "@/components/home/featured-case-studies";
import { FeaturedProjects } from "@/components/home/featured-projects";
import { Hero } from "@/components/home/hero";
import { Section } from "@/components/home/section";
import { Skills } from "@/components/home/skills";
import { about } from "@/content/profile";

export default function HomePage() {
  return (
    <div className="flex flex-col gap-16 sm:gap-20">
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
      <FeaturedProjects />
      <Skills />
    </div>
  );
}
