# Design: portfolio-35

## Components
| Path | Change |
|---|---|
| `components/layout/theme-toggle.tsx` | Start the view transition, or switch at once |
| `app/globals.css` | Circle animation, and no colour transitions during a switch |
| `components/layout/theme-toggle.test.tsx` | With the API, without it, and with reduced motion |
| `e2e/theme-reveal.spec.ts` | The animation in a real browser |
| `README.md` | How reduced motion works with view transitions |

## Decisions
### ADR-1: `data-theme-switching` on `<html>` marks a switch
It limits the circle to theme switches, because page transitions (#36) animate the same `root` snapshot. It also turns off colour transitions until the switch ends.

### ADR-2: The circle starts at the button's centre, not the click position
A keyboard press has no position.

### ADR-3: Each click flips the theme that is current when the switch runs
The rendered theme can be out of date when a second click arrives during a switch.

### ADR-4: The toggle listens on `<html>` while the circle grows
Until a view transition ends, Chrome sends presses to `<html>`, even with `pointer-events: none` on the overlay. Without the listener, a quick second click does nothing. It reacts to the press, because the transition can end before the release. The click that follows such a press is ignored, or a long tap would switch twice.

## Test plan
| AC | Test | Level |
|---|---|---|
| AC1, AC3, AC4, AC5 | `e2e/theme-reveal.spec.ts` | browser |
| AC2 | `theme-toggle.test.tsx`, `e2e/theme-reveal.spec.ts` | unit, browser |

## Waves
1. Toggle, styles, tests and README
