import { CaseStudyDisclosure } from "@/components/case-studies/case-study-disclosure";
import { Section } from "@/components/home/section";
import { Link } from "@/components/ui";
import { getCaseStudies } from "@/lib/case-studies";

const MAX_FEATURED = 4;

export function FeaturedCaseStudies() {
  const studies = getCaseStudies().slice(0, MAX_FEATURED);
  if (studies.length === 0) return null;

  return (
    <Section title="Case studies">
      <div className="border-b-3 border-foreground">
        {studies.map((study, index) => (
          <CaseStudyDisclosure
            key={study.slug}
            study={study}
            isOpen={index === 0}
          />
        ))}
      </div>
      <p className="mt-8 font-bold">
        <Link href="/case-studies">See all case studies</Link>
      </p>
    </Section>
  );
}
