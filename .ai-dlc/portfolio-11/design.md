# Design: portfolio-11

## Components
| Path | Responsibility |
|---|---|
| `lib/site.ts` | `siteUrl`, the only place the domain is written |
| `lib/metadata.ts` | Build a page's metadata from title, description and path; the `Person` data |
| `lib/og-image.tsx` | Draw the shared 1200x630 preview image |
| `app/**/opengraph-image.tsx` | One image per route, including each case study |
| `app/sitemap.ts`, `app/robots.ts`, `app/icon.svg` | Sitemap, robots rules, favicon |
| Pages | Use the helper; the home page adds the JSON-LD |

## Decisions
### ADR-1: The domain is a constant, not an environment variable
Vercel's URL variables differ per deployment, which would give previews their own canonical URLs. One constant always points to production.

### ADR-2: Each route has its own image file
Next.js replaces a parent's Open Graph data when a page sets its own, so inheriting one image is fragile.

### ADR-3: Preview images repeat the colour values
The image renderer can't read CSS variables or Tailwind tokens, so `lib/og-image.tsx` is exempt from the token lint rule.

## Test plan
| AC | Test | Level |
|---|---|---|
| AC1, AC2 | `lib/metadata.test.ts`, `app/case-studies/pages.test.tsx`; then the tags in the built HTML of every page | unit, command |
| AC3, AC6 | Build output, and viewing the images | command, browser |
| AC4 | `app/sitemap.test.ts` | unit |
| AC5 | `app/page.test.tsx` | component |
| AC7 | Chrome | browser |

## Waves
1. Metadata helper, sitemap, robots, structured data
2. Preview images and icon
