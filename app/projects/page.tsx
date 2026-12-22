import type { Metadata } from "next";
import { ProjectCard } from "@/components/projects/project-card";
import { SectionHeading } from "@/components/ui";
import { projects } from "@/content/projects";

const description =
  "Side projects, and what is technically interesting in each.";

export const metadata: Metadata = { title: "Projects", description };

export default function ProjectsPage() {
  return (
    <>
      <div className="max-w-text">
        <SectionHeading level={1}>Projects</SectionHeading>
        <p className="mt-4 text-lead text-muted">{description}</p>
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </div>
    </>
  );
}
