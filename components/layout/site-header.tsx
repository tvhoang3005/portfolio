import { SiteNav } from "@/components/layout/site-nav";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Container } from "@/components/ui";
import { getCaseStudies } from "@/lib/case-studies";

export function SiteHeader() {
  return (
    <header className="py-3">
      <Container>
        <div className="flex items-center justify-between">
          <SiteNav hasCaseStudies={getCaseStudies().length > 0} />
          <ThemeToggle />
        </div>
      </Container>
    </header>
  );
}
