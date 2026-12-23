import { CopyEmail } from "@/components/layout/copy-email";
import { Container, Link } from "@/components/ui";
import { profile } from "@/content/profile";
import { email, profileLinks } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="bg-green-band py-12 sm:py-20">
      <Container>
        <CopyEmail />
        <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-4 font-bold">
          <li>
            <Link href={`mailto:${email}`}>Send an email</Link>
          </li>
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
