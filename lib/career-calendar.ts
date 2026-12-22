import type { Period, YearMonth } from "@/lib/period";

export type CalendarMonth<T> = {
  month: YearMonth;
  /** Missing for months without a job, and for months still to come. */
  job?: T;
};

export type CalendarYear<T> = { year: number; months: CalendarMonth<T>[] };

export function toYearMonth(date: Date): YearMonth {
  return date.toISOString().slice(0, 7) as YearMonth;
}

/**
 * Every month from the first job's year to the year of `now`. When one job ends in the
 * month another starts, that month belongs to the new job.
 */
export function careerCalendar<T extends Period>(
  jobs: T[],
  now: YearMonth,
): CalendarYear<T>[] {
  const newestFirst = jobs.toSorted((a, b) => b.start.localeCompare(a.start));
  const firstYear = parseInt(newestFirst.at(-1)?.start ?? now);
  const years = parseInt(now) - firstYear + 1;

  return Array.from({ length: years }, (_, index) => {
    const year = firstYear + index;
    return {
      year,
      months: Array.from({ length: 12 }, (_, monthIndex) => {
        const number = String(monthIndex + 1).padStart(2, "0");
        const month = `${year}-${number}` as YearMonth;
        return {
          month,
          job: newestFirst.find(
            ({ start, end = now }) =>
              month <= now && start <= month && month <= end,
          ),
        };
      }),
    };
  });
}
