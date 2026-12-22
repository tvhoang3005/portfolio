import { Section } from "@/components/home/section";
import { skills } from "@/content/profile";

export function Skills() {
  return (
    <Section title="Skills" id="skills" band>
      <div className="grid grid-cols-2 gap-x-6 gap-y-9 md:grid-cols-3 lg:grid-cols-5">
        {skills.map(({ area, items }) => (
          <div key={area}>
            <h3 className="text-small text-on-violet-band-muted">{area}</h3>
            <ul className="mt-3 flex flex-col gap-2 text-lead leading-tight font-bold">
              {items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
