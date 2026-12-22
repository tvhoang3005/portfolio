# Design: portfolio-12

## Components
| Path | Responsibility |
|---|---|
| `e2e/pages.mjs` | List every page, read from the built sitemap |
| `e2e/*.spec.ts`, `playwright.config.ts` | axe and reduced-motion tests against the production build |
| `lighthouserc.mjs` | Lighthouse budgets |
| `lib/font.ts` | Geist, self-hosted by `next/font` |
| `app/globals.css` | Font token, reduced-motion rule |
| `.github/workflows/ci.yml` | Run both checks after the build |

## Decisions
### ADR-1: The checks run in the existing `ci` job
`ci` is the check `master` requires. A separate job would not block merging unless the branch rules changed too. The cost is a longer run.

### ADR-2: Use the runner's own Chrome
GitHub's Ubuntu image includes Chrome, so CI does not download a browser.

### ADR-3: Three Lighthouse runs per page, judged by the median
One slow run on a shared machine should not block a PR.

## Test plan
| AC | Test | Level |
|---|---|---|
| AC1, AC6 | `lighthouserc.mjs`, plus a run with a deliberate failure | CI |
| AC2 | `e2e/accessibility.spec.ts`, plus a run with a deliberate failure | browser |
| AC3 | Both read `e2e/pages.mjs` | review |
| AC4 | Layout shift budget; `e2e/font.spec.ts` | CI, browser |
| AC5 | `e2e/reduced-motion.spec.ts` | browser |

## Waves
1. Font and reduced motion
2. Browser tests, budgets and CI
