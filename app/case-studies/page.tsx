import { CaseStudyCard } from "@/components/case-studies/case-study-card";
import { PageTransition } from "@/components/layout/page-transition";
import { Container, SectionHeading } from "@/components/ui";
import { getCaseStudies } from "@/lib/case-studies";
import { pageMetadata } from "@/lib/metadata";

const description =
  "How I approached real frontend problems, and what I learned.";

export const metadata = pageMetadata({
  title: "Case studies",
  description,
  path: "/case-studies",
});

export default function CaseStudiesPage() {
  const studies = getCaseStudies();

  return (
    <PageTransition>
      <Container>
        <div className="py-10 sm:py-16">
          <div className="max-w-text">
            <SectionHeading level={1}>Case studies</SectionHeading>
            <p className="mt-4 text-lead text-muted">{description}</p>
          </div>
          {studies.length === 0 ? (
            <p className="mt-10">No case studies yet.</p>
          ) : (
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {studies.map((study) => (
                <CaseStudyCard key={study.slug} study={study} />
              ))}
            </div>
          )}
        </div>
      </Container>
    </PageTransition>
  );
}
