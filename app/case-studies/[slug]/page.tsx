import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyBody } from "@/components/case-studies/case-study-body";
import { CaseStudyTitle } from "@/components/case-studies/case-study-title";
import { PageTransition } from "@/components/layout/page-transition";
import { Link, SectionHeading, TagList } from "@/components/ui";
import { getCaseStudies, getNextCaseStudy } from "@/lib/case-studies";
import { pageMetadata } from "@/lib/metadata";
import { formatPeriod } from "@/lib/period";

export const dynamicParams = false;

export function generateStaticParams() {
  return getCaseStudies().map(({ slug }) => ({ slug }));
}

async function findStudy(params: PageProps<"/case-studies/[slug]">["params"]) {
  const { slug } = await params;
  const studies = getCaseStudies();
  const study = studies.find((item) => item.slug === slug);
  if (!study) notFound();

  return { study, next: getNextCaseStudy(slug, studies) };
}

export async function generateMetadata({
  params,
}: PageProps<"/case-studies/[slug]">): Promise<Metadata> {
  const { study } = await findStudy(params);
  return pageMetadata({
    title: study.title,
    description: study.summary,
    path: `/case-studies/${study.slug}`,
    type: "article",
  });
}

export default async function CaseStudyPage({
  params,
}: PageProps<"/case-studies/[slug]">) {
  const { study, next } = await findStudy(params);
  const facts = [
    { label: "Role", value: study.role },
    { label: "Period", value: formatPeriod(study.period) },
    { label: "Reading time", value: `${study.readingMinutes} min` },
  ];

  return (
    <PageTransition>
      <article>
        <header className="max-w-text">
          <CaseStudyTitle slug={study.slug}>
            <SectionHeading level={1}>{study.title}</SectionHeading>
          </CaseStudyTitle>
          <p className="mt-4 text-lead text-muted">{study.summary}</p>
          <dl className="mt-8 grid gap-6 border-y border-border py-6 sm:grid-cols-3">
            {facts.map(({ label, value }) => (
              <div key={label}>
                <dt className="text-small text-muted">{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
            <div className="sm:col-span-3">
              <dt className="text-small text-muted">Stack</dt>
              <dd className="mt-2">
                <TagList items={study.stack} />
              </dd>
            </div>
            <div className="sm:col-span-3">
              <dt className="text-small text-muted">Tags</dt>
              <dd className="mt-2">
                <TagList items={study.tags} />
              </dd>
            </div>
          </dl>
        </header>
        <div className="mt-6">
          <CaseStudyBody source={study.body} />
        </div>
        {next && (
          <nav
            aria-label="More case studies"
            className="mt-16 max-w-text border-t border-border pt-6"
          >
            <p className="text-small text-muted">Next case study</p>
            <Link href={`/case-studies/${next.slug}`}>{next.title}</Link>
          </nav>
        )}
      </article>
    </PageTransition>
  );
}
