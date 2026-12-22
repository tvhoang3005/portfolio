import { useId, type ReactNode } from "react";
import { SectionHeading } from "@/components/ui";

export function Section({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  const headingId = useId();

  return (
    <section aria-labelledby={headingId}>
      <SectionHeading id={headingId}>{title}</SectionHeading>
      <div className="mt-6 reveal">{children}</div>
    </section>
  );
}
