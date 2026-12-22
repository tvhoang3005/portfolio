import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, expect, test } from "vitest";
import {
  getCaseStudies,
  getNextCaseStudy,
  parseCaseStudy,
} from "@/lib/case-studies";

let folder: string;

beforeEach(() => {
  folder = mkdtempSync(join(tmpdir(), "case-studies-"));
});

afterEach(() => {
  rmSync(folder, { recursive: true });
});

function source(start = "2024-01", body = "Some words here.") {
  return `---
title: A title
summary: A summary
overview:
  problem: A problem
  approach: An approach
  result: A result
role: Frontend engineer
period:
  start: ${start}
stack: [React]
tags: [Migration]
---

${body}
`;
}

test("reads the frontmatter, slug and body", () => {
  expect(parseCaseStudy("my-study.mdx", source())).toEqual({
    slug: "my-study",
    title: "A title",
    summary: "A summary",
    overview: {
      problem: "A problem",
      approach: "An approach",
      result: "A result",
    },
    role: "Frontend engineer",
    period: { start: "2024-01" },
    stack: ["React"],
    tags: ["Migration"],
    readingMinutes: 1,
    body: "Some words here.",
  });
});

test("estimates reading time from the number of words", () => {
  const body = "word ".repeat(1000).trim();

  expect(parseCaseStudy("a.mdx", source("2024-01", body)).readingMinutes).toBe(
    5,
  );
});

test.each([
  ["a missing field", source().replace("title: A title\n", ""), "title"],
  [
    "an incomplete overview",
    source().replace("  result: A result\n", ""),
    "overview.result",
  ],
  ["a misspelled field", source().replace("tags:", "tagz:"), "tagz"],
  ["an impossible month", source("2024-13"), "period.start"],
  ["an empty list", source().replace("[React]", "[]"), "stack"],
  [
    "an end before the start",
    source().replace("start: 2024-01", "start: 2024-01\n  end: 2023-12"),
    "period.end",
  ],
  ["a repeated item", source().replace("[React]", "[React, React]"), "stack"],
  ["invalid YAML", source().replace("A title", "Fixing: the bug"), "line 1"],
  ["no frontmatter", "Only text.", "frontmatter"],
])("names the file and the problem for %s", (_, text, problem) => {
  expect(() => parseCaseStudy("broken.mdx", text)).toThrow(
    new RegExp(`broken\\.mdx[^]*${problem}`),
  );
});

test("rejects file names that would make a poor URL", () => {
  expect(() => parseCaseStudy("My Study.mdx", source())).toThrow(
    /My Study\.mdx/,
  );
});

test("lists published files newest first", () => {
  writeFileSync(join(folder, "older.mdx"), source("2022-05"));
  writeFileSync(join(folder, "newer.mdx"), source("2024-05"));
  writeFileSync(join(folder, "also-newer.mdx"), source("2024-05"));
  writeFileSync(join(folder, "_template.mdx"), source("2026-01"));
  writeFileSync(join(folder, "notes.txt"), "ignored");

  const studies = getCaseStudies(folder);

  expect(studies.map((study) => study.slug)).toEqual([
    "also-newer",
    "newer",
    "older",
  ]);
  expect(getNextCaseStudy("newer", studies)?.slug).toBe("older");
  expect(getNextCaseStudy("older", studies)?.slug).toBe("also-newer");
});

test("has no next case study when there is only one", () => {
  writeFileSync(join(folder, "only.mdx"), source());

  expect(getNextCaseStudy("only", getCaseStudies(folder))).toBeUndefined();
});

test("every file in the repo is valid, including the template", () => {
  const template = readFileSync(
    join(process.cwd(), "content/case-studies/_template.mdx"),
    "utf8",
  );

  expect(() => parseCaseStudy("template.mdx", template)).not.toThrow();
  expect(() => getCaseStudies()).not.toThrow();
});
