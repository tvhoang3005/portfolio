# Design: portfolio-10

## Components
| Path | Responsibility |
|---|---|
| `content/projects.ts` | Projects, moved out of `content/profile.ts` and extended with a note, preview and optional demo |
| `public/projects/*.png` | One 1200x750 preview per project |
| `components/projects/project-card.tsx` | Card with preview, summary, note, tags and links |
| `app/projects/page.tsx` | The page |
| `components/home/featured-projects.tsx`, `components/layout/site-header.tsx` | Links to the page |

## Decisions
### ADR-1: Still previews, not GIFs
`next/image` doesn't optimise animated GIFs, and they ignore `prefers-reduced-motion`. The live demos will show the motion.

### ADR-2: Demo links are optional data
Nothing is deployed until #9. Adding `demo` to a project is then the only change needed.

## Test plan
| AC | Test | Level |
|---|---|---|
| AC1, AC3, AC4 | `app/projects/page.test.tsx`, including the image files' real size | component |
| AC2 | `components/projects/project-card.test.tsx` | component |
| AC5 | `components/layout/layout.test.tsx`, `app/page.test.tsx` | component |
| AC4, NFR1 | Chrome at 360, 768 and 1280px, axe in both themes | browser |

## Waves
1. Content, card, page and links
