import { CareerExplorer } from "@/components/home/career-explorer";
import { Section } from "@/components/home/section";
import { about, jobs } from "@/content/profile";
import { toYearMonth } from "@/lib/career-calendar";

export function Experience() {
  return (
    <Section title="Experience" id="experience">
      <CareerExplorer jobs={jobs} builtIn={toYearMonth(new Date())}>
        <div className="flex max-w-text flex-col gap-4 text-lead">
          {about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </CareerExplorer>
    </Section>
  );
}
