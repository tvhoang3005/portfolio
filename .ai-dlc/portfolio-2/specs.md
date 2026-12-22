# Specs: portfolio-2

Ticket: [#2](https://github.com/tvhoang3005/portfolio/issues/2)

## Acceptance criteria
- AC1: Given the Tailwind theme, when a page is styled, then colours, type scale, spacing, radius and content widths come from named tokens, and lint fails on arbitrary values (`w-[13px]`) or `style` props.
- AC2: Given no saved choice, when the page loads, then the theme matches the system setting and follows it when it changes.
- AC3: Given the theme toggle, when it is used, then the theme switches, survives a reload without flashing the other theme, and returns to following the system when the toggle is set back to the system theme. A saved choice otherwise stays, even if the system changes.
- AC4: Given any page, then it has a header with navigation, one `main` with a maximum width, and a footer with links. The navigation marks the current page.
- AC5: Given `components/ui`, then Button, Link, Tag, Card and SectionHeading render accessible semantic HTML using only tokens.
- AC6: Given widths from 360px to 1280px, then no page scrolls horizontally.
- AC7: Given keyboard-only use, then the first Tab reaches "Skip to content", which moves focus to `main`, and every interactive element has a visible focus outline.

## Non-functional requirements
- NFR1: Text meets WCAG AA contrast in both themes.

## Out of scope
- Real page content (#3), web fonts and automated axe checks in CI (#12).

## Open questions
- (resolved) Q: Visual style? → A: Minimal, neutral colours, one blue accent.
- (resolved) Q: Links to pages that don't exist yet? → A: The header lists only existing pages; #4 and #10 add theirs.
- (resolved) Q: Header name and footer links? → A: "Portfolio" and the GitHub profile.
