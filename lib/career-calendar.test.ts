import { expect, test } from "vitest";
import { careerCalendar, toYearMonth } from "@/lib/career-calendar";
import type { Period } from "@/lib/period";

const jobs: (Period & { name: string })[] = [
  { name: "new", start: "2021-03" },
  { name: "old", start: "2020-02", end: "2020-11" },
];

const names = (now: Parameters<typeof careerCalendar>[1], list = jobs) =>
  careerCalendar(list, now).map(({ year, months }) => [
    year,
    months.map(({ job }) => job?.name ?? "-").join(" "),
  ]);

test("gives each month its job and leaves gaps and future months empty", () => {
  expect(names("2021-05")).toEqual([
    [2020, "- old old old old old old old old old old -"],
    [2021, "- - new new new - - - - - - -"],
  ]);
});

test("a month with a job change belongs to the new job", () => {
  const [, year] = names("2021-05", [
    jobs[0],
    { name: "old", start: "2020-02", end: "2021-03" },
  ]);
  expect(year).toEqual([2021, "old old new new new - - - - - - -"]);
});

test("adds a row when a new year starts", () => {
  expect(names("2022-01").at(-1)).toEqual([2022, "new - - - - - - - - - - -"]);
});

test("reads the month from a date", () => {
  expect(toYearMonth(new Date("2026-12-31T23:59:59Z"))).toBe("2026-12");
});
