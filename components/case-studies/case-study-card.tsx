import { CaseStudyTitle } from "@/components/case-studies/case-study-title";
import { Card, Link, SectionHeading, TagList } from "@/components/ui";
import type { CaseStudy } from "@/lib/case-studies";

type CaseStudyCardProps = {
  study: CaseStudy;
  headingLevel?: 2 | 3;
};

export function CaseStudyCard({ study, headingLevel = 2 }: CaseStudyCardProps) {
  return (
    <Card>
      <CaseStudyTitle slug={study.slug}>
        <SectionHeading level={headingLevel}>
          <Link href={`/case-studies/${study.slug}`}>{study.title}</Link>
        </SectionHeading>
      </CaseStudyTitle>
      <p className="mt-2">{study.summary}</p>
      <p className="mt-2 text-small text-muted">
        {study.readingMinutes} min read
      </p>
      <div className="mt-4">
        <TagList items={study.tags} />
      </div>
    </Card>
  );
}
