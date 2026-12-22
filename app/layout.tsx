import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { HistoryTransitions } from "@/components/layout/history-transitions";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { SkipLink } from "@/components/layout/skip-link";
import { profile } from "@/content/profile";
import { fontVariables } from "@/lib/font";
import { homeTitle, siteName, siteUrl } from "@/lib/site";
import { themeScript } from "@/lib/theme";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: homeTitle,
    template: `%s – ${siteName}`,
  },
  description: profile.summary,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // The theme script can add data-theme before React hydrates.
    <html lang="en" className={fontVariables} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <SkipLink />
        <SiteHeader />
        {/* Each page sets its own width with Container, so bands can fill the screen. */}
        <main id="main" tabIndex={-1} className="grow">
          {children}
        </main>
        <SiteFooter />
        <HistoryTransitions />
        {/* The script is served by Vercel, so anywhere else it would be a 404. */}
        {process.env.VERCEL && <Analytics />}
      </body>
    </html>
  );
}
