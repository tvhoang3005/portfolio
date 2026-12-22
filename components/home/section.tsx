import { useId, type ReactNode } from "react";
import { Container, SectionHeading } from "@/components/ui";

type SectionProps = {
  title: string;
  /** Links in the header point to it. */
  id?: string;
  /** Fills the width of the screen with colour. */
  band?: boolean;
  children: ReactNode;
};

export function Section({ title, id, band = false, children }: SectionProps) {
  const headingId = useId();

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={`py-14 sm:py-20 lg:py-28 ${band ? "bg-violet-band text-on-violet-band focus-ring-current" : ""}`}
    >
      <Container>
        <SectionHeading id={headingId}>{title}</SectionHeading>
        <div className="mt-9 reveal">{children}</div>
      </Container>
    </section>
  );
}
