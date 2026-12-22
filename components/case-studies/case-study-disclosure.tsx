import { CaseStudyTitle } from "@/components/case-studies/case-study-title";
import { Link, SectionHeading } from "@/components/ui";
import type { CaseStudy } from "@/lib/case-studies";

type CaseStudyDisclosureProps = {
  study: CaseStudy;
  /** Whether it starts open. Opening one closes the others. */
  isOpen: boolean;
};

export function CaseStudyDisclosure({
  study,
  isOpen,
}: CaseStudyDisclosureProps) {
  const { problem, approach, result } = study.overview;
  const parts = [
    { label: "Problem", text: problem },
    { label: "What I did", text: approach },
    { label: "Result", text: result },
  ];

  return (
    <details
      name="case-studies"
      open={isOpen}
      className="group border-t-3 border-foreground"
    >
      <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 transition hover:text-accent active:opacity-80 [&::-webkit-details-marker]:hidden">
        <CaseStudyTitle slug={study.slug}>
          <SectionHeading level={3}>{study.title}</SectionHeading>
        </CaseStudyTitle>
        <svg
          aria-hidden="true"
          viewBox="0 0 28 28"
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
          className="size-7 shrink-0 transition duration-base group-open:rotate-180"
        >
          <path d="m4 9 10 10L24 9" />
        </svg>
      </summary>
      <div className="pt-1 pb-9">
        <dl className="grid gap-x-10 gap-y-5 md:grid-cols-3">
          {parts.map(({ label, text }) => (
            <div key={label}>
              <dt className="font-bold">{label}</dt>
              <dd className="mt-1">{text}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 font-bold">
          <Link href={`/case-studies/${study.slug}`}>
            Read the full case study
            <span className="sr-only">: {study.title}</span>
          </Link>
        </p>
      </div>
    </details>
  );
}
