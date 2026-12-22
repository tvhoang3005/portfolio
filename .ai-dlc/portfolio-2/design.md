# Design: portfolio-2

## Components
| Path | Responsibility |
|---|---|
| `app/globals.css` | Tokens in the Tailwind theme, base text and focus styles |
| `lib/theme.ts` | Read, set and subscribe to the theme; script that applies a saved choice before paint |
| `lib/site.ts` | Site name, navigation and footer links |
| `components/ui/*` | Button, ButtonLink, Link, Tag, Card, SectionHeading, exported from `index.ts` |
| `components/layout/*` | SiteHeader, SiteNav, SiteFooter, SkipLink, ThemeToggle |
| `app/layout.tsx`, `app/page.tsx`, `app/not-found.tsx` | Shared layout; pages built from base components |
| `eslint.config.mjs` | Rejects arbitrary Tailwind values and `style` props |

## Decisions
### ADR-1: Tokens live in CSS, not TypeScript
Tailwind 4 reads its theme from CSS. Its default colours, type sizes, radii and widths are removed, so an off-system class generates no styles.

### ADR-2: Themes use `light-dark()` and `color-scheme`
Following the system needs no JavaScript. A saved choice sets `data-theme` on `<html>`, which switches `color-scheme`.

### ADR-3: Two-state toggle
Choosing the theme the system already uses clears the saved choice, so there is a way back to following the system without a third state.

### ADR-4: ButtonLink is separate from Button
A CV download (#3) looks like a button but must be a link.

## Test plan
| AC | Test | Level |
|---|---|---|
| AC1 | Lint on a planted violation | command |
| AC2, AC3 | `lib/theme.test.ts`, `theme-toggle.test.tsx`, then a real browser | unit, browser |
| AC4 | `components/layout/layout.test.tsx` | component |
| AC5 | `components/ui/ui.test.tsx` | component |
| AC6, AC7, NFR1 | Chrome at 360, 768 and 1280px, with axe in both themes | browser |

## Waves
1. Tokens, lint rules and base components
2. Theme and toggle
3. Layout and pages
