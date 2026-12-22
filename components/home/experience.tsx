import { Section } from "@/components/home/section";
import { SectionHeading } from "@/components/ui";
import { jobs } from "@/content/profile";
import { formatPeriod } from "@/lib/period";

export function Experience() {
  return (
    <Section title="Experience">
      <ol className="flex flex-col gap-10">
        {jobs.map((job) => (
          <li
            key={job.company}
            className="grid gap-x-8 gap-y-2 border-t border-border pt-6 md:grid-cols-4"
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
