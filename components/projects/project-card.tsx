import Image from "next/image";
import { Card, Link, SectionHeading, TagList } from "@/components/ui";
import type { Project } from "@/content/projects";

export function ProjectCard({ project }: { project: Project }) {
  const { name, summary, note, stack, source, demo, preview } = project;

  return (
    <Card>
      <Image
        src={preview.src}
        alt={preview.alt}
        width={1200}
        height={750}
        sizes="(min-width: 64rem) 28rem, (min-width: 48rem) 45vw, 100vw"
        className="mb-5 h-auto w-full rounded-control border border-border"
      />
      <SectionHeading>{name}</SectionHeading>
      <p className="mt-2">{summary}</p>
      <p className="mt-3 text-muted">{note}</p>
      <div className="mt-4">
        <TagList items={stack} />
      </div>
      <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
        {demo && (
          <Link href={demo}>
            Live demo <span className="sr-only">of {name}</span>
          </Link>
        )}
        <Link href={source}>
          Source code <span className="sr-only">of {name}</span>
        </Link>
      </div>
    </Card>
  );
}
