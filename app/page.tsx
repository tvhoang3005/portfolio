import { SectionHeading } from "@/components/ui";

export default function HomePage() {
  return (
    <div className="max-w-prose">
      <SectionHeading level={1}>Portfolio</SectionHeading>
      <p className="mt-4 text-lead text-muted">
        Case studies, projects and CV.
      </p>
    </div>
  );
}
