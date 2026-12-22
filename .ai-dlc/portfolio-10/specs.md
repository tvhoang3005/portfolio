# Specs: portfolio-10

Ticket: [#10](https://github.com/tvhoang3005/portfolio/issues/10)

## Acceptance criteria
- AC1: Given `/projects`, then claude-marketplace, Audiora, Draggable List and Notch Tab Bar each have a card with a name, one-line summary, stack tags, preview image and source link.
- AC2: Given a project with a demo URL, then its card links to the live demo. Without one, no demo link or placeholder shows.
- AC3: Given each card, then it has a short note on what is technically interesting, and the note matches the project's code.
- AC4: Given a preview, then it goes through `next/image` with alt text, reserved space and a `sizes` value that matches its rendered width.
- AC5: Given the header, then it links to Projects; given the home page's featured projects, then a link leads to `/projects`.

## Non-functional requirements
- NFR1: No axe violations in either theme, and no horizontal scroll at 360px.

## Out of scope
- Deploying the demos (#9).
