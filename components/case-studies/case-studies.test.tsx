import { Blob } from "node:buffer";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { render, screen, within } from "@testing-library/react";
import { beforeAll, expect, test, vi } from "vitest";
import { CaseStudyBody } from "@/components/case-studies/case-study-body";
import { CaseStudyCard } from "@/components/case-studies/case-study-card";
import { parseCaseStudy } from "@/lib/case-studies";

// The highlighter needs Blob.stream(), which jsdom does not have.
vi.stubGlobal("Blob", Blob);

const template = parseCaseStudy(
  "template.mdx",
  readFileSync(
    join(process.cwd(), "content/case-studies/_template.mdx"),
    "utf8",
  ),
);

const sections = [
  "Context",
  "Problem",
  "Approach",
  "Trade-offs",
  "Result",
  "What I learned",
];

function body(context: string, titles = sections) {
  return titles
    .map((title, index) => `## ${title}\n\n${index === 0 ? context : "Text."}`)
    .join("\n\n");
}

async function renderBody(source: string) {
  return render(await CaseStudyBody({ source }));
}

// The first highlight loads the highlighter, which can take seconds on a busy machine.
beforeAll(async () => {
  await CaseStudyBody({ source: template.body });
}, 30_000);

test("the author template renders all sections in order", async () => {
  await renderBody(template.body);

  expect(
    screen
      .getAllByRole("heading", { level: 2 })
      .map((heading) => heading.textContent),
  ).toEqual(sections);
});

test.each([
  ["missing", sections.slice(0, 5)],
  ["reordered", [sections[1], sections[0], ...sections.slice(2)]],
  ["extra", [...sections, "Appendix"]],
])("rejects %s sections", async (_, titles) => {
  await expect(renderBody(body("Text.", titles))).rejects.toThrow(
    /Context, Problem, Approach, Trade-offs, Result, What I learned/,
  );
});

test("each section keeps its heading and content together", async () => {
  const { container } = await renderBody(body("The context."));

  const groups = [...container.querySelectorAll("section")];
  expect(groups.map((group) => group.firstElementChild?.textContent)).toEqual(
    sections,
  );
  expect(groups[0]).toHaveTextContent("The context.");
});

test("highlights code for both themes", async () => {
  const { container } = await renderBody(
    body("```ts\nconst answer = 42;\n```"),
  );

  expect(container.querySelector("pre")).toHaveTextContent(
    "const answer = 42;",
  );
  expect(container.querySelector("pre")?.innerHTML).toContain("light-dark(");
});

test.each(["```", "```nolang"])(
  "a code block opened with %s still scrolls by keyboard",
  async (fence) => {
    const { container } = await renderBody(body(`${fence}\nplain\n\`\`\``));

    const pre = container.querySelector("pre");
    expect(pre).toHaveAttribute("tabindex", "0");
    expect(pre?.querySelector(".line")).toHaveTextContent("plain");
  },
);

test("keeps list numbering and column alignment", async () => {
  await renderBody(body("3. Third\n\n| Cost |\n| ---: |\n| High |"));

  expect(screen.getByRole("list")).toHaveAttribute("start", "3");
  expect(screen.getByRole("cell", { name: "High" })).toHaveStyle({
    textAlign: "right",
  });
});

test.each([
  ["Footnotes", "Text.[^1]\n\n[^1]: Note."],
  ["Task lists", "- [x] Done"],
])("%s are rejected", async (name, text) => {
  await expect(renderBody(body(text))).rejects.toThrow(name);
});

test.each(["width={8} height={4}", 'alt=" " width={8} height={4}', 'alt="A"'])(
  "Figure with only %s is rejected",
  async (props) => {
    const content = await CaseStudyBody({
      source: body(`<Figure src="/a.svg" ${props} />`),
    });

    expect(() => render(content)).toThrow(/needs alt, width and height/);
  },
);

test("Figure shows an image with alt text, size and caption", async () => {
  await renderBody(
    body(
      '<Figure src="/diagram.svg" alt="Data flow" width={800} height={400} caption="How data moves" />',
    ),
  );

  const figure = screen.getByRole("figure");
  expect(figure).toHaveTextContent("How data moves");
  const image = within(figure).getByRole("img", { name: "Data flow" });
  expect(image).toHaveAttribute("width", "800");
  expect(image).toHaveAttribute("height", "400");
});

test("Markdown images point authors to Figure", async () => {
  const content = await CaseStudyBody({
    source: body("![Data flow](/diagram.png)"),
  });

  expect(() => render(content)).toThrow(/<Figure/);
});

test("the card links to the page and shows its tags", () => {
  render(<CaseStudyCard study={template} />);

  const card = within(screen.getByRole("article"));
  expect(card.getByRole("link", { name: template.title })).toHaveAttribute(
    "href",
    "/case-studies/template",
  );
  expect(card.getByText(template.summary)).toBeInTheDocument();
  expect(card.getAllByRole("listitem").map((tag) => tag.textContent)).toEqual(
    template.tags,
  );
});
