# Specs: portfolio-8

Ticket: [#8](https://github.com/tvhoang3005/portfolio/issues/8)

## Acceptance criteria
- AC1: Given the new MDX file, when the site builds, then `/case-studies/nextjs-upgrade-lighthouse` is a static page and the index shows its card.
- AC2: Given a reader who never worked there, then the page explains the upgrade plan and risks, what changed in Next.js 13, the performance work (images, bundles, rendering), how to measure results, and what to do differently. Details the sources don't record are given as reasoning, not as history.
- AC3: Given the page, then one diagram shows the order of work, is readable at 360px in both themes, and has alt text.
- AC4: Given the page and the diagram, then they contain no company code, client names, internal numbers or internal screenshots. The code sample uses only the public Next.js API.
- AC5: Given the page, then it does not claim that the upgrade alone caused the Lighthouse scores.

## Files to touch
- `content/case-studies/nextjs-upgrade-lighthouse.mdx`: the case study
- `public/case-studies/nextjs-upgrade-lighthouse.svg`: the diagram
