import type { Metadata } from "next";
import { PageTransition } from "@/components/layout/page-transition";
import { Link, SectionHeading } from "@/components/ui";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <PageTransition>
      <div className="max-w-text">
        <SectionHeading level={1}>Page not found</SectionHeading>
        <p className="mt-4 text-lead text-muted">
          This page doesn&apos;t exist or has moved.{" "}
          <Link href="/">Go to the home page</Link>
        </p>
      </div>
    </PageTransition>
  );
}
