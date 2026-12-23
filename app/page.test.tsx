import { existsSync } from "node:fs";
import { join } from "node:path";
import { cleanup, render, screen, within } from "@testing-library/react";
import { beforeEach, expect, test, vi } from "vitest";
import HomePage from "@/app/page";
import { about, jobs, mainSkills } from "@/content/profile";
import type { CaseStudy } from "@/lib/case-studies";

const getCaseStudies = vi.hoisted(() => vi.fn<() => CaseStudy[]>());
vi.mock("@/lib/case-studies", () => ({ getCaseStudies }));

function study(slug: string): CaseStudy {
  return {
    slug,
    title: `Title of ${slug}`,
    summary: `Summary of ${slug}`,
    overview: {
      problem: `Problem of ${slug}`,
      approach: `Approach of ${slug}`,
      result: `Result of ${slug}`,
    },
    role: "Frontend engineer",
    period: { start: "2024-01" },
    stack: ["React"],
    tags: ["Migration"],
    readingMinutes: 4,
    body: "",
  };
}

beforeEach(() => {
  getCaseStudies.mockReturnValue(["a", "b", "c", "d", "e"].map(study));
  render(<HomePage />);
});

function region(name: string) {
  return within(screen.getByRole("region", { name }));
}

test("introduces the person, role and location", () => {
  expect(
    screen.getByRole("heading", { level: 1, name: "Hoang Truong" }),
  ).toBeInTheDocument();
  expect(screen.getByText("also known as Jordan")).toBeInTheDocument();
  expect(
    screen.getByText("Senior Frontend Engineer in Ho Chi Minh City, Vietnam"),
  ).toBeInTheDocument();
  expect(region("Experience").getByText(about[0])).toBeInTheDocument();
});

test("offers a CV that exists in public/", () => {
  const link = screen.getByRole("link", { name: "Download CV (PDF)" });

  expect(link).toHaveAttribute("download");
  expect(
    existsSync(join(process.cwd(), "public", link.getAttribute("href")!)),
  ).toBe(true);
});

test("lists jobs newest first with dates and two to four highlights", () => {
  const experience = region("Experience");
  const companies = experience
    .getAllByRole("heading", { level: 3 })
    .map((heading) => heading.textContent);

  expect(companies).toEqual([
    "hipages Group",
    "Persol Tech Studio",
    "WeAI Education & Technology",
  ]);
  expect(experience.getByText("Jun 2024 – Present")).toBeInTheDocument();
  expect(experience.getByText("Oct 2022 – Jun 2024")).toBeInTheDocument();
  expect(experience.getByText("Jan 2019 – Oct 2022")).toBeInTheDocument();

  for (const { company, role } of jobs) {
    const highlights = experience.getByRole("list", {
      name: `${company} highlights`,
    });
    const entry = highlights.closest<HTMLElement>("ol > li")!;
    expect(within(entry).getByText(role)).toBeInTheDocument();
  }

  for (const highlights of experience.getAllByRole("list", {
    name: /highlights/i,
  })) {
    const count = within(highlights).getAllByRole("listitem").length;
    expect(count).toBeGreaterThanOrEqual(2);
    expect(count).toBeLessThanOrEqual(4);
  }
});

test("shows each job's achievements with my part and the result", () => {
  const experience = region("Experience");

  for (const { company, achievements } of jobs) {
    const items = within(
      experience.getByRole("list", { name: `${company} achievements` }),
    ).getAllByRole("listitem");

    expect(items).toHaveLength(achievements.length);
    achievements.forEach(({ name, part, why, result }, index) => {
      for (const text of [name, part, why, result]) {
        if (text) expect(items[index]).toHaveTextContent(text);
      }
    });
  }
});

test("groups skills by area", () => {
  const areas = region("Skills")
    .getAllByRole("heading", { level: 3 })
    .map((heading) => heading.textContent);

  expect(areas).toEqual([
    "Core",
    "State & data",
    "Testing",
    "Delivery",
    "AI-assisted",
  ]);
});

test("makes the main skills stand out", () => {
  const standOut = region("Skills")
    .getAllByRole("strong")
    .map((skill) => skill.textContent);

  expect(new Set(standOut)).toEqual(mainSkills);
});

test("features the four newest case studies", () => {
  const section = region("Case studies");
  // Closed rows hide their link until they are opened.
  document.querySelectorAll("details").forEach((row) => (row.open = true));
  const links = section
    .getAllByRole("link", { name: /^Read the full case study: Title of/ })
    .map((link) => link.getAttribute("href"));

  expect(links).toEqual([
    "/case-studies/a",
    "/case-studies/b",
    "/case-studies/c",
    "/case-studies/d",
  ]);
  expect(
    section.getByRole("link", { name: "See all case studies" }),
  ).toHaveAttribute("href", "/case-studies");
});

test("shows each case study's overview, with only the first one open", () => {
  const rows = [...document.querySelectorAll("details")];

  expect(rows.map((row) => row.open)).toEqual([true, false, false, false]);
  expect(new Set(rows.map((row) => row.getAttribute("name")))).toEqual(
    new Set(["case-studies"]),
  );
  for (const text of ["Problem of b", "Approach of b", "Result of b"]) {
    expect(rows[1]).toHaveTextContent(text);
  }
});

test("shows a case study's problem and result before it is opened", () => {
  const summary = document.querySelectorAll("details > summary")[1];

  expect(summary).toHaveTextContent("Problem of b");
  expect(summary).toHaveTextContent("Result of b");
  expect(summary).not.toHaveTextContent("Approach of b");
});

test("shows its sections in order", () => {
  expect(
    screen
      .getAllByRole("heading", { level: 2 })
      .map((heading) => heading.textContent),
  ).toEqual(["Experience", "Skills", "Case studies"]);
});

test("leaves out case studies when there are none", () => {
  cleanup();
  getCaseStudies.mockReturnValue([]);
  render(<HomePage />);

  expect(screen.queryByText(/case stud/i)).toBeNull();
});

test("describes the person to search engines", () => {
  const script = document.querySelector('script[type="application/ld+json"]');

  expect(JSON.parse(script!.textContent!)).toEqual({
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Hoang Truong",
    jobTitle: "Senior Frontend Engineer",
    url: "https://jordantruong.vercel.app",
    sameAs: [
      "https://github.com/tvhoang3005",
      "https://linkedin.com/in/hoang-truong-349128204",
    ],
  });
});
