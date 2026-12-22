export function SkipLink() {
  return (
    <a
      href="#main"
      className="sr-only rounded-control bg-accent font-medium text-on-accent hover:bg-accent-strong focus:not-sr-only focus:absolute focus:inset-x-0 focus:top-3 focus:z-20 focus:mx-auto focus:w-fit focus:px-4 focus:py-2 active:scale-98"
    >
      Skip to content
    </a>
  );
}
