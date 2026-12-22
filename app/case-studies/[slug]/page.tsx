import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyBody } from "@/components/case-studies/case-study-body";
import { CaseStudyTitle } from "@/components/case-studies/case-study-title";
import { PageTransition } from "@/components/layout/page-transition";
import { Container, Link, SectionHeading } from "@/components/ui";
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
    { label: "Stack", value: study.stack.join(", ") },
    { label: "Topics", value: study.tags.join(", ") },
    { label: "Reading time", value: `${study.readingMinutes} min` },
  ];

  return (
    <PageTransition>
      <article>
        <header className="bg-violet-band py-12 text-on-violet-band focus-ring-current sm:py-16 lg:py-20">
          <Container>
            <CaseStudyTitle slug={study.slug}>
              <div className="max-w-title">
                <SectionHeading level={1}>{study.title}</SectionHeading>
              </div>
            </CaseStudyTitle>
            <p className="mt-8 max-w-text text-lead">{study.summary}</p>
            <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-6 text-small lg:grid-cols-5">
              {facts.map(({ label, value }) => (
                <div key={label}>
                  <dt className="text-on-violet-band-muted">{label}</dt>
                  <dd className="font-bold">{value}</dd>
                </div>
              ))}
            </dl>
            {study.steps && (
              <ol
                aria-label="Steps"
                className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4"
              >
                {study.steps.map((step, index) => (
                  <li key={step} className="leading-snug font-bold">
                    <span
                      aria-hidden="true"
                      className="mb-2 block font-display text-heading-2 font-black text-amber-band"
                    >
                      {index + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
            )}
          </Container>
        </header>
        <div className="pb-14 sm:pb-20 lg:pb-28">
          <Container>
            <CaseStudyBody source={study.body} />
            {next && (
              <nav aria-label="More case studies" className="mt-16 lg:mt-24">
                <p className="text-muted">Next case study</p>
                <p className="mt-1.5 max-w-text font-display text-heading-3 font-black tracking-heading">
                  <Link href={`/case-studies/${next.slug}`}>{next.title}</Link>
                </p>
              </nav>
            )}
          </Container>
        </div>
      </article>
    </PageTransition>
  );
}
