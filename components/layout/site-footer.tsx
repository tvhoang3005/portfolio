import { Container, Link } from "@/components/ui";
import { profile } from "@/content/profile";
import { email, profileLinks } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="bg-amber-band py-12 text-on-amber-band focus-ring-current sm:py-20">
      <Container>
        <p className="font-display text-contact font-black tracking-heading wrap-anywhere">
          <Link href={`mailto:${email}`}>{email}</Link>
        </p>
        <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-4 font-bold">
          {profileLinks.map(({ href, label }) => (
            <li key={href}>
              <Link href={href}>{label}</Link>
            </li>
          ))}
          <li>
            <Link href={profile.cv} download prefetch={false}>
              Download CV (PDF)
            </Link>
          </li>
        </ul>
      </Container>
    </footer>
  );
}
