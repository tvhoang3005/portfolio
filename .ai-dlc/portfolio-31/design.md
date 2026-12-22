# Design: portfolio-31

## Components
| Path | Change |
|---|---|
| `app/globals.css` | Tokens, keyframes, `duration-*` and `stagger` utilities |
| `eslint.config.mjs` | Reject raw durations and delays |
| `e2e/reduced-motion.spec.ts` | Inspect every element on every page in both modes |
| `README.md` | "Motion" section |

## Decisions
### ADR-1: `stagger` sets `--stagger-index` with `:nth-child`
ESLint bans inline styles, so components can't pass an index. `sibling-index()` would be shorter, but not every current browser supports it. The index stops at 7, so a long list doesn't keep its last items hidden.

### ADR-2: A `duration-*` utility reads the tokens
Tailwind has no duration tokens and accepts any number, so `duration-150` still compiles. The lint rule rejects it.

### ADR-3: Keyframes only define `from` and fill `backwards`
Elements animate to their own styles and the animation lets go when it ends, so a hover `transform` still works after the entrance ends.

### ADR-4: Browser tests add sample elements to each page
Nothing animates yet. Without samples, the tests would pass with nothing to check.

## Test plan
| AC | Test | Level |
|---|---|---|
| AC1, AC2, AC4, AC5 | `e2e/reduced-motion.spec.ts` | browser |
| AC3 | `npm run lint` with a deliberate raw value | command |
| AC6 | README | review |

## Waves
1. Browser tests, tokens, keyframes and utilities
2. Lint rule and README
