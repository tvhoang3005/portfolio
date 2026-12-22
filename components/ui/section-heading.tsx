import type { ReactNode } from "react";

const sizes = {
  1: "text-heading-1 tracking-tight",
  2: "text-heading-2 tracking-tight",
  3: "text-heading-3",
};

type SectionHeadingProps = {
  children: ReactNode;
  id?: string;
  level?: keyof typeof sizes;
};

export function SectionHeading({
  children,
  id,
  level = 2,
}: SectionHeadingProps) {
  const Heading = `h${level}` as const;

  return (
    <Heading
      id={id}
      className={`font-semibold text-balance wrap-break-word ${sizes[level]}`}
    >
      {children}
    </Heading>
  );
}
