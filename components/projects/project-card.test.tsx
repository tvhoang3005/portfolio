import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { ProjectCard } from "@/components/projects/project-card";
import { projects } from "@/content/projects";

const project = { ...projects[0], name: "Sample", demo: undefined };

test("links to the live demo when there is one", () => {
  render(
    <ProjectCard project={{ ...project, demo: "https://demo.example.com" }} />,
  );

  expect(
    screen.getByRole("link", { name: "Live demo of Sample" }),
  ).toHaveAttribute("href", "https://demo.example.com");
});

test("shows no demo link without a demo", () => {
  render(<ProjectCard project={project} />);

  expect(screen.queryByText(/demo/i)).toBeNull();
});
