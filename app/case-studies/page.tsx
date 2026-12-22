import type { Metadata } from "next";
import { CaseStudyCard } from "@/components/case-studies/case-study-card";
import { SectionHeading } from "@/components/ui";
import { getCaseStudies } from "@/lib/case-studies";

export const metadata: Metadata = {
  title: "Case studies",
  description: "How I approached real frontend problems, and what I learned.",
};

export default function CaseStudiesPage() {
  const studies = getCaseStudies();

  return (
    <>
      <div className="max-w-text">
        <SectionHeading level={1}>Case studies</SectionHeading>
        <p className="mt-4 text-lead text-muted">
          How I approached real frontend problems, and what I learned.
        </p>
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
    </>
  );
}
