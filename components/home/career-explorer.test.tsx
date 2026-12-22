import { act, render, screen } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { CareerExplorer } from "@/components/home/career-explorer";
import { jobs } from "@/content/profile";

beforeEach(() => {
  vi.useFakeTimers({ now: new Date("2027-01-15") });
});

afterEach(() => vi.useRealTimers());

const explorer = (
  <CareerExplorer jobs={jobs} builtIn="2026-12">
    About
  </CareerExplorer>
);

const dimmedDots = () => document.querySelectorAll("[title].opacity-20").length;

test("choosing a company dims the months of the others, and again undoes it", () => {
  render(explorer);
  const button = screen.getByRole("button", { name: "Persol Tech Studio" });
  expect(button).toHaveAttribute("aria-pressed", "false");
  expect(dimmedDots()).toBe(0);

  act(() => button.click());
  expect(button).toHaveAttribute("aria-pressed", "true");
  const persolMonths = document.querySelectorAll(
    '[title$="Persol Tech Studio"]',
  );
  expect(persolMonths).toHaveLength(20);
  expect(dimmedDots()).toBe(
    document.querySelectorAll("[title]").length - persolMonths.length,
  );

  act(() => button.click());
  expect(button).toHaveAttribute("aria-pressed", "false");
  expect(dimmedDots()).toBe(0);
});

test("starts from the month of the build and catches up in the browser", () => {
  expect(renderToString(explorer)).not.toContain("Jan 2027");

  render(explorer);
  expect(screen.getByTitle("Jan 2027, hipages Group")).toBeInTheDocument();
});
