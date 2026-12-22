# Design: portfolio-34

## Components
| Path | Change |
|---|---|
| `app/globals.css` | `accent-strong` colour, `spotlight` and `link-underline` utilities |
| `components/ui/card.tsx` | Client Component: lift, border, pointer position |
| `components/ui/button.tsx`, `components/ui/link.tsx` | Hover, focus and press states |
| `components/layout/*` | The same states for the site name, nav links, theme toggle and skip link |
| `e2e/interactions.spec.ts` | States of every link and button |
| `e2e/axe.ts`, `e2e/accessibility.spec.ts` | Hide the two decorative gradients, and fail if axe can't work out a contrast |
| `README.md` | Which transitions are allowed |

## Decisions
### ADR-1: Colour and `background-size` transitions are allowed
The rule was `transform` and `opacity` only, to prevent layout shift. These two only repaint. A `scaleX` underline would keep to the rule, but it can't follow a link that wraps.

### ADR-2: Links keep `text-decoration`
The animated line is a background, which browsers leave out of print and axe doesn't count as an underline.

### ADR-3: `Card` writes `--x` and `--y` straight to the element
React state would render the card on every pointer move.

### ADR-4: The axe tests hide the gradients
axe skips the contrast of any text over a gradient, which would be every link and card. The Lighthouse score still has that gap, so the axe tests are the contrast check.

## Test plan
| AC | Test | Level |
|---|---|---|
| AC1 to AC6 | `e2e/interactions.spec.ts` | browser |
| AC7 | Script size before and after, `npm run lighthouse` | command, CI |

## Waves
1. Styles, components, tests and README
