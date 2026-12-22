import { Section } from "@/components/home/section";
import { SectionHeading, Tag } from "@/components/ui";
import { skills } from "@/content/profile";

export function Skills() {
  return (
    <Section title="Skills">
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map(({ area, items }) => (
          <div key={area}>
            <SectionHeading level={3}>{area}</SectionHeading>
            <ul className="mt-3 flex flex-wrap gap-2">
              {items.map((item) => (
                <li key={item}>
                  <Tag>{item}</Tag>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
