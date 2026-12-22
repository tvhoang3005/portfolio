# Specs: portfolio-12

Ticket: [#12](https://github.com/tvhoang3005/portfolio/issues/12)

## Acceptance criteria
- AC1: Given a pull request, when any page's median Lighthouse score is below Performance 95, Accessibility 100, Best Practices 95 or SEO 100, then the required `ci` check fails.
- AC2: Given a pull request, when axe finds a violation on any page, in either theme, at phone or desktop width, then `ci` fails.
- AC3: Given a new case study, then both checks cover it with no other change.
- AC4: Given any page, then its font is served from the site itself, and its layout shift is at most 0.01.
- AC5: Given a visitor who prefers reduced motion, then animations, transitions and smooth scrolling are switched off.
- AC6: Given any page, then its images go through `next/image`, and `ci` fails if it loads more than 160 KB of scripts.

## Out of scope
- The 28 KB of unused code inside Next.js and React. No page can avoid it.
- Safari and Firefox.
