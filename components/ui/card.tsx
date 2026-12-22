"use client";

import type { PointerEvent, ReactNode } from "react";

function moveSpotlight({
  currentTarget,
  clientX,
  clientY,
}: PointerEvent<HTMLElement>) {
  const { left, top } = currentTarget.getBoundingClientRect();
  currentTarget.style.setProperty("--x", `${clientX - left}px`);
  currentTarget.style.setProperty("--y", `${clientY - top}px`);
}

export function Card({ children }: { children: ReactNode }) {
  return (
    <article
      onPointerMove={moveSpotlight}
      // Once hovered, the strip below keeps the card hovered after it lifts away.
      className="spotlight rounded-card border border-border bg-surface p-5 transition after:pointer-events-none after:absolute after:inset-x-0 after:top-full after:h-1.25 focus-within:-translate-y-1 focus-within:border-muted hover:-translate-y-1 hover:border-muted hover:after:pointer-events-auto sm:p-6"
    >
      {children}
    </article>
  );
}
