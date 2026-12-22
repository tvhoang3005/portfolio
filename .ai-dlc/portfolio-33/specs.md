# Specs: portfolio-33

Ticket: [#33](https://github.com/tvhoang3005/portfolio/issues/33)

## Acceptance criteria
- AC1: Given the home page, when a section scrolls into view, then its content slides up into place, and each job after the first slides up on its own.
- AC2: Given any scroll position, then no text is faded or hidden by the animation, on screen or in print.
- AC3: Given the Experience section, then a vertical line with a dot per job replaces the top borders, and an accent line draws down it as the list scrolls.
- AC4: Given a browser without scroll-driven animations, then the page shows its final layout.
- AC5: Given a visitor who prefers reduced motion, then everything shows in its final state at any scroll position.
- AC6: Given any page, then the Lighthouse and axe budgets pass with no added JavaScript.

## Out of scope
- Fading sections in, which the ticket asks for. A scroll-driven fade stops when scrolling stops: at 360x740 and 1350x940 it left visible text half-transparent on load, and the content was blank in a PDF of the page.
