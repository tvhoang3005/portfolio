# Specs: portfolio-1

Ticket: [#1](https://github.com/tvhoang3005/portfolio/issues/1)

## Acceptance criteria
- AC1: Given a clean checkout, when `npm ci && npm run build` runs, then the App Router site builds with strict TypeScript and Tailwind CSS.
- AC2: Given the source, when `npm run lint`, `npm run typecheck` and `npm run format:check` run, then each exits 0, and a type error or lint error makes its script fail.
- AC3: Given the home page, when `npm test` runs, then a React Testing Library smoke test finds its main heading.
- AC4: Given the repo, then `app/`, `components/`, `content/`, `lib/` and `public/` exist.
- AC5: Given a PR or a push to `master`, when GitHub Actions runs, then format, lint, typecheck, test and build all run, and any failure fails the `ci` job.

## Needs the repo owner
- Connect the repo to Vercel, which gives production deploys from `master` and a preview per PR.
- Make `ci` a required check. GitHub only allows this on a private repo with a paid plan; the alternative is making the repo public.

## Out of scope
- Design tokens, layout and real page content (#2, #3).
