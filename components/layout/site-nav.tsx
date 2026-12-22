"use client";

import NextLink from "next/link";
import { usePathname } from "next/navigation";
import { navLinks } from "@/lib/site";

export function SiteNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Main">
      <ul className="flex flex-wrap items-center">
        {navLinks.map(({ href, label }) => (
          <li key={href}>
            <NextLink
              href={href}
              aria-current={pathname === href ? "page" : undefined}
              className="inline-flex min-h-11 items-center rounded-control px-3 text-muted underline-offset-4 hover:text-foreground aria-[current=page]:text-foreground aria-[current=page]:underline"
            >
              {label}
            </NextLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
