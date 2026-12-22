# portfolio

Personal portfolio website: case studies and CV. Next.js, TypeScript, Tailwind, deployed on Vercel

## Development

Requires Node.js 24.15 or later in the 24.x line (`.nvmrc`).

```bash
npm ci
npm run dev
```

| Command              | What it does                                          |
| -------------------- | ----------------------------------------------------- |
| `npm run lint`       | ESLint, warnings fail                                 |
| `npm run typecheck`  | Generate route types, then run `tsc`                  |
| `npm test`           | Vitest and React Testing Library                      |
| `npm run format`     | Format with Prettier                                  |
| `npm run build`      | Production build                                      |
| `npm run test:e2e`   | axe and reduced-motion tests in Chrome, after a build |
| `npm run lighthouse` | Lighthouse budgets, after a build                     |

CI runs all of these on every pull request, with `format:check` instead of `format`.

## Structure

- `app/`: routes and layouts
- `components/`: React components
- `content/`: case studies and other written content
- `lib/`: shared helpers
- `public/`: static files
