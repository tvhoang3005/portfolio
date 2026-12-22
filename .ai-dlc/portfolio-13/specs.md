# Specs: portfolio-13

Ticket: [#13](https://github.com/tvhoang3005/portfolio/issues/13)

## Acceptance criteria
- AC1: Given the live site, when a page is viewed, then the visit is counted by Vercel Web Analytics, without cookies.
- AC2: Given a build outside Vercel, such as CI or a local run, then no analytics script is requested and the Lighthouse budgets still pass.
- AC3: Given the CV on the site, then it links to `https://jordantruong.vercel.app`, still fits one page, and has no phone number or district.
- AC4: Given the GitHub profile README and the repo description, then neither says the site shows projects. (Changed on GitHub, not in this repo.)

## Out of scope
- Buying a custom domain. It can be added later by changing `siteUrl`.
- Custom analytics events.

## Open questions
- (resolved) Q: Launch on `jordantruong.vercel.app`, or buy a domain? → A: Launch on it. The CVs and GitHub already use it.

## Files to touch
- `app/layout.tsx`, `package.json`: Vercel Analytics
- `public/hoang-truong-cv.pdf`: add the site link
