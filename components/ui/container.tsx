import type { ReactNode } from "react";

/** The page's maximum width and side padding. */
export function Container({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto w-full max-w-page px-5 sm:px-8 lg:px-12">
      {children}
    </div>
  );
}
