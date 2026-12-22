import { Section } from "@/components/home/section";
import { SectionHeading } from "@/components/ui";
import { jobs, type Job } from "@/content/profile";

const monthFormat = new Intl.DateTimeFormat("en", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

function Period({ start, end }: Pick<Job, "start" | "end">) {
  const from = monthFormat.format(new Date(start));
  const to = end ? monthFormat.format(new Date(end)) : "Present";

  return <p className="text-muted">{`${from} – ${to}`}</p>;
}

export function Experience() {
  return (
    <Section title="Experience">
      <ol className="flex flex-col gap-10">
        {jobs.map((job) => (
          <li
            key={job.company}
            className="grid gap-x-8 gap-y-2 border-t border-border pt-6 md:grid-cols-4"
          >
            <Period start={job.start} end={job.end} />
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
