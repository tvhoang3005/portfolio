# Specs: portfolio-31

Ticket: [#31](https://github.com/tvhoang3005/portfolio/issues/31)

## Acceptance criteria
- AC1: Given a component, when it needs a duration, easing or entrance animation, then a class built from a token in `app/globals.css` provides it: `fast` 150ms, `base` 250ms, `slow` 400ms; `out`, `in-out`, `spring`; `fade-up`, `fade-in`, `scale-in`.
- AC2: Given a list whose children animate, when the parent has the stagger class, then each child starts one step after the previous one, up to the eighth, with no inline style.
- AC3: Given a component with a raw duration or delay, such as `duration-150`, `"200ms"` or `{ duration: 200 }`, then `npm run lint` fails.
- AC4: Given any page, when the visitor prefers reduced motion, then no element or `::before`/`::after` has a visible animation, transition or delay.
- AC5: Given any page with motion allowed, then every duration is one of the tokens, and keyframes change only `transform`, `opacity` or `clip-path`.
- AC6: Given the README, then a "Motion" section states the rules and how to add an animation.

## Non-functional requirements
- No added JavaScript, and the existing Lighthouse and axe budgets still pass.

## Out of scope
- The effects themselves (#32 to #36). No page looks different after this change.
- Reduced motion for `::view-transition-*`, which #35 and #36 cover.
