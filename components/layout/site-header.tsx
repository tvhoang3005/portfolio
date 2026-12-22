import NextLink from "next/link";
import { SiteNav } from "@/components/layout/site-nav";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { getCaseStudies } from "@/lib/case-studies";
import { siteName } from "@/lib/site";

export function SiteHeader() {
  const links = [{ href: "/", label: "Home" }];
  if (getCaseStudies().length > 0) {
    links.push({ href: "/case-studies", label: "Case studies" });
  }
  links.push({ href: "/projects", label: "Projects" });

  return (
    <header className="border-b border-border">
      <div className="mx-auto flex max-w-page flex-wrap items-center justify-between gap-x-4 px-4 py-2 sm:px-6">
        <NextLink
          href="/"
          className="inline-flex min-h-11 items-center rounded-control font-semibold"
        >
          {siteName}
        </NextLink>
        <div className="flex grow items-center justify-between gap-1 sm:grow-0">
          <SiteNav links={links} />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
