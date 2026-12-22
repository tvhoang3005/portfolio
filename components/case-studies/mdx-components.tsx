import type { MDXComponents } from "mdx/types";
import Image from "next/image";
import { Link, SectionHeading } from "@/components/ui";

type FigureProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
};

function Figure({ src, alt, width, height, caption }: FigureProps) {
  // MDX is not type-checked, so mistakes have to fail the build here.
  if (!alt?.trim() || !width || !height) {
    throw new Error(`<Figure src="${src}"> needs alt, width and height`);
  }

  return (
    <figure className="flex flex-col gap-3">
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes="(min-width: 45rem) 42rem, 100vw"
        className="h-auto w-full rounded-card border border-border"
      />
      {caption && (
        <figcaption className="text-small text-muted">{caption}</figcaption>
      )}
    </figure>
  );
}

function MarkdownImage({ src }: { src?: string }): never {
  throw new Error(
    `Use <Figure src="${src}" alt="…" width={…} height={…} /> instead of a Markdown image, so the page can reserve space for it`,
  );
}

export const mdxComponents: MDXComponents = {
  Figure,
  img: MarkdownImage,
  h2: ({ children }) => (
    <SectionHeading level={2} size={4}>
      {children}
    </SectionHeading>
  ),
  h3: ({ children }) => (
    <div className="pt-3">
      <SectionHeading level={3} size={5}>
        {children}
      </SectionHeading>
    </div>
  ),
  a: ({ href = "", title, children }) => (
    <Link href={href} title={title}>
      {children}
    </Link>
  ),
  ul: ({ children }) => (
    <ul className="flex list-disc flex-col gap-2 pl-5">{children}</ul>
  ),
  ol: ({ start, children }) => (
    <ol start={start} className="flex list-decimal flex-col gap-2 pl-5">
      {children}
    </ol>
  ),
  blockquote: ({ children }) => (
    <blockquote className="border-l-2 border-accent pl-4 text-muted">
      {children}
    </blockquote>
  ),
  pre: (props) => (
    <pre
      {...props}
      tabIndex={0}
      className="overflow-x-auto rounded-card border border-border p-5"
    />
  ),
  code: ({ children }) => (
    <code className="font-mono text-small wrap-break-word">{children}</code>
  ),
  table: ({ children }) => (
    <div
      role="group"
      aria-label="Table"
      tabIndex={0}
      className="overflow-x-auto"
    >
      <table className="w-full text-left">{children}</table>
    </div>
  ),
  th: ({ children, ...props }) => (
    <th {...props} className="border-b border-border py-2 pr-4 font-semibold">
      {children}
    </th>
  ),
  td: ({ children, ...props }) => (
    <td {...props} className="border-b border-border py-2 pr-4">
      {children}
    </td>
  ),
};
