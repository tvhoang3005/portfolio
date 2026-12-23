import { ButtonLink, Container } from "@/components/ui";
import { profile } from "@/content/profile";

export function Hero() {
  return (
    <div className="pt-8 sm:pt-12 lg:pt-16">
      <Container>
        <div className="grid stagger md:grid-cols-3">
          <h1 className="-ml-1 animate-fade-up font-display text-display font-black tracking-display md:col-span-3">
            {profile.name}
          </h1>
          <p className="mt-5 animate-fade-up text-lead text-muted md:col-span-3">
            also known as {profile.alias}
          </p>
          <p className="mt-10 animate-fade-up text-heading-5 font-bold md:col-span-3 lg:mt-14">
            {profile.role} in {profile.location}
          </p>
          <p className="mt-3 max-w-text animate-fade-up text-lead md:col-span-2">
            {profile.summary}
          </p>
          <div className="mt-8 animate-fade-up self-end md:mt-0 md:justify-self-end">
            <ButtonLink href={profile.cv} download prefetch={false}>
              Download CV (PDF)
            </ButtonLink>
          </div>
        </div>
      </Container>
    </div>
  );
}
