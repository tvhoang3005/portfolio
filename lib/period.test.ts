import { expect, test } from "vitest";
import { formatPeriod } from "@/lib/period";

test("formats finished and current periods", () => {
  expect(formatPeriod({ start: "2022-10", end: "2024-06" })).toBe(
    "Oct 2022 – Jun 2024",
  );
  expect(formatPeriod({ start: "2024-06" })).toBe("Jun 2024 – Present");
});
