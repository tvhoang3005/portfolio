import { ButtonLink, SectionHeading } from "@/components/ui";
import { profile } from "@/content/profile";

export function Hero() {
  return (
    <div className="max-w-text stagger">
      <div className="animate-fade-up">
        <SectionHeading level={1}>{profile.name}</SectionHeading>
      </div>
      <p className="mt-2 animate-fade-up text-heading-3 text-accent">
        {profile.role}
      </p>
      <p className="mt-6 animate-fade-up text-lead">{profile.summary}</p>
      <p className="mt-2 animate-fade-up text-muted">{profile.location}</p>
      <div className="mt-8 animate-fade-up">
        <ButtonLink href={profile.cv} download prefetch={false}>
          Download CV (PDF)
        </ButtonLink>
      </div>
    </div>
  );
}
