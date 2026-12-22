# Design: portfolio-33

## Components
| Path | Change |
|---|---|
| `app/globals.css` | `reveal` and `draw-down` utilities, reduced-motion rule |
| `components/home/section.tsx` | `reveal` on the content |
| `components/home/experience.tsx` | Timeline track, accent line and dots; `reveal` on each job after the first |
| `e2e/scroll-reveal.spec.ts` | Slide, line and reduced motion at different scroll positions |
| `e2e/reduced-motion.spec.ts`, `e2e/accessibility.spec.ts` | Handle animations that follow the scroll position |
| `README.md` | New classes in the "Motion" section |

## Decisions
### ADR-1: Each job follows its own scroll position instead of `stagger`
`stagger` sets time delays, and scroll-driven animations ignore them. The first job moves with its section, so it doesn't slide twice.

### ADR-2: Slides finish after 8rem of scrolling
The `entry` range lasts until the whole element is on screen, so a tall section would keep moving for most of a screen.

### ADR-3: The accent line draws over a line that is always visible
The timeline still reads as one before it is drawn. The line and dots are borders, because browsers drop backgrounds in print and in high-contrast mode. The end of the accent line stays about two thirds of the way down the screen, where the visitor can see it move.

### ADR-4: Reduced motion resets `animation-timeline`
Scroll-driven animations ignore the shortened durations. On the normal timeline, those durations apply again.

## Test plan
| AC | Test | Level |
|---|---|---|
| AC1, AC3, AC5 | `e2e/scroll-reveal.spec.ts` | browser |
| AC2 | `e2e/scroll-reveal.spec.ts`, `e2e/accessibility.spec.ts`, a PDF of the page | browser |
| AC4 | `e2e/scroll-reveal.spec.ts` checks that both utilities are inside `@supports` | browser |
| AC5 | `e2e/reduced-motion.spec.ts` | browser |
| AC6 | `npm run lighthouse` | CI |

## Waves
1. Utilities, components, tests and README
