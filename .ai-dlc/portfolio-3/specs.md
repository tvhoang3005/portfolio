# Specs: portfolio-3

Ticket: [#3](https://github.com/tvhoang3005/portfolio/issues/3)

## Acceptance criteria
- AC1: Given the home page, when it loads at 1280x800 or 360x740, then the name, role, one-sentence summary, location and "Download CV" are visible without scrolling.
- AC2: Given the page, then it has an About section, and a timeline with hipages, Persol Tech Studio and WeAI, newest first, each with role, dates and 2-3 highlights.
- AC3: Given the skills section, then skills are grouped as Core, State & data, Testing, Delivery and AI-assisted.
- AC4: Given "Download CV", when it is clicked, then a PDF from `public/` downloads.
- AC5: Given the featured projects, then each card has a summary, its stack and a link to its public source.
- AC6: Given the page and the PDF, then neither contains a phone number or internal company metrics.
- AC7: Given published case studies, when the home page loads, then a "Case studies" section after Experience shows a card for each of the newest four, linking to its page, and a link to `/case-studies`.
- AC8: Given no published case studies, then the section is left out.
- AC9: Given the section, then its heading is level 2 and its card titles are level 3, while `/case-studies` keeps level 2 card titles.

## Non-functional requirements
- NFR1: No axe violations in either theme, and no horizontal scroll at 360px.

## Out of scope
- Live demos and preview images (#10), social cards (#11).

## Open questions
- (resolved) Q: Where does the content come from? → A: The general CV and the public GitHub profile README.
- (resolved) Q: Which contact links? → A: GitHub, LinkedIn and email, as on the GitHub profile.

## Files to touch
- `components/home/featured-case-studies.tsx`: the new section
- `components/case-studies/case-study-card.tsx`: let the page choose the title's heading level
- `app/page.tsx`: place the section between Experience and Featured projects
- `app/page.test.tsx`: cover AC7 to AC9
