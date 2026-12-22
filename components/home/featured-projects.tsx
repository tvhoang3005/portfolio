import { Section } from "@/components/home/section";
import { Card, Link, SectionHeading, Tag } from "@/components/ui";
import { featuredProjects } from "@/content/profile";

export function FeaturedProjects() {
  return (
    <Section title="Featured projects">
      <div className="grid gap-6 md:grid-cols-2">
        {featuredProjects.map(({ name, summary, stack, source }) => (
          <Card key={name}>
            <SectionHeading level={3}>
              <Link href={source}>{name}</Link>
            </SectionHeading>
            <p className="mt-2">{summary}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {stack.map((item) => (
                <li key={item}>
                  <Tag>{item}</Tag>
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
    </Section>
  );
}
