import { ViewTransition, type ReactNode } from "react";

/** Cross-fades with the next page. Every page needs its own, because layouts stay mounted. */
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="page" exit="page" default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}
