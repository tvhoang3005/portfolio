# Specs: portfolio-36

Ticket: [#36](https://github.com/tvhoang3005/portfolio/issues/36)

## Acceptance criteria
- AC1: Given a case study card on the home page or the index, when its link is clicked, then its title morphs into the heading of the detail page and the rest of the page cross-fades.
- AC2: Given a detail page opened from a card, when the visitor uses browser Back, then the heading morphs back into the card title, and Forward morphs it again.
- AC3: Given Back or Forward, then the page returns to its earlier scroll position, as it does without the animation.
- AC4: Given a navigation between pages, then the header and footer don't animate.
- AC5: Given reduced motion, then navigation is instant.
- AC6: Given a browser without view transitions or the Navigation API, then links, Back and Forward work as before.
- AC7: Given quick Back and Forward presses, then the visitor ends on the right page, and a click during the animation isn't lost.
- AC8: Given any page, then the Lighthouse budgets pass, including script size.

## Out of scope
- Morphing the "Next case study" link
- Back and Forward swipes that the browser animates itself
