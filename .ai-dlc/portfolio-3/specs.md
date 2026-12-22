# Specs: portfolio-3

Ticket: [#3](https://github.com/tvhoang3005/portfolio/issues/3)

## Acceptance criteria
- AC1: Given the home page, when it loads at 1280x800 or 360x740, then the name, role, one-sentence summary, location and "Download CV" are visible without scrolling.
- AC2: Given the page, then it has an About section, and a timeline with hipages, Persol Tech Studio and WeAI, newest first, each with role, dates and 2-3 highlights.
- AC3: Given the skills section, then skills are grouped as Core, State & data, Testing, Delivery and AI-assisted.
- AC4: Given "Download CV", when it is clicked, then a PDF from `public/` downloads.
- AC5: Given the featured projects, then each card has a summary, its stack and a link to its public source.
- AC6: Given the page and the PDF, then neither contains a phone number or internal company metrics.

## Non-functional requirements
- NFR1: No axe violations in either theme, and no horizontal scroll at 360px.

## Out of scope
- Case study links: the pages arrive with #4 to #8.
- Live demos and preview images (#10), social cards (#11).

## Open questions
- (resolved) Q: Where does the content come from? → A: The general CV and the public GitHub profile README.
- (resolved) Q: Which contact links? → A: GitHub, LinkedIn and email, as on the GitHub profile.
