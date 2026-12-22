import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { SkipLink } from "@/components/layout/skip-link";
import { profile } from "@/content/profile";
import { siteName, siteUrl } from "@/lib/site";
import { themeScript } from "@/lib/theme";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteName} – ${profile.role}`,
    template: `%s – ${siteName}`,
  },
  description: profile.summary,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // The theme script can add data-theme before React hydrates.
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <SkipLink />
        <SiteHeader />
        <main
          id="main"
          tabIndex={-1}
          className="mx-auto w-full max-w-page grow px-4 py-12 sm:px-6 sm:py-20"
        >
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
