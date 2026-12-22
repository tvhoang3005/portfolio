import { existsSync } from "node:fs";
import { join } from "node:path";
import { cleanup, render, screen, within } from "@testing-library/react";
import { beforeEach, expect, test, vi } from "vitest";
import HomePage from "@/app/page";
import { jobs } from "@/content/profile";
import { projects as allProjects } from "@/content/projects";
import type { CaseStudy } from "@/lib/case-studies";

const getCaseStudies = vi.hoisted(() => vi.fn<() => CaseStudy[]>());
vi.mock("@/lib/case-studies", () => ({ getCaseStudies }));

function study(slug: string): CaseStudy {
  return {
    slug,
    title: `Title of ${slug}`,
    summary: `Summary of ${slug}`,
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
  expect(screen.getByText("Senior Frontend Engineer")).toBeInTheDocument();
  expect(screen.getByText("Ho Chi Minh City, Vietnam")).toBeInTheDocument();
  expect(screen.getByRole("region", { name: "About" })).toBeInTheDocument();
});

test("offers a CV that exists in public/", () => {
  const link = screen.getByRole("link", { name: "Download CV (PDF)" });

  expect(link).toHaveAttribute("download");
  expect(
    existsSync(join(process.cwd(), "public", link.getAttribute("href")!)),
  ).toBe(true);
});

test("lists jobs newest first with dates and two or three highlights", () => {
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
    expect(count).toBeLessThanOrEqual(3);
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

test("describes every featured project and links to its source", () => {
  const projects = region("Featured projects").getAllByRole("article");

  expect(projects).toHaveLength(4);
  for (const [index, project] of projects.entries()) {
    const { summary, stack } = allProjects[index];
    expect(within(project).getByText(summary)).toBeInTheDocument();
    expect(
      within(project)
        .getAllByRole("listitem")
        .map((item) => item.textContent),
    ).toEqual(stack);
    expect(within(project).getByRole("link")).toHaveAttribute(
      "href",
      expect.stringMatching(/^https:\/\/github\.com\/tvhoang3005\//),
    );
  }
});

test("leads to the projects page", () => {
  expect(
    screen.getByRole("link", { name: "See all projects" }),
  ).toHaveAttribute("href", "/projects");
});

test("features the four newest case studies", () => {
  const section = region("Case studies");
  const links = section
    .getAllByRole("heading", { level: 3 })
    .map((heading) => within(heading).getByRole("link").getAttribute("href"));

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

test("shows its sections in order", () => {
  expect(
    screen
      .getAllByRole("heading", { level: 2 })
      .map((heading) => heading.textContent),
  ).toEqual([
    "About",
    "Experience",
    "Case studies",
    "Featured projects",
    "Skills",
  ]);
});

test("leaves out case studies when there are none", () => {
  cleanup();
  getCaseStudies.mockReturnValue([]);
  render(<HomePage />);

  expect(screen.queryByText(/case studies/i)).toBeNull();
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
