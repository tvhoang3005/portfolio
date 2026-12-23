"use client";

import { useState, useSyncExternalStore, type ReactNode } from "react";
import { SectionHeading } from "@/components/ui";
import type { Job } from "@/content/profile";
import { careerCalendar, toYearMonth } from "@/lib/career-calendar";
import { formatMonth, formatPeriod, type YearMonth } from "@/lib/period";

const dots: Record<Job["tone"], string> = {
  terracotta: "bg-terracotta",
  blue: "bg-blue",
  amber: "bg-amber",
};

const tints: Record<Job["tone"], string> = {
  terracotta: "bg-terracotta-tint",
  blue: "bg-blue-tint",
  amber: "bg-amber-tint",
};

const neverChanges = () => () => {};

type CareerExplorerProps = {
  jobs: Job[];
  /** The page is static, so it starts from the month it was built in and then catches up. */
  builtIn: YearMonth;
  /** Shown below the calendar. */
  children: ReactNode;
};

/** A dot for every month, and the jobs behind them. Choosing a company highlights both. */
export function CareerExplorer({
  jobs,
  builtIn,
  children,
}: CareerExplorerProps) {
  const [chosen, setChosen] = useState<string>();
  const now = useSyncExternalStore(
    neverChanges,
    () => toYearMonth(new Date()),
    () => builtIn,
  );
  const years = careerCalendar(jobs, now);
  const isDimmed = (job: Job) => chosen !== undefined && chosen !== job.company;

  return (
    <div className="grid gap-12 lg:grid-cols-2 lg:gap-14">
      <div className="lg:sticky lg:top-4 lg:self-start">
        <p className="font-bold">Every month since {years[0].year}</p>
        {/* The list of jobs has the same dates as text. */}
        <div aria-hidden="true" className="mt-5 flex flex-col gap-1 sm:gap-2">
          {years.map(({ year, months }) => (
            <div key={year} className="flex items-center">
              <span className="w-12 shrink-0 text-small text-muted sm:w-14">
                {year}
              </span>
              <div className="grid grow grid-cols-12 gap-1 sm:gap-2">
                {months.map(({ month, job }) => (
                  <span
                    key={month}
                    title={job && `${formatMonth(month)}, ${job.company}`}
                    className={`aspect-square rounded-full transition duration-base ${job ? dots[job.tone] : "border-2 border-border-strong"} ${job && isDimmed(job) ? "scale-60 opacity-20" : ""}`}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
        <div
          role="group"
          aria-label="Highlight a company"
          className="mt-6 flex flex-wrap gap-2"
        >
          {jobs.map(({ company, tone }) => (
            <button
              key={company}
              type="button"
              aria-pressed={chosen === company}
              onClick={() =>
                setChosen(chosen === company ? undefined : company)
              }
              className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border-2 border-border-strong px-4 text-small font-bold transition hover:border-muted active:scale-98 aria-pressed:border-foreground aria-pressed:hover:border-muted"
            >
              <span
                aria-hidden="true"
                className={`size-3.5 shrink-0 rounded-full ${dots[tone]}`}
              />
              {company}
            </button>
          ))}
        </div>
        <div className="mt-10">{children}</div>
      </div>
      <ol className="flex flex-col gap-4">
        {jobs.map((job) => (
          <li
            key={job.company}
            className={`rounded-card px-5 pt-6 pb-7 transition-colors duration-base not-first:reveal sm:px-8 ${isDimmed(job) ? "" : tints[job.tone]}`}
          >
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className={`size-6 shrink-0 rounded-full ${dots[job.tone]}`}
              />
              <SectionHeading level={3} size={4}>
                {job.company}
              </SectionHeading>
            </div>
            <p className="mt-1.5 font-bold">{job.role}</p>
            <p className="text-foreground-soft">{formatPeriod(job)}</p>
            <ul
              aria-label={`${job.company} highlights`}
              className="mt-3.5 flex list-disc flex-col gap-2 pl-5"
            >
              {job.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
            <h4 className="mt-7 font-bold">Key achievements</h4>
            <ul
              aria-label={`${job.company} achievements`}
              className="mt-3 flex flex-col gap-4"
            >
              {job.achievements.map(({ name, part, why, result }) => (
                <li key={name} className="border-t border-foreground-soft pt-3">
                  <p className="font-bold">{name}</p>
                  <p className="mt-1">
                    {part} {why}
                  </p>
                  <p className="mt-1 font-bold">
                    <span className="font-normal">Result:</span> {result}
                  </p>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </div>
  );
}
