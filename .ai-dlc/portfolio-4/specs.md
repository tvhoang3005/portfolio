# Specs: portfolio-4

Ticket: [#4](https://github.com/tvhoang3005/portfolio/issues/4)

## Acceptance criteria
- AC1: Given a new `content/case-studies/<slug>.mdx`, when the site builds, then `/case-studies/<slug>` exists as a static page and the index shows its card, with no other file changed.
- AC2: Given frontmatter with a missing, misspelled or invalid field, when the site builds, then the build fails and names the file and the field.
- AC3: Given a case study, then its page shows title, summary, role, period, stack, tags and reading time, then the sections Context, Problem, Approach, Trade-offs, Result and What I learned. A file with other or reordered sections fails the build.
- AC4: Given a code block or a `<Figure>`, then the code is highlighted in both themes, and the image has alt text, reserved space and an optional caption.
- AC5: Given two or more case studies, then each page links to the next one, and the last links to the first.
- AC6: Given no case studies, then the build passes and the header has no "Case studies" link. The link appears with the first file.

## Non-functional requirements
- NFR1: No axe violations in either theme, and no horizontal page scroll at 360px, including with long code lines.

## Out of scope
- The case studies themselves (#5 to #8) and social images (#11).
