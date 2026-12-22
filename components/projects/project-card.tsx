import Image from "next/image";
import { Card, Link, SectionHeading, TagList } from "@/components/ui";
import type { Project } from "@/content/projects";

/** The card's inner width at each breakpoint: page, grid and card spacing taken off. */
const PREVIEW_SIZES = [
  "(min-width: 64rem) 26.625rem",
  "(min-width: 48rem) calc(50vw - 5.375rem)",
  "(min-width: 40rem) calc(100vw - 6.125rem)",
  "calc(100vw - 4.625rem)",
].join(", ");

export function ProjectCard({ project }: { project: Project }) {
  const { name, summary, note, stack, source, demo, preview } = project;

  return (
    <Card>
      <Image
        src={preview.src}
        alt={preview.alt}
        width={1200}
        height={750}
        sizes={PREVIEW_SIZES}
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
