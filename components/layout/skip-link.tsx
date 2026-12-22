export function SkipLink() {
  return (
    <a
      href="#main"
      className="sr-only rounded-control bg-accent font-medium text-on-accent hover:bg-accent-strong focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:px-4 focus:py-2 active:scale-98"
    >
      Skip to content
    </a>
  );
}
