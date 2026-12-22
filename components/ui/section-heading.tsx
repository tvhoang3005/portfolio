import type { ReactNode } from "react";

const sizes = {
  1: "text-heading-1",
  2: "text-heading-2",
  3: "text-heading-3",
  4: "text-heading-4",
  5: "text-heading-5",
};

type SectionHeadingProps = {
  children: ReactNode;
  id?: string;
  level?: 1 | 2 | 3;
  /** How large it looks. The same as the level by default. */
  size?: keyof typeof sizes;
};

export function SectionHeading({
  children,
  id,
  level = 2,
  size = level,
}: SectionHeadingProps) {
  const Heading = `h${level}` as const;

  return (
    <Heading
      id={id}
      className={`font-display font-black tracking-heading text-balance wrap-break-word ${sizes[size]}`}
    >
      {children}
    </Heading>
  );
}
