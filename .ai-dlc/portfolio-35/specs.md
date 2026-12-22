# Specs: portfolio-35

Ticket: [#35](https://github.com/tvhoang3005/portfolio/issues/35)

## Acceptance criteria
- AC1: Given a browser with view transitions, when the theme toggle is used by mouse or keyboard, then the new theme spreads out in a circle from the centre of the button.
- AC2: Given a browser without view transitions, or a visitor who prefers reduced motion, then the theme switches at once.
- AC3: Given a switch by the toggle, then the whole page changes together: no element fades to its new colour later than the rest.
- AC4: Given a second click while the circle is still growing, then the theme switches back.
- AC5: Given a switch, then nothing on the page moves, and other view transitions keep their own animation.
