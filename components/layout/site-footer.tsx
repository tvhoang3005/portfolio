import { Link } from "@/components/ui";
import { footerLinks } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <ul className="mx-auto flex max-w-page flex-wrap gap-x-6 gap-y-2 px-4 py-8 sm:px-6">
        {footerLinks.map(({ href, label }) => (
          <li key={href}>
            <Link href={href}>{label}</Link>
          </li>
        ))}
      </ul>
    </footer>
  );
}
