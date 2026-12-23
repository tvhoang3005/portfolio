"use client";

import { useEffect, useState } from "react";
import { email } from "@/lib/site";

const copiedForMs = 2000;

export function CopyEmail() {
  // Counts copies, so copying again restarts the timer.
  const [copies, setCopies] = useState(0);
  const copied = copies > 0;

  useEffect(() => {
    if (copies === 0) return;
    const timer = setTimeout(() => setCopies(0), copiedForMs);
    return () => clearTimeout(timer);
  }, [copies]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopies((count) => count + 1);
    } catch {
      // The browser blocked copying, so open the visitor's email app instead.
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={copy}
        className="flex max-w-full cursor-pointer flex-wrap items-center gap-x-6 gap-y-3 text-left transition hover:text-foreground-soft focus-visible:rounded-control active:opacity-80"
      >
        <span className="max-w-full font-display text-contact font-black tracking-heading wrap-anywhere">
          <span className="link-underline">{email}</span>
        </span>
        {/* Both labels share a cell, so the pill keeps its width. */}
        <span className="inline-grid rounded-full bg-surface px-4 py-1.5 text-center text-small font-bold text-foreground *:col-start-1 *:row-start-1">
          <span className={copied ? "invisible" : ""}>Copy</span>
          <span className={copied ? "animate-scale-in" : "invisible"}>
            Copied!
          </span>
        </span>
      </button>
      <span role="status" className="sr-only">
        {copied ? "Email address copied" : ""}
      </span>
    </>
  );
}
