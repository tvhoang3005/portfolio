# Specs: portfolio-11

Ticket: [#11](https://github.com/tvhoang3005/portfolio/issues/11)

## Acceptance criteria
- AC1: Given any published page, then it has its own title and description, and a canonical URL on `https://jordantruong.vercel.app`. The 404 page has no canonical URL.
- AC2: Given any published page, then its Open Graph and Twitter tags carry its title, description, absolute URL and a 1200x630 image with alt text.
- AC3: Given a case study, then its preview image shows that study's title. A new MDX file gets one with no other change.
- AC4: Given `/sitemap.xml`, then it lists every published page and nothing else. `/robots.txt` allows crawling and links to it.
- AC5: Given the home page, then it has valid JSON-LD for a `Person` with name, role, site URL, GitHub and LinkedIn.
- AC6: Given the build, then every preview image is generated statically.
- AC7: Given a browser tab, then the site has an icon and no page requests a missing favicon.

## Out of scope
- Choosing a custom domain (#13).

## Open questions
- (resolved) Q: Which domain is final? → A: The current Vercel address until #13. It is set in one place.
