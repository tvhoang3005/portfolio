# Specs: portfolio-32

Ticket: [#32](https://github.com/tvhoang3005/portfolio/issues/32)

## Acceptance criteria
- AC1: Given the home page, when it loads, then name, role, summary, location and CV button fade up in that order, 70 ms apart, and the name starts with no delay.
- AC2: Given a visitor who prefers reduced motion, when the page loads, then the whole hero shows at once in its final state.
- AC3: Given the home page, then its layout shift stays at 0 and the Lighthouse budgets pass, with no added JavaScript.
- AC4: Given the accessibility tests, when a page has an entrance animation, then axe scans it after the animation ends.

## Files to touch
- `components/home/hero.tsx`: `stagger` on the container and `animate-fade-up` on each line
- `e2e/reduced-motion.spec.ts`: check the hero's order, delays and reduced-motion state
- `e2e/accessibility.spec.ts`: wait for entrance animations to finish before the scan
