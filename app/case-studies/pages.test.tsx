import { render, screen, within } from "@testing-library/react";
import { beforeEach, expect, test, vi } from "vitest";
import CaseStudyPage, {
  generateMetadata,
  generateStaticParams,
} from "@/app/case-studies/[slug]/page";
import CaseStudiesPage from "@/app/case-studies/page";
import type { CaseStudy } from "@/lib/case-studies";

const getCaseStudies = vi.hoisted(() => vi.fn<() => CaseStudy[]>());
vi.mock("@/lib/case-studies", async (importOriginal) => ({
  ...(await importOriginal<object>()),
  getCaseStudies,
}));
vi.mock("@/components/case-studies/case-study-body", () => ({
  CaseStudyBody: ({ source }: { source: string }) => <p>{source}</p>,
}));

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
    period: { start: "2024-01", end: "2024-06" },
    stack: ["React"],
    tags: ["Migration"],
    readingMinutes: 4,
    body: `Body of ${slug}`,
  };
}

function pageProps(slug: string) {
  return {
    params: Promise.resolve({ slug }),
    searchParams: Promise.resolve({}),
  };
}

beforeEach(() => {
  getCaseStudies.mockReturnValue([study("one"), study("two")]);
});

test("the index shows a card for each case study", () => {
  render(<CaseStudiesPage />);

  expect(
    screen
      .getAllByRole("article")
      .map((card) => within(card).getByRole("heading", { level: 2 })),
  ).toHaveLength(2);
});

test("the index says when there is nothing yet", () => {
  getCaseStudies.mockReturnValue([]);
  render(<CaseStudiesPage />);

  expect(screen.getByText("No case studies yet.")).toBeInTheDocument();
});

test("a case study page shows its details, body and next link", async () => {
  render(await CaseStudyPage(pageProps("one")));

  expect(
    screen.getByRole("heading", { level: 1, name: "Title of one" }),
  ).toBeInTheDocument();
  for (const text of [
    "Summary of one",
    "Frontend engineer",
    "Jan 2024 – Jun 2024",
    "4 min",
    "React",
    "Migration",
    "Body of one",
  ]) {
    expect(screen.getByText(text)).toBeInTheDocument();
  }
  expect(screen.getByRole("link", { name: "Title of two" })).toHaveAttribute(
    "href",
    "/case-studies/two",
  );
});

test("a case study shows its steps in order when it has some", async () => {
  getCaseStudies.mockReturnValue([
    { ...study("one"), steps: ["Map", "Move"] },
    study("two"),
  ]);
  const { unmount } = render(await CaseStudyPage(pageProps("one")));
  const steps = within(screen.getByRole("list", { name: "Steps" }));
  expect(
    steps.getAllByRole("listitem").map((item) => item.textContent),
  ).toEqual(["1Map", "2Move"]);
  unmount();

  render(await CaseStudyPage(pageProps("two")));
  expect(screen.queryByRole("list", { name: "Steps" })).toBeNull();
});

test("a single case study has no next link", async () => {
  getCaseStudies.mockReturnValue([study("one")]);
  render(await CaseStudyPage(pageProps("one")));

  expect(screen.queryByRole("navigation")).toBeNull();
});

test("every case study gets a page with its own metadata", async () => {
  expect(generateStaticParams()).toEqual([{ slug: "one" }, { slug: "two" }]);
  expect(await generateMetadata(pageProps("two"))).toMatchObject({
    alternates: { canonical: "/case-studies/two" },
    openGraph: { type: "article", title: "Title of two" },
    title: "Title of two",
    description: "Summary of two",
  });
});

test("an unknown slug is not found", async () => {
  await expect(CaseStudyPage(pageProps("nope"))).rejects.toThrow(/404/);
});
