"use client";

import NextLink from "next/link";
import { usePathname } from "next/navigation";

type SiteNavProps = {
  links: { href: string; label: string }[];
};

/** "page" for the page itself, "true" for a page below it. */
function currentState(pathname: string, href: string) {
  if (pathname === href) return "page";
  return href !== "/" && pathname.startsWith(`${href}/`) ? "true" : undefined;
}

export function SiteNav({ links }: SiteNavProps) {
  const pathname = usePathname();

  return (
    <nav aria-label="Main">
      <ul className="-ml-3 flex flex-wrap items-center sm:ml-0">
        {links.map(({ href, label }) => (
          <li key={href}>
            <NextLink
              href={href}
              aria-current={currentState(pathname, href)}
              className="inline-flex min-h-11 items-center rounded-control px-3 text-muted underline-offset-4 transition hover:bg-surface hover:text-foreground active:scale-98 aria-[current]:text-foreground aria-[current]:underline"
            >
              {label}
            </NextLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
