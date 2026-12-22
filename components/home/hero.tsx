import { ButtonLink, SectionHeading } from "@/components/ui";
import { profile } from "@/content/profile";

export function Hero() {
  return (
    <div className="max-w-text">
      <SectionHeading level={1}>{profile.name}</SectionHeading>
      <p className="mt-2 text-heading-3 text-accent">{profile.role}</p>
      <p className="mt-6 text-lead">{profile.summary}</p>
      <p className="mt-2 text-muted">{profile.location}</p>
      <div className="mt-8">
        <ButtonLink href={profile.cv} download prefetch={false}>
          Download CV (PDF)
        </ButtonLink>
      </div>
    </div>
  );
}
