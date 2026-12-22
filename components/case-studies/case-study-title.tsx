import { ViewTransition, type ReactNode } from "react";

type CaseStudyTitleProps = {
  slug: string;
  children: ReactNode;
};

/** Morphs into the title of the same case study on the next page. Wrap the whole heading. */
export function CaseStudyTitle({ slug, children }: CaseStudyTitleProps) {
  return (
    <ViewTransition name={`case-study-${slug}`} share="auto" default="none">
      <div className="w-fit min-w-0">{children}</div>
    </ViewTransition>
  );
}
