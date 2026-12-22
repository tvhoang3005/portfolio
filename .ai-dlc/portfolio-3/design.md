# Design: portfolio-3

## Components
| Path | Responsibility |
|---|---|
| `content/profile.ts` | All home page content, typed |
| `components/home/*` | Hero, Section, Experience, Skills, FeaturedProjects |
| `app/page.tsx` | Puts the sections in order |
| `lib/site.ts`, `app/layout.tsx` | Real name, page title and contact links |
| `public/hoang-truong-cv.pdf` | Downloadable CV |

## Decisions
### ADR-1: Content is a typed file, not MDX
It is structured data used by one page. MDX arrives with the case studies (#4).

### ADR-2: The public CV leaves out the phone number, district and partner names
Files in `public/` are open to anyone and stay in git history. Email is enough to make contact.

## Test plan
| AC | Test | Level |
|---|---|---|
| AC1, NFR1 | Chrome at 360x740 and 1280x800, axe in both themes | browser |
| AC2, AC3, AC5 | `app/page.test.tsx` | component |
| AC4 | `app/page.test.tsx` checks the file exists; download in Chrome | component, browser |
| AC6 | Text search of the page and the PDF | command |

## Waves
1. Content, sections, page and CV
