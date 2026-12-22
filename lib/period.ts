/** Year and month, such as "2024-06". */
export type YearMonth = `${number}-${number}`;

export type Period = {
  start: YearMonth;
  /** Leave out while it is still going on. */
  end?: YearMonth;
};

const monthFormat = new Intl.DateTimeFormat("en", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

export function formatMonth(month: YearMonth) {
  return monthFormat.format(new Date(month));
}

export function formatPeriod({ start, end }: Period) {
  return `${formatMonth(start)} – ${end ? formatMonth(end) : "Present"}`;
}
