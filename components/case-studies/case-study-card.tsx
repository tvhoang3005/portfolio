import { CaseStudyTitle } from "@/components/case-studies/case-study-title";
import { Card, Link, SectionHeading, TagList } from "@/components/ui";
import type { CaseStudy } from "@/lib/case-studies";

export function CaseStudyCard({ study }: { study: CaseStudy }) {
  return (
    <Card>
      <CaseStudyTitle slug={study.slug}>
        <SectionHeading level={2} size={4}>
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
