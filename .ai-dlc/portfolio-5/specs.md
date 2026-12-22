# Specs: portfolio-5

Ticket: [#5](https://github.com/tvhoang3005/portfolio/issues/5)

## Acceptance criteria
- AC1: Given the new MDX file, when the site builds, then `/case-studies/config-over-code` is a static page and the index shows its card.
- AC2: Given a reader who never worked there, then the page explains why hard-coded settings were a bottleneck, the API and data shape, how the frontend reads it, how to move existing partners safely, and the trade-off. Details of the real migration that the sources don't record are not claimed.
- AC3: Given the page, then one before/after diagram shows the change, is readable at 360px in both themes, and has alt text.
- AC4: Given the page and the diagram, then they name no partner and contain no company code, internal numbers or internal screenshots. The code sample is labelled as made up.

## Files to touch
- `content/case-studies/config-over-code.mdx`: the case study
- `public/case-studies/config-over-code.svg`: the diagram
