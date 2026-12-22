import { readFileSync } from "node:fs";
import { join } from "node:path";
import { render, screen, within } from "@testing-library/react";
import { expect, test } from "vitest";
import ProjectsPage from "@/app/projects/page";
import { projects } from "@/content/projects";

test("shows every project with its details", () => {
  render(<ProjectsPage />);
  const cards = screen.getAllByRole("article");

  expect(projects.map(({ name }) => name)).toEqual([
    "claude-marketplace",
    "Audiora",
    "Draggable List",
    "Notch Tab Bar",
  ]);
  expect(cards).toHaveLength(projects.length);

  for (const [index, element] of cards.entries()) {
    const card = within(element);
    const { name, summary, note, stack, source, preview } = projects[index];
    expect(card.getByRole("heading", { level: 2, name })).toBeInTheDocument();
    expect(card.getByText(summary)).toBeInTheDocument();
    expect(card.getByText(note)).toBeInTheDocument();
    expect(card.getAllByRole("listitem").map((tag) => tag.textContent)).toEqual(
      stack,
    );
    expect(
      card.getByRole("link", { name: `Source code of ${name}` }),
    ).toHaveAttribute("href", source);
    expect(card.getByRole("img", { name: preview.alt })).toBeInTheDocument();
  }
});

test.each(projects)(
  "the $name preview has the size the page reserves",
  (project) => {
    const png = readFileSync(
      join(process.cwd(), "public", project.preview.src),
    );

    expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([1200, 750]);
  },
);
