# Design: portfolio-1

## Components
| Path | Responsibility |
|---|---|
| `app/layout.tsx`, `app/page.tsx`, `app/globals.css` | Root layout, placeholder home page, Tailwind entry |
| `components/`, `content/`, `lib/`, `public/` | Empty folders later issues fill |
| `tsconfig.json`, `next.config.ts`, `postcss.config.mjs` | Strict TypeScript, Next.js, Tailwind 4 |
| `eslint.config.mjs`, `.prettierrc.json` | Next.js lint rules; Prettier owns formatting |
| `vitest.config.mts`, `vitest.setup.ts`, `app/page.test.tsx` | jsdom test setup and the smoke test |
| `.github/workflows/ci.yml` | One `ci` job running every check |

## Decisions
### ADR-1: Folders at the repo root, no `src/`
The issue lists `app/`, `components/` and the rest at the top level. `@/*` maps to the root.

### ADR-2: TypeScript stays below 6.1
`eslint-config-next` 16.5 requires `typescript <6.1.0`, so 7.x waits for upstream support.

### ADR-3: One CI job instead of one per check
Install dominates the runtime of a project this small, and one job means one required check. Later steps still run after an earlier check fails, so a PR shows every failure at once.

## Test plan
| AC | Test | Level |
|---|---|---|
| AC1 | `npm run build` | command |
| AC2 | The three scripts, plus a deliberate type error and lint error | command |
| AC3 | `app/page.test.tsx` | component |
| AC4 | Folder listing | command |
| AC5 | The PR's own CI run | CI |

## Waves
1. Tooling, config and the failing smoke test, then the app
2. CI workflow and README
