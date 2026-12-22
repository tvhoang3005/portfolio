import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { parse as parseYaml } from "yaml";
import { z } from "zod";
import type { YearMonth } from "@/lib/period";

const CASE_STUDIES_FOLDER = join(process.cwd(), "content/case-studies");
const WORDS_PER_MINUTE = 200;

const text = z.string().trim().min(1);

const uniqueTexts = z
  .array(text)
  .min(1)
  .refine((items) => new Set(items).size === items.length, "Repeated item");

const yearMonth = z.custom<YearMonth>(
  (value) => typeof value === "string" && /^\d{4}-(0[1-9]|1[0-2])$/.test(value),
  "Expected a year and month, such as 2024-06",
);

const frontmatterSchema = z.strictObject({
  title: text,
  summary: text,
  /** The whole story in three short parts, for the home page. */
  overview: z.strictObject({ problem: text, approach: text, result: text }),
  role: text,
  period: z
    .strictObject({ start: yearMonth, end: yearMonth.optional() })
    .refine(({ start, end }) => !end || end >= start, {
      message: "The end is before the start",
      path: ["end"],
    }),
  stack: uniqueTexts,
  tags: uniqueTexts,
  /** The approach as steps in order, when it has a clear order. */
  steps: uniqueTexts.optional(),
});

export type CaseStudy = z.infer<typeof frontmatterSchema> & {
  slug: string;
  readingMinutes: number;
  /** MDX without the frontmatter. */
  body: string;
};

function parseFrontmatter(fileName: string, source: string): unknown {
  try {
    return parseYaml(source);
  } catch (error) {
    throw new Error(`${fileName}: invalid frontmatter\n${error}`, {
      cause: error,
    });
  }
}

export function parseCaseStudy(fileName: string, source: string): CaseStudy {
  const slug = fileName.replace(/\.mdx$/, "");
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) {
    throw new Error(
      `${fileName}: use lowercase words joined by hyphens, because the file name becomes the URL`,
    );
  }

  const match = /^---\r?\n([^]*?)\r?\n---(?:\r?\n|$)([^]*)$/.exec(source);
  if (!match) {
    throw new Error(`${fileName}: the file must start with frontmatter`);
  }

  const [, frontmatter, content] = match;
  const result = frontmatterSchema.safeParse(
    parseFrontmatter(fileName, frontmatter),
  );
  if (!result.success) {
    throw new Error(
      `${fileName}: invalid frontmatter\n${z.prettifyError(result.error)}`,
    );
  }

  const body = content.trim();
  const words = body.split(/\s+/).length;

  return {
    slug,
    ...result.data,
    readingMinutes: Math.max(1, Math.round(words / WORDS_PER_MINUTE)),
    body,
  };
}

/**
 * Published case studies, newest first. Files starting with "_" are skipped.
 * Pages are static, so turbopackIgnore keeps these files out of the server bundle.
 */
export function getCaseStudies(folder = CASE_STUDIES_FOLDER): CaseStudy[] {
  return readdirSync(/* turbopackIgnore: true */ folder)
    .filter((name) => name.endsWith(".mdx") && !name.startsWith("_"))
    .map((name) =>
      parseCaseStudy(
        name,
        readFileSync(
          /* turbopackIgnore: true */ join(
            /* turbopackIgnore: true */ folder,
            name,
          ),
          "utf8",
        ),
      ),
    )
    .sort(
      (a, b) =>
        b.period.start.localeCompare(a.period.start) ||
        a.slug.localeCompare(b.slug),
    );
}

/** The next case study in the list, going back to the first after the last. */
export function getNextCaseStudy(
  slug: string,
  studies: CaseStudy[],
): CaseStudy | undefined {
  if (studies.length < 2) return undefined;

  const index = studies.findIndex((study) => study.slug === slug);
  return studies[(index + 1) % studies.length];
}
