# Specs: portfolio-7

Ticket: [#7](https://github.com/tvhoang3005/portfolio/issues/7)

## Acceptance criteria
- AC1: Given the new MDX file, when the site builds, then `/case-studies/trustworthy-slo-alert` is a static page and the index shows its card.
- AC2: Given a reader who does not know SLOs, then the page explains the terms, why tracing and SLOs were added, how the alert was investigated, what an SLI can get wrong, the fix, and what makes an alert worth waking up for. Details the sources don't record are given as reasoning, not as history.
- AC3: Given the page, then one diagram shows how to decide between fixing the service and fixing the alert, is readable at 360px in both themes, and has alt text.
- AC4: Given the page and the diagram, then they contain no company code, internal numbers or internal screenshots. Example numbers are labelled as examples.

## Files to touch
- `content/case-studies/trustworthy-slo-alert.mdx`: the case study
- `public/case-studies/trustworthy-slo-alert.svg`: the diagram
