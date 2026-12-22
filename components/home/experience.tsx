import { Section } from "@/components/home/section";
import { SectionHeading } from "@/components/ui";
import { jobs } from "@/content/profile";
import { formatPeriod } from "@/lib/period";

export function Experience() {
  return (
    <Section title="Experience">
      <ol className="relative flex flex-col gap-10 pl-8 before:absolute before:inset-y-2 before:left-1.25 before:border-l-2 before:border-border after:absolute after:inset-y-2 after:left-1.25 after:draw-down after:border-l-2 after:border-accent">
        {jobs.map((job) => (
          <li
            key={job.company}
            className="relative grid gap-x-8 gap-y-2 not-first:reveal before:absolute before:top-2 before:-left-8 before:z-10 before:size-3 before:rounded-full before:border-6 before:border-accent md:grid-cols-4"
          >
            <p className="text-muted">{formatPeriod(job)}</p>
            <div className="max-w-text md:col-span-3">
              <SectionHeading level={3}>{job.company}</SectionHeading>
              <p className="text-muted">{job.role}</p>
              <ul
                aria-label={`${job.company} highlights`}
                className="mt-3 flex list-disc flex-col gap-2 pl-5"
              >
                {job.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
