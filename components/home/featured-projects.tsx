import { Section } from "@/components/home/section";
import { Card, Link, SectionHeading, TagList } from "@/components/ui";
import { projects } from "@/content/projects";

export function FeaturedProjects() {
  return (
    <Section title="Featured projects">
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map(({ name, summary, stack, source }) => (
          <Card key={name}>
            <SectionHeading level={3}>
              <Link href={source}>{name}</Link>
            </SectionHeading>
            <p className="mt-2">{summary}</p>
            <div className="mt-4">
              <TagList items={stack} />
            </div>
          </Card>
        ))}
      </div>
      <p className="mt-6">
        <Link href="/projects">See all projects</Link>
      </p>
    </Section>
  );
}
