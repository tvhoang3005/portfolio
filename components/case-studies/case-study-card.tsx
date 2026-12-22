import { Card, Link, SectionHeading, TagList } from "@/components/ui";
import type { CaseStudy } from "@/lib/case-studies";

export function CaseStudyCard({ study }: { study: CaseStudy }) {
  return (
    <Card>
      <SectionHeading level={2}>
        <Link href={`/case-studies/${study.slug}`}>{study.title}</Link>
      </SectionHeading>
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
