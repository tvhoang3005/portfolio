import { Section } from "@/components/home/section";
import { mainSkills, skills } from "@/content/profile";

const pill = "inline-block rounded-full px-3.5 py-1 text-small";

function Skill({ name }: { name: string }) {
  return mainSkills.has(name) ? (
    <strong className={`${pill} bg-foreground font-bold text-background`}>
      {name}
    </strong>
  ) : (
    <span className={`${pill} bg-surface text-foreground`}>{name}</span>
  );
}

export function Skills() {
  return (
    <Section title="Skills" id="skills" band>
      <div className="grid gap-x-6 gap-y-9 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
        {skills.map(({ area, items }) => (
          <div key={area}>
            <h3 className="text-lead font-bold">{area}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {items.map((item) => (
                <li key={item}>
                  <Skill name={item} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
