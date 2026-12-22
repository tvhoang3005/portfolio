# Design: portfolio-4

## Domain model
`CaseStudy`: slug (from the file name), title, summary, role, period (start and optional end month), stack, tags, reading time, body. Ordered newest first by start month, then by slug.

## Components
| Path | Responsibility |
|---|---|
| `content/case-studies/_template.mdx` | Starting point for authors; files starting with `_` are not published |
| `lib/case-studies.ts` | Read, validate and order case studies; find the next one |
| `lib/period.ts` | Month type and "Jun 2024 – Present" formatting, shared with the experience timeline |
| `components/case-studies/case-study-body.tsx` | Compile MDX, check its sections, highlight code |
| `components/case-studies/mdx-components.tsx` | Map Markdown elements to the design system; `Figure` |
| `components/case-studies/case-study-card.tsx` | Card on the index |
| `app/case-studies/page.tsx`, `app/case-studies/[slug]/page.tsx` | Index and detail pages |
| `components/layout/site-header.tsx`, `site-nav.tsx` | Show "Case studies" when there is one |

## Decisions
### ADR-1: Compile MDX in a server component, not through the bundler
`@mdx-js/mdx` compiles each file while its static page is generated. Pages find files by reading the folder, so there is no import list to maintain and no compiler reaches the browser.

### ADR-2: Validate strictly at build time
Zod rejects unknown fields, so a typo such as `tag:` fails the build instead of dropping data. Sections are checked the same way.

### ADR-3: Shiki with `light-dark()` colours
Highlighting happens at build time and follows the site's theme with no browser JavaScript.

### ADR-4: Images use `<Figure>` with a width and height
Markdown image syntax can't carry dimensions, so it fails the build with a message pointing to `<Figure>`.

## Test plan
| AC | Test | Level |
|---|---|---|
| AC1, AC6 | Build with no files, then with added files | build, browser |
| AC2, AC5 | `lib/case-studies.test.ts` | unit |
| AC3, AC4 | `components/case-studies/case-studies.test.tsx`, which also renders the template | component |
| NFR1 | Chrome at 360 and 1280px, axe in both themes | browser |

## Waves
1. Loader and period formatting
2. MDX rendering
3. Pages and navigation
