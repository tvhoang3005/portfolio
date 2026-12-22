# Design: portfolio-36

## Components
| Path | Change |
|---|---|
| `components/case-studies/case-study-title.tsx` | Wraps a title in `<ViewTransition>` with a name per slug, for the card and the H1 |
| `components/layout/page-transition.tsx` | Fades a page out and in. Used by every `page.tsx` and `not-found.tsx` |
| `components/layout/history-transitions.tsx` | Client Component in the root layout: Back and Forward |
| `app/globals.css` | Duration, easing and reduced motion |
| `e2e/page-transitions.spec.ts` | Browser tests |
| `README.md` | How page transitions work |

## Decisions
### ADR-1: React's `<ViewTransition>`, without a config flag
Next.js 16.5 supports it by default, and it falls back to normal navigation where the browser doesn't.

### ADR-2: Back and Forward need a workaround
React skips updates made during a `popstate` event, because the browser would restore the scroll position too early. We take over the scroll position with the Navigation API, and change the type of the event so React animates. This depends on how React detects the event: if that changes, Back and Forward become instant but keep working.

### ADR-3: Quick Back and Forward presses are instant
An animated page renders after the event, and Next.js would then save its URL to the history entry of the second press.

### ADR-4: The header and footer get no name
React only captures the parts that change, so they stay live and still. A permanent `view-transition-name` would also cut them out of other view transitions, such as the theme reveal in #35.

## Test plan
| AC | Test | Level |
|---|---|---|
| AC1 to AC7 | `e2e/page-transitions.spec.ts` | browser |
| AC8 | `npm run lighthouse` | command, CI |

## Waves
1. Links: title and page components, styles, tests
2. Back and Forward: history component, tests, README
