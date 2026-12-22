import { CaseStudyCard } from "@/components/case-studies/case-study-card";
import { Section } from "@/components/home/section";
import { Link } from "@/components/ui";
import { getCaseStudies } from "@/lib/case-studies";

const MAX_FEATURED = 4;

export function FeaturedCaseStudies() {
  const studies = getCaseStudies().slice(0, MAX_FEATURED);
  if (studies.length === 0) return null;

  return (
    <Section title="Case studies">
      <div className="grid gap-6 md:grid-cols-2">
        {studies.map((study) => (
          <CaseStudyCard key={study.slug} study={study} headingLevel={3} />
        ))}
      </div>
      <p className="mt-6">
        <Link href="/case-studies">See all case studies</Link>
      </p>
    </Section>
  );
}
