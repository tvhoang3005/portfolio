"use client";

import NextLink from "next/link";
import { usePathname } from "next/navigation";
import { siteName } from "@/lib/site";

const homeSections = [
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
];

/** "page" for the page itself, "true" for a page below it. */
function currentState(pathname: string, href: string) {
  if (pathname === href) return "page";
  return pathname.startsWith(`${href}/`) ? "true" : undefined;
}

export function SiteNav({ hasCaseStudies }: { hasCaseStudies: boolean }) {
  const pathname = usePathname();
  // The home page already shows the name in large type.
  const links = [
    ...(pathname === "/" ? homeSections : [{ href: "/", label: siteName }]),
    ...(hasCaseStudies
      ? [{ href: "/case-studies", label: "Case studies" }]
      : []),
  ];

  return (
    <nav aria-label="Main">
      <ul className="-ml-1.5 flex flex-wrap items-center sm:-ml-3">
        {links.map(({ href, label }) => (
          <li key={href}>
            <NextLink
              href={href}
              aria-current={currentState(pathname, href)}
              className="inline-flex min-h-11 items-center rounded-control px-1.5 text-small font-bold underline-offset-4 transition hover:bg-surface hover:text-accent active:scale-98 aria-[current]:underline aria-[current]:decoration-2 sm:px-3"
            >
              {label}
            </NextLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
