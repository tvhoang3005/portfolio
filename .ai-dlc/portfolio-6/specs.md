# Specs: portfolio-6

Ticket: [#6](https://github.com/tvhoang3005/portfolio/issues/6)

## Acceptance criteria
- AC1: Given the new MDX file, when the site builds, then `/case-studies/retiring-a-legacy-platform` is a static page and the index shows its card.
- AC2: Given a reader who never worked there, then the page explains the problem, mapping the flows, choosing an order, keeping both paths working, proposing the plan to Product and Design, and deleting safely. Details the sources don't record are given as reasoning, not as history.
- AC3: Given the page, then one diagram shows the migration steps, is readable at 360px in both themes, and has alt text.
- AC4: Given the page and the diagram, then they do not name the platform or contain company code, internal numbers or internal screenshots.

## Files to touch
- `content/case-studies/retiring-a-legacy-platform.mdx`: the case study
- `public/case-studies/retiring-a-legacy-platform.svg`: the diagram
