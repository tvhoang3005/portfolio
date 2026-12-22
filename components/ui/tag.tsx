import type { ReactNode } from "react";

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-block rounded-control border border-border bg-surface px-2 py-0.5 text-small text-muted">
      {children}
    </span>
  );
}
