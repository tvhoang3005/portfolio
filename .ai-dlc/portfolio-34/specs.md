# Specs: portfolio-34

Ticket: [#34](https://github.com/tvhoang3005/portfolio/issues/34)

## Acceptance criteria
- AC1: Given a card, when it is hovered or something inside it has focus, then it lifts 4px and its border gets stronger.
- AC2: Given a mouse over a card, then a spotlight on its border follows the pointer. On touch devices there is no spotlight.
- AC3: Given a button, then hover changes its colour smoothly without an underline, and pressing it scales it to 98%. A disabled button does neither.
- AC4: Given a text link, when it is hovered or has keyboard focus, then a thicker underline draws from left to right, also across lines. Its normal underline stays.
- AC5: Given any link or button on any page, then hover, keyboard focus and press each change how it looks.
- AC6: Given either theme, then hovered elements pass axe's contrast check.
- AC7: Given any page, then the change adds less than 1 KB of script, and the Lighthouse budgets pass.
